# Audience Survey Methodology & Complete 73-Question Bank

> **License:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).  
> **Canonical Machine-Readable Schema:** [`data/survey_questions.json`](../data/survey_questions.json) · [`data/survey_questions.csv`](../data/survey_questions.csv)  
> **Live Interactive Survey Form:** Deployed via GitHub Pages from `docs/index.html` (EN / Bahasa Melayu toggle).

---

## 1. Why a 4-Track Branching Survey?

A single flat 73-question survey causes severe **satisficing and abandonment** (Krosnick, 1999 — `P45`). Instead, our instrument routes every respondent cleanly through **only ~20–24 relevant questions (5–7 minutes)** across 4 distinct stakeholders of the PetFinder.my ecosystem:

| Module | Questions | Target Respondent | Primary Purpose |
|---|---:|---|---|
| **CORE** | 10 | Everyone | Consent, role routing, locality (<25 km effect), RM income, past-12m giving anchor, DuitNow/TNG rails |
| **Track A — `PET_OWNER`** | 16 | Pet owners / pet parents | Pain points, Premium Feature Award choice, **Van Westendorp RM/mo PSM**, Certainty Calibration, PWYW vs Fixed vignette |
| **Track B — `ANIMAL_LOVER`** | 16 | Animal lovers & potential donors | Scroll-past friction, trust/vet-invoice drivers, IVE+Unit Asking & Match+Closer vignettes, gamification crowding-out, micro-donation WTP |
| **Track C — `RESCUER_SHELTER`** | 16 | Shelters, sanctuaries, TNR feeders, rescuers | Real animal load, >90-day long-wait share, monthly RM cost gap, **≤10–20 min/wk time budget**, invoice feasibility, AI helper ranking, fee ceiling |
| **Track D — `SPONSOR_PARTNER`** | 10 | Corporate CSR, pet brands, vet clinics, creators | Preferred sponsor model (1:1 match / CPA / overhead cover), RM budget & CPA, anti-bot audit proof, brand safety, LHDN ESG metrics |
| **CLOSING** | 5 | Everyone | Instructed-response attention check (`Z01`), open wishlist (`Z02`), deal-breaker (`Z03`), opt-in beta tester email (`Z05`, stripped from public releases) |
| **TOTAL** | **73** | **20–24 answered per person** | **83 canonical ML columns (incl. 10 metadata & FIT fraud-scoring fields)** |

---

## 2. Anti-Bias & FIT Data-Quality Architecture

Because charitable giving surveys are notoriously distorted by **social desirability bias (65% over-reporting — Lee & Sargeant 2011, `P43`)**, **hypothetical WTP inflation (2×–3× — Loomis 2011, `P44`)**, and **online survey bots (43%–45% — Brooks, Vo & Craig 2026, `P47`)**, this instrument embeds **seven layered defenses**:

1. **Past-Behavior Anchor (`Q08`, `A09`):** Asks strictly about actual past-12-month donations (`RM 0` explicitly normalized as completely okay) and currently paid pet apps before any hypothetical WTP item.
2. **Cheap-Talk Reminder (`A10`, `B12`):** Reminds respondents to consider their actual monthly budget before entering RM amounts.
3. **Van Westendorp Monotonicity (`A10`–`A13`):** Enforces `too_cheap <= bargain <= expensive <= too_expensive` client-side AND logs `vw_monotonic_valid` server-side.
4. **Certainty Calibration (`A14`, `B13`):** 1–10 certainty slider enables conservative WTP discounting (e.g., counting only ≥7/10 or ≥8/10 certainty responses, or applying a 0.5× Loomis factor in the Kaggle Notebook).
5. **Discrete-Choice Vignettes (`A15`, `B08`, `B09`):** Forced head-to-head trade-offs test Gneezy (2010) PWYW, Karlan & List (2007) 1:1 matching, Lee & Feeley (2016) IVE, Moche et al. (2024) unit asking, and Althoff & Leskovec (2015) Closer effect.
6. **FIT Low-Friction Fraud Scoring (`0–100`):** Combines invisible `aria-hidden` honeypot, `completion_seconds` floor, `Z01` instructed-response check (Meade & Craig 2012, `P46`), Van Westendorp consistency, and open-text qualitative richness — **without frustrating real humans behind hostile CAPTCHAs**.
7. **Ethical Anonymity & Withdrawal Code (`Q01`, `Z05`):** Modeled on Munir et al. (2023) UMREC protocol — every respondent receives a unique private `withdrawal_code` (`PFM-XXXXXXXX`) and `optional_contact_email` is stripped automatically before any public GitHub/Kaggle export.

