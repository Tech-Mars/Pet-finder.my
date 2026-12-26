# 08 — Systemic Perspectives: Nature, Scalability, Sustainability & Technology POVs

> **Document Version:** 1.0.0 · **License:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)  
> **Primary Evidence:** `P20`, `P22`, `P39`, `P42`, `P49`–`P62` + ISO/IEC 21031:2024 SCI + DVS Sarawak + BNM AR2025.

---

## Part I — Nature, Ecology & One Health Point of View

Animal rescue does not exist in a vacuum — stray populations, wildlife biodiversity, zoonotic diseases, and pet-food supply chains are tightly coupled under **One Health**. Compassionate fundraising should *heal* the ecosystem, not merely move suffering out of sight.

### 1. Biodiversity & Free-Roaming Animal Pressure (Southeast Asia Is #1 Globally)
- **Dogs & Threatened Vertebrates (`P49` Doherty et al., 2017, IUCN *n*=5,926):** Domestic dogs contributed to **11 vertebrate extinctions** and threaten **at least 188 threatened species** globally (predation, disturbance, disease, competition, hybridization). **Southeast Asia is the #1 most impacted region worldwide (30 threatened species!)** — directly implicating Peninsular Malaysia and Borneo habitats near urban edges.
- **Cats & Wildlife Predation (`P50` Loss et al., 2013; `P51` Zhou & Wright, 2026):** Revised US estimates place annual mortality from free-ranging cats at **1.3–4.0 billion birds and 6.3–22.3 billion mammals**, with **unowned cats causing the majority**. East Asian scoping evidence (`P51`, 9,326 screened → 31 included) flags acute risk on biodiversity-rich islands and calls for standardized regional tracking.
- **Dietary Ecological Paw Print (`P52` Okin, 2017; `P53` Martens et al., 2019):** Companion dogs and cats consume **19% ± 2% of human dietary energy** and **33% ± 9% of animal-derived energy** in the US, generating **25%–30% of animal-production land, water, fossil fuel, phosphate, and biocide impacts** (plus 5.1 Tg feces/yr).

