# 07 — Domain Perspectives: AI Research, Automation & Psychological POVs

> **Document Version:** 1.0.0 · **License:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)  
> **Primary Evidence:** `P01`–`P09`, `P13`–`P16`, `P24`–`P36`, `P43`–`P48`, `P58`, `P63`–`P68`, `P71`–`P74`.

---

## Part I — AI Research Point of View

PawPulse follows a strict **scientific rigor over hype** doctrine tailored to Google DeepMind judge Martyna Plomecka and JKU Linz AI researcher Benjamin Minixhofer: **use the simplest model that solves a genuine fundraising problem, calibrate probabilities, audit subgroup fairness, eliminate leakage, and report energy/cost honestly (`P57`, `P58`, `P63`).**

### 1. Portfolio of 4 Lightweight ML Modules
| # | Module & Problem Solved | Dataset *(Commercial-Safe)* | Baseline → Primary Model | Target Metrics & Runtime |
|---|---|---|---|---|
| **M1** | **Long-Wait Risk Scorer** — identifies overlooked pets likely to stay `>100 days` (`P13`, `P15`) | PetFinder.my *Adoption Prediction* (`14,993` rows + tabular/image brightness stats) | Dummy / Logistic Regression → **LightGBM** (shallow trees) | **PR-AUC / ROC-AUC** (+ ablation vs image brightness), **ECE ≤ 0.05** (`P68`), nightly CPU batch |
| **M2** | **Dark-Photo CLAHE + Distilled Pawpularity Hints** — fixes dark-coat emotion legibility (`P14`, `P33`) | PetFinder.my *Pawpularity* (`9,912` records + 12 binary composition flags) | Mean heuristic → **Quantized ONNX / LogReg** composition scorer + Canvas CLAHE | RMSE vs `P33` benchmark (17.72 heavy Swin ref), **<2 MB** browser asset, **\$0 GPU** |
| **M3** | **Donor Return & 1:1 Match Uplift Ranker** — targets limited CSR budgets to *persuadable* donors (`P30`, `P34`) | Primary survey (`Q03`, `Q08`, `B08`–`B16`) + documented synthetic transaction cohort | Random / Propensity → **Calibrated LogReg** (`P30`: **0.74 AUC**) + **Two-Model T-Learner Uplift** | **AUUC / Qini Curve** (uplift) + Brier score; pure JS/CPU `<1 ms` |
| **M4** | **Click-Fraud & Bot Burst Detector** — protects corporate pay-per-action pools (`P35`, `P36`, `P47`) | FIT telemetry (`completion_seconds`, `inter_arrival_ms`, session rate, honeypot) | Static threshold rules → **Deterministic FIT + Isolation Forest** | **Recall on synthetic burst bots ≥ 95%**, false-positive rate on slow humans **< 2%** |

### 2. Validation, Anti-Leakage & Calibration Protocol
- **Strict Group Splitting:** In *Adoption Prediction*, split using **`GroupKFold(n_splits=5)` grouped by `RescuerID`** so shelter-specific photo styles and descriptions never leak across train and validation folds.
- **No Unjustified Heavy Models:** Track `ΔAUC / Δms` and `ΔRMSE / ΔWh` (`P58`, `P63`). Never deploy a 400M-parameter Vision Transformer when a 200 KB LightGBM + OpenCV luminance feature delivers 96% of the utility at 1/1,000th the cost.
- **Post-Hoc Probability Calibration (`P68` Guo et al., 2017):** Neural nets and boosted trees distort raw probabilities. Apply **Platt scaling / isotonic regression** (on out-of-fold validation predictions only) and enforce **Expected Calibration Error (`ECE <= 0.05`)** in CI before routing probabilities to sponsor matching or long-wait flags.
- **Fairness & Disparate-Impact Slice Audits (`P14`, `P15`, `P66`):** Every Model Card reports AUC, FNR, and predicted risk distribution across:
  1. **Coat color** (black/dark vs brown/cream/mixed — testing whether brightening reduces rating bias),
  2. **Species** (dog vs cat — important given Malaysian cultural preferences `P11`),
  3. **Age bucket** (juvenile <6m, adult 6m–7y, senior >7y),
  4. **Shelter size** (solo rescuer vs large sanctuary).

