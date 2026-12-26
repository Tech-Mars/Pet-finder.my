# 01 — End-to-End Product Requirements Document (PRD): PetFinder.my PawPulse

> **Document Version:** 1.0.0 · **Date:** December 25, 2026 · **Status:** Spec-Frozen Draft for Phase 1 Hackathon Build  
> **License:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · **Companion Contracts:** [`../specs/openapi.yaml`](../specs/openapi.yaml), [`../specs/acceptance_scenarios.feature`](../specs/acceptance_scenarios.feature)

---

## 1. Executive Summary & Vision

**Vision:** *Turn everyday Malaysian pet love, verified shelter transparency, and ultra-low-cost edge AI into predictable, scam-proof funding that saves strays, stabilizes urban ecosystems, and protects rescuers from burnout.*

**PetFinder.my PawPulse** is a purely digital, bilingual (**English / Bahasa Melayu**), zero-overhead fundraising ecosystem designed for the **PetFinder.my — AI Fur Good** Kaggle Research Hackathon (\$50,000 USD, deadline February 28, 2027). Instead of relying on passive *"Donate Now"* buttons or costly per-click cloud LLM wrappers, PawPulse connects four stakeholders in a self-reinforcing flywheel:

1. **Pet Owners** adopt a free 3-in-1 utility (**Lost-Pet QR Tag**, **Digital Vaccination/Rabies Health Vault**, and **Client-Side Dark-Photo Studio**), unlocking Pay-What-You-Want (PWYW) revenue and daily care streaks (`P04`, `P11`, `P14`, `P54`).
2. **Animal Lovers & Donors** fund **one named, long-waiting animal** using **unit asking** (e.g., RM 5 = 1 day of meals), **1:1 corporate matching**, **"Closer" progress bars**, and **zero-overhead public proof ledgers** (`P03`, `P05`–`P09`, `P30`, `P37`).
3. **Shelters, Independent Rescuers & TNR Feeders** submit clinic invoices for **direct-to-vet disbursement** and post **1 phone photo/week in ≤60 seconds**, keeping total admin burden **≤10–15 min/week** (`P10`, `P20`, `P21`, `P75`).
4. **Corporate Sponsors & Vet Clinics** fund **1:1 matching pools** and **100% of platform overhead**, receiving anti-bot verified **ESG / One Health CNVR impact dashboards** and optional LHDN Subsection 44(6) receipts where approved (`P03`, `P05`, `P22`, `P35`, `P36`, `P56`).

### Dual-Win Competition Strategy (\$50,000 USD)
| Award Target | Prize | How PawPulse Wins |
|---|---:|---|
| **Main Track (1st–3rd)** | \$20K / \$10K / \$5K | Balances 30% DS/ML, 30% Impact/Viability, 20% UX, 10% Cost/Margin & 10% Writeup/Video with primary survey validation |
| **Budget Deployment Award** | \$5,000 | Tier 1 architecture runs browser Canvas CLAHE + quantized ONNX / classical ML + serverless free tiers (**RM 0–RM 25 per 1,000 MAU**) |
| **Premium Feature Award** | \$5,000 | 3-in-1 Pet Owner Utility + PWYW Dark-Photo Studio backed by Van Westendorp PSM + 0.5× Loomis calibration |
| **Community Engagement Award** *(secondary wedge)* | \$5,000 | Streak-unlocked 1:1 sponsor micro-grants protected by FIT + Isolation Forest click-fraud quarantine |

---

## 2. Problem Statement (Evidence-Grounded)

