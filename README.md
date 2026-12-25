# PetFinder.my — AI Fur Good: Research, Survey Hub & Website

> **Hackathon:** [PetFinder.my - AI Fur Good](https://www.kaggle.com/competitions/petfinder-ai-fur-good) ($50,000 USD Kaggle Research Hackathon · Deadline: **Feb 28, 2027, 23:59 UTC**)  
> **Licenses:** Code under **MIT License** · Research reports & question bank under **CC BY 4.0** (commercially permissible, matching Kaggle Winner License rules).

---

## Live Links

| Resource | Link |
|---|---|
| **Interactive Survey Website (EN / BM)** | https://tech-mars.github.io/Pet-finder.my/ |
| **Research Library & Question Explorer** | https://tech-mars.github.io/Pet-finder.my/research.html |
| **Master Google Sheet Hub (5 Tabs)** | [PetFinder.my - AI Fur Good \| Research & Audience Survey Hub](https://docs.google.com/spreadsheets/d/1gV5YhAU4f1vlMVUE_GJN4F76UpB7rWWMxLVhHwg0jRw/edit) |
| **Official Kaggle Competition** | https://www.kaggle.com/competitions/petfinder-ai-fur-good |

---

## What Is Inside This Repository

```text
Tech-Mars/Pet-finder.my/
├── LICENSE                                          # MIT (code) + CC BY 4.0 (docs/research)
├── research/
│   ├── 01_hackathon_intelligence_report.md          # $50K tracks, 100-pt rubric, judges, strict rules
│   ├── 02_academic_literature_review.md             # Synthesis of 48 verified papers across 6 pillars
│   ├── 03_audience_survey_methodology_and_question_bank.md  # 4-track branching design & bias defenses
│   └── 04_data_schema_and_ml_pipeline_blueprint.md  # Hybrid Sheets+GitHub storage, FIT scoring & ML plan
├── data/
│   ├── research_papers.{json,csv}                   # 48 verified peer-reviewed / arXiv / BNM sources
│   ├── survey_questions.{json,csv}                  # 73 bilingual EN/BM questions (83 canonical ML cols)
│   └── responses/survey_responses_template.csv      # Byte-for-byte header match with Google Sheet
├── scripts/
│   ├── google_apps_script_webhook.gs                # 2-minute Google Sheets Apps Script connector
│   ├── sync_sheets_to_repo.py                       # Export Sheet -> PII-stripped CSV for Kaggle
│   └── build_website_data.py                        # Validate schemas & generate docs/data.js
├── notebooks/
│   └── 01_survey_eda_and_unit_economics_starter.ipynb  # Kaggle-ready EDA, FIT filter, VW PSM & ROI model
├── docs/                                            # Zero-build accessible GitHub Pages site
│   ├── index.html                                   # 4-track branching EN/BM survey portal
│   ├── research.html                                # Filterable papers + question bank + ROI simulator
│   ├── styles.css                                   # WCAG light/dark, :user-invalid, accent-color fallbacks
│   ├── app.js                                       # Branching, ARIA sync, FIT telemetry, Sheets+GH submit
│   ├── research.js                                  # Explorer & live unit economics calculator
│   ├── config.js                                    # Paste deployed Apps Script Web App URL here
│   └── data.js                                      # Generated from data/*.json
└── .github/workflows/
    ├── pages.yml                                    # Auto-deploys docs/ to GitHub Pages
    └── ingest-survey-issue.yml                      # Fallback GitHub Issue -> PII-stripped CSV ingestion
```

---

## 3-Step Setup: Connect Live Website Answers to Google Sheets ($0/month)

1. Open the [**Master Google Sheet Hub**](https://docs.google.com/spreadsheets/d/1gV5YhAU4f1vlMVUE_GJN4F76UpB7rWWMxLVhHwg0jRw/edit) and click **Extensions → Apps Script**.
2. Paste the contents of [`scripts/google_apps_script_webhook.gs`](scripts/google_apps_script_webhook.gs), then click **Deploy → New deployment → Web app** (*Execute as: Me*, *Who has access: Anyone*).
3. Paste the generated `https://script.google.com/macros/s/.../exec` URL into [`docs/config.js`](docs/config.js) (`GOOGLE_APPS_SCRIPT_URL`) and push to `main`. *(You can also test immediately via the **Storage & Export** dialog on the live website!)*

Every submission will then:
- Pass server-side **FIT Framework anti-bot scoring** (honeypot + completion timing + attention check `Z01` + Van Westendorp monotonicity),
- Append atomically to the **`Survey_Responses`** tab using Row 1 header mapping (zero column drift!),
- Update the live **`Analytics_Dashboard`** KPIs & Unit Economics Simulator automatically, and
- Keep any optional email (`Z05`) strictly inside the private Sheet — stripped automatically by `scripts/sync_sheets_to_repo.py` and `.github/workflows/ingest-survey-issue.yml`.

---

## Academic Literature Sources & Terms Notice

Paper metadata and abstracts were retrieved via:
- **OpenAlex** (https://help.openalex.org/)
- **Europe PMC** open-access subset (https://europepmc.org/)
- **arXiv** (https://info.arxiv.org/help/api/index.html)
- Official publisher pages & Bank Negara Malaysia Annual Report 2025.

Users must verify individual third-party paper licenses before redistributing full texts. Full bibliography & clickable DOIs/URLs are in [`data/research_papers.csv`](data/research_papers.csv) and [`research/02_academic_literature_review.md`](research/02_academic_literature_review.md).

---

## Compliance Note

- **Zero live PetFinder.my scraping** — strictly respects Kaggle Rule B(6).
- **No raw Kaggle starter dataset redistribution** — only original research, survey tooling, and schema metadata live in this repo.
- **Commercial-friendly licenses only** (`MIT` / `CC BY 4.0`).