### 3. Defending Against Data Cascades & Hidden Technical Debt (`P63`, `P65`)
Sambasivan et al. (2021, `P65`, *n*=53 practitioners) documented **92% prevalence of compounding Data Cascades** in high-stakes AI. PawPulse neutralizes them structurally:
- **Upstream Data Contracts First:** Canonical 83-column schema checked before training (`build_website_data.py`, `survey_responses_template.csv`).
- **Standardized Governance Artifacts:** Every dataset ships a **Datasheet for Datasets** (`P67` Gebru et al., 2021: motivation, consent, PDPA stripping, commercial license) and every deployed model ships a **Model Card** (`P66` Mitchell et al., 2019: intended use, out-of-scope warnings, slice metrics, limitations).
- **Zero Undeclared Consumers (`P63`):** Model output JSON includes `model_version`, `schema_version`, and `calibration_ece`; consumers reject mismatched versions cleanly.
- **Explicit Out-of-Scope Warning:** Models **never** make euthanasia, adoption-denial, veterinary diagnosis, or sole-source fraud-ban decisions.

---

## Part II — Automation Point of View

Automation exists to **eliminate repetitive rescuer & ops drudgery while keeping humans accountable for ethical and high-value money decisions**.

### 1. Four-Tier Autonomy Matrix
| Tier | Name | Allowed PawPulse Actions | Safeguard / Human Control |
|---|---|---|---|
| **Tier 0** | **Pure Deterministic Auto** | EXIF GPS strip, SHA-256 invoice hash, webhook HMAC check, double-entry posting, honeypot reject, `<24h` thank-you render | Unit/property tested (`TDD`); immutable audit trail |
| **Tier 1** | **Audited Probabilistic Auto** | Nightly Long-Wait ranking, FIT ≥ 70 approval, trusted clinic invoice auto-verify (`≤ RM 500`, exact match) | **5% random blind audit sample** routed to humans (`P72`) |
| **Tier 2** | **HITL Escalation (`P71`)** | Borderline FIT score (`40–69`), Isolation Forest burst flags, OCR amount mismatch, invoices `> RM 500` | Funds held (`sponsor_unlock_sen = 0`); moderator SLA **≤ 24h** |
| **Tier 3** | **Human-Only Ethical Gate** | Suspending a shelter for DVS Act 772 violation, PDPA breach declaration, payout dispute appeals, policy edits | Requires dual-signoff / named human owner; never automated |

### 2. Defeating Automation Bias & Complacency (`P72` Parasuraman & Manzey, 2010)
Studies show humans *blindly rubber-stamp* reliable automated recommendations, causing omission and commission errors. Our HITL Moderator Console enforces four anti-bias UI rules:
1. **Evidence First, Score Second:** Display the raw invoice image/timing histogram *beside* plain-language reason codes before highlighting any automated recommendation.
2. **Uncertainty Bands:** Show calibrated probability + interval (e.g., `62% ± 9%`, *not* a scary red `"BOT"` stamp).
3. **5% Blind Sanity Audits:** Mix random auto-approved items into the moderator queue without revealing system verdicts, measuring real-world drift & human vigilance.
4. **Active-Learning Feedback Loop (`P71`):** Every moderator verdict writes a labeled record back to the weekly evaluation set (never blind real-time self-retraining — prevents poisoning attacks!).

### 3. Core Event-Driven Automation Catalog (8 Workflows)
| Workflow | Trigger Event (`AsyncAPI`) | Idempotency Key | SLA | Fallback / DLQ |
|---|---|---|---|---|
| **1. Ledger Settlement** | `POST /webhooks/payments/{p}` | `sha256(provider:txn_id)` | <2s | Retry ×5, acquirer CSV nightly recon |
| **2. 1:1 Match Allocation** | `pledge.settled.v1` | `pledge_id` | Atomic TX | Partial-cap fallback if pool low |
| **3. `<24h` Photo Thank-You** | `pledge.settled.v1` | `pledge_id:thanks` | **≤ 24h** (`P30`) | Queue backoff + in-app card fallback |
| **4. Invoice Hash & Check** | `POST /shelters/{id}/invoices` | `invoice_sha256` | <30s | Fail-closed to `HITL_REVIEW` |
| **5. Surplus Rollover Journal** | `disbursement.completed.v1` | `disbursement_id:surplus` | <5s | Nightly imbalance alert (`== 0 sen`) |
| **6. Fraud Quarantine Circuit** | `fraud_signal.quarantined.v1` | `action_id` | <100ms | Auto-pause sponsor unlocks at >25%/hr |
| **7. Nightly Long-Wait Batch** | Cron `02:00 MYT` | `batch_date` | <10 min | CDN serves prior day snapshot cleanly |
| **8. PDPA Erasure Cascade** | `pdpa_erasure.requested.v1` | `withdrawal_code` | <24h | Manual DPO alert if vault lock fails |

