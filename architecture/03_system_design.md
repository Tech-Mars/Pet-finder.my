# 03 — Detailed System Design & Distributed Engineering Specification

> **Document Version:** 1.0.0 · **License:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)  
> **Schemas & Contracts:** [`../specs/fundraising_ledger.schema.json`](../specs/fundraising_ledger.schema.json) · [`../specs/openapi.yaml`](../specs/openapi.yaml) · [`../specs/domain_events.asyncapi.yaml`](../specs/domain_events.asyncapi.yaml)

---

## 1. Canonical Relational / Document Data Model (10 Core Tables + PII Vault)

Designed to run identically on **Cloudflare D1 (SQLite)** in Tier 1 or **PostgreSQL / Firestore** in Tier 2. All monetary fields use **`INTEGER` minor units in Malaysian sen (`amount_sen`, 100 sen = RM 1.00)** — floating-point math is strictly forbidden for money.

| Table / Collection | Primary Key | Key Columns & Types | Primary Indexes / Constraints |
|---|---|---|---|
| `shelters` | `shelter_id` | `tier` (`LHDN_44_6`/`REGISTERED`/`INDEPENDENT`/`TNR`), `lhdn_ref`, `state`, `district`, `act772_attested_at`, `verified_status` | `IDX(state, verified_status)`, `UNIQUE(lhdn_ref) WHERE NOT NULL` |
| `animals` | `pet_id` | `shelter_id` FK, `species`, `age_months`, `coat_color`, `sterilized`, `vaccinated`, `intake_date`, `photo_r2_key`, `long_wait_risk_prob`, `model_version` | `IDX(shelter_id, species)`, `IDX(long_wait_risk_prob DESC)` |
| `campaigns` | `campaign_id` | `shelter_id` FK, `pet_id` nullable FK, `goal_sen`, `raised_sen`, `surplus_rollover_policy`, `zone_code` (CNVR), `brand_safe`, `status` | `CHECK(goal_sen >= 100)`, `IDX(status, zone_code)`, `IDX(raised_sen / goal_sen)` |
| `vet_invoices` | `invoice_id` | `campaign_id` FK, `clinic_reg_no`, `invoice_no`, `amount_sen`, `sha256_hex`, `evidence_r2_key`, `state`, `reviewer_id`, `reviewed_at` | `UNIQUE(clinic_reg_no, invoice_no)`, `UNIQUE(sha256_hex)` |
| `pledges` | `pledge_id` | `idempotency_key` UUID, `campaign_id` FK, `pledge_type`, `donor_amount_sen`, `matched_amount_sen`, `charity_split_bps`, `rail`, `status`, `withdrawal_code`, `expires_at` | `UNIQUE(idempotency_key)`, `UNIQUE(withdrawal_code)`, `IDX(campaign_id, status)` |
| `ledger_journals` | `journal_id` | `idempotency_key` UUID, `campaign_id` FK, `overhead_funding_source`, `total_debits_sen`, `total_credits_sen`, `evidence_sha256`, `posted_at` | `UNIQUE(idempotency_key)`, `CHECK(total_debits_sen = total_credits_sen)` |
| `ledger_entries` | `(journal_id, line_no)` | `entry_type` (`DEBIT`/`CREDIT`), `account_code`, `fund_bucket`, `amount_sen` | `CHECK(amount_sen > 0)`, `IDX(account_code, fund_bucket)` — **append-only!** |
| `sponsor_pools` | `pool_id` | `sponsor_org_id`, `purpose` (`MATCH_1TO1`/`OVERHEAD_COVER`), `total_budget_sen`, `remaining_sen`, `version` (OCC), `active_until` | `CHECK(remaining_sen >= 0)`, `CHECK(remaining_sen <= total_budget_sen)` |
| `engagement_events` | `action_id` | `idempotency_key` UUID, `session_hash`, `action_type`, `client_elapsed_ms`, `inter_arrival_ms`, `fit_score`, `anomaly_score`, `decision` | `UNIQUE(idempotency_key)`, `IDX(session_hash, created_at)` |
| `fraud_cases` | `case_id` | `ref_type`, `ref_id`, `reason_codes_json`, `hitl_status`, `is_blind_audit`, `moderator_id`, `resolved_at` | `IDX(hitl_status, created_at)` |
| `outbox_events` | `event_id` | `event_type`, `payload_json`, `published_at` nullable, `retry_count` | `IDX(published_at NULL, created_at)` |
| **`pii_vault`** *(isolated!)* | `withdrawal_code` | `encrypted_email_ciphertext`, `encrypted_phone_ciphertext`, `consent_version`, `erased_at` nullable | Separate KMS key & IAM boundary — **never joined into public/ML queries** |

