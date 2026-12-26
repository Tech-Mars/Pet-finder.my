# 05 — Engineering Methodologies: DDD, TDD & Spec-Driven Development (SDD) POVs

> **Document Version:** 1.0.0 · **License:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)  
> **Executable Contracts:** [`../specs/openapi.yaml`](../specs/openapi.yaml) · [`../specs/domain_events.asyncapi.yaml`](../specs/domain_events.asyncapi.yaml) · [`../specs/fundraising_ledger.schema.json`](../specs/fundraising_ledger.schema.json) · [`../specs/acceptance_scenarios.feature`](../specs/acceptance_scenarios.feature)

---

## Part I — Domain-Driven Design (DDD) Point of View

In high-trust fundraising, **model drift, accounting bugs, and scam loopholes happen when domain concepts blur** (`P63` Sculley et al., 2015). DDD keeps every business invariant crisp inside explicit **Bounded Contexts** with an unambiguous **Ubiquitous Language**.

### 1. Ubiquitous Language (25 Canonical Terms)
| Term | Exact Definition in PawPulse | Bounded Context |
|---|---|---|
| **Long-Wait Pet** | Animal predicted to stay `>100 days` (`AdoptionSpeed == 4`) above calibrated probability threshold | Rescue & Adoption / ML |
| **Unit Ask** | Tangible 1-unit care cost (e.g., `1 meal = RM 5`, `1 vaccine = RM 45`, `1 CNVR spay = RM 120`) (`P09`) | Verified Care & Escrow |
| **Closer Opportunity** | Active campaign funded between **75% and 99%**, surfaced for finishing impact (`P30`) | Rescue & Adoption |
| **Restricted Liability** | Donated sen reserved strictly for the named campaign (`2010_RESTRICTED_CAMPAIGN_LIABILITY`) | Verified Care & Escrow |
| **Surplus Rollover Policy** | Pre-disclosed rule allocating excess cash above a verified vet invoice (`P10`) | Verified Care & Escrow |
| **Overhead-Free Pool** | Corporate-funded `2040_SPONSOR_OVERHEAD_POOL` covering gateway/ops so donor overhead = 0% (`P05`) | Sponsor Matching |
| **1:1 Match Pool** | Strictly `1:1` sponsor matching budget capped atomically via OCC (`P03`) | Sponsor Matching |
| **Shared Social Split (PWYW)** | Pay-What-You-Want checkout where `50%–100%` (`charity_split_bps`) funds a named pet (`P04`) | Pet Owner Utility |
| **Dark-Photo CLAHE** | Client-side luminance/contrast boost revealing facial expressions on dark coats (`P14`) | Pet Owner Utility |
| **Care Vault** | Local-first digital vaccination, rabies & microchip record (`P11`, `P54`) | Pet Owner Utility |
| **Finder Relay QR** | Privacy-preserving lost-pet collar QR code hiding owner's home address | Pet Owner Utility |
| **CNVR Ring** | Spatially zoned municipal Catch-Neuter-Vaccinate-Release sterilization target (`P56`) | Rescue & Adoption |
| **FIT Quality Score** | `0–100` low-friction Feasibility, Inclusion & Trustworthiness anti-bot score (`P47`) | Trust & Anti-Fraud |
| **Inter-Arrival Burst** | Timing anomaly signal indicating scripted click-fraud (`P35`, `P36`) | Trust & Anti-Fraud |
| **HITL Quarantine** | Holding state (`sponsor_unlock_sen = 0`) pending human moderator verdict (`P71`) | Trust & Anti-Fraud |
| **Blind Audit Sample** | 5% random sample of auto-approved items reviewed by humans to counter complacency (`P72`) | Trust & Anti-Fraud |
| **Withdrawal Code** | Anonymous `PFM-XXXXXXXX` capability token triggering PDPA 2024 PII erasure | Compliance & Tax |
| **LHDN s.44(6) Tier** | Approved Malaysian institution eligible for cash-only tax receipts (10% income cap) | Compliance & Tax |
| **Direct-to-Vet Settlement** | Payout wired directly to registered clinic bank account against SHA-256 invoice | Verified Care & Escrow |
| **Journal Entry** | Immutable integer-sen `DEBIT` or `CREDIT` line; journals must sum to zero | Verified Care & Escrow |
| **Transactional Outbox** | DB table storing domain events atomically alongside financial state updates | Verified Care & Escrow |
| **ECE (Expected Calibration Error)** | Probability reliability gap; hard CI cap `<= 0.05` (`P68`) | ML Intelligence |
| **ITE Uplift Score** | Incremental donation lift caused by a 1:1 match nudge (`P34`) | ML Intelligence |
| **SCI Rate** | ISO/IEC 21031:2024 carbon emissions per functional unit (`gCO2e/flow`) | Platform / Sustainability |
| **Compassionate Freeze** | Habit-streak protection preventing guilt drop-offs when 1 day is missed (`Lally 2010`) | Pet Owner Utility |

