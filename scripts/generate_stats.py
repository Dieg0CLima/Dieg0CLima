#!/usr/bin/env python3
"""Gera profile/stats.svg e profile/top-langs.svg a partir da API GraphQL do GitHub.

Uso:
    GITHUB_TOKEN=... python scripts/generate_stats.py [--user LOGIN] [--out-dir profile]

Só usa a biblioteca padrão. O login padrão vem de GITHUB_REPOSITORY_OWNER
(definido automaticamente no GitHub Actions).

Escolhas deliberadas:
- Estrelas e linguagens contam apenas repositórios PÚBLICOS, não-fork, do próprio
  usuário, para o card nunca expor nada privado, seja qual for o token usado.
- Commits são os do último ano (contributionsCollection), como no gráfico do perfil.
- A saída não tem data/hora: o SVG só muda quando os números mudam, então o
  workflow só faz commit quando há mudança real.
- O rank segue a fórmula do github-readme-stats (MIT, anuraghazra): média
  ponderada de CDFs exponencial/log-normal convertida em percentil.
"""
from __future__ import annotations

import argparse
import json
import math
import os
import sys
import urllib.request
from pathlib import Path
from xml.sax.saxutils import escape

API = "https://api.github.com/graphql"

QUERY = """
query($login: String!, $cursor: String) {
  user(login: $login) {
    login
    name
    followers { totalCount }
    contributionsCollection {
      totalCommitContributions
      totalPullRequestReviewContributions
    }
    pullRequests { totalCount }
    issues { totalCount }
    repositories(first: 100, after: $cursor, ownerAffiliations: OWNER,
                 isFork: false, privacy: PUBLIC) {
      pageInfo { hasNextPage endCursor }
      nodes {
        stargazerCount
        languages(first: 20, orderBy: {field: SIZE, direction: DESC}) {
          edges { size node { name } }
        }
      }
    }
  }
}
"""

# Paleta (a mesma do banner: preto, azul Carbon, branco)
BG0, BG1, GRID = "#000000", "#161616", "#262626"
BLUE, BLUE_DARK = "#0f62fe", "#0043ce"
TEXT, TEXT_2, TEXT_3 = "#ffffff", "#c6c6c6", "#8d8d8d"
LANG_COLORS = ["#0f62fe", "#4589ff", "#78a9ff", "#a6c8ff", "#d0e2ff", "#6f6f6f"]
SANS = "'IBM Plex Sans', 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
MONO = "'IBM Plex Mono', 'JetBrains Mono', Consolas, 'Liberation Mono', monospace"
W, H = 480, 200


