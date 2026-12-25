# PetFinder.my — AI Fur Good: Hackathon Intelligence Report

> **License:** This documentation and research synthesis is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Source code in this repository is licensed under the MIT License.  
> **Official Competition Page:** https://www.kaggle.com/competitions/petfinder-ai-fur-good  
> **Official Citation:** Andy Koh, Addison Howard, and Martyna Plomecka. *PetFinder.my - AI Fur Good*. https://www.kaggle.com/competitions/petfinder-ai-fur-good, 2026. Kaggle.

---

## 1. Executive Summary

**PetFinder.my — AI Fur Good** is a global **$50,000 USD Kaggle Research Hackathon** sponsored by Malaysia's leading animal welfare platform (**PetFinder.my**, founded 2008 in Petaling Jaya, Selangor; **28,000+ rescuers/shelters**, **230,000+ animals listed**, and **89,000+ adoptions**). While PetFinder.my's two previous Kaggle competitions (*Adoption Prediction* and *Pawpularity Contest*) helped optimize pet profiles for faster adoption, **AI Fur Good** tackles the harder half of animal rescue: **building sustainable, low-cost, purely digital fundraising systems powered by real data science or machine learning**.

Instead of a passive, ignored `"Donate Now"` button or expensive LLM wrappers that cost more to run than they raise, winning solutions must transform everyday pet-lover moments, shelter storytelling, or high-utility pet-owner tools into **steady, fraud-resistant funding for food, rescue, sterilization, and veterinary care**.

| Key Attribute | Official Value |
|---|---|
| **Format** | Kaggle Research Hackathon (Live System + Public Notebook + Writeup + Video) |
| **Start Date** | December 15, 2026 |
| **Final Submission Deadline** | **February 28, 2027 at 11:59 PM UTC** (March 1, 2027 05:29 AM IST / 07:59 AM MYT) |
| **Anticipated Winners** | April 30, 2027 *(subject to judging volume)* |
| **Team Limit** | Up to **5 members**; **1 final submission** per team |
| **Points / Medals** | Does not award Kaggle Points or Medals |
| **Participation Snapshot (Dec 25, 2026)** | 3,493 entrants · 258 participants · 251 teams · 251 submissions |
| **Winner License** | **OSI Open Source** (MIT or Apache 2.0 for ML + app code) and **CC BY 4.0** for docs — **must permit commercial & nonprofit use** |

---

## 2. Prize Pool & Dual-Win Strategy ($50,000 USD)

Teams are **eligible to win both a Main Track award AND a Category Award**:

| Track / Award | Prize | What Wins |
|---|---|---|
| **Main Track — 1st Place** | **$20,000** | Highest overall 100-point rubric score |
| **Main Track — 2nd Place** | **$10,000** | Second-highest overall score |
| **Main Track — 3rd Place** | **$5,000** | Third-highest overall score |
| **Budget Deployment Award** | **$5,000** | Highest-scoring overall system with **near-zero hosting & inference cost** (classical ML, browser ONNX/WebGPU, static hosting) without sacrificing quality |
| **Community Engagement Award** | **$5,000** | Best data-backed system turning **verified community engagement, everyday actions, or creator content** into funding — including **bot & abuse filtering** |
| **Premium Feature Award** | **$5,000** | Best **digital tool or premium feature** that pet owners willingly pay/donate a few dollars to use (e.g., health tracker, photo tool, adoption page builder, game) |

> **Strategic Insight:** The highest expected-value architecture targets the **Main Track + Budget Deployment Award + one primary wedge (either Community Engagement OR Premium Feature)** — combining ultra-low-cost classical/edge ML (near-zero cost per 1,000 MAU) with empirically validated willingness-to-pay and verified anti-bot economics.

---

## 3. Official 100-Point Evaluation Rubric

Every category is graded **0–4** and scaled to its weight (`grade / 4 × weight`). Reviewers **first shortlist the Top 100 entries solely via the ≤3-minute demo video** before conducting full technical checks.

| Category | Weight | Score = 4 ("Excellent") Standard | How This Survey & Research Directly Helps |
|---|---|---|---|
| **Data Science & Modeling** | **30%** | Genuine ML/DS solves a core product problem; sound validation, sensible baselines, honest error analysis. | Produces clean, calibrated primary audience data (83 columns, FIT anti-fraud scored) to validate donor personas, WTP, uplift nudges, and retention predictors alongside PetFinder.my starter datasets. |
| **Impact & Viability** | **30%** | Realistic path from user activity to money; credible reasons for pet owners/donors/sponsors to pay; practical bot/abuse safeguards. | Grounded in 48 verified papers + 4-track demand validation (Pet Owners, Donors, Shelters, Sponsors) — including **past-behavior anchoring, Van Westendorp pricing, certainty calibration, and anti-fraud checks**. |
| **Functionality & UX** | **20%** | Reliable live demo on fresh inputs; clean link to Notebook model; intuitive UX handling edge cases. | Bilingual EN/BM survey portal models WCAG-accessible, mobile-first, low-friction UX; Track C captures real rescuer time budgets (**<10–20 min/week** constraint!). |
| **Operating Cost & Margin** | **10%** | Affordable hosting & inference per 1,000 active users vs expected funds raised (classical ML, cached outputs, client-side inference win). | Unit economics simulator compares Budget Static/ONNX vs Hybrid Cached vs Heavy LLM APIs using empirically validated ARPU & CPA figures. |
| **Writeup & Demo Video** | **10%** | Clear problem, method, cost math, validation results & limitations in **≤1,500 words** and **≤3-min YouTube video**. | Open-text dealbreaker question (`Z03`) and bias-calibrated WTP tables supply honest, judge-ready evidence & limitations. |

