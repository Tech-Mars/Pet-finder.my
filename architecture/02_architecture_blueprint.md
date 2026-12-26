# 02 — Enterprise & Reference Architecture Blueprint

> **Document Version:** 1.0.0 · **License:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)  
> **Companion Visuals:** [`04_high_level_diagrams.md`](04_high_level_diagrams.md) · **Machine-Readable Contracts:** [`../specs/`](../specs/)

---

## 1. Core Architectural Tenets

1. **Static-First & Edge-Native:** Push static HTML/CSS/JS, catalogs, and precomputed daily Long-Wait risk snapshots to global CDNs (`$0` idle compute).
2. **Client-Side ML Offloading First:** Run photo enhancement (Canvas 2D CLAHE) and lightweight scoring (quantized ONNX Runtime Web / pure-JS logistic trees) inside the user's browser — **zero server GPU bill**, **zero image upload privacy leak**, **O(1) server scaling** (`P14`, `P58`, `P61`).
3. **Strict Money & Overhead Separation:** Immutable double-entry ledger in integer Malaysian sen (`amount_sen`); **0%** of donor funds touch operational expenses (`P05`, `P37`).
4. **Trust Through Cryptographic Proof, Not Tragedy:** Verify vet invoices via SHA-256 hashes + clinic registry checks + HITL review (`P10`, `P71`).
5. **Privacy-by-Default (PDPA 2024 Act A1727):** Physical separation between the **PII Vault** and the **Anonymized Public Ledger / ML Store**.
6. **Zero Proprietary Lock-In & Commercial-Safe OSS:** Every dependency, dataset, and model weight must permit commercial & nonprofit redistribution (`MIT`, `Apache 2.0`, `CC0`, `CC BY 4.0`).

---

## 2. C4 Architectural Model (Levels 1–3 Narrative)

### Level 1 — System Context
External actors interacting with **PetFinder.my PawPulse**:
- **Pet Owners** (Web PWA / Mobile Browser — EN & BM)
- **Animal Lovers / Donors** (Web PWA / Shared Social Links)
- **Shelters, Rescuers & TNR Feeders** (Mobile-first Rescuer Studio)
- **Corporate Sponsors & Pet Brands** (Sponsor ESG Dashboard)
- **Partner Veterinary Clinics** (Invoice Verification Portal / Email-PDF Drop)
- **HITL Trust Moderators** (Quarantine & Invoice Review Console)
- **External Systems:** PayNet DuitNow QR / TNG / FPX Acquirer, LHDN Hasil Approval Verification Portal (reference link, no scraping), Email/WhatsApp Opt-In Notification Provider, Offline Kaggle Starter Dataset Archive (read-only training; **never** live `petfinder.my` scraping).

### Level 2 — Containers (Tier 1 Budget Architecture vs Tier 2 Managed Growth)
| Container | Tier 1 (Hackathon & Early Launch, RM 0–25 / 1k MAU) | Tier 2 (Production Scale 10K–100K+ MAU) | Responsibility |
|---|---|---|---|
| **Static Web PWA** | GitHub Pages / Cloudflare Pages | Cloudflare Pages (global edge) | Bilingual EN/BM UI, WCAG 2.2 AA, Service Worker offline queue |
| **Browser ML Engine** | Canvas 2D CLAHE + ONNX Runtime Web (WebGPU/WASM) | Same (lazy-loaded <2 MB quantized model) | Dark-photo brightening + local Pawpularity tips + FIT client telemetry |
| **API & Webhook Edge** | Google Apps Script (Survey) / Cloudflare Workers (App) | Cloudflare Workers or Cloud Run (Singapore `asia-southeast1`) | Idempotent APIs (`openapi.yaml`), HMAC webhooks, rate limiting |
| **Transactional DB** | Google Sheets (Survey) / Cloudflare D1 (SQLite) | Cloud Firestore / PostgreSQL (Singapore region) | Double-entry ledger, campaigns, sponsor pools, transactional outbox |
| **PII Isolation Vault** | Restricted Sheets column / encrypted D1 vault table | Dedicated KMS-encrypted PII store | Emails, opt-in phones, withdrawal tombstones (PDPA A1727) |
| **Object Storage** | Cloudflare R2 (10 GB free, **\$0 egress**) | Cloudflare R2 (zero egress for pet photos & invoices) | Public pet photos (EXIF-stripped) + private hashed vet invoices |
| **Async Event Bus** | Cloudflare Queues / GitHub Actions | Cloudflare Queues / Google Cloud Pub/Sub | Outbox fan-out (`domain_events.asyncapi.yaml`), DLQ retries |
| **Batch ML Pipeline** | GitHub Actions / Kaggle CPU Notebook (nightly) | Cloud Scheduler + CPU batch job (renewable-matched region) | Long-Wait LightGBM, Donor Return LogReg, Isolation Forest, PSI drift check |

