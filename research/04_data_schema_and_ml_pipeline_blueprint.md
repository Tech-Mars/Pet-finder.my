# Data Storage Architecture, ML Pipeline & Unit Economics Blueprint

> **License:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (docs) · MIT (code).

---

## 1. Recommended Storage Architecture: **Hybrid Google Sheets + GitHub Repo**

When collecting live audience survey responses for a hackathon, neither pure GitHub nor pure Google Sheets alone is optimal:

| Criterion | Google Sheets (via Apps Script) | GitHub Repo (via Issues/Actions) | **Hybrid (Recommended & Built Here)** |
|---|---|---|---|
| **Zero-Friction User Submit** | Yes — instant `POST` from static site, no login required | No — requires GitHub account to open an issue | **Google Sheets primary + GitHub Issue fallback + CSV export** |
| **Live Dashboards & Team Review** | Native formulas (`COUNTIF`, `AVERAGEIF`, Van Westendorp stats) | Static Markdown/CSV diffs | **Live `Analytics_Dashboard` tab in Sheets** |
| **Private PII Safety (`Z05` email)** | Kept in private Sheet (owner/team only) | Public repo risks leaking emails! | **Emails stay ONLY in private Sheet; sync script strips PII before committing CSV** |
| **Reproducible Kaggle / ML Versioning** | Export manually or via script | Native Git history + raw URL | **`scripts/sync_sheets_to_repo.py` exports anonymized ML CSV for Kaggle Notebook** |
| **Operating Cost** | **$0/month** (Google Workspace free quota) | **$0/month** (GitHub Pages + Actions) | **$0/month!** |

---

## 2. Canonical Data Flow Diagram

```
  [Pet Owners / Donors / Rescuers / Sponsors]
                      │
                      ▼
   GitHub Pages Static Survey (docs/index.html)
   • EN / BM bilingual branching (20–24 Qs / person)
   • Honeypot + timing + VW check + localStorage draft
                      │
      ┌───────────────┴────────────────┐
      ▼ (Primary: POST JSON)           ▼ (Fallback / Backup)
 Google Apps Script Web App     Pre-filled GitHub Issue OR
 (LockService + FIT scorer)     Local Download CSV/JSON
      │                                │
      ▼                                ▼ (.github/workflows/ingest-survey-issue.yml)
 Private Google Sheet           Anonymized CSV (PII stripped)
 "Survey_Responses" tab         data/responses/survey_responses.csv
      │                                │
      ├─► Live Analytics_Dashboard     └─► Kaggle Notebook
      └─► scripts/sync_sheets_to_repo.py ──► 01_survey_eda_and_unit_economics_starter.ipynb
```

---

## 3. Canonical Schema (83 Columns)

The exact header row is synchronized programmatically across:
- `data/responses/survey_responses_template.csv`
- Google Sheets tab `Survey_Responses!A1:CE1`
- `scripts/google_apps_script_webhook.gs` (reads Row 1 headers dynamically!)
- `docs/app.js` (builds JSON payloads using exact `ml_column` keys!)
- `notebooks/01_survey_eda_and_unit_economics_starter.ipynb`

### Metadata & FIT Fraud-Scoring Columns (Columns 1–10)
| Col | Name | Purpose |
|---:|---|---|
| 1 | `submission_id` | UUID v4 for idempotent deduplication |
| 2 | `submitted_at_utc` | ISO 8601 UTC timestamp |
| 3 | `language` | `en` or `bm` |
| 4 | `completion_seconds` | Elapsed duration (flags speeders `< 60s`) |
| 5 | `honeypot_triggered` | Hidden `aria-hidden` trap field (`true` = bot!) |
| 6 | `attention_check_pass` | `true` iff `Z01 == "4 - Agree"` (Meade & Craig 2012) |
| 7 | `vw_monotonic_valid` | `true` iff `vw_too_cheap <= vw_bargain <= vw_expensive <= vw_too_expensive` |
| 8 | `fit_quality_score` | Deterministic `0–100` score per FIT Framework (Brooks et al. 2026) |
| 9 | `fit_status` | `VALID` (`>=70`), `REVIEW` (`40–69`), or `REJECT_BOT` (`<40` or honeypot) |
| 10 | `withdrawal_code` | Anonymous `PFM-XXXXXXXX` code (Munir et al. 2023 ethics) |

