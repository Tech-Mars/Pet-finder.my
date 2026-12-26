# 06 — Stakeholder Perspectives: Pet Owners POV & NGO / Shelter / Rescuer POV

> **Document Version:** 1.0.0 · **License:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)  
> **Grounded In:** Malaysian field survey `P11` (*N*=704), Asian shelter interviews `P10` (*n*=22), welfare/burnout literature `P21` & `P75`, pet-owner WTP `P28`, and Malaysian law (Act 772, PDPA Act A1727, LHDN s.44(6)).

---

## Part I — Pet Owners Point of View

### 1. Who Malaysian Pet Owners Really Are & What Keeps Them Up at Night
- **Market Reality (`P11` Munir et al., 2023, *N*=704 Klang Valley):** Estimated **402,500 owned dogs & 795,000 owned cats** alongside **~6M stray dogs & ~5M stray cats**. When asked about prior pet losses, Malaysian owners cited:
  - **Disease — 33.5%** (preventable with timely vaccinations, deworming & early checkups)
  - **Lost & unfound — 26.3%** (preventable with an instant collar QR tag & finder relay)
  - **Accidents — 20.3%** (indoor/secure-enclosure education)
- **Emotional Bond & Grief (`P73` Brooks et al., 2018, 17 studies):** Companion animals provide intense emotional stability during crises — *and* trigger deep practical/financial strain and severe bereavement when lost or ill. Tone matters: never guilt-trip pet owners; position PawPulse as a reassuring daily companion.
- **Who Actually Pays (`P28` Pearce et al., 2023, *n*=838):** Surprisingly, **income alone did NOT correlate with welfare WTP**. Younger owners, women (+USD 0.18/lb dog, +USD 0.35/lb cat marginal WTP), and cat owners paid more; households with children paid less. Therefore, PawPulse segments value by **species, household context, and emotional motivation** — never pricing out B40 Malaysians!

### 2. Why Pet Owners Choose PawPulse Over Generic Pet Apps (3-in-1 Utility Value)
| Feature | Real Owner Pain Solved | Monetization / Fundraising Hook | Zero-Cost Technical Edge |
|---|---|---|---|
| **1. Printable Lost-Pet Collar QR Tag** | Fear of losing a cat/dog (`26.3%` loss cause, `P11`) | Free utility drives organic trust & referrals; optional **PWYW RM 5–15** custom designer card | Client-side Canvas/SVG PDF — zero shipping (compliant with Kaggle purely-digital rule!) |
| **2. Digital Health & Rabies Vaccine Vault** | Forgetting vaccine boosters (`33.5%` disease + Perlis rabies adherence gap `P54`) | Daily/monthly care streaks unlock **1:1 sponsor micro-donations** for shelters | Local-first `IndexedDB` + optional encrypted sync; zero medical diagnosis liability |
| **3. Browser Dark-Photo Studio (CLAHE)** | Black cats & dark kampung dogs look blurry/harsh online (`P14`, *N*=1,004) | **PWYW "Shared Social Responsibility" (RM 0–RM 30, 60% to a named rescue pet)** — proven to beat fixed pricing (`P04`, *N*=113,047!) | 100% browser Canvas 2D — **\$0 server GPU**, zero private photo upload |

### 3. Pet Owner Trust, Friction & Pricing Expectations
- **Pricing Discipline:** Track A measures **Van Westendorp PSM (`A10`–`A13`, `P48`)** + **1–10 Certainty Calibration (`A14`)** and applies a **0.5× Loomis hypothetical-bias discount (`P44`)**. Example: if raw mean "Bargain" is RM 12/mo, plan conservative revenue around **RM 6/mo** until real checkout conversion proves higher.
- **No Subscription Fatigue:** Offer **RM 0 core utility forever**, plus optional PWYW one-off enhancements and sponsor-funded care streaks.
- **PDPA 2024 Privacy Assurance:** Home addresses and phone numbers **never appear on public QR collar pages** (use a privacy-safe masked contact relay form). Photos remain on-device during enhancement. Owners can export or delete everything instantly with their `PFM-XXXXXXXX` code (`Act A1727`).
- **Bereavement Compassion (`P73`):** Provide a gentle *"My pet has passed away"* setting that immediately pauses vaccine reminders and offers an optional memorial tribute donation without nagging notifications.

---

## Part II — NGO, Shelter, Independent Rescuer & TNR Feeder Point of View