---

## 3. Target Sample Sizes & Distribution Channels (Pre-Submission Plan)

| Track | Minimum Viable $N$ | Stretch Target $N$ | Recommended Distribution Channels |
|---|---:|---:|---|
| Track A (`PET_OWNER`) | 100 | 300+ | Malaysian cat/dog Facebook groups, Reddit `r/malaysia`, Instagram Pet Reels, local vet clinics |
| Track B (`ANIMAL_LOVER`) | 100 | 300+ | University clubs (Roots & Shoots Malaysia, student unions), WhatsApp community groups, TikTok |
| Track C (`RESCUER_SHELTER`) | 20 | 50+ | Direct outreach to independent rescuers, TNR feeder groups, Klang Valley/Penang/Johor shelters |
| Track D (`SPONSOR_PARTNER`) | 10 | 25+ | LinkedIn outreach to pet-food distributors, local vet clinics, CSR leads, pet creators |
| **Total Validated (FIT ≥ 70)** | **230+** | **675+** | *Plan to collect ~15%–25% buffer above target to allow clean FIT bot filtering.* |

---

## 4. Complete Question Bank Reference (Summary Table)

Full verbatim EN/BM wording, options, helper notes, citations, and bias rationale live in [`data/survey_questions.csv`](../data/survey_questions.csv) and Google Sheets tab `Question_Bank`.

### CORE (10 Questions)
- `Q01` (`consent_open_research`): Open-research anonymous consent (18+ / guardian permission) — `P11, P47`
- `Q02` (`audience_track`): Primary role router (`PET_OWNER` / `ANIMAL_LOVER` / `RESCUER_SHELTER` / `SPONSOR_PARTNER`) — `P10, P11, P39`
- `Q03` (`country_region`): State/region for <25 km proximity analysis — `P30, P32, P42`
- `Q04` (`age_group`): Age bracket (18–24 … 55+) — `P11, P28, P37`
- `Q05` (`gender`): Optional gender covariate — `P11, P28, P37`
- `Q06` (`household_income_rm`): Optional Malaysia B40/M40/T20 income band — `P11, P28`
- `Q07` (`has_children_in_household`): Children under 18 in household — `P28`
- `Q08` (`past_12m_animal_donations_rm`): Actual past-12m giving anchor (RM0 normalized) — `P43, P44`
- `Q09` (`petfinder_familiarity`): Brand familiarity baseline — `P11, P37`
- `Q10` (`preferred_payment_rails`): DuitNow QR, TNG eWallet, FPX, Card, etc. — `P39, P42`

### Track A — Pet Owners (16 Questions)
- `A01`–`A04`: Pet types (`po_pet_types`), count (`po_pet_count`), monthly spend RM (`po_monthly_spend_rm`), past pet emergencies/losses (`po_past_challenges`) — `P11, P28, P44`
- `A05`–`A07`: 1–5 severity/interest ratings for health records, lost-pet anxiety, and AI photo studio — `P04, P11, P14`
- `A08`–`A09`: Forced Top-1 paid feature choice (`po_top_feature_choice`) + current paid pet subscriptions (`po_free_vs_paid_current_apps`) — `P04, P11, P14, P43–P45`
- `A10`–`A13`: **Van Westendorp 4-Price Sensitivity Meter** (`vw_too_cheap_rm`, `vw_bargain_rm`, `vw_expensive_rm`, `vw_too_expensive_rm`) — `P44, P48`
- `A14`: **Certainty Calibration 1–10 slider** (`po_wtp_certainty_1_10`) — `P44`
- `A15`: **Pricing Vignette** (`po_pricing_model_vignette`): Fixed RM15/mo vs PWYW RM5–RM30 (60% to named pet) vs Sponsor-funded free care log — `P04, P05, P39`
- `A16`: Privacy & local-only ML comfort (`po_privacy_comfort`) — `P30, P37`

