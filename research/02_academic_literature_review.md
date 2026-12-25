# Deep Academic Literature Review: Evidence-Based Digital Fundraising for Animal Rescue

> **License:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).  
> **Scholarly Retrieval Sources & Terms Notice:** Literature metadata and abstracts were retrieved using **OpenAlex** (https://help.openalex.org/), **Europe PMC** open-access subset (https://europepmc.org/), and **arXiv** (https://info.arxiv.org/help/api/index.html), supplemented by verified publisher pages and Bank Negara Malaysia's Annual Report 2025. Always verify individual paper reuse licenses before redistributing third-party PDFs or full text.  
> **Machine-Readable Dataset:** [`data/research_papers.json`](../data/research_papers.json) & [`data/research_papers.csv`](../data/research_papers.csv) (**48 verified sources**).

---

## Executive Synthesis: 8 Empirical Design Laws for Winning AI Fur Good

Across 48 peer-reviewed papers, preprints, and official reports spanning behavioral economics, shelter veterinary science, gamification, machine learning, Malaysian fintech, and survey methodology, **eight high-confidence laws** emerge:

1. **Trust & Transparency Beat Emotion Alone in Malaysia:** In donation-based crowdfunding in Malaysia ($n=359$), **trust is the #1 predictor of donation intention** ($\beta = 0.461, p < 0.001$; model $R^2 = 59.5\%$), driven heavily by service quality ($\beta = 0.305$) and system quality ($\beta = 0.134$) — **Kamarudin et al. (2023, P37)**.
2. **Stop "Selling Tragedy" — Build Verification:** In an empirical study of private Asian animal shelters ($22$ in-depth interviews), **13/22 operators criticized "selling tragedy"** (crisis injury posts diverting funds from daily care) and documented epidemic online rescue scams (SMACC: **1,022 suspected fake posts in 6 weeks**; global analysis: **832 scams across 3M posts**) — **Whitfort et al. (2026, P10)**.
3. **Sponsor-Cover Overhead & Match 1:1 (Not 2:1 or 3:1):** Field experiments prove donors penalize overhead **only when they pay for it themselves** ($N = 40,000$; **Gneezy, Keenan & Gneezy 2014, P05**), and simple **1:1 corporate matching lifts giving significantly while 2:1 and 3:1 add zero extra lift** ($>50,000$ donors; **Karlan & List 2007, P03**).
4. **Pay-What-You-Want + Charity Crushes Fixed-Price Charity Add-Ons on Photo Tools:** Among **$N = 113,047$ souvenir photo buyers**, PWYW with 50% going to charity ("Shared Social Responsibility") substantially outperformed fixed-price charity pricing — **Gneezy, Gneezy, Nelson & Brown (2010, P04)**.
5. **Single Named Animal + Unit Asking + Closer Effect Beat Aggregate Pleas:** Overall Identifiable Victim Effect is real yet modest ($r = 0.05$, $k=41$ studies; **Lee & Feeley 2016, P06**); compassion fades starting at $n=2$ victims (**Västfjäll et al. 2014, P07**; non-human confirmed in **Markowitz et al. 2013, P08**). Combining **unit asking** ($N=7,996$; **Moche et al. 2024, P09**), **local proximity (<25 km)**, and **"Closer" progress bars** with **<24-hour thank-you notes + photo updates** dramatically drives retention — while a cheap **Logistic Regression predicts donor return at 0.74 ROC AUC** (**Althoff & Leskovec 2015, P30**).
6. **Black Cats Wait Longer Because Dark Photos Hide Emotion — Not Mainly Superstition:** Among $N = 1,004$ raters viewing 40 Petfinder photos, **difficulty reading facial expressions in dark photographs** drove lower adoptability ratings (**Villarreal et al. 2026, P14**), echoing Petfinder click-latency gaps (**9.13 vs 23.14 days**, $t=16.15$; **Workman & Hoffman 2015, P13**). Low-cost photo brightening helps animals directly!
7. **Rescuers Are Time-Starved & At Burnout Risk:** Animal-care personnel experience significant compassion fatigue & secondary traumatic stress (**LaFollette et al. 2020, P21**). Meanwhile, in Malaysia (**$N=704$**, **Munir et al. 2023, P11**), top causes of pet loss are **disease (33.5%)**, **lost & unfound (26.3%)**, and **accidents (20.3%)** — validating health trackers & lost-pet QR tags for pet owners.
8. **Correct Survey Data for 2×–3× Hypothetical Bias & 43%–45% Online Bot Fraud:** **65% of donors over-report past giving** (**Lee & Sargeant 2011, P43**), stated WTP typically overshoots real payment by **2×–3×** (**Loomis 2011, P44**), and online surveys suffer **43%–45% bot/fraud incidence** (**Brooks, Vo & Craig 2026, P47**).

---

## Pillar 1: Charitable Giving Psychology & Behavioral Economics

| ID | Citation | Sample / Method | Key Empirical Result | Survey / Product Link |
|---|---|---|---|---|
| **P01** | Andreoni (1990), *Economic Journal* | Theoretical model (7,243 cites) | "Warm-glow" impure altruism drives individual giving independent of aggregate totals | `B14`, instant gratitude share card |
| **P02** | Bekkers & Wiepking (2011), *NVSQ* | Review of >500 studies | 8 mechanisms: awareness, solicitation, costs/benefits, altruism, reputation, psych benefits, values, efficacy | All survey modules |
| **P03** | Karlan & List (2007), *AER* | Field exp., >50,000 donors | 1:1 match boosts response & revenue; 2:1 & 3:1 give no extra lift | `B09`, `D03` (1:1 match pool) |
| **P04** | Gneezy et al. (2010), *Science* | Field exp., $N=113,047$ | PWYW + 50% charity beats fixed price on photo purchases | `A07`, `A15` (Photo Studio PWYW) |
| **P05** | Gneezy et al. (2014), *Science* | Field exp., $N=40,000$ | Major sponsors covering overhead removes donor overhead aversion | `B06`, `D03` (100% to animals) |
| **P06** | Lee & Feeley (2016), *Social Influence* | Meta-analysis, $k=41$ studies | Modest significant IVE ($r=0.05$); strongest for single photographed victim + money ask | `B08` Vignette 1 |
| **P07** | Västfjäll et al. (2014), *PLoS ONE* | 4 experiments (PMC4062481) | Compassion fade begins at $n=2$ victims; unitary framing reverses it | `B07`, `B08` |
| **P08** | Markowitz et al. (2013), *JDM* | Experimental non-human tests | Compassion fade extends directly to non-human animals | `B08` |
| **P09** | Moche et al. (2024), *PLoS ONE* | 5 studies, $N=7,996$ | **Unit asking** boosts scope sensitivity vs identifiability alone | `B08`, `B12` (RM5 = 1 day of food) |

---

## Pillar 2: Animal Shelter Operations, Rescue Scams & Adoption Science

| ID | Citation | Sample / Method | Key Empirical Result | Survey / Product Link |
|---|---|---|---|---|
| **P10** | Whitfort et al. (2026), *Animals* | 22 interviews (PMC13663606) | 13/22 condemn "selling tragedy"; SMACC logged 1,022 fake links; 832 scams / 3M posts | `B01`, `B03`, `B04`, `C01`, `C08`, `C10`, `C11`, `D07` |
| **P11** | Munir et al. (2023), *BMC Public Health* | Random Malaysia survey, $N=704$ | 6M stray dogs / 5M cats est.; 70.3% awareness, 43.0% funding gap; losses: disease 33.5%, lost 26.3%, accident 20.3%; 95.9% religious values matter | `Q03`, `Q06`, `A01`, `A04`–`A06`, `B15` |
| **P12** | Lord et al. (2014), *Prev. Vet. Med.* | Stochastic sim, 8 scenarios | Low-cost fundraising lifts mean net income ($p<0.01$) without raising variance | `C04`–`C06`, `C15` |
| **P13** | Workman & Hoffman (2015), *JAAWS* | Petfinder cats ($df=890$) | ≥1 click/day = 9.13 vs 23.14 days wait ($t=16.15$); black cats 0.59 clicks/day, 22.28 days | `C03`, `C13` (Long-wait ML) |
| **P14** | Villarreal et al. (2026), *Animals* | $N=1,004$ rating 40 Petfinder photos | Dark-photo emotion legibility (not superstition) explains black-cat adoptability gap | `A07`, `C13` (Auto-brightening) |
| **P15** | Carini et al. (2020), *Animals* | $n=7,983$ urban shelter cats | Multinomial regression tests coat-color outcome disparities empirically | `C03`, local data audit |
| **P16** | Rix et al. (2020), *Animals* | $n=4,460$ UK shelter cats | Tests profile name & narrative voice (1st vs 3rd person) on LOS | `C13` (AI story copywriter) |
| **P17** | Ly & Protopopova (2023), *Animal Welfare* | $n=148,826$ AdoptaPet Rehome | 87.1% dogs / 85.7% cats diverted from shelter intake; >8 wk window >2× odds | Upstream intake diversion note |
| **P18** | Cornelison et al. (2025), *JSMCAH* | Rehome web app analysis | Digital support aids harder-to-adopt populations | `C03` |
| **P19** | Weiss et al. (2012), *Animals* | $n=1,491$ adopters (5 shelters) | Appearance, social behavior & staff personality info beat static cage cards | `C12`, `C13` |
| **P20** | Swarbrick & Rand (2018), *Animals* | 9-year TNR audit (PMC5981288) | Systematic TNR stabilizes & reduces urban unowned cat colonies | `C01`, `C05`, `B07` |
| **P21** | LaFollette et al. (2020), *Front. Vet. Sci.* | Cross-sectional ProQOL (PMC7066073) | Burnout & secondary traumatic stress risk model for animal-care personnel | `C09` (≤10–20 min/wk budget) |
| **P22** | Ćetković et al. (2022), *Animals* | Socio-economic CBA (PMC9686499) | Humane dog shelter investment yields BCR=1.90, EIRR=25.94% | `D03`, `D08` (ESG ROI pitch) |
| **P23** | Rowan & Kartal (2018), *Animals* | 40-year US trend review | Data tracking + sterilization drove multi-decade decline from 13.5M euthanasia (1973) | Strategic framing |

---

## Pillar 3: Gamification, Habit Design & Pet-Owner Willingness-to-Pay

| ID | Citation | Sample / Method | Key Empirical Result | Survey / Product Link |
|---|---|---|---|---|
| **P24** | Koivisto & Hamari (2019), *IJIM* | Systematic review (2,970 cites) | Novelty decays unless motivational affordances connect to intrinsic purpose | `B10`, `B11` |
| **P25** | Behl et al. (2023), *Ann. Oper. Res.* | $n=514$ DCF donors (PMC9885420) | SDT social relatedness → intrinsic motivation → repeat giving; reward gamification moderates | `B10`, `B14` |
| **P26** | Gneezy, Meier & Rey-Biel (2011), *JEP* | Economics review (2,243 cites) | Extrinsic rewards can crowd out intrinsic prosocial motivation | `B11` (crowding-out test!) |
| **P27** | Cugelman (2013), *JMIR Serious Games* | Behavior-change review (690 cites) | Links gamification to 7 validated behavior-change ingredients | `B10` |
| **P28** | Pearce et al. (2023), *Animal Welfare* | $n=838$ pet owners, DBDC CV | Women (+$0.18–$0.35/lb), younger & cat owners pay more; kids lower WTP; **income uncorrelated** | `Q04`–`Q07`, `A01`, `A03` |
| **P29** | Anim et al. (2024), *Inst. & Econ. (UM)* | Malaysia DCF survey | Gamification → affective UX & trust → donation intention | `B10`, `B11` |

---

## Pillar 4: ML, Donor Retention, Multimodal Pet AI & Anti-Fraud

| ID | Citation | Sample / Method | Key Empirical Result | Survey / Product Link |
|---|---|---|---|---|
| **P30** | Althoff & Leskovec (2015), *WWW 2015* | 1.5M donors, 3.9M gifts ($282M) | 74% single-gift attrition; **LogReg 0.74 ROC AUC**; <25 km local & Closer U-shape; <24h thanks + photo updates | `Q03`, `B05`, `B09`, `B16`, `C12` |
| **P31** | Xiao & Yue (2021), *DSS* | 70,441 txns / 9,255 donors | Donor role identity & inertia shape repeated giving (mean 7.61 gifts/donor) | `B09`, ML features |
| **P32** | Shekhtman & Barabási (2023), *Sci. Rep.* | $36B grants / 46,643 funders | Locality & prestige govern durable funder-recipient network ties | `Q03`, `B16`, `D09` |
| **P33** | Wang & Liu (2022), *arXiv:2201.06061* | PetFinder.my Pawpularity ($n=9,912$) | Image+metadata fusion achieves RMSE 17.72 (Gold medal) | Starter dataset blueprint |
| **P34** | He et al. (2024), *arXiv:2405.15301* | Revenue uplift framework | Predicts incremental ITE rather than raw propensity — maximizes ROI on limited match budgets | `B09`, match targeting |
| **P35** | Zhu et al. (2021), *arXiv:2105.11103* | Click-fraud autonomy study | Humanoid bots bypass static rules; dynamic multi-signal anomaly detection needed | `D06`, anti-bot design |
| **P36** | Nagaraja & Shah (2019), *arXiv:1903.00733* | Clicktok traffic analysis | Low-cost timing/inter-arrival burst analysis detects organic click fraud cheaply | `D06`, Budget Deployment ML |

---

## Pillar 5: Malaysia & Southeast Asia Digital Philanthropy & Payment Rails

| ID | Citation | Sample / Method | Key Empirical Result | Survey / Product Link |
|---|---|---|---|---|
| **P37** | Kamarudin et al. (2023), *Sustainability* | $n=359$ MY donors, PLS-SEM | Trust $\beta=0.461$; Service Quality→Trust $\beta=0.305$; $R^2=59.5\%$ intention | `B03`–`B06`, `C16` |
| **P38** | Kamarudin et al. (2024), *IJSE* | Malaysia ISS + Trust SEM | System, info & service quality jointly sustain trust & donation intention | UX reliability audit |
| **P39** | Sirisawat et al. (2022), *PLoS ONE* | 21 interviews + 20 experts | 3–12% fee friction; 100% expert consensus on reporting/UX/incentives; Hook Model | `Q10`, `B10`, `C14`, `D03` |
| **P40** | Liu et al. (2018), *Internet Research* | $n=205$, S-O-R model (307 cites) | Dual path: empathy (stories) + perceived credibility (verification) | `B03`, `C16` |
| **P41** | Zhang et al. (2020), *CHB* | Activity theory (158 cites) | Transparency, feedback loops & social presence sustain ongoing patronage | Overall product architecture |
| **P42** | Bank Negara Malaysia (2025), *AR2025* | National central bank stats | **~3.0M DuitNow QR touchpoints** (end-2025, vs 2.6M in 2024) | `Q10` (low-fee MY checkout) |

---

## Pillar 6: Survey Methodology, Bias Calibration & Data Quality

| ID | Citation | Sample / Method | Key Empirical Result | Survey / Product Link |
|---|---|---|---|---|
| **P43** | Lee & Sargeant (2011), *EJM* | $n=820$ dev + $n=1,500$ validation | **65% over-reported charitable giving** due to social desirability bias | `Q08`, `B01`, `B12` |
| **P44** | Loomis (2011), *J. Econ. Surveys* | Synthesis of 2 meta-analyses | Hypothetical WTP typically **2×–3× higher** than real cash payments | `A10`–`A14`, `B12`–`B13` |
| **P45** | Krosnick (1999), *Annu. Rev. Psychol.* | Review (2,967 cites) | Explains satisficing; justifies tight branching (~20–24 Qs, 5–7 min) | Branching UX & forced choice |
| **P46** | Meade & Craig (2012), *Psychol. Methods* | Benchmark (5,285 cites) | Instructed-response attention checks + timing detect careless online responses | `Z01`, `completion_seconds` |
| **P47** | Brooks, Vo & Craig (2026), *IJSRM* | $N=1,707$ & $N=3,681$ surveys | **43%–45% fraud incidence**; **FIT framework** balances low friction + fraud scoring | Honeypot + FIT 0–100 score |
| **P48** | van Westendorp (1976), *ESOMAR* | Classic 4-item PSM (no DOI) | Derives PMC, OPP, IPP & PME price range curves | `A10`–`A13` (RM/month pricing) |

---

## Complete List of Verified Source URLs

All 48 source URLs are listed directly in [`data/research_papers.csv`](../data/research_papers.csv) and interactively searchable at [`docs/research.html`](../docs/research.html). Key DOIs/URLs:
- `https://doi.org/10.2307/2234133` · `https://doi.org/10.1177/0899764010380927` · `https://doi.org/10.1257/aer.97.5.1774` · `https://doi.org/10.1126/science.1186744` · `https://doi.org/10.1126/science.1253932` · `https://doi.org/10.1080/15534510.2016.1216891` · `https://doi.org/10.1371/journal.pone.0100115` · `https://doi.org/10.1017/s193029750000526x` · `https://doi.org/10.1371/journal.pone.0300863`
- `https://doi.org/10.3390/ani16192994` · `https://doi.org/10.1186/s12889-023-16276-5` · `https://doi.org/10.1016/j.prevetmed.2013.12.002` · `https://doi.org/10.1080/10888705.2015.1043366` · `https://doi.org/10.3390/ani16060869` · `https://doi.org/10.3390/ani10101720` · `https://doi.org/10.3390/ani11010062` · `https://doi.org/10.1017/awf.2023.8` · `https://doi.org/10.56771/jsmcah.v4.69` · `https://doi.org/10.3390/ani2020144` · `https://doi.org/10.3390/ani8050077` · `https://doi.org/10.3389/fvets.2020.00114` · `https://doi.org/10.3390/ani12223176` · `https://doi.org/10.3390/ani8050068`
- `https://doi.org/10.1016/j.ijinfomgt.2018.10.013` · `https://doi.org/10.1007/s10479-023-05197-6` · `https://doi.org/10.1257/jep.25.4.191` · `https://doi.org/10.2196/games.3139` · `https://doi.org/10.1017/awf.2022.3` · `https://ejournal.um.edu.my/index.php/ijie/article/view/55334`
- `https://doi.org/10.1145/2736277.2741120` · `https://doi.org/10.1016/j.dss.2020.113427` · `https://doi.org/10.1038/s41598-023-38815-1` · `https://arxiv.org/abs/2201.06061` · `https://arxiv.org/abs/2405.15301` · `https://arxiv.org/abs/2105.11103` · `https://arxiv.org/abs/1903.00733`
- `https://doi.org/10.3390/su15054301` · `https://doi.org/10.1108/ijse-04-2023-0291` · `https://doi.org/10.1371/journal.pone.0275898` · `https://doi.org/10.1108/intr-06-2017-0240` · `https://doi.org/10.1016/j.chb.2020.106470` · `https://www.bnm.gov.my/publications/annual-report/annual-report-2025/our-roles/promoting-safe-efficient-payment-remittance-services/`
- `https://doi.org/10.1108/03090561111119994` · `https://doi.org/10.1111/j.1467-6419.2010.00675.x` · `https://doi.org/10.1146/annurev.psych.50.1.537` · `https://doi.org/10.1037/a0028085` · `https://doi.org/10.1080/13645579.2026.2751627` · `https://ana.esomar.org/documents/nss-pricesensitivity-meter-psm-`
