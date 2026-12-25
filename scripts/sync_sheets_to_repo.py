#!/usr/bin/env python3
"""Export live Google Sheet Survey_Responses -> clean anonymized CSV for Kaggle/ML (PII stripped).

Usage:
    python3 scripts/sync_sheets_to_repo.py \
      --sheet-id 1gV5YhAU4f1vlMVUE_GJN4F76UpB7rWWMxLVhHwg0jRw \
      --out data/responses/survey_responses_anonymized.csv
"""
import argparse
import csv
import subprocess
import tempfile
from pathlib import Path

PII_COLUMNS = {"optional_contact_email"}


def main() -> None:
    parser = argparse.ArgumentParser(description="Sync Google Sheet responses to anonymized CSV.")
    parser.add_argument("--sheet-id", default="1gV5YhAU4f1vlMVUE_GJN4F76UpB7rWWMxLVhHwg0jRw")
    parser.add_argument("--tab", default="Survey_Responses")
    parser.add_argument("--out", default="data/responses/survey_responses_anonymized.csv")
    args = parser.parse_args()

    with tempfile.NamedTemporaryFile(suffix=".csv", delete=False) as tmp:
        tmp_path = Path(tmp.name)

    try:
        subprocess.run(
            [
                "gsheets", "readonly", "export", args.sheet_id,
                str(tmp_path), "--format", "csv", "--sheet", args.tab,
            ],
            check=True,
        )
        with open(tmp_path, encoding="utf-8-sig", newline="") as f:
            reader = csv.DictReader(f)
            fieldnames = [c for c in (reader.fieldnames or []) if c not in PII_COLUMNS]
            rows = []
            for r in reader:
                if not any((v or "").strip() for v in r.values()):
                    continue
                rows.append({c: r.get(c, "") for c in fieldnames})

        out_path = Path(args.out)
        out_path.parent.mkdir(parents=True, exist_ok=True)
        with open(out_path, "w", encoding="utf-8", newline="") as f:
            writer = csv.DictWriter(f, fieldnames=fieldnames)
            writer.writeheader()
            writer.writerows(rows)

        print(f"Synced {len(rows)} anonymized rows ({len(fieldnames)} cols, PII stripped) -> {out_path}")
    finally:
        tmp_path.unlink(missing_ok=True)


if __name__ == "__main__":
    main()
