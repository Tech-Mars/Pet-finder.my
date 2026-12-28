#!/usr/bin/env python3
"""Headless Playwright visual & functional verifier for global_pet_research_dashboard.html."""

import os
import sys
from playwright.sync_api import sync_playwright

ARTIFACT_DIR = "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/4d40d5ee-0baf-4473-b09e-52a4ed4a0197"
SCRATCH = os.path.join(ARTIFACT_DIR, "scratch")
HTML_URL = "file://" + os.path.join(ARTIFACT_DIR, "global_pet_research_dashboard.html")
SHOTS = os.path.join(SCRATCH, "shots")
os.makedirs(SHOTS, exist_ok=True)

console_errors = []
page_errors = []

with sync_playwright() as p:
    exe = os.environ.get("CHROME_EXECUTABLE")
    browser = p.chromium.launch(executable_path=exe if exe and os.path.exists(exe) else None)
    page = browser.new_page(viewport={"width": 1440, "height": 900})
    page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
    page.on("pageerror", lambda err: page_errors.append(str(err)))

    page.goto(HTML_URL, wait_until="load")
    page.wait_for_timeout(400)

    # Check SVGs & KPIs
    kpi_count = page.locator("#kpiGrid .kpi").count()
    assert kpi_count == 8, f"Expected 8 KPIs, got {kpi_count}"
    page.screenshot(path=os.path.join(SHOTS, "overview.png"), full_page=True)

    # Test Countries tab + filter toggle
    page.click('[data-tab="countries"]')
    page.wait_for_timeout(200)
    all_rows = page.locator("#countryTable tbody tr").count()
    page.click('[data-funit="individual_fish"]')
    page.wait_for_timeout(150)
    indiv_rows = page.locator("#countryTable tbody tr").count()
    page.click('[data-funit="all"]')
    print(f"Countries rows: all={all_rows}, individual_fish={indiv_rows}")
    assert all_rows == 30 and indiv_rows >= 3

    # Test Costs tab
    page.click('[data-tab="costs"]')
    page.wait_for_timeout(250)
    page.screenshot(path=os.path.join(SHOTS, "costs.png"), full_page=True)

    # Test Food Waste tab + Per Capita toggle
    page.click('[data-tab="foodwaste"]')
    page.wait_for_timeout(200)
    page.click('#fwModePc')
    page.wait_for_timeout(200)
    fw_title = page.locator("#fwChartTitle").inner_text()
    assert "Per-Capita" in fw_title, f"Unexpected fw title: {fw_title}"
    page.screenshot(path=os.path.join(SHOTS, "foodwaste_pc.png"), full_page=True)

    # Test Legal tab
    page.click('[data-tab="legal"]')
    page.wait_for_timeout(250)
    page.screenshot(path=os.path.join(SHOTS, "legal.png"), full_page=True)

    # Test Demog tab + Dark Mode
    page.click('[data-tab="demog"]')
    page.click('#themeBtn')
    page.wait_for_timeout(250)
    page.screenshot(path=os.path.join(SHOTS, "demog_dark.png"), full_page=True)

    # Test Neon modal
    page.click('#neonBtn')
    page.wait_for_timeout(150)
    assert page.locator("#neonModal.open").count() == 1
    page.click('#neonClose')

    # Verify every SVG across DOM has elements
    svg_stats = page.evaluate("""() => Array.from(document.querySelectorAll('svg')).map(s => ({
        parent: s.parentElement ? s.parentElement.id : 'none',
        children: s.children.length
    }))""")
    print("SVG stats:", svg_stats)
    empty_svgs = [s for s in svg_stats if s["children"] < 3]
    assert not empty_svgs, f"Empty SVGs found: {empty_svgs}"

    browser.close()

print(f"Console errors: {len(console_errors)}, Page errors: {len(page_errors)}")
for e in console_errors: print("  [CONSOLE ERR]", e)
for e in page_errors: print("  [PAGE ERR]", e)
sys.exit(1 if (console_errors or page_errors) else 0)
