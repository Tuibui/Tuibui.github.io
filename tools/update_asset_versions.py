#!/usr/bin/env python3
"""Version shared assets in the static pages using their content hashes."""

import hashlib
from pathlib import Path
import re


ROOT = Path(__file__).resolve().parent.parent
ASSETS = ("assets/css/style.css", "data/projects.js", "assets/js/main.js")
PAGES = ("index.html", "projects.html", "project.html")


def main():
    versions = {
        asset: hashlib.sha256((ROOT / asset).read_bytes()).hexdigest()[:12]
        for asset in ASSETS
    }
    updates = {}
    for page in PAGES:
        original = (ROOT / page).read_text(encoding="utf-8")
        updated = original
        for asset, version in versions.items():
            pattern = re.compile(
                r'(?P<quote>["\'])' + re.escape(asset)
                + r'(?:\?v=[a-f0-9]+)?(?P=quote)'
            )
            updated, count = pattern.subn(
                lambda match: f'{match["quote"]}{asset}?v={version}{match["quote"]}',
                updated,
            )
            if count != 1:
                raise SystemExit(f"Expected one reference to {asset} in {page}; found {count}.")
        if updated != original:
            updates[page] = updated

    for page, content in updates.items():
        (ROOT / page).write_text(content, encoding="utf-8")
        print(f"Updated {page}")
    if not updates:
        print("Asset versions are current.")


if __name__ == "__main__":
    main()