---

## 2. Distributed Money, Concurrency & Consistency Design

### 2.1 Double-Entry Posting Example (RM 15.00 DuitNow Donation + RM 15.00 1:1 Match + RM 0.06 MDR Fee)
Total donor cash stays **100% allocated to animal care** (`donor_overhead_pct == 0.0`):

| Journal | Line | Type | Account Code | Fund Bucket | Amount (sen) |
|---|---:|---|---|---|---:|
| `JRN-20270201-ABCD1234` | 1 | `DEBIT` | `1010_GATEWAY_CLEARING_DUITNOW` | `ANIMAL_DIRECT_CARE` | `1500` |
| `JRN-20270201-ABCD1234` | 2 | `CREDIT` | `2010_RESTRICTED_CAMPAIGN_LIABILITY` | `ANIMAL_DIRECT_CARE` | `1500` |
| `JRN-20270201-ABCD1234` | 3 | `DEBIT` | `2030_SPONSOR_MATCH_POOL_RESERVE` | `ANIMAL_DIRECT_CARE` | `1500` |
| `JRN-20270201-ABCD1234` | 4 | `CREDIT` | `2010_RESTRICTED_CAMPAIGN_LIABILITY` | `ANIMAL_DIRECT_CARE` | `1500` |
| `JRN-20270201-ABCD1234` | 5 | `DEBIT` | `2040_SPONSOR_OVERHEAD_POOL` | `GATEWAY_FEE_SUBSIDY` | `6` *(0.40% CASA)* |
| `JRN-20270201-ABCD1234` | 6 | `CREDIT` | `5030_GATEWAY_MDR_FEE_EXPENSE` | `GATEWAY_FEE_SUBSIDY` | `6` |

*Invariant Check:* `SUM(DEBIT) = 1500 + 1500 + 6 = 3006 == SUM(CREDIT) = 1500 + 1500 + 6 = 3006` ✅

### 2.2 Atomic 1:1 Sponsor Match Reservation (Preventing Race Overdraws)
Under concurrent checkouts, never read-modify-write without optimistic concurrency or conditional SQL update:
```sql
UPDATE sponsor_pools
SET remaining_sen = remaining_sen - :alloc_sen,
    version = version + 1
WHERE pool_id = :pool_id
  AND purpose = 'MATCH_1TO1'
  AND remaining_sen >= :alloc_sen
  AND version = :expected_version;
```
If `rows_affected == 0`, retry once reading the fresh `remaining_sen` and compute `partial_match = MIN(donor_amount_sen, remaining_sen)` — guaranteeing `remaining_sen >= 0` even at 500 concurrent requests.

### 2.3 Transactional Outbox & Webhook Replay Safety
1. Payment acquirer hits `POST /v1/webhooks/payments/{provider}` with raw body + `X-Signature-SHA256` + `X-Webhook-Timestamp`.
2. Edge verifies `abs(now - ts) <= 300` and constant-time HMAC-SHA256 match (else HTTP `401`).
3. Inside **one DB transaction**:
   - Insert `idempotency_key = sha256(provider + ":" + provider_txn_id)` into `ledger_journals` (if `UNIQUE` conflict → return HTTP `200` `IGNORED_DUPLICATE`).
   - Update `pledges.status = 'SETTLED'`, update `campaigns.raised_sen += donor + match`.
   - Insert balanced `ledger_entries` rows.
   - Insert `pledge.settled.v1` (+ `sponsor_match.allocated.v1`) into `outbox_events`.
4. Background worker drains `outbox_events WHERE published_at IS NULL`, pushes to Queue with at-least-once delivery; downstream consumers deduplicate on `event_id`.
5. **Nightly Reconciliation Cron** compares acquirer settlement CSV against `1010_GATEWAY_CLEARING_DUITNOW`, asserts `SUM(debits) == SUM(credits)` globally, and alerts on any ≥1 sen discrepancy.

---

## 3. Client-Side ML & Photo Pipeline Runtime Design