def graphql(token: str, variables: dict) -> dict:
    body = json.dumps({"query": QUERY, "variables": variables}).encode()
    req = urllib.request.Request(
        API,
        data=body,
        headers={
            "Authorization": f"bearer {token}",
            "Content-Type": "application/json",
            "User-Agent": "profile-stats-generator",
        },
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        payload = json.load(resp)
    if payload.get("errors"):
        raise RuntimeError(f"Erro da API GraphQL: {payload['errors']}")
    return payload["data"]


def fetch(token: str, login: str) -> dict:
    cursor = None
    stars = 0
    langs: dict[str, int] = {}
    user = None
    while True:
        data = graphql(token, {"login": login, "cursor": cursor})
        user = data["user"]
        if user is None:
            raise RuntimeError(f"Usuário '{login}' não encontrado")
        repos = user["repositories"]
        for repo in repos["nodes"]:
            stars += repo["stargazerCount"]
            for edge in repo["languages"]["edges"]:
                name = edge["node"]["name"]
                langs[name] = langs.get(name, 0) + edge["size"]
        if not repos["pageInfo"]["hasNextPage"]:
            break
        cursor = repos["pageInfo"]["endCursor"]
    cc = user["contributionsCollection"]
    return {
        "login": user["login"],
        "commits": cc["totalCommitContributions"],
        "reviews": cc["totalPullRequestReviewContributions"],
        "prs": user["pullRequests"]["totalCount"],
        "issues": user["issues"]["totalCount"],
        "followers": user["followers"]["totalCount"],
        "stars": stars,
        "langs": langs,
    }


def _exp_cdf(x: float) -> float:
    return 1 - 2 ** -x


def _log_cdf(x: float) -> float:
    return x / (1 + x)


def rank(s: dict) -> tuple[str, float]:
    """Retorna (nível, percentil). Menor percentil = melhor."""
    weights = [
        (2, _exp_cdf(s["commits"] / 250)),
        (3, _exp_cdf(s["prs"] / 50)),
        (1, _exp_cdf(s["issues"] / 25)),
        (1, _exp_cdf(s["reviews"] / 2)),
        (4, _log_cdf(s["stars"] / 50)),
        (1, _log_cdf(s["followers"] / 10)),
    ]
    total = sum(w for w, _ in weights)
    pct = (1 - sum(w * v for w, v in weights) / total) * 100
    thresholds = [1, 12.5, 25, 37.5, 50, 62.5, 75, 87.5, 100]
    levels = ["S", "A+", "A", "A-", "B+", "B", "B-", "C+", "C"]
    level = next(lv for t, lv in zip(thresholds, levels) if pct <= t)
    return level, pct


def frame(title_id: str, title: str, desc: str, heading: str, body: str) -> str:
    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" role="img" aria-labelledby="{title_id}-t {title_id}-d">
  <title id="{title_id}-t">{escape(title)}</title>
  <desc id="{title_id}-d">{escape(desc)}</desc>
  <defs>
    <linearGradient id="{title_id}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="{BG0}"/><stop offset="1" stop-color="{BG1}"/>
    </linearGradient>
    <pattern id="{title_id}-grid" width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M24 0H0V24" fill="none" stroke="{GRID}" stroke-width="1"/>
    </pattern>
    <clipPath id="{title_id}-clip"><rect width="{W}" height="{H}" rx="10"/></clipPath>
  </defs>
  <g clip-path="url(#{title_id}-clip)">
    <rect width="{W}" height="{H}" fill="url(#{title_id}-bg)"/>
    <rect width="{W}" height="{H}" fill="url(#{title_id}-grid)" opacity="0.6"/>
    <rect x="24" y="22" width="4" height="22" fill="{BLUE}"/>
    <text x="38" y="39" fill="{TEXT}" font-family="{SANS}" font-size="18" font-weight="600">{escape(heading)}</text>
{body}
  </g>
</svg>
"""


def fmt(n: int) -> str:
    return f"{n:,}".replace(",", ".")


def stats_svg(s: dict) -> str:
    level, pct = rank(s)
    rows = [
        ("Commits (último ano)", s["commits"]),
        ("Pull requests", s["prs"]),
        ("Issues", s["issues"]),
        ("Estrelas recebidas", s["stars"]),
    ]
    body = []
    for i, (label, value) in enumerate(rows):
        y = 82 + i * 28
        body.append(
            f'    <text x="38" y="{y}" fill="{TEXT_2}" font-family="{SANS}" font-size="14">{escape(label)}</text>\n'
            f'    <text x="290" y="{y}" fill="{TEXT}" font-family="{MONO}" font-size="14" font-weight="600" text-anchor="end">{fmt(value)}</text>'
        )
    # anel do rank: quanto menor o percentil, mais cheio
    r, cx, cy = 46, 392, 112
    circ = 2 * math.pi * r
    fill = circ * (1 - pct / 100)
    body.append(
        f'    <circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{GRID}" stroke-width="8"/>\n'
        f'    <circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{BLUE}" stroke-width="8" stroke-linecap="round" '
        f'stroke-dasharray="{fill:.1f} {circ:.1f}" transform="rotate(-90 {cx} {cy})"/>\n'
        f'    <text x="{cx}" y="{cy + 10}" fill="{TEXT}" font-family="{SANS}" font-size="28" font-weight="700" text-anchor="middle">{level}</text>\n'
        f'    <text x="{cx}" y="{cy + 70}" fill="{TEXT_3}" font-family="{SANS}" font-size="12" text-anchor="middle">rank</text>'
    )
    desc = (
        f"Estatísticas de {s['login']} no GitHub: "
        + ", ".join(f"{label}: {fmt(v)}" for label, v in rows)
        + f". Rank {level}."
    )
    return frame("stats", f"Estatísticas do GitHub de {s['login']}", desc, "Estatísticas do GitHub", "\n".join(body))


def langs_svg(s: dict, top: int = 6) -> str:
    total = sum(s["langs"].values())
    items = sorted(s["langs"].items(), key=lambda kv: kv[1], reverse=True)
    if total == 0:
        body = f'    <text x="38" y="110" fill="{TEXT_2}" font-family="{SANS}" font-size="14">Sem dados de linguagem em repositórios públicos.</text>'
        desc = "Nenhuma linguagem encontrada nos repositórios públicos."
        return frame("langs", "Linguagens mais usadas", desc, "Linguagens mais usadas", body)

    shown = items[: top - 1] if len(items) > top else items
    rest = total - sum(v for _, v in shown)
    if rest > 0:
        shown = shown + [("Outras", rest)]
    parts = [(name, size / total * 100) for name, size in shown]

    body = [f'    <clipPath id="langs-bar"><rect x="38" y="62" width="404" height="10" rx="5"/></clipPath>', '    <g clip-path="url(#langs-bar)">']
    x = 38.0
    for i, (_, p) in enumerate(parts):
        w = 404 * p / 100
        body.append(f'      <rect x="{x:.2f}" y="62" width="{w + 0.5:.2f}" height="10" fill="{LANG_COLORS[i % len(LANG_COLORS)]}"/>')
        x += w
    body.append("    </g>")
    for i, (name, p) in enumerate(parts):
        col, row = i % 2, i // 2
        lx, ly = 38 + col * 210, 104 + row * 30
        body.append(
            f'    <circle cx="{lx + 5}" cy="{ly - 5}" r="5" fill="{LANG_COLORS[i % len(LANG_COLORS)]}"/>\n'
            f'    <text x="{lx + 18}" y="{ly}" fill="{TEXT_2}" font-family="{SANS}" font-size="14">{escape(name)}</text>\n'
            f'    <text x="{lx + 190}" y="{ly}" fill="{TEXT}" font-family="{MONO}" font-size="13" text-anchor="end">{p:.1f}%</text>'
        )
    desc = "Linguagens mais usadas nos repositórios públicos, por volume de código: " + ", ".join(
        f"{n} {p:.1f}%" for n, p in parts
    ) + "."
    return frame("langs", "Linguagens mais usadas", desc, "Linguagens mais usadas", "\n".join(body))


def write_if_changed(path: Path, content: str) -> bool:
    if path.exists() and path.read_text(encoding="utf-8") == content:
        return False
    path.write_text(content, encoding="utf-8")
    return True


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--user", default=os.environ.get("GITHUB_REPOSITORY_OWNER"))
    ap.add_argument("--out-dir", default="profile")
    args = ap.parse_args()
    token = os.environ.get("GITHUB_TOKEN")
    if not token:
        print("GITHUB_TOKEN não definido", file=sys.stderr)
        return 2
    if not args.user:
        print("Informe --user ou defina GITHUB_REPOSITORY_OWNER", file=sys.stderr)
        return 2

    s = fetch(token, args.user)
    out = Path(args.out_dir)
    out.mkdir(parents=True, exist_ok=True)
    changed = [
        name
        for name, content in (("stats.svg", stats_svg(s)), ("top-langs.svg", langs_svg(s)))
        if write_if_changed(out / name, content)
    ]
    print("alterados:", ", ".join(changed) if changed else "nenhum")
    return 0


if __name__ == "__main__":
    sys.exit(main())