| Problem | Empirical Evidence | Impact on Animals & Ecosystem |
|---|---|---|
| **Massive Stray Crisis in Malaysia** | Est. **6M stray dogs & 5M stray cats** vs 402.5k owned dogs & 795k owned cats; 70.3% cite low awareness, 43.0% cite funding gaps (`P11`, *N*=704) | Culling pressure, untreated disease, urban biodiversity loss (`P49`, `P50`) |
| **Trust Collapse & Rescue Scams** | **13/22 shelters** condemn *"selling tragedy"*; SMACC logged **1,022 fake links in 6 weeks**; **832 scams in 3M posts** (`P10`). Trust is #1 Malaysian donor driver (β=0.461, `P37`) | Real shelters lose funding while crisis posts crowd out daily care |
| **Severe Donor Attrition** | **74% of first-time donors never return** (`P30`, 1.5M donors) | Shelters depend on exhausting viral emergencies instead of steady monthly income |
| **Overlooked Long-Wait Animals** | Cats <1 click/day wait **23.14 days vs 9.13** (`P13`); poorly lit dark photos hide facial emotions (`P14`, *N*=1,004) | Black/senior/mixed-breed animals stay longest and cost the most per stay |
| **Rescuer & Vet Burnout** | Compassion fatigue, secondary traumatic stress & moral conflict (`P21`; `P75`, *n*=152) | Heavy software admin causes shelters to abandon tools within weeks |
| **Pet Loss Pain Points in Malaysia** | Disease (**33.5%**), lost & unfound (**26.3%**), accidents (**20.3%**) (`P11`); 19.5% rabies PEV non-compliance (`P54`, *n*=507) | High preventable grief (`P73`) and One Health zoonosis risk (Sarawak rabies) |
| **High-Cost, High-Carbon AI Wrappers** | Generative models consume orders of magnitude more energy per 1,000 inferences than task-specific ML (`P58`, 88 models) | Cloud LLM bills eat **40%–88%** of shelter fundraising margins! |

---

## 3. Product Goals, Non-Goals & Success Metrics

### Goals
1. **Maximize Net Ringgit Reaching Animals:** Keep platform + inference overhead **≤1.5% of gross funds raised** (funded by sponsor overhead pools so public donors see **0% deducted**, `P05`).
2. **Prove Demand & Pricing Before Scaling:** Validate WTP, trust drivers, and time budgets using ≥230 FIT-valid primary survey responses (`P43`, `P44`, `P47`) before locking Phase 2 pricing.
3. **Zero Unverified Money Flows:** Route non-LHDN-44(6) medical funds directly to registered veterinary clinics against SHA-256 hashed invoices (`P10`).
4. **Zero-Burnout Rescuer Fit:** Cap weekly required rescuer interaction at **≤15 minutes/week**.
5. **Sustainable Green AI & One Health Impact:** Keep initial web bundle <300 KB, server GPU calls at **0**, and frame sterilization/rabies milestones around measurable municipal CNVR coverage (`P56`).

### Explicit Non-Goals (Out of Scope)
- **Physical merchandise, e-commerce, warehousing, or shipping** (strictly banned by Kaggle competition rules).
- **Scraping live `petfinder.my` listings** (banned by Rule B(6); uses only provided starter datasets + original/consented data).
- **Veterinary medical diagnosis or prescription AI** (health vault stores reminders & records only; always defers clinical advice to licensed vets).
- **Replacing LHDN approval checks** (platform displays tax-deductibility *only* when an NGO supplies verifiable LHDN Subsection 44(6) reference numbers).

### KPI & Guardrail Matrix

| Metric Type | Metric | Baseline / Planning Benchmark | Phase 1 MVP Target | Phase 2 MY Production Target |
|---|---|---|---|---|
| **North Star** | Net Verified Funds Disbursed to Animals / 1,000 MAU / mo *(0.5× Loomis-calibrated)* | RM 0 (passive button) | **RM 2,400+** simulated/calibrated | **RM 3,500–RM 6,000** live |
| **Efficiency** | Hosting + ML Inference Cost / 1,000 MAU / mo | RM 900–4,500 (naive LLM) | **≤ RM 25** (Tier 1 static/edge) | **≤ RM 40** (Tier 1–1.5) |
| **Net Margin** | % of Gross Public Donation Reaching Animal Care | ~85%–92% (3–12% fees, `P39`) | **98.5%+** (sponsor overhead + DuitNow) | **98.0%+** sustained |
| **Trust** | % of Disbursed Campaigns With Hashed Vet/LHDN Proof | ~10%–20% (social media) | **100%** | **100%** |
| **Retention** | 90-Day Donor Repeat Rate | 26% (74% attrition, `P30`) | Simulated uplift via LogReg | **≥ 35%** |
| **Rescuer UX** | Median Weekly Admin Time per Shelter | 3–6+ hrs/wk manual posts | **≤ 60 sec/update** (<15 min/wk) | **≤ 12 min/wk** |
| **ML Rigor** | Long-Wait Risk Calibration (ECE) & Donor Return ROC AUC | Random / 0.50 | **ECE ≤ 0.05**; **AUC ≥ 0.72** (`P30`) | Monitored weekly (`PSI < 0.2`) |
| **Safety Guardrail** | Bot/Abuse Payout Leakage Rate | 43%–45% raw web (`P47`) | **< 2%** leaked to sponsor pool | **< 1%** leaked |
| **Sustainability** | Software Carbon Intensity (ISO/IEC 21031 SCI) | ~1.35+ Wh/image GenAI (`P58`) | **≤ 0.02 gCO2e / donation flow** | Published quarterly |

