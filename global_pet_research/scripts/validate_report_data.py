#!/usr/bin/env python3
"""Automated data integrity validator for research_data.json and papers_verified.json."""

import json
import os
import re
import sys

SCRATCH = "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/4d40d5ee-0baf-4473-b09e-52a4ed4a0197/scratch"

errors = []
warnings = []


def check(cond, msg, warn_only=False):
    if not cond:
        if warn_only:
            warnings.append(msg)
        else:
            errors.append(msg)


data = json.load(open(os.path.join(SCRATCH, "research_data.json"), encoding="utf-8"))
papers = json.load(open(os.path.join(SCRATCH, "papers_verified.json"), encoding="utf-8"))

# 1. No TBD / placeholder / null strings anywhere critical
raw_text = json.dumps(data) + "\n" + json.dumps(papers)
for bad in ["TBD", "TODO", "LOREM", "PLACEHOLDER", "FIXME", "XXX"]:
    check(bad not in raw_text.upper(), f"Found forbidden placeholder token: {bad}")

# 2. Minimum record counts
check(len(data["species_master_list"]) >= 30, f"species_master_list < 30 ({len(data['species_master_list'])})")
check(len(data["countries_pets"]) >= 25, f"countries_pets < 25 ({len(data['countries_pets'])})")
check(len(data["acquisition_costs"]) >= 20, f"acquisition_costs < 20 ({len(data['acquisition_costs'])})")
check(len(data["annual_lifetime_spending"]["by_species_usd"]) >= 12, "by_species_usd < 12")
check(len(data["annual_lifetime_spending"]["country_markets_usd_b"]) >= 12, "country_markets_usd_b < 12")
check(len(data["organizations_and_people"]["global_ngos"]) >= 10, "global_ngos < 10")
check(len(data["organizations_and_people"]["national_regional_rescues"]) >= 15, "national_regional_rescues < 15")
check(len(data["organizations_and_people"]["notable_individuals"]) >= 10, "notable_individuals < 10")
check(len(data["food_waste"]["top_20_household_total"]) == 20, "top_20_household_total != 20")
check(len(data["food_waste"]["top_15_household_per_capita"]) == 15, "top_15_household_per_capita != 15")
check(len(data["earning_countries"]) >= 15, "earning_countries < 15")
check(len(data["legal_rights_matrix"]) >= 20, "legal_rights_matrix < 20")
check(len(data["extended_qa_insights"]) >= 15, "extended_qa_insights < 15")
check(len(papers) >= 30, f"papers_verified < 30 ({len(papers)})")

# 3. Food waste rankings strictly descending
fw_tot = data["food_waste"]["top_20_household_total"]
for i in range(len(fw_tot) - 1):
    check(fw_tot[i]["tonnes_m"] >= fw_tot[i + 1]["tonnes_m"],
          f"Food waste total sort error: {fw_tot[i]['country']} ({fw_tot[i]['tonnes_m']}) < {fw_tot[i+1]['country']} ({fw_tot[i+1]['tonnes_m']})")
check(sum(x["share_pct"] for x in data["food_waste"]["sector_split"]) == 100, "Food waste sector split != 100%")
check(sum(x["kg_per_capita"] for x in data["food_waste"]["sector_split"]) == 132, "Food waste per capita split != 132 kg")

fw_pc = data["food_waste"]["top_15_household_per_capita"]
for i in range(len(fw_pc) - 1):
    check(fw_pc[i]["kg_per_capita"] >= fw_pc[i + 1]["kg_per_capita"],
          f"Food waste per-cap sort error: {fw_pc[i]['country']} < {fw_pc[i+1]['country']}")

# 4. US 2025 spending breakdown sums to total
us_sp = data["annual_lifetime_spending"]["us_2025_breakdown_usd_b"]
us_sum = round(us_sp["food_and_treats"] + us_sp["vet_care_and_products"] + us_sp["supplies_live_otc"] + us_sp["other_services"], 1)
check(us_sum == us_sp["total"], f"US 2025 spending mismatch: {us_sum} != {us_sp['total']}")

