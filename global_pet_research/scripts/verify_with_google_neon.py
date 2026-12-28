#!/usr/bin/env python3
"""Multi-round adversarial fact-verification verifier for Google Neon (gemini-4-neon).

Calls the official Gemini Developer API generateContent endpoint using Python stdlib only.
Follows Google Cloud Gemini 4 Neon API rules (Dec 2026):
  - Uses thinkingConfig.thinkingLevel = "HIGH" (or "XHIGH"); never thinkingBudget / MINIMAL.
  - Enables built-in Google Search grounding via tools: [{"google_search": {}}].
  - Reads GEMINI_API_KEY strictly from environment variable (never prints or logs it).
  - Supports --dry-run to validate payload serialization without network calls or API keys.
  - Loops up to --max-rounds rounds until Google Neon returns APPROVED = true,
    recording every round, grounding metadata, and Neon's verbatim approval reasoning.
"""

import argparse
import json
import os
import sys
import time
import urllib.error
import urllib.request

API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-4-neon:generateContent"

SYSTEM_INSTRUCTION = """You are Google Neon (gemini-4-neon), acting as an independent, rigorous, adversarial scientific and statistical fact-checker.
Your job is to audit a comprehensive global research report on companion animals (pet populations, country stats, acquisition costs, owner spending, charities/philanthropists, UNEP food waste, working/earning animals, legal rights, age/gender demographics, extended Q&As, and peer-reviewed academic citations).

Use Google Search grounding aggressively to cross-check:
1. Numeric accuracy & recency (2024–2026 sources, distinguishing owned vs. stray, aquaria vs. individual fish).
2. Legal/regulatory accuracy (US Pet Trusts all 50 states + DC, Spain Law 17/2021, UK Sentience Act 2022, Belgium Art. 7bis 2024, Ecuador Estrellita 2022, Argentina Sandra/Cecilia, Colombia Chucho reversal 2020, NY Happy denial 2022, Pakistan Kaavan 2020, India Nagaraja 2014 + Jallikattu 2023).
3. Institutional/factual accuracy (Humane World for Animals Feb 2025 rebrand, ProPublica Form 990s, Gunther VI myth debunk, Soi Dog >1.6M end-2025, UNEP Food Waste Index 2024 confidence tiers).
4. Academic citations (DOIs, PMIDs, PMCIDs, authors, study designs, avoiding causal overstatement).
5. Internal consistency across tables, ratios, rankings, and caveats.

Respond strictly with valid JSON matching the requested schema:
{
  "round": integer,
  "approved": boolean,
  "overall_confidence_score": integer (0-100),
  "summary_verdict": "APPROVED" | "REVISE",
  "verified_claims_sample": [{"claim": string, "status": "VERIFIED" | "QUALIFIED" | "DISPUTED", "evidence": string}],
  "issues_found": [{"severity": "CRITICAL" | "MAJOR" | "MINOR", "section": string, "claim": string, "correction_needed": string, "source_url": string}],
  "missing_nuances": [string],
  "approval_reasoning": string (detailed, substantive reasoning in your own voice explaining WHY you approved or rejected the research)
}
Only set approved = true if ZERO CRITICAL issues and ZERO unresolved MAJOR issues remain and you are genuinely satisfied with accuracy, sourcing, and nuance."""

