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
├── LICENSE                                          # MIT (code/specs) + CC BY 4.0 (docs/research)
├── architecture/                                    # Complete PRD, Architecture, System Design & 12 POVs
│   ├── README.md                                    # Master navigation hub & Kaggle rubric alignment
│   ├── 01_PRD_end_to_end.md                         # 38 FRs, 24 NFRs, personas, roadmap & risk register
│   ├── 02_architecture_blueprint.md                 # C4 L1-3, 10 ADRs, STRIDE & MY legal/tax compliance
│   ├── 03_system_design.md                          # 10-table schema, ledger math, outbox, client ML & DR
│   ├── 04_high_level_diagrams.md                    # 8 Mermaid blueprints (C4, seq, DDD, ERD, state, One Health)
│   ├── 05_engineering_methodologies_DDD_TDD_SDD.md  # Bounded contexts, Breck 28-test ML rubric, SDD workflow
│   ├── 06_stakeholder_POVs_pet_owners_and_NGOs.md   # Pet Owners POV + NGO/Shelter/Rescuer/TNR POV
│   ├── 07_domain_POVs_AI_research_automation_psychology.md   # AI Research, Automation & Psychological POVs
│   └── 08_systemic_POVs_nature_scalability_sustainability_tech.md # Nature/One Health, Scalability, Sustainability & Tech POVs
├── specs/                                           # Executable Spec-Driven Development (SDD) contracts
│   ├── openapi.yaml                                 # OpenAPI 3.1.0 API & HMAC webhook contract
│   ├── domain_events.asyncapi.yaml                  # AsyncAPI 2.6.0 bounded-context event contract
│   ├── fundraising_ledger.schema.json               # JSON Schema Draft 2020-12 double-entry ledger contract
│   └── acceptance_scenarios.feature                 # Gherkin BDD executable acceptance scenarios
├── research/
│   ├── 01_hackathon_intelligence_report.md          # $50K tracks, 100-pt rubric, judges, strict rules
│   ├── 02_academic_literature_review.md             # Original 6-pillar review (extended to P01-P75 in data/)
│   ├── 03_audience_survey_methodology_and_question_bank.md  # 4-track branching design & bias defenses
│   └── 04_data_schema_and_ml_pipeline_blueprint.md  # Hybrid Sheets+GitHub storage, FIT scoring & ML plan
├── data/
│   ├── research_papers.{json,csv}                   # 75 verified peer-reviewed / arXiv / PMC / BNM sources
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
│   ├── research.html                                # Filterable 75 papers + 73 questions + ROI simulator
│   ├── styles.css                                   # WCAG light/dark, :user-invalid, accent-color fallbacks
│   ├── app.js                                       # Branching, ARIA sync, FIT telemetry, Sheets+GH submit
│   ├── research.js                                  # Explorer & live unit economics calculator
│   ├── config.js                                    # Paste deployed Apps Script Web App URL here
│   └── data.js                                      # Generated from data/*.json (75 papers, 73 Qs, 83 cols)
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

---

## Global Companion Animal Research (`global_pet_research/`)

A standalone, **Google Neon–verified** global research package on companion animals worldwide (34 species, 30 countries, costs & spending, NGOs, UNEP 2024 food waste, earning animals & legal rights, age/sex demographics, and 47 academic works):

| Resource | Path |
|---|---|
| **Overview & Snapshot** | [`global_pet_research/README.md`](global_pet_research/README.md) |
| **Full Research Report (~17,449 words)** | [`global_pet_research/global_pet_research_report.md`](global_pet_research/global_pet_research_report.md) |
| **Interactive Offline Dashboard (10 tabs, 16 SVGs)** | [`global_pet_research/global_pet_research_dashboard.html`](global_pet_research/global_pet_research_dashboard.html) |
| **Google Neon Verification & Approval Report** | [`global_pet_research/google_neon_verification_report.md`](global_pet_research/google_neon_verification_report.md) |
| **Structured Data & 47 Academic Works** | [`global_pet_research/data/`](global_pet_research/data/) |
