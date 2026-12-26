# 04 — High-Level & System Architecture Diagrams (8 Mermaid Blueprints)

> **Document Version:** 1.0.0 · **License:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)  
> All diagrams render natively in GitHub, VS Code, Notion, and Markdown viewers using standard Mermaid syntax.

---

## 1. System Context & Multi-Stakeholder Value Flow

```mermaid
flowchart TD
    PO["Pet Owners (MY/SEA): Free 3-in-1 Utility + PWYW"]
    DN["Animal Lovers & Donors: Micro-Gifts & Care Streaks"]
    SH["Shelters, Rescuers & TNR Feeders (<=15 min/wk)"]
    SP["Corporate Sponsors & Pet Brands (1:1 Match + Overhead)"]
    VC["Partner Vet Clinics (Invoice Proof & Direct Payout)"]
    MOD["HITL Trust Moderators (Anti-Fraud & Invoice QA)"]

    PP["PetFinder.my PawPulse Platform (Digital Fundraising Ecosystem)"]

    PAY["PayNet DuitNow QR / TNG eWallet / FPX"]
    LHDN["LHDN s.44(6) Approval Lookup (Reference Link)"]
    NOTIF["Email / Opt-In WhatsApp Thank-You Service"]
    DS["Kaggle Starter Archive (Offline Training Only — No Scraping)"]

    PO -->|"QR Tag, Vaccine Log & PWYW Photo Split"| PP
    DN -->|"Unit-Ask RM 5-20 Gifts & Verified Care Logs"| PP
    SH -->|"2-Tap Weekly Photo & Vet Invoice Upload"| PP
    SP -->|"1:1 Match Pool + 100% Ops Overhead Cover"| PP
    PP -->|"ESG / One Health CNVR Audit Dashboard"| SP
    PP -->|"Direct-to-Vet Settlement (Zero Personal Transfer)"| VC
    VC -->|"SHA-256 Confirmed Clinic Receipt"| PP
    MOD -->|"Review Quarantined Fraud & Ambiguous Invoices"| PP

    PP <-->|"Dynamic QR & HMAC Webhooks"| PAY
    PP -.->|"Verify Tax-Exempt Ref (Read Link)"| LHDN
    PP -->|"24h Photo Thank-You & Vaccine Reminders"| NOTIF
    DS -.->|"Batch Offline Model Training"| PP
```

---

## 2. C4 Container & Edge / Browser-ML Deployment Architecture

```mermaid
flowchart LR
    subgraph CLIENT["User Browser / Mobile PWA (<300 KB Initial Payload)"]
        UI["Bilingual EN/BM Accessible UI (WCAG 2.2 AA)"]
        CLAHE["Canvas 2D CLAHE Dark-Photo Enhancer ($0 GPU)"]
        ORT["ONNX Runtime Web (WebGPU -> WASM -> JS Fallback)"]
        IDB["IndexedDB / localStorage (Offline Queue & Health Vault)"]
    end

    subgraph EDGE["Serverless Edge Layer (Tier 1: RM 0-25 / 1k MAU)"]
        CDN["Cloudflare / GitHub Pages CDN (Static + Snapshots)"]
        API["API & Webhook Worker (OpenAPI 3.1 + Rate Limit)"]
        Q["Queue + DLQ (AsyncAPI 2.6 Outbox Fan-Out)"]
        R2["R2 Object Storage ($0 Egress, EXIF-Stripped Photos)"]
    end

    subgraph DATA["Isolated Data & Privacy Boundary (SG/MY Region)"]
        DB["D1 SQLite / Firestore (Double-Entry Ledger + Outbox)"]
        PII["Encrypted PII Vault (PDPA Act A1727 Isolated)"]
    end

    subgraph BATCH["Nightly Low-Carbon CPU Batch"]
        ML["LightGBM Long-Wait + LogReg Retention + Isolation Forest"]
        RECON["Ledger Zero-Sum & Acquirer Reconciliation Cron"]
    end

    UI --> CLAHE
    UI --> ORT
    UI --> IDB
    UI -->|"HTTPS Static Fetch"| CDN
    UI -->|"Idempotent REST / JSON"| API
    API --> DB
    API --> PII
    API --> R2
    API --> Q
    Q -->|"Events & 24h Thank-You"| API
    ML -->|"Precomputed Daily JSON Snapshot"| CDN
    DB -.->|"Anonymized Snapshot Only"| ML
    RECON --> DB
```

---

## 3. End-to-End Donation, 1:1 Sponsor Match & Direct-to-Vet Settlement