---

## 4. Target Personas & End-to-End User Journeys

| Persona | Core Need | Fear / Friction | Primary PawPulse Journey |
|---|---|---|---|
| **Amina (31, Pet Owner, Petaling Jaya)** — 2 indoor cats | Track vaccinations, protect against lost-pet panic, share cute photos | Expensive app subscriptions; dark photos of her black cat look blurry; data privacy | Prints free **QR Collar Tag** → logs vaccine dates → brightens black-cat photo in browser → chooses **PWYW RM 10** (60% goes to local long-wait cat Kopi) → gets instant thank-you card |
| **Raj (26, Animal Lover / Micro-Donor, Penang)** — Student/junior dev | Give small amounts (RM 5–RM 20) safely via DuitNow QR | Distrusts tragic Facebook/WhatsApp bank transfers; hates feeling overwhelmed | Opens spotlight for **1 named local dog** (<25 km) → selects **3 meals (RM 15)** default → sees **1:1 sponsor match = RM 30 impact** + **"82% Closer!"** bar → pays via DuitNow QR → receives <24h photo update & ledger hash |
| **Kak Lina (44, Independent Rescuer / TNR Feeder, Shah Alam)** — 24 rescues | Steady food & sterilization funding without burning out | Spending nights begging online; accusations of scamming; zero LHDN 44(6) status | Links clinic registration → uploads vet quote/invoice → receives direct-to-vet payout + auto-rolled surplus → taps Sunday reminder (45 sec) to upload 1 phone photo + 1 quirk chip |
| **Daniel (39, CSR Lead, Pet-Food Brand, KL)** — RM 5,000/mo budget | Brand-safe, fraud-audited ESG / One Health impact metrics | Bot-farmed clicks; graphic injury posts hurting brand; opaque NGO spending | Funds **1:1 Matching Pool + Overhead Cover** → downloads anti-fraud audit log (0% leaked to bots) & spatial **CNVR Ring** coverage report for annual ESG filing |

---

## 5. Prioritized Functional Requirements (`FR-001`–`FR-038`)

*Priority: **P0** = Feb 28 2027 Kaggle MVP · **P1** = Phase 2 MY Production · **P2** = Phase 3 SEA Scale.*