### 2. Subdomain Classification & 7 Bounded Contexts
- **Core Subdomains** (build in-house — competitive advantage):
  1. **Verified Care & Escrow** — Double-entry ledger, direct-to-vet invoices, surplus rollover, proof hash.
  2. **Sponsor Matching & Overhead Pool** — Atomic `1:1` match reservations, overhead subsidy accounting, ESG metrics.
  3. **ML Intelligence & Ranking** — Long-wait risk, donor return/uplift, distilled Pawpularity hints, click-fraud anomaly models.
- **Supporting Subdomains** (simple, lean, clean contracts):
  4. **Rescue & Adoption Catalog** — Shelter tiers, animal profiles, 2-tap weekly updates, CNVR zones.
  5. **Pet Owner 3-in-1 Utility** — Vaccine Vault, QR collar tag, Canvas CLAHE + PWYW studio.
  6. **Trust & Anti-Fraud** — FIT rule engine, quarantine state machine, HITL moderator console.
- **Generic Subdomain** (adopt standards / buy or plug):
  7. **Compliance, Tax & PDPA Vault** — LHDN s.44(6) reference checks, encrypted PII vault, Act 772 attestations, PayNet DuitNow ACL.

### 3. Context Map & Tactical Aggregates (Hard Invariants)
*(Visual map: [`04_high_level_diagrams.md#4-ddd-bounded-context-map--anti-corruption-layers`](04_high_level_diagrams.md))*

| Aggregate Root | Protected Invariant (Must Never Be Violated) | Key Domain Events Emitted |
|---|---|---|
| `CampaignLedger` | `SUM(debits_sen) == SUM(credits_sen)` · `amount_sen > 0` · append-only entries · `donor_overhead_pct == 0.0` | `pledge.settled.v1`, `disbursement.completed.v1` |
| `SponsorMatchPool` | `0 <= remaining_sen <= total_budget_sen` · `match_ratio == "1:1"` · OCC `version` increment on every reserve | `sponsor_match.allocated.v1` |
| `VetInvoice` | Valid transitions only (`UPLOADED → AUTO_CHECKING → HITL_REVIEW/VERIFIED → DISBURSED/REJECTED`) · unique `(clinic_reg_no, invoice_no)` & `sha256_hex` | `vet_invoice.verified.v1` |
| `EngagementDecision` | `honeypot_triggered == true ⇒ fit_score == 0` · `decision != APPROVED_UNLOCK ⇒ sponsor_unlock_sen == 0` | `fraud_signal.quarantined.v1` |
| `PiiRecord` | Keyed solely by `withdrawal_code` · erased rows keep immutable `erased_at` tombstone | `pdpa_erasure.requested.v1` |

**Anti-Corruption Layer (ACL) Rule:** External payment webhook payloads (DuitNow QR / TNG / FPX / Curlec) NEVER leak provider-specific field names into `CampaignLedger`; an ACL adapter translates them into canonical `PaymentSettledCommand` value objects (`amount_sen`, `currency='MYR'`, `provider_txn_id`).

---

## Part II — Test-Driven Development (TDD) Point of View