RESPONSE_SCHEMA = {
    "type": "OBJECT",
    "properties": {
        "round": {"type": "INTEGER"},
        "approved": {"type": "BOOLEAN"},
        "overall_confidence_score": {"type": "INTEGER"},
        "summary_verdict": {"type": "STRING", "enum": ["APPROVED", "REVISE"]},
        "verified_claims_sample": {
            "type": "ARRAY",
            "items": {
                "type": "OBJECT",
                "properties": {
                    "claim": {"type": "STRING"},
                    "status": {"type": "STRING", "enum": ["VERIFIED", "QUALIFIED", "DISPUTED"]},
                    "evidence": {"type": "STRING"}
                },
                "required": ["claim", "status", "evidence"]
            }
        },
        "issues_found": {
            "type": "ARRAY",
            "items": {
                "type": "OBJECT",
                "properties": {
                    "severity": {"type": "STRING", "enum": ["CRITICAL", "MAJOR", "MINOR"]},
                    "section": {"type": "STRING"},
                    "claim": {"type": "STRING"},
                    "correction_needed": {"type": "STRING"},
                    "source_url": {"type": "STRING"}
                },
                "required": ["severity", "section", "claim", "correction_needed"]
            }
        },
        "missing_nuances": {"type": "ARRAY", "items": {"type": "STRING"}},
        "approval_reasoning": {"type": "STRING"}
    },
    "required": [
        "round",
        "approved",
        "overall_confidence_score",
        "summary_verdict",
        "verified_claims_sample",
        "issues_found",
        "missing_nuances",
        "approval_reasoning"
    ]
}


def build_payload(report_md: str, data_json_str: str, papers_json_str: str, round_num: int, prev_feedback: str, thinking_level: str, use_schema: bool = True) -> dict:
    # Place static report/data content first to maximize Gemini 4 implicit caching (>=4096 tokens)
    static_block = (
        "=== GLOBAL PET RESEARCH REPORT (MARKDOWN) ===\n"
        f"{report_md}\n\n"
        "=== STRUCTURED DATASET (research_data.json) ===\n"
        f"{data_json_str}\n\n"
        "=== ACADEMIC PAPERS (papers_verified.json) ===\n"
        f"{papers_json_str}\n"
    )
    dynamic_prompt = (
        f"Audit Round {round_num}.\n"
        "Verify every major quantitative claim, legal ruling, charity financial figure, food waste ranking, "
        "demographic ratio, and academic citation using Google Search grounding.\n"
        + (f"Previous round feedback to verify resolved:\n{prev_feedback}\n" if prev_feedback else "")
        + "Return ONLY the JSON object conforming to the schema."
    )
    gen_cfg = {
        "maxOutputTokens": 16384,
        "thinkingConfig": {"thinkingLevel": thinking_level},
    }
    if use_schema:
        gen_cfg["responseMimeType"] = "application/json"
        gen_cfg["responseSchema"] = RESPONSE_SCHEMA
    return {
        "system_instruction": {"parts": [{"text": SYSTEM_INSTRUCTION}]},
        "contents": [
            {"role": "user", "parts": [{"text": static_block + "\n" + dynamic_prompt}]}
        ],
        "tools": [{"google_search": {}}],
        "generationConfig": gen_cfg,
    }