### Track B — Animal Lovers & Potential Donors (16 Questions)
- `B01`–`B02`: Scroll-past friction diagnosis (`dn_skip_reasons`) + last donation channel (`dn_last_channel`) — `P05, P06, P10, P37, P39, P42`
- `B03`–`B06`: S-O-R Trust Likert battery: direct vet invoice (`dn_trust_vet_invoice`), surplus rollover transparency (`dn_trust_surplus_rule`), <24h thank-you + photo update (`dn_trust_24h_thank_you`), sponsor-covered zero overhead (`dn_trust_zero_overhead`) — `P05, P10, P30, P37, P40`
- `B07`: Sustainable story framing (`dn_framing_tragedy_vs_hope`) — `P06, P07, P10, P20`
- `B08`: **Vignette B1 — Identifiable Victim + Unit Asking** (`dn_vignette_ive_unit`) — `P06–P09, P30, P32`
- `B09`: **Vignette B2 — 1:1 Match vs Closer Effect** (`dn_vignette_match_closer`) — `P03, P30, P31`
- `B10`–`B11`: Repeatable free daily gamified actions (`dn_gamification_mechanics`) + crowding-out risk Likert (`dn_gamif_crowding_out`) — `P24–P27, P29, P39`
- `B12`–`B13`: Micro-donation WTP (`dn_wtp_unit_rm`) + Certainty Calibration 1–10 (`dn_wtp_certainty_1_10`) — `P09, P43, P44`
- `B14`–`B16`: Viral share triggers (`dn_share_trigger`), cultural/species filter preference (`dn_species_preference`), local shelter preference (`dn_local_vs_urgent`) — `P01, P02, P11, P25, P30, P32, P37, P39`

### Track C — Shelters, Sanctuaries & Rescuers (16 Questions)
- `C01`–`C03`: Org/registration type (`rs_org_type`), animal load (`rs_animal_load`), >90-day long-wait share (`rs_long_wait_share`) — `P10, P12–P15, P18, P39`
- `C04`–`C06`: Monthly RM expense (`rs_monthly_expense_rm`), top cost pain (`rs_top_cost_category`), recurring funding gap % (`rs_funding_gap_pct`) — `P10–P12, P20`
- `C07`–`C08`: Current channels (`rs_current_channels`) + top 3 frustrations (`rs_biggest_pain_points`) — `P10, P21, P30, P37, P39`
- `C09`: **Weekly time budget** (`rs_weekly_time_budget`) — burnout guardrail — `P21, P45`
- `C10`–`C12`: Feasibility of vet invoice upload, direct-to-vet payout, and 1 weekly phone photo — `P10, P19, P30, P37`
- `C13`: Top-2 low-cost AI helpers (`rs_ai_tool_priorities`) — `P10, P13, P14, P16, P30`
- `C14`–`C16`: Acceptable fee ceiling (`rs_acceptable_fee_pct`), minimum worthwhile monthly RM lift (`rs_min_monthly_rm_worthwhile`), verified-badge buy-in (`rs_public_badge_willingness`) — `P05, P10, P12, P37, P39, P40`

### Track D — Corporate Sponsors, Brands, Vet Clinics & Creators (10 Questions)
- `D01`–`D02`: Org type & size (`sp_org_type`, `sp_org_size`) — `P03, P05, P39`
- `D03`–`D05`: Preferred sponsorship model (`sp_preferred_model`), monthly RM pilot budget (`sp_monthly_budget_rm`), fair CPA RM (`sp_acceptable_cpa_rm`) — `P03, P05, P22, P35, P36, P39, P44`
- `D06`–`D07`: Mandatory anti-fraud proofs (`sp_antifraud_requirements`) + brand safety against graphic injury posts (`sp_brand_safety_tragedy`) — `P10, P14, P35, P36`
- `D08`–`D10`: ESG/LHDN reporting KPIs (`sp_kpi_metrics`), local vs nationwide (`sp_local_matching`), demo/pilot interest (`sp_pilot_interest`) — `P22, P30, P32, P37, P39, P44`

### CLOSING (5 Questions)
- `Z01`: Instructed-response attention check (`attention_check_response` — pass iff `4 - Agree`) — `P46, P47`
- `Z02`–`Z03`: Open 1-sentence wishlist (`open_wishlist_feature`) + biggest skepticism/deal-breaker (`open_dealbreaker`) — `P10, P37, P47`
- `Z04`–`Z05`: Follow-up opt-in (`follow_up_interest`) + PII-isolated email (`optional_contact_email`, shown only if opted in) — `P11, P47`