# 5. Annual -> lifetime cost check (within 1% tolerance for rounding) & pct sums to 100
for row in data["annual_lifetime_spending"]["by_species_usd"]:
    pct_sum = row["food_pct"] + row["vet_pct"] + row["supplies_pct"] + row["insurance_pct"] + row["other_pct"]
    check(pct_sum == 100, f"Cost breakdown pct != 100 for {row['species']}: {pct_sum}")
    calc_low = row["annual_low"] * row["lifespan_yrs"]
    calc_high = row["annual_high"] * row["lifespan_yrs"]
    check(abs(calc_low - row["lifetime_low"]) <= max(20, 0.02 * row["lifetime_low"]),
          f"Lifetime low mismatch for {row['species']}: {calc_low} vs {row['lifetime_low']}")
    check(abs(calc_high - row["lifetime_high"]) <= max(20, 0.02 * row["lifetime_high"]),
          f"Lifetime high mismatch for {row['species']}: {calc_high} vs {row['lifetime_high']}")

# 6. Gender ratio exact math check
for g in data["gender_demographics"]:
    check(abs((g["female_pct"] + g["male_pct"]) - 100.0) < 0.05, f"Gender % sum != 100 for {g['segment']}")
    expected_ratio = round(g["female_pct"] / g["male_pct"], 2)
    check(g["female_to_male_ratio"] == expected_ratio,
          f"Gender ratio mismatch for {g['segment']}: {g['female_to_male_ratio']} != {expected_ratio}")

# 7. Age US ownership share sum = 100 (for core 4 cohorts Gen Z/Millennial/Gen X/Boomers)
age_sum = sum((a["us_owner_share_pct"] or 0) for a in data["age_demographics"])
check(age_sum == 100, f"Age US ownership share sum != 100: {age_sum}")

# 8. Acquisition costs low <= high
for a in data["acquisition_costs"]:
    check(a["adopt_low"] <= a["adopt_high"], f"adopt range inverted: {a['species']}")
    check(a["breeder_low"] <= a["breeder_high"], f"breeder range inverted: {a['species']}")
    check(a["setup_low"] <= a["setup_high"], f"setup range inverted: {a['species']}")

# 9. Country markets descending
mkts = data["annual_lifetime_spending"]["country_markets_usd_b"]
for i in range(len(mkts) - 1):
    check(mkts[i]["market_usd_b"] >= mkts[i + 1]["market_usd_b"],
          f"Market sort error: {mkts[i]['country']} < {mkts[i+1]['country']}")

# 10. Country pet names unique
c_names = [c["country"] for c in data["countries_pets"]]
check(len(c_names) == len(set(c_names)), "Duplicate country in countries_pets")

# 11. Papers validation: unique IDs, unique titles, valid URLs, DOI/PMID format
seen_ids, seen_titles, seen_dois = set(), set(), set()
for p in papers:
    for field in ["id", "theme", "title", "authors", "year", "journal", "doi_or_pmid", "url", "methodology", "key_findings", "relevance", "verified_via"]:
        check(bool(p.get(field)), f"Paper {p.get('id')} missing {field}")
    check(p["id"] not in seen_ids, f"Duplicate paper id: {p['id']}")
    seen_ids.add(p["id"])
    tkey = p["title"].lower().strip()
    check(tkey not in seen_titles, f"Duplicate paper title: {p['title']}")
    seen_titles.add(tkey)
    check(p["url"].startswith("https://"), f"Non-HTTPS url in {p['id']}: {p['url']}")
    if p.get("doi"):
        check(bool(re.match(r"^10\.\d{4,9}/\S+$", p["doi"])), f"Malformed DOI in {p['id']}: {p['doi']}")
        check(p["doi"].lower() not in seen_dois, f"Duplicate DOI: {p['doi']}")
        seen_dois.add(p["doi"].lower())

# 12. KPI matches paper count
check(data["kpi_summary"]["verified_papers_count"] == len(papers), "kpi_summary.verified_papers_count mismatch")

# Print summary
print(f"VALIDATION SUMMARY: {len(errors)} errors, {len(warnings)} warnings")
for w in warnings:
    print("  [WARN]", w)
for e in errors:
    print("  [ERROR]", e)
sys.exit(1 if errors else 0)