### Epic 1 — Verified Care Vault, Clinic-Direct Escrow & Public Proof Ledger (`P10`, `P37`, `P40`)
| ID | Pri | Requirement | Acceptance Criteria / Reference |
|---|---|---|---|
| `FR-001` | P0 | Shelter onboarding distinguishes 4 tiers: LHDN s.44(6) NGO, Registered Shelter, Independent Rescuer, TNR Feeder | Tier badge displays verification level clearly; non-44(6) tiers cannot claim tax deductibility |
| `FR-002` | P0 | Vet clinic invoice upload computes SHA-256 hash & strips EXIF GPS before storage | Hash published on public proof ledger; raw GPS never exposed (`specs/openapi.yaml`) |
| `FR-003` | P0 | Direct-to-vet clinic disbursement flow routes verified invoices to `5010_DISBURSEMENT_VET_CLINIC_DIRECT` | Zero transfers to unverified personal bank accounts for medical pleas (`P10`) |
| `FR-004` | P0 | Mandatory pre-disclosed `surplus_rollover_policy` on every campaign (`SAME_SHELTER`, `NEXT_LONG_WAIT_PET`, `MUNICIPAL_CNVR_POOL`, `PRO_RATA_REFUND`) | Excess funds auto-move to `2020_SURPLUS_ROLLOVER_RESERVE` with journal record |
| `FR-005` | P0 | Immutable public anonymized double-entry proof ledger per campaign | `total_debits_sen == total_credits_sen`; zero donor/respondent PII |
| `FR-006` | P0 | Explicit **0% donor overhead** badge backed by separate `2040_SPONSOR_OVERHEAD_POOL` account | Donor receipts break down Animal Care (100%) vs Sponsor Overhead Subsidy (`P05`) |
| `FR-007` | P1 | Automated OCR + duplicate invoice-number / SHA-256 collision check | Duplicate hashes auto-reject with audit log; ambiguous OCR routes to HITL (`P71`) |
| `FR-008` | P1 | LHDN Subsection 44(6) official cash-only receipt generator (links to Hasil approval lookup) | Rejects in-kind goods from tax-receipt flow; enforces 10% aggregate-income disclaimer |

### Epic 2 — Pet Owner 3-in-1 Utility & PWYW Dark-Photo Studio (`P04`, `P11`, `P14`, `P28`, `P73`)
| ID | Pri | Requirement | Acceptance Criteria / Reference |
|---|---|---|---|
| `FR-009` | P0 | **Client-Side Dark-Photo Brightener (Canvas 2D CLAHE)** improving facial visibility for black/dark pets | Executes 100% locally in browser; **0 bytes** uploaded to paid cloud GPU (`P14`, `P58`) |
| `FR-010` | P0 | **Pay-What-You-Want (PWYW)** checkout on Photo Studio share cards (RM 0–RM 30, default 60% charity split) | Accepts RM 0 gracefully without guilt-tripping; prints named pet impact receipt (`P04`) |
| `FR-011` | P0 | **Digital Pet Health & Rabies Vaccination Vault** (local-first IndexedDB + optional encrypted sync) | Bilingual EN/BM reminders targeting Malaysia's 33.5% disease loss & rabies PEV gap (`P11`, `P54`) |
| `FR-012` | P0 | **Instant Printable Lost-Pet Collar QR Tag** (PDF/PNG generated client-side, zero shipping!) | Scanning QR shows privacy-safe finder contact relay (no home address exposed); targets 26.3% lost-pet cause (`P11`) |
| `FR-013` | P1 | Optional **Ethical Care / Bereavement Mode** (1-tap mute notifications + memorial gift option) | Honors grief duality documented in `P73` (Brooks et al., 2018) |
| `FR-014` | P2 | Optional **Dietary Ecological Paw Print (EPP)** badge estimating lower-impact pet food choices | Grounded in `P52` (Okin 2017) & `P53` (Martens 2019); informational only |

### Epic 3 — Long-Wait Risk Ranking, Single-Pet Unit Asking & Closer Mechanics (`P06`–`P09`, `P13`, `P30`)
| ID | Pri | Requirement | Acceptance Criteria / Reference |
|---|---|---|---|
| `FR-015` | P0 | Daily batch **Long-Wait Risk Scorer** predicting `P(AdoptionSpeed == 4 | >100 days)` | Classical LightGBM / LogReg; **ECE ≤ 0.05** (`P68`); fairness slice audit by coat color/species (`P14`, `P15`) |
| `FR-016` | P0 | **Single-Pet Spotlight UI** (one named animal at a time — never overwhelming 50-pet walls) | Counters compassion fade (`P07`, `P08`) and choice overload (`P74`) |
| `FR-017` | P0 | **Unit Asking Checkout** (`1`, `3`, or `7` meals/vaccine units, max 3 preset options + 1 default) | Anchors cost tangibly (e.g., RM 5 = 1 day meal) per `P09` (*N*=7,996) & `P74` |
| `FR-018` | P0 | **<25 km Local Priority Matching** by Malaysian state/district | Surfaces nearby rescues first to drive retention (`P30`, `P32`) |
| `FR-019` | P0 | **"Closer" Progress Indicator** flagging campaigns at 75%–99% funded | Highlights finishing-touch impact (Althoff & Leskovec 2015 U-shape `P30`) |
| `FR-020` | P0 | **Automated <24h Photo Thank-You Card** in donor's language (EN/BM) | Dispatched via `thank_you_24h.dispatched.v1` with `latency_minutes <= 1440` (`P30`) |
| `FR-021` | P1 | **Calibrated Donor Return & Uplift Ranker** routing 1:1 match budget to persuadable undecided donors | Beat random/propensity baselines in offline uplift simulation (`P30`, `P34`) |
| `FR-022` | P1 | **Distilled Browser Pawpularity Hints** (composition tips: eyes visible, lighting, uncluttered background) | Quantized ONNX/JSON model (<2 MB) trained on starter Pawpularity metadata (`P33`) |