```mermaid
sequenceDiagram
    autonumber
    actor Donor as "Animal Lover (MY)"
    participant PWA as "PawPulse PWA"
    participant API as "Edge API & Webhook"
    participant DB as "Ledger DB (Atomic TX)"
    participant PAY as "DuitNow QR Acquirer"
    participant VET as "Partner Vet Clinic"
    participant PUB as "Public Proof Ledger"

    Donor->>PWA: Select 1 named pet (<25 km) & 3 meals (RM 15 default)
    PWA->>API: POST /v1/pledges (Idempotency-Key UUID, request_1to1_match=true)
    API->>DB: Save PENDING_PAYMENT pledge + withdrawal_code
    API-->>PWA: Return dynamic DuitNow QR payload + RM 15 + 1:1 Match preview
    Donor->>PAY: Scan & approve RM 15.00 via bank app (0.00%-0.50% CASA MDR)
    PAY->>API: POST /v1/webhooks/payments/duitnow_qr (HMAC-SHA256 + timestamp)
    API->>API: Verify HMAC signature & ±300s replay window
    API->>DB: Atomic TX — reserve 1:1 pool (OCC), post balanced sen journal, write outbox
    DB-->>API: Committed JRN-ID (total_debits_sen == total_credits_sen)
    API-->>PAY: HTTP 200 SETTLED (or IGNORED_DUPLICATE on replay)
    Note over API,Donor: Outbox triggers <24h EN/BM Photo Thank-You Card
    API->>DB: Verified vet invoice INV-2026-088 cleared (RM 380 vs RM 450 raised)
    API->>VET: Disburse RM 380.00 directly to clinic account
    API->>DB: Move RM 70.00 surplus to 2020_SURPLUS_ROLLOVER_RESERVE
    API->>PUB: Publish anonymized journal + invoice SHA-256 hash (0% donor overhead)
```

---

## 4. DDD Bounded Context Map & Anti-Corruption Layers

```mermaid
flowchart LR
    CORE1["Verified Care & Escrow (Core Subdomain)"]
    CORE2["Sponsor Matching & Overhead Pool (Core Subdomain)"]
    CORE3["ML Intelligence & Ranking (Core Subdomain)"]
    SUP1["Rescue & Adoption Catalog (Supporting)"]
    SUP2["Pet Owner 3-in-1 Utility (Supporting)"]
    SUP3["Trust & Anti-Fraud Quarantine (Supporting)"]
    GEN1["Compliance, Tax & PDPA Vault (Generic)"]
    EXT_PAY["External: PayNet DuitNow / TNG / FPX"]
    EXT_LHDN["External: LHDN s.44(6) Status"]

    SUP1 -->|"Published Language: PetProfile"| CORE1
    SUP1 -->|"Batch Features"| CORE3
    CORE3 -->|"Calibrated Risk Scores (OHS)"| SUP1
    CORE3 -->|"Uplift Targeting"| CORE2
    CORE2 -->|"1:1 Match & Overhead Subsidy"| CORE1
    SUP2 -->|"PWYW Split Pledge"| CORE1
    SUP3 -->|"FIT Approval / Quarantine Gate"| CORE2
    SUP3 -->|"Invoice Fraud Flag"| CORE1
    GEN1 -->|"Tax-Deductible Flag & Erasure Events"| CORE1
    GEN1 -->|"PII Tombstone"| SUP2
    EXT_PAY -->|"Anti-Corruption Layer (ACL)"| CORE1
    EXT_LHDN -.->|"Conformist Link"| GEN1
```

---

## 5. Event-Driven Automation & HITL Anti-Fraud Quarantine Pipeline

```mermaid
flowchart TD
    EV["Incoming Event (Care Log / Mini-Game / Survey / Vet Invoice)"]
    EDGE["Tier 1: Edge Rate Limit & Schema Check (Deterministic)"]
    FIT["Tier 2: FIT Score + Inter-Arrival Isolation Forest"]
    GATE{"Decision Band?"}
    AUTO_OK["AUTO_APPROVED: Emit Unlock / Move to Next Step"]
    HITL["QUARANTINED_HITL: Show Evidence, Reason Codes & Confidence"]
    REJECT["REJECTED_BOT: sponsor_unlock_sen = 0, Log Hash"]
    AUDIT["5% Random Blind Audit Sample (Anti-Automation-Bias, P72)"]
    MOD["Human Moderator Verdict (SLA <= 24h)"]
    RETRAIN["Active Learning Label Store (Weekly Drift Check, P71)"]

    EV --> EDGE
    EDGE -->|"429 / Invalid"| REJECT
    EDGE -->|"Pass"| FIT
    FIT --> GATE
    GATE -->|"Score >= 70 & Low Anomaly"| AUTO_OK
    GATE -->|"Score 40-69 or Ambiguous OCR"| HITL
    GATE -->|"Honeypot or Score < 40"| REJECT
    AUTO_OK -.->|"5% Sample"| AUDIT
    AUDIT --> HITL
    HITL --> MOD
    MOD -->|"Approve"| AUTO_OK
    MOD -->|"Confirm Fraud"| REJECT
    MOD -->|"Feedback Label"| RETRAIN
```