---

## Part III — Psychological & Behavioral Science Point of View

Every screen, copy string, button count, and reward loop in PawPulse maps directly to peer-reviewed behavioral economics and psychology — **paired with a strict Anti-Dark-Pattern Charter**.

### 1. Evidence-to-Product Behavioral Design Table
| Principle & Verified Source | Empirical Insight | Exact PawPulse UX Implementation |
|---|---|---|
| **Warm-Glow Giving (`P01`)** | Donors derive utility from the *act* of helping, independent of aggregate totals | Instant personalized EN/BM impact card naming the exact pet & meal funded |
| **8 Philanthropy Mechanisms (`P02`)** | Awareness, solicitation, cost/benefit, altruism, reputation, psych benefit, values, efficacy | Every campaign card satisfies ≥5 mechanisms (clear need + 1-tap DuitNow + proof efficacy) |
| **IVE + Compassion Fade + Unit Asking (`P06`–`P09`)** | IVE `r=0.05` (`k=41`); fade begins at `n=2` victims; **unit asking** (`N=7,996`) restores scope sensitivity | Spotlight **1 named pet** at a time + *"Sponsor 1 meal (RM 5) — choose 1, 3, or 7 days"* |
| **Choice Overload Guardrail (`P74`)** | Overload emerges with complex options lacking clear defaults (`k=63`, `N=5,036`) | Max **3 preset tiers** with **1 highlighted default** (`3 meals = RM 15`) + custom input |
| **Eliminate Overhead Aversion (`P05`)** | Donors penalize overhead *only* when they pay it (`N=40,000`) | Corporate pool pays 100% ops/MDR → badge reads **"100% of your gift feeds Kopi"** |
| **1:1 Matching Efficiency (`P03`)** | `1:1` match lifts response strongly; `2:1` & `3:1` add **zero extra lift** (>50k donors) | Use strictly **`1:1` match** badges, doubling impact cleanly |
| **"Closer" U-Shape & `<25 km` Locality (`P30`, `P32`)** | Local donors & goal finishers return most; `<24h` thanks lifts repeat; `74%` single-gift churn | Prioritize nearby state rescues + **"82% — help finish Kopi's goal!"** + `<24h` photo update |
| **PWYW Shared Social Responsibility (`P04`)** | PWYW + 50% charity beat fixed prices on photo tools (`N=113,047`) | Photo Studio uses **RM 0–RM 30 PWYW** (60% charity split) to invite kindness self-signaling |
| **SDT Relatedness vs Crowding-Out (`P24`–`P27`, `P29`)** | Extrinsic points erode intrinsic care; relatedness & joyful affective UX sustain giving | Neighborhood rescue goals & shared milestones — *no* manipulative casino loot boxes |
| **66-Day Habit Formation (`Lally 2010` via `PMC3505409`/`PMC11387917`)** | Median habit automaticity = **66 days** (18–254 range); **missing 1 day doesn't break habit** | **Compassionate Streak Freeze** keeps pet care logs resilient without guilt loops |
| **Malaysian S-O-R Trust (`P37`–`P41`)** | Trust `β=0.461`, Service Quality→Trust `β=0.305` (`R²=59.5%`, `n=359`) | Dual heart + proof layout: warm story + verified clinic SHA-256 badge |
| **Social Desirability & Hypothetical Bias (`P43`, `P44`)** | 65% over-report giving; stated WTP = 2×–3× cash | Anonymous self-admin UX + `0.5×` revenue calibration in planning |
| **Burnout & Grief Sensitivity (`P21`, `P73`, `P75`)** | Rescuers/vets face moral stress; pet loss causes acute grief | `≤15 min/wk` admin cap + 1-tap bereavement mute mode |

### 2. Ethical Anti-Dark-Pattern Charter (Hard Prohibitions)
- **NO** fake urgency countdown timers or fabricated *"only 2 hours left!"* scarcity.
- **NO** confirmshaming buttons (e.g., *"No, I don't care about starving puppies"*).
- **NO** pre-checked recurring monthly billing boxes or hidden platform tip toggles.
- **NO** graphic injury gore thumbnails (`P10` brand safety & trauma protection).
- **NO** guilt-tripping on `RM 0` PWYW downloads — kindness must remain genuinely voluntary.