def call_neon(payload: dict, api_key: str, timeout_s: int = 240) -> dict:
    body = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(
        API_URL,
        data=body,
        headers={
            "Content-Type": "application/json",
            "x-goog-api-key": api_key,
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=timeout_s) as resp:
        return json.loads(resp.read().decode("utf-8"))


def write_markdown_summary(out_path: str, log_entries: list, final_entry: dict):
    lines = [
        "# Google Neon (`gemini-4-neon`) Verification Report",
        "",
        f"- **Model:** `gemini-4-neon`",
        f"- **Endpoint:** `{API_URL}`",
        f"- **Rounds Executed:** {len(log_entries)}",
        f"- **Final Verdict:** **{final_entry['verdict']['summary_verdict']}** (Confidence: {final_entry['verdict']['overall_confidence_score']}/100)",
        f"- **Timestamp (UTC):** {final_entry['timestamp_utc']}",
        "",
        "## Google Neon's Verbatim Approval / Final Reasoning",
        "",
        "> " + final_entry["verdict"]["approval_reasoning"].replace("\n", "\n> "),
        "",
        "## Round-by-Round Audit Summary",
        ""
    ]
    for e in log_entries:
        v = e["verdict"]
        lines.append(f"### Round {e['round']} — {v['summary_verdict']} (Score: {v['overall_confidence_score']}/100)")
        lines.append(f"- Issues Found: {len(v['issues_found'])}")
        for iss in v["issues_found"]:
            src = f" ([source]({iss['source_url']}))" if iss.get("source_url") else ""
            lines.append(f"  - **[{iss['severity']}]** `{iss['section']}`: {iss['claim']} — {iss['correction_needed']}{src}")
        if v.get("missing_nuances"):
            lines.append("- Missing Nuances:")
            for mn in v["missing_nuances"]:
                lines.append(f"  - {mn}")
        if e.get("grounding_sources"):
            lines.append(f"- Google Search Grounding Sources Cited: {len(e['grounding_sources'])}")
        lines.append("")
    with open(out_path, "w", encoding="utf-8") as f:
        f.write("\n".join(lines))


def extract_json(text: str) -> dict:
    """Parse JSON directly or extract JSON object from fenced/wrapped model output."""
    s = text.strip()
    if s.startswith("```"):
        lines = s.splitlines()
        if lines and lines[0].startswith("```"):
            lines = lines[1:]
        if lines and lines[-1].strip().startswith("```"):
            lines = lines[:-1]
        s = "\n".join(lines).strip()
    try:
        return json.loads(s)
    except json.JSONDecodeError:
        start = s.find("{")
        end = s.rfind("}")
        if start != -1 and end != -1 and end > start:
            return json.loads(s[start : end + 1])
        raise


def main():
    parser = argparse.ArgumentParser(description="Verify research report with Google Neon (gemini-4-neon).")
    parser.add_argument("--report", required=True, help="Path to Markdown report")
    parser.add_argument("--data", required=True, help="Path to research_data.json")
    parser.add_argument("--papers", required=True, help="Path to papers_verified.json")
    parser.add_argument("--out-dir", required=True, help="Directory to save logs and reports")
    parser.add_argument("--thinking-level", default="HIGH", choices=["LOW", "MEDIUM", "HIGH", "XHIGH"])
    parser.add_argument("--max-rounds", type=int, default=4)
    parser.add_argument("--round-num", type=int, default=None, help="Run a single specific round (appending to existing log)")
    parser.add_argument("--prev-feedback-file", default=None, help="Optional file with prior-round feedback JSON/text")
    parser.add_argument("--dry-run", action="store_true", help="Build and validate request payload without calling API")
    args = parser.parse_args()

    os.makedirs(args.out_dir, exist_ok=True)
    report_md = open(args.report, encoding="utf-8").read()
    data_str = open(args.data, encoding="utf-8").read()
    papers_str = open(args.papers, encoding="utf-8").read()

    # Sanity-check inputs parse as JSON
    json.loads(data_str)
    json.loads(papers_str)

    start_round = args.round_num if args.round_num is not None else 1
    prev_feedback = ""
    if args.prev_feedback_file:
        prev_feedback = open(args.prev_feedback_file, encoding="utf-8").read().strip()

    payload = build_payload(report_md, data_str, papers_str, start_round, prev_feedback, args.thinking_level, use_schema=True)
    payload_bytes = len(json.dumps(payload).encode("utf-8"))
    approx_tokens = payload_bytes // 4

    if args.dry_run:
        assert "thinkingBudget" not in json.dumps(payload), "thinkingBudget forbidden on gemini-4-neon"
        assert "temperature" not in payload["generationConfig"], "use default temperature on gemini-4-neon"
        assert payload["generationConfig"]["thinkingConfig"]["thinkingLevel"] in ("LOW", "MEDIUM", "HIGH", "XHIGH")
        assert payload["tools"] == [{"google_search": {}}]
        assert payload_bytes > 1000
        print(json.dumps({
            "dry_run": "PASS",
            "model": "gemini-4-neon",
            "endpoint": API_URL,
            "thinking_level": args.thinking_level,
            "round_num": start_round,
            "payload_bytes": payload_bytes,
            "approx_input_tokens": approx_tokens,
            "unified_limit_tokens": 1048576,
            "fits_context": approx_tokens < 900000,
            "api_key_present": bool(os.environ.get("GEMINI_API_KEY"))
        }, indent=2))
        sys.exit(0)

    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key:
        print("ERROR: GEMINI_API_KEY environment variable is missing. Cannot call gemini-4-neon.", file=sys.stderr)
        print("Set GEMINI_API_KEY securely (Settings > Environment or credential prompt) and re-run.", file=sys.stderr)
        sys.exit(2)

    log_path = os.path.join(args.out_dir, "neon_verification_log.json")
    log_entries = []
    if args.round_num is not None and os.path.exists(log_path):
        try:
            loaded = json.load(open(log_path, encoding="utf-8"))
            if isinstance(loaded, list):
                log_entries = loaded
        except Exception:
            log_entries = []

    rounds_to_run = [args.round_num] if args.round_num is not None else list(range(1, args.max_rounds + 1))
    approved = False
    use_schema = True

    for rnd in rounds_to_run:
        print(f"Starting Google Neon verification round {rnd} (thinkingLevel={args.thinking_level}, schema={use_schema})...")
        req_payload = build_payload(report_md, data_str, papers_str, rnd, prev_feedback, args.thinking_level, use_schema=use_schema)
        try:
            resp = call_neon(req_payload, api_key)
        except urllib.error.HTTPError as e:
            err_body = e.read().decode("utf-8", errors="replace")[:1000]
            if e.code == 400 and use_schema and ("response" in err_body.lower() or "schema" in err_body.lower() or "search" in err_body.lower() or "mime" in err_body.lower()):
                print(f"  HTTP 400 with responseSchema+google_search; retrying without responseSchema/responseMimeType...")
                use_schema = False
                req_payload = build_payload(report_md, data_str, papers_str, rnd, prev_feedback, args.thinking_level, use_schema=False)
                try:
                    resp = call_neon(req_payload, api_key)
                except urllib.error.HTTPError as e2:
                    err_body2 = e2.read().decode("utf-8", errors="replace")[:1000]
                    print(f"HTTP {e2.code} from gemini-4-neon (fallback): {err_body2}", file=sys.stderr)
                    sys.exit(3)
            else:
                print(f"HTTP {e.code} from gemini-4-neon: {err_body}", file=sys.stderr)
                sys.exit(3)
        except Exception as e:
            print(f"Request error: {e}", file=sys.stderr)
            sys.exit(4)

        cand = (resp.get("candidates") or [{}])[0]
        parts = (cand.get("content") or {}).get("parts") or []
        text = "".join(p.get("text", "") for p in parts if not p.get("thought"))
        verdict = extract_json(text)

        gm = cand.get("groundingMetadata") or {}
        chunks = gm.get("groundingChunks") or []
        sources = [
            {"title": c.get("web", {}).get("title"), "uri": c.get("web", {}).get("uri")}
            for c in chunks if c.get("web")
        ]

        entry = {
            "round": rnd,
            "timestamp_utc": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
            "model": "gemini-4-neon",
            "thinking_level": args.thinking_level,
            "used_response_schema": use_schema,
            "usage_metadata": resp.get("usageMetadata", {}),
            "grounding_queries": gm.get("webSearchQueries", []),
            "grounding_sources": sources,
            "verdict": verdict
        }
        log_entries.append(entry)
        with open(log_path, "w", encoding="utf-8") as f:
            json.dump(log_entries, f, indent=2, ensure_ascii=False)

        print(f"  Round {rnd}: {verdict['summary_verdict']} | Score={verdict['overall_confidence_score']} | Issues={len(verdict['issues_found'])}")
        if verdict.get("approved") is True:
            approved = True
            break
        prev_feedback = json.dumps(verdict.get("issues_found", []), ensure_ascii=False)

    write_markdown_summary(
        os.path.join(args.out_dir, "google_neon_verification_report.md"),
        log_entries,
        log_entries[-1]
    )
    print(f"Done. Approved={approved}. Reports saved to {args.out_dir}.")
    sys.exit(0 if approved else 10)


if __name__ == "__main__":
    main()