### Epic 4 — 1:1 Sponsor Matching, Overhead-Free Pool & Anti-Fraud Shield (`P03`, `P05`, `P34`–`P36`, `P47`)
| ID | Pri | Requirement | Acceptance Criteria / Reference |
|---|---|---|---|
| `FR-023` | P0 | **Atomic 1:1 Corporate Matching Pool** (strictly `1:1`; partial match cap on pool exhaustion) | Zero overdraws under concurrency; no wasted `2:1`/`3:1` multipliers (`P03`) |
| `FR-024` | P0 | **Separate Sponsor Overhead Pool** covering cloud/gateway fees transparently | Public campaigns report `donor_overhead_pct == 0.0` (`P05`) |
| `FR-025` | P0 | **Low-Friction FIT Anti-Bot Gate** (honeypot, elapsed ms, attention/monotonic checks) | Zero hostile CAPTCHA walls blocking legitimate humans (`P47`) |
| `FR-026` | P0 | **Inter-Arrival Timing + Isolation Forest Anomaly Scorer** for gamified sponsor unlocks | Bursts (e.g., 12 events / 800 ms) return `QUARANTINED_HITL` with `sponsor_unlock_sen == 0` (`P35`, `P36`) |
| `FR-027` | P0 | **HITL Moderator Quarantine Queue** displaying plain-language reason codes + raw evidence | Anti-automation-bias UX + 5% blind audit sample (`P71`, `P72`) |
| `FR-028` | P0 | **Malaysian Payment Rail Abstraction**: DuitNow QR (primary), Touch 'n Go eWallet, FPX, Card (fallback) | Dynamic QR / HMAC webhook verification; sandbox simulator for Kaggle judges (`P42`) |
| `FR-029` | P1 | **Sponsor Brand-Safety Filter** blocking graphic injury imagery from sponsored matching slots | Aligns with Track D brand safety & non-tragedy norm (`P10`) |
| `FR-030` | P1 | **Sponsor ESG / One Health Audit Dashboard** (CSV/PDF export, bot-blocked count, CNVR zones) | Supports corporate CSR reporting (`P22`, `P56`) |