### 1. Not One Homogeneous Segment — 4 Operational Tiers in Malaysia
| Tier | Examples | Tax Status (LHDN s.44(6)) | Biggest Operational Bottleneck | How PawPulse Adapts |
|---|---|---|---|---|
| **Tier A: Established Registered NGOs** | SPCA Selangor, PAWS, MNAWF | Often **approved** s.44(6) (cash-only, 10% income cap) | Donor fatigue, high vet & staffing payroll, scaling recurring monthly donors | Official s.44(6) receipt flow + sponsor-matched recurring wing campaigns + ESG reporting |
| **Tier B: Private Sanctuaries / Shelters** | Medium 50–300 animal refuges | Usually **non-44(6)** | Fixed rent/food cash-flow volatility (`P12`), scam distrust spillover (`P10`) | Direct-to-vet escrow + bulk food unit asks + public zero-overhead proof ledger |
| **Tier C: Independent Rescuers** | Solo/small fosterers (5–40 animals) | **No** s.44(6) | *"Selling tragedy"* exhaustion, unpaid midnight vet bills, public accusations of fraud | Clinic-direct invoice verification removes personal-bank suspicion instantly |
| **Tier D: Community TNR / CNVR Feeders** | Campus/neighborhood feeders (`P20`, `P56`) | **No** s.44(6) | Zero steady budget for spay/neuter (`RM 80–150`) & rabies shots | Zoned **CNVR Ring** micro-campaigns funding sterilization & vaccination milestones |

### 2. Solving the "Selling Tragedy" Trap & Scam Contagion (`P10`, `P12`)
In Whitfort et al.'s (2026, `P10`) 22 in-depth private shelter interviews, **13 of 22 operators condemned "selling tragedy"** — where posting graphic photos of injured animals hijacks emergency donations while starving quiet, routine care (food, litter, parasite meds, sterilization). Worse, widespread online rescue fraud (**SMACC: 1,022 fake links in 6 weeks; 832 scams in 3M posts**) causes legitimate Malaysian donors to scroll past honest rescuers.

**PawPulse's Answer for Rescuers:**
- **Dignified Non-Tragic Storytelling (`P10`, `P19`):** Replace gore photos with warm personality quirk chips + client-side brightened photos (`P14`).
- **Proof Over Begging:** One clinic invoice upload generates a cryptographic SHA-256 proof badge that *proves* honesty automatically — rescuers stop defending themselves in Facebook comments!
- **Surplus Clarity:** Pre-disclosing `surplus_rollover_policy` (`NEXT_LONG_WAIT_PET` / `SAME_SHELTER_GENERAL_CARE`) protects honest rescuers from angry donor accusations when a campaign raises RM 450 for a RM 380 vet bill.
- **Stable Cash Flow (`P12` Lord et al., 2014):** Low-cost ongoing promotion & fundraising lifts shelter mean monthly net income (*p* < 0.01) *without* raising variance — unlike unpredictable viral emergencies.

### 3. The Hard Burnout & Compassion Fatigue Guardrail (`P21`, `P75`)
Animal welfare personnel suffer high rates of **compassion fatigue, secondary traumatic stress, and moral conflict** (`P21` LaFollette et al., 2020; `P75` Kolsch et al., 2026, *n*=152 veterinarians). Any software requiring 30–60 minutes/day of CRM updates, copywriting, or spreadsheet reconciliation **will be abandoned within 30 days**.

| Weekly Rescuer Step | Time Required | How We Automate Away Admin |
|---|---:|---|
| Upload 1 phone photo (existing camera roll) | 20 sec | Auto-resize, EXIF GPS strip, optional CLAHE brighten |
| Tap 1–2 personality chips (e.g., *"Shy at first"*, *"Loves lap naps"*) | 10 sec | Deterministic EN/BM template turns chips into warm update copy (`P16`) |
| Forward vet PDF invoice *(or have clinic email it directly)* | 30 sec | SHA-256 hash + pre-filled clinic lookup + HITL check |
| Send thank-you notes to 20 donors | **0 sec** | System auto-dispatches bilingual `<24h` photo thank-you cards (`P30`) |
| **Total Weekly Rescuer Burden** | **~1–12 min/week** | Hard UX ceiling: **≤15 min/week** validated via Track C `C09` |

### 4. Malaysian Legal & Compliance Fit (Supporting, Never Policing)
- **Animal Welfare Act 2015 [Act 772]:** Shelter onboarding gently embeds a plain-language **Five Freedoms** checklist (Section 24) and licensing awareness (Peninsular MY & Labuan), supporting ethical care without penalizing tiny grassroots TNR feeders.
- **LHDN Subsection 44(6) Clarity:** Clear UI distinction ensures donors *never* mistakenly believe every rescue NGO is tax-deductible (`Hasil` explicitly reminds the public that NGO registration ≠ s.44(6) status, and only **cash** gifts up to **10% of aggregate income** qualify — never pet food/in-kind goods).
- **Equity for Long-Wait & Kampung Animals (`P13`–`P15`, `P18`):** Automatic Long-Wait Risk ranking steers recurring micro-sponsors toward older, black-coat, mixed-breed *anjing/kucing kampung* animals instead of letting cute puppies absorb 90% of donations.
- **Upstream Intake Prevention (`P17`):** Phase 2 adds a guided **Self-Rehoming Diversion Checklist** modeled on Ly & Protopopova (2023) (where **87.1% of dogs and 85.7% of cats** were diverted away from shelter intake!).