Empirical software engineering justifies strict test-first discipline on financial and trust paths: **Nagappan et al. (2008, `P70`)** studied 4 industrial teams (3 Microsoft, 1 IBM) and observed **40%–90% lower pre-release defect density** with only a 15%–35% initial development-time investment (consistent with Rafique & Misic 2013's IEEE TSE meta-analysis showing external quality gains, especially on larger/critical tasks).

### 1. Five-Layer Test Pyramid
```text
          /  E2E & Visual (5%)  \       Playwright bilingual EN/BM, axe WCAG 2.2 AA, mobile viewport
         /  Contract / SDD (15%) \      OpenAPI 3.1, AsyncAPI 2.6, JSON Schema 2020-12, Gherkin BDD
        /   Integration (20%)     \     D1/SQLite atomic TX, HMAC webhook replay, R2 EXIF strip
       /   Property & ML (25%)     \    Hypothesis zero-sum ledger, OCC race tests, Breck 28 tests
      /      Fast Unit (35%)        \   Red-Green-Refactor: FIT scorer, Van Westendorp, CLAHE math
```

### 2. Core Red-Green-Refactor Test Targets (Write Failing Test First!)
1. **Ledger Zero-Sum Property Test:** Generate 10,000 random pledge/match/split/surplus scenarios; assert `SUM(debits) == SUM(credits)` and `donor_overhead_pct == 0.0`.
2. **Concurrent Match Pool Race Test:** Spawn 50 parallel `RM 40` pledges against an `RM 50` `1:1` pool; assert total allocated is **exactly `5000 sen`** and `remaining_sen == 0`.
3. **HMAC Webhook Replay & Skew Test:** Replay identical payload → HTTP `200`, `deduplicated=true`, journal count unchanged; send timestamp `±301s` → HTTP `401`.
4. **Van Westendorp Monotonicity & FIT Score Test:** Assert `too_cheap <= bargain <= expensive <= too_expensive` check, honeypot forces `0`/`REJECT_BOT`, missing `Z01` deducts `45`.
5. **Browser CLAHE & ONNX Fallback Test:** Synthetic dark cat pixel matrix (`mean Y = 28`) raises luminance `≥ 1.6×` with zero outbound `fetch`/`XHR` calls; WebGPU failure degrades gracefully to WASM → pure JS.

### 3. Breck et al. (2017, `P64`) — Full 28-Test ML Production Readiness Rubric
Mapped directly to PawPulse's 4 models (`Long-Wait`, `Pawpularity/CLAHE`, `Donor Return/Uplift`, `Click-Fraud`):

| Pillar | # | Breck Test | PawPulse Verification Rule |
|---|---:|---|---|
| **Data (7)** | 1 | Feature expectations in schema | JSON Schema validates column names, dtypes & ranges (`survey_responses_template.csv` + starter CSVs) |
| | 2 | All features beneficial | Drop-column ablation proves every retained feature improves CV AUC/RMSE |
| | 3 | No feature cost > benefit | Exclude heavy Vision-LLM embeddings if OpenCV + tabular achieves within 1% RMSE |
| | 4 | Privacy controls respected | Zero `optional_contact_email`, raw IP, or GPS EXIF inside ML training frames |
| | 5 | Correlation/sanity checks | Check `AdoptionSpeed` vs `Age`, `PhotoAmt`, `Sterilized` sign consistency |
| | 6 | Code generating features tested | Unit-test luminance/CLAHE/inter-arrival extractors on deterministic fixtures |
| | 7 | No future/leakage features | **GroupKFold by `RescuerID`** prevents rescuer leakage in starter dataset |
| **Model (7)** | 8 | Model specs reviewed/checked | Versioned Model Cards (`P66`) committed before deployment |
| | 9 | Offline metrics beat simple baseline | LightGBM must beat Dummy & Logistic Regression on PR-AUC / Brier / RMSE |
| | 10 | Hyperparameters tuned cleanly | Nested CV or fixed validation split; no test-set peeking |
| | 11 | Model staleness tested | Evaluate temporal degradation (older vs newer cohort slices) |
| | 12 | Simpler model considered first | Default to Logistic Regression if within `0.01` AUC of LightGBM (`P30`) |
| | 13 | Fairness / slice quality tested | Audit error rates by **coat color (black vs light)**, **species (dog vs cat)** & **age** (`P14`, `P15`) |
| | 14 | Calibration verified | Platt/temperature scaling keeps **ECE ≤ 0.05** (`P68`) |
| **Infra (7)** | 15 | Training reproducible | Fixed seeds, pinned lockfile (`uv.lock`), deterministic dataset hash |
| | 16 | Model spec unit tested | ONNX export outputs match Python predictions within `atol=1e-4` |
| | 17 | Full ML pipeline integration test | End-to-end raw input → features → JSON snapshot → PWA render |
| | 18 | Quality gates before serve | CI blocks artifact publish if AUC drops, ECE > 0.05, or size > 2 MB |
| | 19 | Serving/training parity | Shared feature-spec JSON prevents train/serve skew |
| | 20 | Shadow/canary model rollout | Dual-score old + new `model_version` 48h before cutover |
| | 21 | Instant rollback tested | Static CDN keeps previous `model_v{n-1}.json` immutable for 1-click revert |
| **Monitor (7)** | 22 | Upstream dependency alerts | Alert if starter snapshot or D1 export missing >26h |
| | 23 | Data invariant drift in prod | Weekly **PSI** per feature (`PSI >= 0.2` warning) |
| | 24 | Training/serving skew alert | Compare live input percentiles vs training Datasheet stats (`P67`) |
| | 25 | Model age alert | Flag models older than 90 days for human review |
| | 26 | Serving latency/energy alert | Track P95 latency & **ISO/IEC 21031 SCI** budget |
| | 27 | Prediction distribution drift | Monitor `long_wait_risk_prob` mean & `quarantine_rate` spikes (>25% trips circuit breaker) |
| | 28 | Real-world impact monitoring | Track 90-day donor repeat & net verified RM disbursed vs 0.5× Loomis forecast |

---

## Part III — Spec-Driven Development (SDD) Point of View

As formalized by **Piskala (2026, `P69`, `arXiv:2602.00180`)**, AI coding assistants shifted engineering's bottleneck from *writing code* to *verifying correctness against intent*. Under **SDD**, structured machine-readable specifications — **not hand-written code or chat prompts** — are the authoritative living source of truth.

### 1. Four-Phase SDD Workflow in PawPulse
1. **Intent & Evidence Capture:** Tie every requirement to verified literature (`P01`–`P75`) and survey outputs (`01_PRD_end_to_end.md`).
2. **Executable Contract Authoring (`specs/`):** Write contracts *before* implementation:
   - API boundary → [`specs/openapi.yaml`](../specs/openapi.yaml)
   - Event boundary → [`specs/domain_events.asyncapi.yaml`](../specs/domain_events.asyncapi.yaml)
   - Money invariant boundary → [`specs/fundraising_ledger.schema.json`](../specs/fundraising_ledger.schema.json)
   - Behavior boundary → [`specs/acceptance_scenarios.feature`](../specs/acceptance_scenarios.feature)
   - Data & ML governance boundary → Model Cards (`P66`) + Datasheets (`P67`) + `data/survey_questions.json`
3. **Automated Verification Gate (CI):** Every pull request validates contract syntax, runs `build_website_data.py` schema parity assertions, checks generated OpenAPI types match handler tests, and runs Gherkin acceptance tests (human-in-the-loop review on all spec edits).
4. **Regenerable Implementation (Human + AI Assisted):** Both human developers and AI agents generate/refactor code inside Bounded Contexts strictly against the contracts; **if code disagrees with a spec, the PR fails CI until either code is fixed or the spec is deliberately updated and reviewed.**

### 2. Spec-Drift Prevention Checklist
- **Single Source of Truth for Survey Headers:** `scripts/build_website_data.py` already asserts exact column parity across `survey_questions.json`, `survey_responses_template.csv`, Google Sheets Row 1, and `docs/data.js`.
- **Single Source of Truth for Financial Schema:** CI validates every test journal fixture directly against `specs/fundraising_ledger.schema.json` using `jsonschema` Draft 2020-12.
- **No Silent Breaking API Changes:** `oasdiff` (optional CI check) flags removed fields or loosened `amount_sen` constraints on `specs/openapi.yaml`.