### Epic 5 — Zero-Burnout Rescuer Studio & One Health CNVR Milestones (`P20`, `P21`, `P56`, `P75`)
| ID | Pri | Requirement | Acceptance Criteria / Reference |
|---|---|---|---|
| `FR-031` | P0 | **2-Tap Weekly Photo Update Flow** (upload 1 phone photo + tap 1 personality quirk chip) | Completed in **<60 seconds**; auto-builds bilingual donor update (`P19`, `P21`, `P75`) |
| `FR-032` | P0 | **Pre-Built Non-Tragic Copy Templates** (1st-person warm vs 3rd-person factual; EN + BM) | Zero hallucinated medical claims; zero cloud LLM API cost (`P10`, `P16`, `P58`) |
| `FR-033` | P0 | **Municipal CNVR / Rabies Vaccination Zone Micro-Goals** (e.g., RM 80–150 spay/neuter unit) | Tracks neighborhood buffer-zone sterilization milestones (`P20`, `P54`, `P56`) |
| `FR-034` | P0 | **Non-Guilt Habit Streaks with Compassionate Freeze** (for daily care logs & community quizzes) | Missing 1 day never wipes streak; supports 66-day habit curve (`Lally 2010`, `P25`, `P26`) |
| `FR-035` | P0 | **PDPA 2024 Anonymous Withdrawal & Data Export** via `PFM-XXXXXXXX` code | Deletes PII vault entry; returns JSON confirmation (`specs/openapi.yaml`) |
| `FR-036` | P0 | **Kaggle-Ready Bilingual Survey & Research Portal** (already live!) | EN/BM toggle, 73 questions, FIT scoring, Sheet + GitHub hybrid (`docs/index.html`) |
| `FR-037` | P1 | **Self-Rehoming Diversion Checklist** for owners considering surrender | Upstream shelter-intake prevention informed by `P17` (87.1% dogs / 85.7% cats diverted) |
| `FR-038` | P2 | **Bulk Shelter Food Co-Op Pool** (lower-waste poultry/by-product nutrition group buys) | Cuts monthly food cost & pet dietary paw print (`P52`, `P53`) |

---

## 6. Non-Functional Requirements (`NFR-001`–`NFR-024`)

| Category | ID | Requirement | Target / Standard |
|---|---|---|---|
| **Performance** | `NFR-001` | Initial mobile page payload (HTML+CSS+JS, gzipped) | **≤ 300 KB** (excluding lazy ONNX model) |
| **Performance** | `NFR-002` | API P95 latency (read endpoints / pledge creation) | **≤ 150 ms** (edge read) / **≤ 400 ms** (write) |
| **Performance** | `NFR-003` | Browser CLAHE photo brightening latency (1024px) | **≤ 350 ms** on mid-range mobile CPU |
| **Performance** | `NFR-004` | Browser ONNX/WASM model download (lazy-loaded only) | **≤ 2 MB** quantized, cached immutable |
| **Cost** | `NFR-005` | Tier 1 Hosting + Inference cost per 1,000 MAU | **≤ RM 25 / mo** (≈ USD 5.60) |
| **Carbon** | `NFR-006` | ISO/IEC 21031:2024 SCI per completed donation flow | **≤ 0.02 gCO2e** (measured + audited quarterly) |
| **Availability** | `NFR-007` | Public portal & webhook ingestion uptime SLA | **99.9%** (static CDN + queue retries) |
| **Reliability** | `NFR-008` | Ledger write durability & zero-sum balance accuracy | **RPO ≤ 15 min**, **RTO ≤ 60 min**, 100% balanced |
| **Reliability** | `NFR-009` | Offline resilience (survey & pet care logs) | Local queue in `localStorage` / `IndexedDB` |
| **Security** | `NFR-010` | Payment webhook authentication | HMAC-SHA256 raw body + ±300s replay guard |
| **Security** | `NFR-011` | Injection/XSS/CSRF protection | Parameterized SQL, CSP headers, DOM text-node escaping, formula-prefix stripping |
| **Security** | `NFR-012` | Secrets hygiene | Zero secrets in repo/Kaggle public notebooks; proxy/env secrets only |
| **Privacy** | `NFR-013` | Malaysia **PDPA (Amendment) Act 2024 (Act A1727)** | Mandatory breach-notification runbook, DPO role assignment at scale, data portability, TIA for cross-border transfers |
| **Privacy** | `NFR-014` | PII Isolation & Minimization | Separate PII vault; zero emails/phones/GPS EXIF in public Git, ledger, or ML datasets |
| **Legal** | `NFR-015` | **Animal Welfare Act 2015 (Act 772)** | Embed Five Freedoms checklist on shelter onboarding; Peninsular MY/Labuan scope notes |
| **Legal** | `NFR-016` | **LHDN Subsection 44(6) ITA 1967** | Verified approval check link; cash-only receipts; 10% aggregate-income cap notice |
| **Legal** | `NFR-017` | **Kaggle Rule B(6) & Commercial OSS** | Zero live `petfinder.my` scraping; zero `CC BY-NC` / research-only weights or data; MIT + CC BY 4.0 |
| **Accessibility** | `NFR-018` | Inclusive UX | **WCAG 2.2 AA**, keyboard navigation, ARIA live error announcements, light/dark modes |
| **Localization** | `NFR-019` | Bilingual parity | Full **EN + Bahasa Melayu (BM)** strings (optional Mandarin/Tamil roadmap in Phase 2) |
| **ML Quality** | `NFR-020` | Calibration & Fairness | **ECE ≤ 0.05**; coat-color/species error-rate disparity audit logged per Model Card (`P66`) |
| **ML Quality** | `NFR-021` | Drift & Retraining Guard | Weekly PSI check (`PSI ≥ 0.2` triggers review, never blind auto-overwrite) |
| **Auditability** | `NFR-022` | Spec-Code Parity in CI | OpenAPI, AsyncAPI, JSON Schema & Gherkin checks block merge on drift (`P69`) |
| **Maintainability** | `NFR-023` | Bus-factor / lean-team handoff | Zero proprietary framework lock-in; ≤ 4 runtime dependencies on core static app |
| **Anti-Abuse** | `NFR-024` | Edge rate limiting & click-fraud throttle | Token bucket per rotating salted session hash; hard daily sponsor-pool cap |