---

## 4. Judging Panel Profile

Understanding who judges your entry clarifies what resonates:

1. **Andy Koh ("Mongrel Jedi")** — Founder & CEO, PetFinder.my. Prioritizes **four pillars** emphasized in his official welcome post: **Innovative** (makes giving fun), **Real** (models do genuine work), **Affordable** (low running cost), and **Safe** (practical bot/abuse protection).
2. **Martyna Plomecka** — Research Scientist, Google DeepMind. Expects **rigorous ML evaluation, proper baselines, honest error analysis, ablation studies, and zero data leakage**.
3. **Kelvin Cheah** — General Manager, SPCA Selangor. Evaluates **real Malaysian shelter operational fit**, time constraints, donor trust, sterilization/TNR realities, and avoiding "selling tragedy" fatigue.
4. **TP Lim** — Founder & President, Jane Goodall's Roots & Shoots Malaysia. Values **community youth engagement, verifiable education/advocacy actions, ethics, and measurable sustainability**.
5. **Benjamin Minixhofer** — AI researcher (JKU Linz) & PetFinder.my AI Task Force. Focuses on **technical elegance, efficient inference, reproducibility, and easy maintenance by PetFinder.my**.

---

## 5. Strict Eligibility & Compliance Guardrails

Violating any rule below risks **disqualification**:

- **Purely Digital Fundraising Only:** No physical merchandise, warehousing, or shipping/delivery logistics. (Digital QR flyer generators or virtual sponsorship boards are allowed; printing/shipping physical goods is not.)
- **ZERO Scraping of Live PetFinder.my:** Never scrape, crawl, or query live `petfinder.my` production endpoints or copy live listing data.
- **Commercial-Friendly Licensing Only (Host FAQ):** Even if free to download, **`CC BY-NC` or "academic/research use only" external datasets or pretrained models are prohibited.** Use only commercially permissible licenses (`CC0`, `CC BY`, `MIT`, `Apache 2.0`).
- **No Raw Starter Dataset Redistribution:** You may display a small subset of PetFinder.my starter photos in your live demo/video with credit to PetFinder.my, but **do not offer raw starter datasets for public download**.
- **Required Deliverables (All Submitted Before Feb 28, 2027 11:59 PM UTC):**
  1. **Kaggle Writeup** (≤1,500 words) explaining who pays, how money reaches shelters/rescuers, simulated vs live payment hooks, validation results, and **monthly hosting + inference cost per 1,000 active users vs expected funds raised**.
  2. **Media Gallery:** Cover image, product screenshots, and **≤3-minute YouTube walkthrough video**.
  3. **Public End-to-End Kaggle Notebook** containing the real data science / ML pipeline.
  4. **Live Working Project URL** (kept online through judging; rate-limited / capped or judge-gated if using paid APIs).
  5. **Public GitHub Repository** (if code lives outside the Kaggle Notebook) with OSI license & reproducible training/inference docs.
  6. **No Secrets in Public Artifacts:** Never embed API keys or passwords in public Writeups or attached Notebooks (use a separate private notebook shared only with `Mongrel Jedi` and `Martyna Plomecka` if judge login is needed).

---

## 6. Provided Optional Starter Datasets

Total starter archive on Kaggle: **173,794 files (3.52 GB: 82.7k `.jpg`, 91.1k `.json`, 15 `.csv`, 99 columns)**:

1. **PetFinder.my Adoption Prediction** (`14,993` labeled pet profiles): Tabular attributes (species, breed, age, health, vaccination, deworming, sterilization, adoption fee), text descriptions with sentiment metadata, photos with image metadata, and historical `AdoptionSpeed` (0 = same day … 4 = no adoption after 100 days).
2. **PetFinder.my Pawpularity Contest** (`9,912` photo records): Pet photos paired with 12 binary photo-composition flags (focus, eyes, face, near, action, accessory, group, blur, etc.) and normalized `Pawpularity` score (page-view popularity proxy).
3. **Permitted Complementary Data:** Free, commercially usable external data (veterinary benchmarks, nonprofit benchmarks, click/bot logs), documented synthetic transaction logs, and **original consented primary audience survey data** collected via this repository's web portal!

---

## 7. Competitive Landscape Snapshot (From Public Discussions)

Early public ideas posted on the Kaggle Discussion tab reveal emerging clusters — helping our team differentiate cleanly:
- **Long-wait sponsorship boards** (e.g., *Padrinho Rápido*): Crowdsourcing sponsorships for pets at highest risk of waiting >90 days.
- **Pet-owner care logs unlocking funds** (*Paw Daily*): Pet owners log daily care habits to trigger donations for long-waiting animals.
- **Casual browser mini-games** (*Pet House Puzzle*, *Snowy Rink Pet Rescue*): 60-second games with ad/sponsor hooks.
- **Community questions around data/compliance:** Rescuers and entrants repeatedly ask for anonymized donation benchmarks, embedded model weights in static demos, and commercial-use licensing compliance.

**White-Space Opportunity:** Few teams combine **(a) real primary empirical survey validation across all 4 stakeholder sides (pet owners, donors, shelters, and sponsors) with bias calibration**, **(b) direct-to-vet / invoice-verified trust architecture tackling the "selling tragedy" scam problem**, **(c) ultra-cheap browser/classical ML (distilled long-wait risk + dark-photo brightening + logistic retention + click-fraud Isolation Forest)**, and **(d) Malaysia-native DuitNow QR / TNG / bilingual EN+BM UX**.
