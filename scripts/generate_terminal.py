#!/usr/bin/env python3
"""Generate profile/terminal.svg (CSS-only typing animation, no JS).

Usage: python scripts/generate_terminal.py profile/terminal.svg
Edit the `script` list below to change what the terminal prints.
"""
from xml.sax.saxutils import escape
import sys
CW = 8.43   # approximate glyph width (14px monospace)
LH = 22
X0, Y0 = 28, 74
W = 920
script = [
    ("cmd", "whoami"),
    ("out", [("Diego Costa Lima", "#ffffff"), (" · Brasília, Brazil · Full Stack · Network & Telecom", "#c6c6c6")]),
    ("gap", None),
    ("cmd", "cat focus.txt"),
    ("out", [("▸ Network & Telecom  ", "#78a9ff"), ("GPON/OLT provisioning over SNMP, Zabbix, DNS and RADIUS", "#c6c6c6")]),
    ("out", [("▸ Backend            ", "#78a9ff"), ("Ruby on Rails APIs and Elixir/OTP services on PostgreSQL", "#c6c6c6")]),
    ("out", [("▸ Frontend           ", "#78a9ff"), ("Vue 3 + TypeScript, Nuxt, React and design systems", "#c6c6c6")]),
    ("out", [("▸ Delivery           ", "#78a9ff"), ("Docker, one-command production installers, GitHub Actions", "#c6c6c6")]),
    ("gap", None),
    ("cmd", "cat principles.txt"),
    ("out", [("01 ", "#4589ff"), ("Never fabricate data: an honest empty state beats a fake number.", "#c6c6c6")]),
    ("out", [("02 ", "#4589ff"), ("Scalable by default: pagination, queues and indexes from day one.", "#c6c6c6")]),
    ("out", [("03 ", "#4589ff"), ("Architecture decisions become ADRs, not hallway memory.", "#c6c6c6")]),
    ("out", [("04 ", "#4589ff"), ("Validate against real equipment, not just a green test.", "#c6c6c6")]),
    ("gap", None),
    ("prompt", None),
]
rows = sum(1 for k, _ in script)
H = Y0 + rows * LH + 10
MONO = "'IBM Plex Mono', 'JetBrains Mono', Consolas, 'Liberation Mono', Menlo, monospace"
out = []
t = 0.6
y = Y0
plain = []
for kind, val in script:
    if kind == "gap":
        y += LH; continue
    if kind == "cmd":
        n = len(val)
        dur = round(n * 0.07, 2)
        out.append(f'<g class="ln" style="animation-delay:{t:.2f}s"><text x="{X0}" y="{y}"><tspan fill="#42be65">diego@brasilia</tspan><tspan fill="#8d8d8d">:</tspan><tspan fill="#4589ff">~</tspan><tspan fill="#f4f4f4">$ {escape(val)}</tspan></text></g>')
        cx = X0 + CW * len("diego@brasilia:~$ ")
        out.append(f'<rect class="cover" x="{cx:.1f}" y="{y-16}" width="{n*CW+4:.1f}" height="21" fill="#161616" style="--w:{n*CW+4:.1f}px;animation-delay:{t:.2f}s;animation-duration:{dur}s;animation-timing-function:steps({n})"/>')
        plain.append(f"$ {val}")
        t += dur + 0.35
    elif kind == "out":
        spans = "".join(f'<tspan fill="{c}">{escape(s)}</tspan>' for s, c in val)
        out.append(f'<g class="ln" style="animation-delay:{t:.2f}s"><text x="{X0}" y="{y}" xml:space="preserve">{spans}</text></g>')
        plain.append("".join(s for s, _ in val))
        t += 0.18
    elif kind == "prompt":
        out.append(f'<g class="ln" style="animation-delay:{t:.2f}s"><text x="{X0}" y="{y}"><tspan fill="#42be65">diego@brasilia</tspan><tspan fill="#8d8d8d">:</tspan><tspan fill="#4589ff">~</tspan><tspan fill="#f4f4f4">$</tspan></text>'
                   f'<rect class="cursor" x="{X0 + CW*len("diego@brasilia:~$ "):.1f}" y="{y-14}" width="9" height="18" fill="#4589ff"/></g>')
    y += LH

desc = ("Animated dark terminal window that types three commands and prints their output: "
        + " / ".join(plain))
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" role="img" aria-labelledby="term-title term-desc">
  <title id="term-title">Terminal: whoami, focus areas and engineering principles of Diego Costa Lima</title>
  <desc id="term-desc">{escape(desc)}</desc>
  <style>
    text {{ font-family: {MONO}; font-size: 14px; }}
    .ln {{ opacity: 0; animation: show .01s linear forwards; }}
    .cover {{ animation-name: type; animation-fill-mode: both; }}
    .cursor {{ animation: blink 1s step-end infinite; }}
    @keyframes show {{ to {{ opacity: 1; }} }}
    @keyframes type {{ from {{ transform: translateX(0); }} to {{ transform: translateX(var(--w)); }} }}
    @keyframes blink {{ 50% {{ opacity: 0; }} }}
    @media (prefers-reduced-motion: reduce) {{
      .ln {{ animation: none; opacity: 1; }} .cover {{ display: none; }} .cursor {{ animation: none; }}
    }}
  </style>
  <defs><clipPath id="win"><rect width="{W}" height="{H}" rx="10"/></clipPath></defs>
  <g clip-path="url(#win)">
    <rect width="{W}" height="{H}" fill="#161616"/>
    <rect width="{W}" height="36" fill="#262626"/>
    <rect y="36" width="{W}" height="1" fill="#393939"/>
    <circle cx="22" cy="18" r="6" fill="#da1e28"/>
    <circle cx="42" cy="18" r="6" fill="#f1c21b"/>
    <circle cx="62" cy="18" r="6" fill="#24a148"/>
    <text x="{W/2}" y="23" text-anchor="middle" fill="#8d8d8d" style="font-size:13px">diego@brasilia: ~</text>
    <rect x="0" y="36" width="3" height="{H-36}" fill="#0f62fe"/>
    {chr(10).join("    " + l for l in out).strip()}
  </g>
</svg>
'''
open(sys.argv[1], "w", encoding="utf-8").write(svg)
print("height", H, "total anim", round(t, 2))