---

## 6. Core Financial Ledger, Campaign & Verification ERD

```mermaid
erDiagram
    SHELTERS ||--o{ ANIMALS : "houses"
    SHELTERS ||--o{ CAMPAIGNS : "runs"
    ANIMALS ||--o{ CAMPAIGNS : "featured_in"
    CAMPAIGNS ||--o{ PLEDGES : "receives"
    CAMPAIGNS ||--o{ VET_INVOICES : "evidenced_by"
    CAMPAIGNS ||--o{ LEDGER_JOURNALS : "accounted_by"
    LEDGER_JOURNALS ||--|{ LEDGER_ENTRIES : "contains_balanced_lines"
    SPONSOR_POOLS ||--o{ PLEDGES : "matches_1to1"
    ENGAGEMENT_EVENTS ||--o| FRAUD_CASES : "escalates_to"
    VET_INVOICES ||--o| FRAUD_CASES : "escalates_to"

    SHELTERS {
        string shelter_id PK
        string tier
        string lhdn_ref
        string state
        string verified_status
    }
    CAMPAIGNS {
        string campaign_id PK
        string shelter_id FK
        int goal_sen
        int raised_sen
        string surplus_rollover_policy
        string zone_code
    }
    PLEDGES {
        string pledge_id PK
        string idempotency_key UK
        string campaign_id FK
        int donor_amount_sen
        int matched_amount_sen
        string payment_rail
        string withdrawal_code UK
    }
    LEDGER_JOURNALS {
        string journal_id PK
        string idempotency_key UK
        int total_debits_sen
        int total_credits_sen
        string overhead_funding_source
        string evidence_sha256
    }
    LEDGER_ENTRIES {
        string journal_id PK,FK
        int line_no PK
        string entry_type
        string account_code
        string fund_bucket
        int amount_sen
    }
    VET_INVOICES {
        string invoice_id PK
        string campaign_id FK
        string sha256_hex UK
        int amount_sen
        string state
    }
    SPONSOR_POOLS {
        string pool_id PK
        string purpose
        int remaining_sen
        int version
    }
```

---

## 7. Vet Invoice Verification & Disbursement State Machine

```mermaid
stateDiagram-v2
    [*] --> UPLOADED: Rescuer/Clinic uploads PDF or Photo
    UPLOADED --> AUTO_CHECKING: Strip EXIF GPS + compute SHA-256
    AUTO_CHECKING --> REJECTED: Duplicate SHA-256 or Invoice Number
    AUTO_CHECKING --> HITL_REVIEW: OCR mismatch or amount > RM 500
    AUTO_CHECKING --> VERIFIED: Trusted Clinic + Exact Match (<= RM 500)
    HITL_REVIEW --> VERIFIED: Moderator confirms clinic & evidence
    HITL_REVIEW --> REJECTED: Unverified clinic or altered document
    VERIFIED --> DISBURSED: Direct payout to Clinic + Surplus Rollover Journal
    DISBURSED --> [*]: Public Proof Hash Published
    REJECTED --> [*]: Audit Log Retained + Appeal Path
```

---

## 8. One Health, Nature & Sustainability Virtuous Loop

```mermaid
flowchart TD
    GIFT["Micro-Gifts + 1:1 Sponsor Pools + PWYW Photo Studio"]
    CNVR["Zoned CNVR Rings (Spay/Neuter + Rabies Vaccination, P56)"]
    VAULT["Pet Owner Vaccine Vault + QR Collar Tag (P11, P54)"]
    GREEN["Green AI / Static + Browser ML (ISO SCI <= 0.02 gCO2e, P58)"]
    WILD["Lower Stray Predation & Disturbance on Wildlife (P49-P51)"]
    HEALTH["Reduced Bite/Rabies Risk & Lower Public-Health Cost (P22, P54)"]
    TRUST["98%+ Margin + 100% Proof Ledger -> Higher Donor Trust (P37)"]

    GIFT -->|"RM 80-150 Sterilization Units"| CNVR
    GIFT -->|"Free Preventive Tools"| VAULT
    GREEN -->|"Saves 85%-99% Ops Cost vs LLM"| TRUST
    CNVR --> WILD
    CNVR --> HEALTH
    VAULT --> HEALTH
    VAULT --> WILD
    HEALTH -->|"ESG BCR 1.90 ROI Story (P22)"| TRUST
    WILD -->|"Biodiversity Coexistence Story"| TRUST
    TRUST -->|"35%+ Repeat Giving & Corporate CSR"| GIFT
```
