# PetFinder.my PawPulse — Complete PRD, Architecture, Engineering & Multi-POV Suite

> **Product Codename:** **PawPulse** (built for [PetFinder.my - AI Fur Good](https://www.kaggle.com/competitions/petfinder-ai-fur-good), \$50,000 USD Kaggle Research Hackathon · Final Deadline: **February 28, 2027, 23:59 UTC**)  
> **Licenses:** Code & Specs under **MIT License** · Architecture & Research Documentation under **CC BY 4.0** (commercially permissible per Kaggle Winner License rules).  
> **Evidence Base:** **75 verified scholarly & authoritative sources (`P01`–`P75`)** in [`../data/research_papers.csv`](../data/research_papers.csv) + Malaysian statutory & global standards (Act 772, PDPA Amendment Act A1727, LHDN s.44(6), BNM/PayNet DuitNow QR, ISO/IEC 21031:2024 SCI).

> [!IMPORTANT]
> **Academic Literature Sources & Terms Notice:** Paper metadata and open-access abstracts were retrieved via **OpenAlex** (https://help.openalex.org/), **Europe PMC** open-access subset (https://europepmc.org/), and **arXiv** (https://info.arxiv.org/help/api/index.html), supplemented by official publisher pages, Bank Negara Malaysia Annual Report 2025, Malaysian federal legislation portals, and Green Software Foundation standards. Verify individual third-party paper licenses before redistributing any full text.

---

## 1. Complete Deliverable & Multi-POV Navigation Map

| Requested View / Deliverable | Document / Contract | Key Sections & Contents |
|---|---|---|
| **Full End-to-End PRD** | [`01_PRD_end_to_end.md`](01_PRD_end_to_end.md) | Vision, Dual-Win strategy, North Star KPIs, 4 personas, 38 Functional Requirements (`FR-001`–`FR-038`), 24 NFRs (`NFR-001`–`NFR-024`), roadmap, risk register |
| **Enterprise Architecture** | [`02_architecture_blueprint.md`](02_architecture_blueprint.md) | Core tenets, C4 Levels 1–3 narrative, 10 ADRs (`ADR-001`–`ADR-010`), STRIDE threat model, Act 772 / PDPA 2024 / LHDN s.44(6) compliance architecture |
| **Detailed System Design** | [`03_system_design.md`](03_system_design.md) | 10-table schema & indexes, double-entry ledger invariants, idempotency, Transactional Outbox, WebGPU/WASM/CLAHE client ML, caching, observability, DR |
| **High-Level Diagrams (8)** | [`04_high_level_diagrams.md`](04_high_level_diagrams.md) | System context, C4 container, DuitNow + 1:1 match sequence, DDD context map, HITL automation pipeline, ERD, invoice state machine, One Health loop |
| **DDD, TDD & SDD POVs** | [`05_engineering_methodologies_DDD_TDD_SDD.md`](05_engineering_methodologies_DDD_TDD_SDD.md) | 7 Bounded Contexts & Aggregates, 5-layer Test Pyramid, full Breck (2017) 28-test ML rubric, 4-phase living-contract SDD workflow |
| **Executable SDD Contracts** | [`../specs/`](../specs/) | [`openapi.yaml`](../specs/openapi.yaml), [`domain_events.asyncapi.yaml`](../specs/domain_events.asyncapi.yaml), [`fundraising_ledger.schema.json`](../specs/fundraising_ledger.schema.json), [`acceptance_scenarios.feature`](../specs/acceptance_scenarios.feature) |
| **Pet Owners POV** | [`06_stakeholder_POVs_pet_owners_and_NGOs.md`](06_stakeholder_POVs_pet_owners_and_NGOs.md) (Part I) | Malaysia pet-loss reality, emotional bond, 3-in-1 utility (QR Tag + Vaccine Vault + PWYW Photo Studio), Van Westendorp pricing, PDPA privacy |
| **NGO / Shelter / Rescuer POV** | [`06_stakeholder_POVs_pet_owners_and_NGOs.md`](06_stakeholder_POVs_pet_owners_and_NGOs.md) (Part II) | 4 shelter tiers, escaping "selling tragedy", ≤10–15 min/wk burnout guardrail, LHDN s.44(6) vs direct-to-vet disbursement, Act 772 alignment |
| **AI Research POV** | [`07_domain_POVs_AI_research_automation_psychology.md`](07_domain_POVs_AI_research_automation_psychology.md) (Part I) | 4 lightweight ML models, leakage-free group splits, calibration (ECE), fairness slices, Data Cascades defense, Model Cards & Datasheets |
| **Automation POV** | [`07_domain_POVs_AI_research_automation_psychology.md`](07_domain_POVs_AI_research_automation_psychology.md) (Part II) | 4-tier autonomy matrix, HITL active learning, anti-automation-bias safeguards, 8 event-driven workflows with SLAs & DLQs |
| **Psychological POV** | [`07_domain_POVs_AI_research_automation_psychology.md`](07_domain_POVs_AI_research_automation_psychology.md) (Part III) | Warm-glow, IVE + unit asking, overhead aversion, 1:1 match & Closer effect, choice overload, 66-day habit loops, anti-dark-pattern charter |
| **Nature / Ecology / One Health POV** | [`08_systemic_POVs_nature_scalability_sustainability_tech.md`](08_systemic_POVs_nature_scalability_sustainability_tech.md) (Part I) | Biodiversity impact (SE Asia #1 hotspot), cat predation, Ecological Paw Print, Sarawak/Perlis rabies One Health, zoned CNVR rings |
| **Scalability POV** | [`08_systemic_POVs_nature_scalability_sustainability_tech.md`](08_systemic_POVs_nature_scalability_sustainability_tech.md) (Part II) | 1K → 10K → 100K → 1M MAU quantitative scaling, O(1) client-ML offloading, D1/R2 vs Cloud Run/Firestore, load-test & DR targets |
| **Sustainability POV** | [`08_systemic_POVs_nature_scalability_sustainability_tech.md`](08_systemic_POVs_nature_scalability_sustainability_tech.md) (Part III) | ISO/IEC 21031:2024 SCI carbon formula, Tier 1 vs Tier 3 Green AI footprint, 98%+ financial margin, zero-lock-in org sustainability |
| **Technology POV** | [`08_systemic_POVs_nature_scalability_sustainability_tech.md`](08_systemic_POVs_nature_scalability_sustainability_tech.md) (Part IV) | Stack matrices, ONNX Runtime Web, DuitNow QR/PayNet 2028 rails, OWASP + PDPA A1727 controls, commercial-safe OSS license audit |

---

## 2. Alignment With the 100-Point Kaggle Rubric

| Rubric Category | Weight | Primary Proof Inside This Suite |
|---|---:|---|
| **Data Science & Modeling** | **30%** | [`07_domain_POVs`](07_domain_POVs_AI_research_automation_psychology.md) (Part I), [`05_engineering_methodologies`](05_engineering_methodologies_DDD_TDD_SDD.md) (Breck 28-test ML rubric), `P30`–`P36`, `P63`–`P68` |
| **Impact & Viability** | **30%** | [`01_PRD`](01_PRD_end_to_end.md), [`06_stakeholder_POVs`](06_stakeholder_POVs_pet_owners_and_NGOs.md), [`08_systemic_POVs`](08_systemic_POVs_nature_scalability_sustainability_tech.md) (Nature & Financial Sustainability), `P01`–`P12`, `P37`–`P42`, `P49`–`P56` |
| **Functionality & UX** | **20%** | [`03_system_design`](03_system_design.md), [`../specs/openapi.yaml`](../specs/openapi.yaml), [`../specs/acceptance_scenarios.feature`](../specs/acceptance_scenarios.feature), bilingual EN/BM WCAG 2.2 AA design |
| **Operating Cost & Margin** | **10%** | [`02_architecture_blueprint`](02_architecture_blueprint.md) (`ADR-001`, `ADR-002`, `ADR-006`), [`08_systemic_POVs`](08_systemic_POVs_nature_scalability_sustainability_tech.md) (1K–1M MAU cost & SCI tables), `P57`–`P62` |
| **Writeup & Demo Video** | **10%** | [`04_high_level_diagrams.md`](04_high_level_diagrams.md) (8 ready-to-present diagrams), judge-ready Model Cards, honest risks & limitations |

---

## 3. Related Companion Directories
- **Original Field Research & Survey Reports:** [`../research/`](../research/) (`01` Hackathon Intel, `02` Literature Review, `03` 73-Question Bank, `04` ML Pipeline Blueprint)
- **Datasets & Templates:** [`../data/`](../data/) (`research_papers.json/.csv` [75 sources], `survey_questions.json/.csv` [73 EN/BM questions], `responses/survey_responses_template.csv` [83 columns])
- **Live Portal & Starter Notebook:** [`../docs/`](../docs/) (GitHub Pages: https://tech-mars.github.io/Pet-finder.my/) · [`../notebooks/01_survey_eda_and_unit_economics_starter.ipynb`](../notebooks/01_survey_eda_and_unit_economics_starter.ipynb)