Followed by **73 exact question columns** (`Q01`–`Q10`, `A01`–`A16`, `B01`–`B16`, `C01`–`C16`, `D01`–`D10`, `Z01`–`Z05`).

### Deterministic FIT Quality Score (`0–100`)
- Base score = `100`
- `honeypot_triggered == true` → score forced to `0` (`REJECT_BOT`)
- `attention_check_pass == false` → `-45` points
- `completion_seconds < 45` → `-40` points; `< 90` → `-15` points
- `vw_monotonic_valid == false` (Track A only) → `-20` points
- Gibberish / duplicate characters detected in open text (`Z02`/`Z03`) → `-15` points

---

## 4. Planned Hackathon ML Architecture (Budget Deployment Sweet Spot)

This survey data combines with PetFinder.my's starter datasets (`14,993` Adoption Prediction + `9,912` Pawpularity records) to power **four lightweight, near-zero-cost ML modules**:

1. **Long-Wait Risk Scorer (LightGBM / Logistic Regression on Starter Dataset):** Predicts `P(AdoptionSpeed == 4 | waiting >100 days)` from species, breed, age, coat color, sterilization, fee & basic OpenCV brightness/contrast/face features. Routes recurring micro-sponsors proactively to overlooked pets (echoing Workman & Hoffman 2015 + Villarreal et al. 2026).
2. **Client-Side Dark-Photo Brightener (Browser Canvas / OpenCV CLAHE):** Fixes dark-coat visibility locally in the browser ($0 GPU/API cost!) so black/dark cats and kampung dogs show clearer facial cues.
3. **Donor Return & Uplift Ranker (Calibrated Logistic Regression — Althoff & Leskovec 2015):** Scores which donors respond best to `1:1 Match` vs `Closer Finish-the-Goal` vs `Named Local <25 km` cards, maximizing incremental RM raised per sponsor ringgit.
4. **Anti-Fraud Click/Streak Scorer (Isolation Forest + Timing Rules — Nagaraja & Shah 2019):** Detects burst inter-arrival timing, repeated sessions, and script anomalies before releasing corporate pay-per-action funds.

---

## 5. Preliminary Cost-per-1,000-MAU vs Expected Funds Raised Model

*(Illustrative planning benchmarks — replace conversion, ARPU, and CPA parameters with calibrated survey outputs once $N \ge 230$ responses arrive!)*

| Architecture Tier | Monthly Hosting + Inference / 1,000 MAU | Conservative Funds Raised / 1,000 MAU (50% Loomis discount) | Net Fundraising ROI |
|---|---:|---:|---:|
| **Tier 1: Budget Static + Classical / Browser ONNX** *(GitHub Pages / Cloudflare + Sheets/Supabase free tier + precomputed/client ML)* | **RM 0 – RM 25** ($0 – $5.60) | **RM 2,200 – RM 5,500** (~$490 – $1,230) | **> 99% net margin** |
| **Tier 2: Hybrid Cached Server ML** *(Small container + batched LightGBM + cached story templates)* | **RM 65 – RM 180** ($15 – $40) | **RM 2,500 – RM 6,000** (~$560 – $1,340) | **~97% net margin** |
| **Tier 3: Naive Per-User Cloud LLM + Vision API Chain** *(Unnecessary GPU/LLM call on every click)* | **RM 900 – RM 4,500+** ($200 – $1,000+) | **RM 2,500 – RM 6,000** (~$560 – $1,340) | **Erodes shelter funds** |

> *FX note: modeled at illustrative 1 USD ≈ 4.47 MYR. Update live in Google Sheets `Analytics_Dashboard` and `notebooks/01_survey_eda_and_unit_economics_starter.ipynb`.*