### Level 3 — Core Backend Component Decomposition (Clean / Hexagonal Ports & Adapters)
```text
api/handlers (HTTP/Webhook Adapters — validated strictly against specs/openapi.yaml)
   └──► application/use_cases (CreatePledge, SettleWebhook, VerifyVetInvoice, ScoreEngagement, ExecutePdpaErasure)
           ├──► domain/aggregates (CampaignLedger, SponsorMatchPool, VetInvoice, PetPassport, FraudCase)
           ├──► domain/policies (UnitAskingPolicy, SurplusRolloverPolicy, FitScorePolicy, OneToOneMatchPolicy)
           └──► ports/ (LedgerRepository, PaymentRailPort, ObjectStoragePort, EventOutboxPort, PiiVaultPort)
                   └──► adapters/ (D1/Firestore, DuitNow/FPX/SandboxSim, R2, Queues, EncryptedVault)
```
*ML scoring code NEVER imports HTTP handlers or database clients directly — it consumes versioned JSON/Parquet schemas and emits versioned JSON predictions (`P63` Sculley et al., 2015).*

---

## 3. Architecture Decision Records (`ADR-001`–`ADR-010`)

| ADR | Decision | Key Alternatives Rejected | Rationale & Verified Evidence |
|---|---|---|---|
| **`ADR-001`** | **Client-Side Browser ML (ONNX Runtime Web + Canvas CLAHE)** | Server GPU inference (T4/A100), commercial Vision APIs | Eliminates GPU cost (RM 0/1k MAU), protects pet-owner photo privacy, runs sub-30 ms–350 ms via WebGPU/WASM SIMD (`P14`, `P33`, `P58`, `P61`, [ONNX Runtime Web Docs](https://onnxruntime.ai/docs/tutorials/web/)) |
| **`ADR-002`** | **Tiered Serverless-First Architecture (Static + Edge/Apps Script → Managed Cloud Run/Firestore)** | Always-on Kubernetes / EC2 VMs | Fundraising traffic is extremely bursty (viral rescues); scale-to-zero eliminates idle compute cost and ops overhead (`P62` Jonas et al., 2019) |
| **`ADR-003`** | **Immutable Double-Entry Ledger in Integer MYR Sen + Separate Overhead Pool** | Floating-point `balance` column; single pooled bank balance | Eliminates rounding errors, guarantees `SUM(debits) == SUM(credits)`, proves 0% donor overhead mathematically (`P05`, `P37`, [`fundraising_ledger.schema.json`](../specs/fundraising_ledger.schema.json)) |
| **`ADR-004`** | **Direct-to-Vet Clinic Invoice Verification + Pre-Disclosed Surplus Rollover** | Direct cash transfers to personal rescuer accounts | Neutralizes fake rescue links & "selling tragedy" crisis fatigue (`P10` Whitfort et al., 2026) and elevates Malaysian credibility (`P40`) |
| **`ADR-005`** | **Payment Rail Abstraction Prioritizing DuitNow QR, TNG eWallet & FPX** | Credit-card-only Stripe checkout | Malaysia has ~3.0M DuitNow QR touchpoints (`P42`), **0.00%–0.50% CASA MDR** vs 1.0%–2.2% cards; aligns with BNM Interoperable Fund Transfer Framework (June 30, 2028 mandate) |
| **`ADR-006`** | **Classical Tabular ML + Deterministic Bilingual Templates** | Per-click cloud LLM story writers / chatbot wrappers | `P30` proves simple LogReg achieves **0.74 ROC AUC**; `P58` shows generative models cost orders of magnitude more energy/cash; deterministic templates guarantee zero medical hallucinations (`P63`) |
| **`ADR-007`** | **Dual-Layer Anti-Fraud (FIT Rules + Inter-Arrival Isolation Forest + HITL Queue)** | Hostile CAPTCHA walls on every click; blind auto-bans | Captchas exclude genuine users (`P47`); humanoid bots evade static rules (`P35`); timing burst anomaly detection is ultra-cheap (`P36`); HITL prevents automation-bias errors (`P71`, `P72`) |
| **`ADR-008`** | **Zero-Build Accessible Bilingual PWA (EN/BM, WCAG 2.2 AA)** | Heavy SPA frameworks / native-only iOS+Android apps | Lower bandwidth for Malaysian mobile users (<300 KB), zero app-store install friction for viral links, direct maintainability by PetFinder.my (`P37`, `P38`) |
| **`ADR-009`** | **PDPA 2024 PII Isolation Vault & Anonymous `PFM-XXXXXXXX` Withdrawal Codes** | Storing emails inline in survey CSVs, Git, or ML tables | Satisfies **Personal Data Protection (Amendment) Act 2024 (Act A1727)** breach, portability, cross-border TIA & erasure norms while keeping public Kaggle datasets safe (`P11`) |
| **`ADR-010`** | **Commercial-Safe OSS License Gate (MIT + CC BY 4.0 + CI License Audit)** | `CC BY-NC` datasets, AGPL copyleft servers, research-only weights | Strictly required by Kaggle *AI Fur Good* Host FAQ & Winner License rules; prevents accidental disqualification |

---

## 4. STRIDE Threat Model & Defense Matrix

| Threat | Example Attack on PawPulse | Mitigation Control | Verification |
|---|---|---|---|
| **S — Spoofing** | Forged DuitNow payment webhook claiming RM 500 settled | HMAC-SHA256 over raw body + constant-time compare + ±300s timestamp window + acquirer status poll | Unit + replay tests (`openapi.yaml`) |
| **T — Tampering** | Edited vet invoice PDF inflating RM 380 → RM 3,800 | SHA-256 hash stored on ledger + duplicate hash block + direct clinic registry phone/email confirmation (`HITL`) | Invoice state-machine test |
| **R — Repudiation** | Rescuer disputes surplus rollover; donor disputes gift allocation | Append-only journal rows, immutable `posted_at_utc`, pre-disclosed `surplus_rollover_policy` snapshot per pledge | Zero-sum ledger audit job |
| **I — Information Disclosure** | Respondent emails or pet home address leaked in public repo/EXIF | Client-side EXIF GPS strip, QR finder contact relay, PII Vault separation, automated secret/PII CI regex scanner | `sync_sheets_to_repo.py` + CI scan |
| **D — Denial of Service** | Bot flood exhausting sponsor match pool or Workers quota | Edge rate limiting, salted session bucket, atomic `remaining_pool_sen >= 0` DB check, static CDN caching | Load test (1,000 req/s burst) |
| **E — Elevation of Privilege** | Anonymous donor hits `POST /shelters/{id}/invoices` | Strict RBAC JWT claims (`SHELTER_VERIFIED`, `MODERATOR`, `SPONSOR`), deny-by-default handlers, least-privilege IAM | Negative auth integration tests |

---

## 5. Malaysian Legal, Regulatory & Standards Architecture

| Statute / Standard | Scope & Requirement | Architectural Enforcement | Official Source |
|---|---|---|---|
| **Animal Welfare Act 2015 [Act 772]** | Peninsular MY & Labuan; enshrines **Five Freedoms** (s.24), licensing for animal activities/shelters, penalties up to **RM 100,000 / 3 years imprisonment** | Shelter onboarding stores licensing declaration & Five Freedoms attestation; suspends campaigns upon verified DVS enforcement notice | [AGC Act 772](https://lom.agc.gov.my/act-detail.php?a=YWN0PTc3MiZsYW5nPUJNfGVmOTJjOTQ4OTk3ZDRjMmRlNDI5MDM1N2IyZmE4ZDM0MDcyYmU5YWFiNmY5YmJmMmEwZTNhMTdjYzJiOGExMDM=) · [WAP Malaysia](https://api.worldanimalprotection.org/country/malaysia) |
| **PDPA (Amendment) Act 2024 [Act A1727]** | Fully phased in through June 2025: **mandatory Data Protection Officer (DPO)** for qualifying controllers, **mandatory data breach notification** (Commissioner + subjects), **data portability**, **biometric = sensitive data**, **cross-border Transfer Impact Assessments (TIAs)** | PII Vault in Singapore/Malaysia region, `DELETE /v1/privacy/withdrawal/{code}`, JSON export portability, zero biometric data stored, 72-hr breach runbook | [DataGuidance PDPA 2024](https://www.dataguidance.com/opinion/malaysia-personal-data-protection-amendment-act) · [Mayer Brown Guide](https://www.mayerbrown.com/en/insights/publications/2025/07/from-legislative-reform-to-practical-guidance-key-amendments-to-malaysias-pdpa-and-the-launch-of-cross-border-transfer-guidelines) |
| **LHDN Income Tax Act 1967, s.44(6)** | Only **LHDN-approved** institutions issue tax-deductible receipts (**cash only**, **not** in-kind goods; capped at **10% of aggregate income** for individuals & companies); NGO registration alone is NOT automatic approval | Separate `LHDN_44_6_SHELTER` flag linking to LHDN's official Donation Approval Check portal; clear disclaimer on every non-44(6) campaign | [LHDN Approval Portal](https://www.hasil.gov.my/en/institusi-organisasi-tabung/semakan-kelulusan-derma/) · [LHDN s.44(6)](https://www.hasil.gov.my/en/institusi-organisasi-tabung/) |
| **BNM / PayNet DuitNow QR & Interoperable Framework** | ~3.0M DuitNow QR touchpoints (end-2025); interoperable shared QR required by **June 30, 2028**; CASA MDR 0.00%–0.50% (varies by acquirer) | Gateway port (`ADR-005`) emits standard dynamic DuitNow QR payloads & handles acquirer MDR variance cleanly | [BNM AR2025](https://www.bnm.gov.my/publications/annual-report/annual-report-2025/our-roles/promoting-safe-efficient-payment-remittance-services/) · [Maybank 2027 QR Notice](https://www.maybank2u.com.my/maybank2u/malaysia/en/articles/investments/business/the-new-qr-payment-fee-in-2027.page) |
| **ISO/IEC 21031:2024 SCI (+ Dec 2025 SCI for AI)** | Carbon-intensity efficiency rate `SCI = ((E × I) + M) / R` per functional unit | Tracked per completed donation flow & nightly batch scoring job (emitted via `region_carbon_gco2e` in `domain_events.asyncapi.yaml`) | [GSF SCI Standard](https://greensoftware.foundation/standards/sci/) · [SCI for AI](https://greensoftware.foundation/standards/sci-ai/) |
