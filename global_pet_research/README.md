# Global Companion Animal Research (Verified by Google Neon)

A comprehensive, verified global research report, structured dataset, academic literature review (47 works), and zero-CDN interactive HTML dashboard examining companion animals worldwide.

## Contents

| File / Folder | Description |
| :--- | :--- |
| [`global_pet_research_report.md`](./global_pet_research_report.md) | Full ~17,449-word report covering 34 species, 30 countries, acquisition & lifetime costs, owner spending, NGOs helping ownerless animals, UNEP 2024 food waste, earning animals & legal rights, age/sex demographics, 18 Q&A insights, and 47 academic works |
| [`global_pet_research_dashboard.html`](./global_pet_research_dashboard.html) | Self-contained, offline-ready interactive dashboard (10 tabs, 16 pure-SVG charts, dark/light theme, CSV export, print CSS, zero external CDN dependencies) |
| [`google_neon_verification_report.md`](./google_neon_verification_report.md) | Two-round live web-grounded verification report conducted by Google Neon (23 Round 1 patches applied, Round 2 sign-off, and verbatim approval reasoning) |
| [`data/research_data.json`](./data/research_data.json) | Validated structured JSON backing all report tables and dashboard charts |
| [`data/papers_verified.json`](./data/papers_verified.json) | 47 verified academic works (44 peer-reviewed articles + 1 commentary + 1 LSE report + 1 NYU consensus declaration) |
| [`data/verification_status.json`](./data/verification_status.json) | Machine-readable verification status record (`VERIFIED_AND_APPROVED`, 2 rounds) |
| [`scripts/`](./scripts/) | Python validator, report/dashboard generators, Playwright verifier, and optional external `verify_with_google_neon.py` REST verifier |

## Verification Summary

- **Status:** `VERIFIED_AND_APPROVED` by **Google Neon** (2026-12-26, 2-round live web-grounded audit; `validate_report_data.py`: `0 errors, 0 warnings`; Playwright check: 16 SVGs, 0 console/page errors).
- **Attribution & Terms:** Academic metadata enriched via the Europe PMC Open Access API (https://europepmc.org/ — please review Europe PMC's terms of use), PubMed/Crossref, ProPublica IRS Form 990 filings, and the UNEP Food Waste Index Report 2024.