```text
User Picks Local Photo (File API)
   │
   ├─► 1. OffscreenCanvas / Canvas 2D Resize (max 1024px edge) & EXIF GPS Stripping
   ├─► 2. Mean Luminance Check (Y = 0.2126R + 0.7152G + 0.0722B)
   │       • If dark/black-coat (Y < 95 or p10 < 25): Offer 1-tap CLAHE Enhancement (gamma + tile contrast)
   ├─► 3. Optional Lazy-Loaded Quantized Model (<2 MB, Cache-Control: immutable)
   │       • Provider Fallback Chain: WebGPU ──► WASM (SIMD) ──► Pure-JS Logistic Scoring
   │       • Emits composition hints (focus, lighting, eyes framed) — 0 bytes sent to server!
   └─► 4. WebP / JPEG Compression (~80–160 KB) → Optional User-Approved Upload to R2
```
*Offline Fallback:* If a user is on an older low-memory phone without WebGPU or WASM SIMD, the deterministic pure-JS Canvas histogram enhancer and rule-based photo checklist still work in **<150 ms**.

---

## 4. Caching, Rate Limiting & Backpressure

| Layer | Strategy | TTL / Limit |
|---|---|---|
| **Static Assets (`docs/`, JS, CSS, ONNX)** | Immutable content-hashed filenames on CDN | `max-age=31536000, immutable` |
| **Long-Wait Daily Feed (`/v1/pets/long-wait`)** | CDN edge cache + precomputed static JSON fallback | `max-age=300, stale-while-revalidate=3600` |
| **Public Proof Ledger (`/v1/transparency/ledger/*`)** | Short cache invalidated on disbursement event | `max-age=60, stale-while-revalidate=300` |
| **Engagement Actions (`POST /v1/engagement/actions`)** | Edge token bucket (per rotating salted session + ASN prefix) | 10 req/min burst, 60 req/hr cap → HTTP `429` |
| **Invoice Uploads (`POST /v1/shelters/*/invoices`)** | Pre-signed R2 PUT URL (max 5 MB PDF/JPEG/PNG) | 20 uploads/day per shelter |
| **Dead-Letter Queue (DLQ)** | Queue retries with exponential backoff (5s → 30s → 5m → 30m) | Max 5 attempts → DLQ alert |

---

## 5. Observability, ML Drift & Green Carbon Telemetry

- **Golden Signals (OpenTelemetry):** Request rate, error % (`<0.5%` target), P50/P95/P99 latency, saturation (D1/Firestore quota %).
- **Financial Integrity Metrics:** `ledger_imbalance_sen` (must **always == 0**), `unreconciled_webhook_age_s` (`< 300s`), `sponsor_pool_negative_attempts`.
- **ML Health Metrics (`P64`, `P68`):** Weekly **Population Stability Index (PSI)** per feature (`<0.1` green, `0.1–0.2` watch, `≥0.2` alert), rolling **ECE** (`<= 0.05`), coat-color/species prediction parity slice report, quarantine rate %.
- **Carbon / SCI Telemetry:** Track `cpu_ms_per_request`, `r2_bytes_transferred`, and batch runner duration converted via regional grid carbon intensity (`gCO2e/kWh`, `P60`) into **ISO/IEC 21031:2024 SCI**.
- **Privacy Rule:** Logs redact Authorization headers, webhook secrets, emails, phone numbers, and raw client IPs (rotating daily-salted SHA-256 hash only).

---

## 6. Backup, Disaster Recovery & Incident Response

| Failure Mode | RPO | RTO | Automated Recovery |
|---|---|---|---|
| **Edge Worker / Cloud Run region outage** | 0 | <5 min | Multi-POP CDN continues serving static site + `localStorage` draft/queue; webhook acquirer retries up to 24h |
| **D1 / Database corruption** | ≤ 15 min | ≤ 60 min | Point-in-time recovery (PITR) + encrypted nightly snapshot pushed to separate immutable R2 bucket + replayable `ledger_journals` audit export |
| **Payment acquirer outage (e.g., DuitNow timeout)** | 0 | <10 min | Graceful failover toggle (`ADR-005`) to TNG/FPX or pledged reservation link valid 24h |
| **Suspected PDPA 2024 Data Breach** | — | 72-hr legal SLA | Freeze compromised IAM token → revoke keys → forensic log preserve → notify Malaysia PDP Commissioner & affected subjects per Act A1727 |
| **Bot Farm Attack on Sponsor Pool** | 0 sen leaked | Immediate | Circuit-breaker pauses `SPONSOR_UNLOCK` automatically when hourly quarantine rate exceeds `25%`; manual moderator unpause required |