---

## 7. Phased Delivery Roadmap & Risk Register

| Phase | Timeline | Deliverables | Exit Gate |
|---|---|---|---|
| **Phase 0: Primary Data** *(Active)* | Dec 25, 2026 – Jan 25, 2027 | Collect **230+ FIT-VALID** EN/BM survey responses (`PET_OWNER ≥ 100`, `ANIMAL_LOVER ≥ 100`, `RESCUER ≥ 20`, `SPONSOR ≥ 10`) | Van Westendorp curve + 0.5× Loomis forecast frozen |
| **Phase 1: Kaggle MVP** | Jan 26 – Feb 28, 2027 | Live PawPulse demo (sandbox DuitNow QR), 4 classical/edge ML models in public Kaggle Notebook, Model Cards, ≤1,500-word Writeup, ≤3-min YouTube video | **100% specs pass**, **≤RM 25/1k MAU**, live URL online through Apr 30 |
| **Phase 2: Malaysia Pilot** | May – Aug 2027 | Pilot with 3–5 Klang Valley/Penang shelters (1 LHDN 44(6) + 2–4 independent), live PayNet/DuitNow QR acquirer, 1–2 pet-brand 1:1 sponsor pools | ≥ RM 25,000 disbursed with 100% vet-invoice proof, <1% fraud leakage |
| **Phase 3: SEA Scale** | Sep 2027 – 2028 | Multi-currency rails (TH PromptPay / SG PayNow cross-border QR), Mandarin/Tamil/Thai UI, regional CNVR GIS maps, Cloud Run/D1 HA tier | Sustainable unit economics at 100K–1M MAU |

### Top Risks & Mitigations
| Risk | Likelihood / Severity | Mitigation / Pivot Trigger |
|---|---|---|
| Low survey completion or >40% bot flood | High / High | Over-sample 25% buffer + FIT scoring (`P47`); pivot to direct shelter/club WhatsApp distribution if `VALID` pass rate <60% |
| Shelters refuse invoice uploads (friction) | Medium / High | Direct-to-vet option where *clinic* emails PDF invoice + pre-filled template; if >50% reject in Track C survey, simplify to monthly consolidated clinic statement |
| Low PWYW revenue (too many RM 0) | Medium / Medium | Pair PWYW Photo Studio with suggested RM 10 anchor + 1:1 sponsor micro-pool (`P04`); fall back to freemium high-res pack if net ARPU < RM 1.50 |
| Payment acquirer MDR rises in 2027 | Medium / Medium | Abstract rail interface (`ADR-005`); prioritize CASA DuitNow QR (0.00%–0.50% vs 1.5%–2.2% card); absorb MDR via sponsor overhead pool |
| PDPA 2024 cross-border breach / leak | Low / Critical | Separate PII vault, zero PII in Git/ML, Transfer Impact Assessment before EU/US storage, 72-hr Commissioner notification runbook |