### 2. Malaysia's One Health Zoonosis Reality (Rabies & Movement Ecology)
- **Sarawak Rabies Outbreak ([DVS Sarawak Sep 2025](https://dvs.sarawak.gov.my/web/subpage/news_view/152); [Mar 2026 update](https://outbreaknewstoday.substack.com/p/malaysia-sarawak-reports-3rd-human)):** **278,000+ animals vaccinated**, **93 cumulative human rabies cases** reported since July 2017 (78 fatal as of Sep 2025). Crucially, **46% of lab-positive dog samples came from *owned* dogs**, and in early 2026 **62.2% of animal bite/scratch cases involved cats** (2,875/4,623 in Epidemiological Weeks 1–10)!
- **Peninsular Malaysia Vaccination Adherence (`P54` Mohammad Basir et al., 2023, Perlis *n*=507):** **58.4%** of bites involved owned dogs; **19.5%** of bite patients failed to complete *free* hospital rabies post-exposure vaccination (PEV).
- **Cross-Border Island Dog Ecology (`P55` Te-Chaniyom et al., 2025, Koh Lipe, Southern Thailand):** GPS-tracked dogs near Malaysia's northern border traveled an average of **5,300 m/day**, clustering in human habitats — proving isolated street-level culling fails while **blanket vaccination + spatial buffer zones** succeed.

### 3. Concrete Nature & One Health Features Inside PawPulse
1. **Zoned CNVR Ring Micro-Funds (`P20`, `P56`):** Modeled on Swarbrick & Rand's (2018) 9-year campus TNR audit and Nanayakkara et al.'s (2026) 5-year zoned CNVR + peripheral buffer-zone evaluation — donors fund sterilization + rabies vaccination *rings* rather than uncoordinated ad-hoc rescues.
2. **Economic Public-Health ROI for ESG Sponsors (`P22` Ćetković et al., 2022):** Quantifies **Benefit-Cost Ratio = 1.90, EIRR = 25.94%** (avoided bite care, traffic collisions, disease burden) so sponsors justify humane CNVR budgets rigorously.
3. **Owned-Pet Rabies Vault & Wildlife-Safe Ownership Guides (`P50`, `P54`):** Vaccine booster alerts + indoor/catio enrichment tips cut both zoonosis risk and urban bird/reptile predation.
4. **Low-Waste Shelter Food Co-Op Roadmap (`P52`, `P53`):** Phase 3 group-buying optimizes safe poultry/by-product nutrition over high-carbon red meat and cuts packaging waste.

---

## Part II — Scalability Point of View

Serverless edge + browser ML offloading means **inference compute scales at `O(1)` server cost per user** (`P62` Jonas et al., 2019).

### 1. Four-Horizon Quantitative Scaling Architecture
| Horizon | Monthly Active Users (MAU) | Peak Req/sec (Viral Appeal) | Architecture Tier | Est. Monthly Infra + ML Cost | Est. Cost / 1,000 MAU | Conservative Gross Raised *(0.5× Loomis)* |
|---|---:|---:|---|---:|---:|---:|
| **H1: Hackathon / Pilot** | **1,000** | 5 req/s | GitHub Pages + Apps Script / CF Workers Free + D1/R2 Free | **RM 0 – RM 25** | **RM 0 – 25** | ~RM 2,500 |
| **H2: National Launch** | **10,000** | 40 req/s | CF Workers Paid + D1 + R2 (10 GB free, \$0 egress) + GitHub batch | **RM 50 – RM 180** | **RM 5 – 18** | ~RM 25,000 |
| **H3: Malaysia Mass** | **100,000** | 250 req/s | CF Workers + R2 + Cloud Run/Postgres (SG `asia-southeast1`) + Queues | **RM 450 – RM 1,400** | **RM 4.50 – 14** | ~RM 250,000 |
| **H4: SEA Regional** | **1,000,000** | 1,500 req/s | Multi-AZ Postgres + read replicas + regional edge caches + partitioned ledger | **RM 3,200 – RM 9,500** | **RM 3.20 – 9.50** | ~RM 2,500,000 |

*(Note: illustrative MYR planning bands at ~4.47 MYR/USD; payment acquirer MDR scales linearly with GMV at ~0.00%–0.50% on DuitNow CASA QR — never GPU spend!)*

### 2. Bottleneck Analysis & De-Risking Tactics
- **Viral Shelter Post Spike (100× traffic in 10 min):** Static pet spotlight pages & daily JSON snapshots sit behind Cloudflare CDN (99% cache hit ratio). Only checkout writes hit D1/DB.
- **Hot-Row Contention on `sponsor_pools`:** During a viral match event, a single pool row can contend on OCC updates. At H3–H4 scale, **shard each RM 50,000 pool into 16 sub-buckets (`POOL-X-00`..`15`, RM 3,125 each)**; clients hash randomly across non-empty shards and fall back if empty (16× write throughput!).
- **Ledger Growth:** `ledger_entries` is append-only; partition annually by `posted_year` + archive closed campaigns to immutable Parquet on R2 (`$0` egress).
- **Load & Chaos Testing Targets (Pre-Phase 2):** `k6` spike test simulating **500 concurrent pledges against 1 match pool** (assert 0 negative balances, P95 write ≤ 400 ms, 0 duplicate journals on 3× webhook replay).

---

## Part III — Sustainability Point of View (Triple Bottom Line)

### 1. Environmental Sustainability & Green AI (`ISO/IEC 21031:2024 SCI`)
The Green Software Foundation's ISO standard ([ISO/IEC 21031:2024](https://greensoftware.foundation/standards/sci/)) plus **SCI for AI** (ratified Dec 2025, [GSF](https://greensoftware.foundation/standards/sci-ai/)) measures software carbon efficiency per functional unit `R`:

\[
\text{SCI} = \frac{(E \times I) + M}{R}
\]

Where: `E` = energy consumed (kWh), `I` = location-based grid carbon intensity (`gCO2e/kWh`), `M` = embodied hardware emissions amortized over lifespan, `R` = functional unit (here: **1 completed pet-photo enhancement + donation checkout flow**).

| Design Choice | Energy per 1,000 Flows (`E`) | Grid / Cost Driver (`P58`, `P60`) | Illustrative `SCI` (per flow `R`) |
|---|---:|---|---|
| **PawPulse Tier 1 (Static + Browser CLAHE + Tabular ML)** | **~0.03 – 0.06 kWh** *(amortized CDN + client CPU + tiny batch)* | Zero GPU servers; 10× lower if region is renewable-matched (`P60`) | **~0.01 – 0.02 gCO2e / flow** |
| **Naive Tier 3 (Cloud GenAI Image + LLM Copy per Click)** | **~1.35 – 11.49 kWh** *(median/worst image gen, `P58` ACM FAccT)* | Decoder/diffusion GPU stacks; 5×–50× intra-task waste | **~0.60 – 5.20+ gCO2e / flow (30×–250× higher!)** |

*Additional Green Engineering Practices:*
- **Weight Budget (`≤ 300 KB` initial page):** Reduces mobile data transfer energy across Malaysian 4G/5G networks.
- **Carbon-Aware Scheduling (`P60`):** Nightly LightGBM/PSI batch jobs run in lower-carbon cloud regions (documented in `LongWaitRiskScored` event field `region_carbon_gco2e`).
- **Benchmark Verification (`P61` Minoza et al., 2025):** Use lightweight energy/thermal benchmarking (`ML-EcoLyzer` / CodeCarbon) in Phase 1 notebook to report *measured* (not guessed!) inference Wh per 1,000 calls.

### 2. Financial Sustainability (98%+ Net Margin Without Grant Dependency)
1. **Engine 1 — Corporate 1:1 Match + Overhead Pool (`P03`, `P05`):** B2B CSR pays infra/MDR so donor money yields **~98.5%–100%** net care impact.
2. **Engine 2 — PWYW Photo Studio & Digital Packs (`P04`):** Pet owners pay `RM 0–RM 30` (50%–60% charity split; remainder sustains core roadmap if opted in).
3. **Engine 3 — Low-MDR Rails (`P42`):** DuitNow CASA QR (`0.00%–0.50%`) saves **1.0%–1.7% of GMV** compared with credit-card-only checkouts (`1.5%–2.2%`).

### 3. Organizational & Open-Source Sustainability
- **Lean-Team Maintainable:** Zero exotic Kubernetes meshes; PetFinder.my's small team maintains standard HTML/CSS/JS, SQLite/D1, and one Python notebook.
- **Zero Vendor Lock-In:** Standard SQL, OpenAPI 3.1, AsyncAPI 2.6, S3-compatible R2 object storage, and ONNX portable weights (`MIT` / `CC BY 4.0`).

---

## Part IV — Technology Point of View

### 1. Stack Selection & Trade-Off Matrix
| Layer | Chosen Stack | Runner-Up Rejected | Key Trade-Off |
|---|---|---|---|
| **Frontend PWA** | Vanilla HTML5 / CSS3 / ES2022 + Web Manifest + SW | Next.js / Flutter Web | **Pros:** <300 KB, zero build drift, WCAG 2.2 AA native. **Cons:** manual component helpers (acceptable for lean scope) |
| **In-Browser ML** | Canvas 2D CLAHE + [ONNX Runtime Web](https://onnxruntime.ai/docs/tutorials/web/) (WebGPU → WASM SIMD → JS) | Server PyTorch / Vision API | **Pros:** \$0 GPU, privacy-safe, sub-30 ms–350 ms. **Cons:** cap model size ≤ 2 MB |
| **Edge API / Runtime** | Tier 1: Apps Script (Survey) / **Cloudflare Workers** (100k req/day free, 10 ms CPU) | AWS EC2 / Always-on FastAPI VM | **Pros:** global edge, scale-to-zero, \$0 idle. **Cons:** 10 ms CPU cap on free Workers requires lean handlers |
| **DB / Object Store** | **D1 (SQLite)** + **R2** (10 GB free, **\$0 egress**); Tier 2: Cloud Run + Firestore/PG (SG) | AWS S3 + RDS (high egress/idle fee) | **Pros:** R2 eliminates image-bandwidth bills; D1 gives ACID SQLite. **Cons:** shard hot rows >100k MAU |
| **Payment Rails (MY)** | **DuitNow QR** (primary), **TNG eWallet**, **FPX**, Card fallback via HitPay/Curlec/Fiuu | Stripe Card-only | **Pros:** ~3.0M touchpoints (`P42`), 0.00%–0.50% CASA MDR, BNM June 2028 aligned. **Cons:** acquirer KYC needed post-hackathon |
| **ML Training** | CPU Python (`scikit-learn`, `LightGBM`, `onnx`, `skl2onnx`, `OpenCV`) | Multi-GPU PyTorch LLM fine-tune | **Pros:** fast CPU training, interpretable, tiny artifacts, Green AI (`P58`). **Cons:** limited free-form text generation (handled by templates!) |
| **CI/CD & SDD** | GitHub Actions (`pages.yml`, `ingest-survey-issue.yml`, OpenAPI/JSON Schema check) | Manual FTP / Jenkins | **Pros:** automated, auditable, free public repo minutes |

### 2. Pricing Reference Check (Verified 2026 Docs)
- **Cloudflare Workers:** 100,000 req/day free (10 ms CPU/req); paid USD 0.30 / million req + USD 0.02 / million CPU ms ([Cloudflare Pricing](https://developers.cloudflare.com/workers/platform/pricing/)).
- **Cloudflare R2:** 10 GB storage, 1M Class A writes, 10M Class B reads free/mo; **\$0 internet egress** ([R2 Pricing](https://developers.cloudflare.com/r2/pricing/)).
- **Cloudflare D1:** Free tier daily read/write caps for early pilot; paid scales cleanly per row read/written ([D1 Pricing](https://developers.cloudflare.com/d1/platform/pricing/)).
- **DuitNow QR MDR (2026 MY):** Typically **0.00%–0.50%** CASA/debit (varies by bank acquirer; e.g., CIMB/Maybank MSME waivers vs RHB 0.35% CASA / 0.60% CC-funded as of Oct 2026) vs **1.00%–2.20%** cards ([QR Guide](https://info.thelaundro.com/duitnow-qr-ewallet-charges-malaysia-2026-mdr-guide/), [HitPay MY Fact-Check](https://hitpayapp.com/blog/qr-payment-gateway-malaysia-comparison)).

### 3. Commercial-Safe OSS License Compliance Matrix (Kaggle Rule Compliance)
| Component / Library | License | Commercial & Nonprofit Use? | Kaggle *AI Fur Good* Compliant? |
|---|---|---|---|
| **PawPulse Source & Specs** | `MIT` | Yes | **PASS** |
| **PawPulse Research & Architecture Docs** | `CC BY 4.0` | Yes | **PASS** |
| `scikit-learn` / `LightGBM` / `NumPy` / `pandas` | `BSD-3-Clause` / `MIT` | Yes | **PASS** |
| `onnxruntime-web` / `skl2onnx` / `OpenCV` | `MIT` / `Apache 2.0` | Yes | **PASS** |
| Any `CC BY-NC` / research-only dataset or model | Non-Commercial | **NO** | **BANNED (CI-blocked)** |
| Any `AGPL-3.0` server dependency | Strong copyleft | Risky for host integration | **AVOIDED** |
| Raw Kaggle Starter Datasets | Competition Use Only | **No public redistribution** | **NEVER committed or re-hosted** |
