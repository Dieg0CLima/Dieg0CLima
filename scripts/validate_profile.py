#!/usr/bin/env python3
"""Valida o repositório de perfil.

- Todo .svg do repositório é XML válido, com raiz <svg>, <title> e <desc>.
- Toda imagem/link local referenciado no README.md existe.
- Nenhum link local aponta para âncora ou arquivo inexistente.

Sai com código 1 se encontrar qualquer problema. Só usa a biblioteca padrão.
"""
from __future__ import annotations

import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path
from urllib.parse import unquote, urlparse

ROOT = Path(__file__).resolve().parent.parent
SVG_NS = "{http://www.w3.org/2000/svg}"
SKIP_DIRS = {".git", "node_modules"}


def check_svgs() -> list[str]:
    errors = []
    for svg in sorted(ROOT.rglob("*.svg")):
        if SKIP_DIRS & set(svg.relative_to(ROOT).parts):
            continue
        rel = svg.relative_to(ROOT)
        try:
            root = ET.parse(svg).getroot()
        except ET.ParseError as exc:
            errors.append(f"{rel}: XML inválido ({exc})")
            continue
        if root.tag != f"{SVG_NS}svg":
            errors.append(f"{rel}: raiz não é <svg> (encontrado {root.tag})")
        for tag in ("title", "desc"):
            el = root.find(f"{SVG_NS}{tag}")
            if el is None or not (el.text or "").strip():
                errors.append(f"{rel}: falta <{tag}> com texto")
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
        return ["README.md não encontrado"]
    text = readme.read_text(encoding="utf-8")
    errors = []

    anchors = {slugify(h) for h in re.findall(r"^#{1,6}\s+(.+)$", text, flags=re.M)}
    for ref in readme_refs(text):
        url = urlparse(ref)
        if url.scheme in ("http", "https", "mailto", "tel"):
            continue
        if ref.startswith("#"):
            if unquote(ref[1:]) not in anchors:
                errors.append(f"README.md: âncora inexistente {ref}")
            continue
        path = unquote(url.path)
        if not path:
            continue
        target = (ROOT / path.lstrip("/")).resolve()
        if not target.is_relative_to(ROOT):
            errors.append(f"README.md: caminho fora do repositório {ref}")
        elif not target.exists():
            errors.append(f"README.md: arquivo referenciado não existe: {ref}")

    leftovers = re.findall(r"\[(?:SEU|SUA|ex\.:)[^\]]*\]|\[\.\.\.\]", text)
    errors += [f"README.md: placeholder esquecido {p}" for p in leftovers]

    for m in re.finditer(r"<img\b[^>]*>", text):
        if not re.search(r"""\balt\s*=\s*["'][^"']+["']""", m.group(0)):
            errors.append(f"README.md: <img> sem alt: {m.group(0)[:80]}")
    for alt, ref in re.findall(r"!\[([^\]]*)\]\(([^)]+)\)", text):
        if not alt.strip():
            errors.append(f"README.md: imagem markdown sem alt: {ref}")
    return errors


def main() -> int:
    errors = check_svgs() + check_readme()
    for e in errors:
        print(f"::error::{e}")
    print(f"{len(errors)} problema(s) encontrado(s)")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
