#!/usr/bin/env python3
"""Validate the profile repository.

- Every .svg in the repo is valid XML with an <svg> root, <title> and <desc>.
- Every local image/link referenced in README.md exists.
- No local link points to a missing anchor or file.
- No template placeholder is left and every image has alt text.

Exits with code 1 on any problem. Standard library only.
"""
from __future__ import annotations

import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path
from urllib.parse import unquote, urlparse

ROOT = Path(__file__).resolve().parent.parent
SVG_NS = "{http://www.w3.org/2000/svg}"
SKIP_DIRS = {".git", "node_modules", "dist", ".astro"}


def check_svgs() -> list[str]:
    errors = []
    for svg in sorted(ROOT.rglob("*.svg")):
        if SKIP_DIRS & set(svg.relative_to(ROOT).parts):
            continue
        rel = svg.relative_to(ROOT)
        try:
            root = ET.parse(svg).getroot()
        except ET.ParseError as exc:
            errors.append(f"{rel}: invalid XML ({exc})")
            continue
        if root.tag != f"{SVG_NS}svg":
            errors.append(f"{rel}: root is not <svg> (found {root.tag})")
        for tag in ("title", "desc"):
            el = root.find(f"{SVG_NS}{tag}")
            if el is None or not (el.text or "").strip():
                errors.append(f"{rel}: missing non-empty <{tag}>")
    return errors


def slugify(heading: str) -> str:
    s = heading.strip().lower()
    s = re.sub(r"<[^>]+>", "", s)
    s = re.sub(r"[^\w\- ]", "", s)
    return s.replace(" ", "-")


def readme_refs(text: str) -> list[str]:
    refs = re.findall(r"!?\[[^\]]*\]\(\s*<?([^)\s>]+)>?(?:\s+\"[^\"]*\")?\s*\)", text)
    refs += re.findall(r"""(?:src|href|srcset)\s*=\s*["']([^"']+)["']""", text)
    return refs


def check_readme() -> list[str]:
    readme = ROOT / "README.md"
    if not readme.exists():
        return ["README.md not found"]
    text = readme.read_text(encoding="utf-8")
    errors = []

    anchors = {slugify(h) for h in re.findall(r"^#{1,6}\s+(.+)$", text, flags=re.M)}
    for ref in readme_refs(text):
        url = urlparse(ref)
        if url.scheme in ("http", "https", "mailto", "tel"):
            continue
        if ref.startswith("#"):
            if unquote(ref[1:]) not in anchors:
                errors.append(f"README.md: missing anchor {ref}")
            continue
        path = unquote(url.path)
        if not path:
            continue
        target = (ROOT / path.lstrip("/")).resolve()
        if not target.is_relative_to(ROOT):
            errors.append(f"README.md: path outside the repository {ref}")
        elif not target.exists():
            errors.append(f"README.md: referenced file does not exist: {ref}")

    leftovers = re.findall(r"\[(?:YOUR|SEU|SUA|ex\.:|e\.g\.)[^\]]*\]|\[\.\.\.\]", text)
    errors += [f"README.md: leftover placeholder {p}" for p in leftovers]

    for m in re.finditer(r"<img\b[^>]*>", text):
        if not re.search(r"""\balt\s*=\s*["'][^"']+["']""", m.group(0)):
            errors.append(f"README.md: <img> without alt: {m.group(0)[:80]}")
    for alt, ref in re.findall(r"!\[([^\]]*)\]\(([^)]+)\)", text):
        if not alt.strip():
            errors.append(f"README.md: markdown image without alt: {ref}")
    return errors


def main() -> int:
    errors = check_svgs() + check_readme()
    for e in errors:
        print(f"::error::{e}")
    print(f"{len(errors)} problem(s) found")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
