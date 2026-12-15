#!/usr/bin/env python3
"""Generate zero-velocity-curves.svg for the glossary entry.

Plots the xy-plane zero-velocity curves (Omega = C/2) of the Earth-Moon
CR3BP for C = 3.18 and C = 3.00, using marching-squares contours via
matplotlib and embedding them in an SVG that follows ADR 0019.
"""
import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np

MU = 0.012150585609624
XMIN, XMAX = -1.4, 1.6
YMIN, YMAX = -1.4, 1.4
SCALE = 100.0
PANEL_TOP = 110.0
PANEL_W = 300.0
PANEL_H = 280.0
PANELS = [
    (70.0, 3.18, "C = 3.18（L₁ 颈口刚好打开）", "地球区与月球区连通，外部仍封闭"),
    (430.0, 3.00, "C = 3.00（L₁、L₂、L₃ 均开口）", "仅剩 L₄、L₅ 处两个小禁飞岛"),
]

GX, GY = 520, 480
xs = np.linspace(XMIN, XMAX, GX)
ys = np.linspace(YMIN, YMAX, GY)
XX, YY = np.meshgrid(xs, ys)
R1 = np.hypot(XX + MU, YY)
R2 = np.hypot(XX - 1.0 + MU, YY)
OMEGA = (1.0 - MU) / R1 + MU / R2 + 0.5 * (XX**2 + YY**2)

L_POINTS = {
    "L1": (0.8369151257723573, 0.0),
    "L2": (1.155682165444884, 0.0),
    "L3": (-1.005062645809876, 0.0),
    "L4": (0.5 - MU, np.sqrt(3.0) / 2.0),
    "L5": (0.5 - MU, -np.sqrt(3.0) / 2.0),
}


def contour_segments(level: float):
    fig, ax = plt.subplots()
    cs = ax.contour(xs, ys, OMEGA, levels=[level])
    segs = [np.asarray(seg) for seg in cs.allsegs[0] if len(seg) > 1]
    plt.close(fig)
    return segs


def sx(left: float, x: float) -> float:
    return left + (x - XMIN) * SCALE


def sy(y: float) -> float:
    return PANEL_TOP + (YMAX - y) * SCALE


def path_d(left: float, seg: np.ndarray) -> str:
    pts = seg[::3] if len(seg) > 40 else seg
    if not np.allclose(pts[-1], seg[-1]):
        pts = np.vstack([pts, seg[-1]])
    coords = " L ".join(f"{sx(left, x):.1f},{sy(y):.1f}" for x, y in pts)
    return f"M {coords} Z"


def build() -> str:
    pieces = [
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 560" width="800" height="560" role="img" aria-labelledby="fig-title fig-desc">',
        '  <title id="fig-title">零速度曲线示意图</title>',
        '  <desc id="fig-desc">地月圆型限制性三体问题 xy 平面内的零速度曲线。C 等于 3.18 时 L₁ 处颈口刚好打开，地球区与月球区连通。C 等于 3.00 时 L₁、L₂、L₃ 均已开口，只剩 L₄、L₅ 两处禁飞岛。</desc>',
        '  <style>',
        '    .zh { font-family: "Noto Sans SC", "Source Han Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif; font-size: 15px; fill: #1f2937; }',
        '    .small { font-family: "Noto Sans SC", "Source Han Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif; font-size: 13px; fill: #1f2937; }',
        '    .tiny { font-family: "Noto Sans SC", "Source Han Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif; font-size: 12px; fill: #1f2937; }',
        '    .math { font-family: "Times New Roman", "Noto Serif", serif; font-style: italic; font-size: 15px; fill: #1f2937; }',
        '    .aux { stroke: #9ca3af; stroke-width: 1.5; fill: none; stroke-dasharray: 6 5; }',
        '    .zvc { stroke: #1f2937; stroke-width: 1.8; fill: none; }',
        '    .earth { fill: #1f2937; stroke: #1f2937; stroke-width: 1.5; }',
        '    .moon { fill: #9ca3af; stroke: #1f2937; stroke-width: 1.5; }',
        '    .lp { fill: #2563eb; stroke: #2563eb; stroke-width: 1.5; }',
        '  </style>',
        '  <rect width="800" height="560" fill="#ffffff"/>',
    ]
    cy = sy(0.0)
    for left, cval, title, subtitle in PANELS:
        cx = left + 140.0
        pieces.append(f'  <rect x="{left:.0f}" y="{PANEL_TOP:.0f}" width="{PANEL_W:.0f}" height="{PANEL_H:.0f}" fill="none" stroke="#9ca3af" stroke-width="1.5"/>')
        pieces.append(f'  <line x1="{left:.1f}" y1="{cy:.1f}" x2="{left + PANEL_W:.1f}" y2="{cy:.1f}" class="aux"/>')
        pieces.append(f'  <line x1="{cx:.1f}" y1="{PANEL_TOP:.1f}" x2="{cx:.1f}" y2="{PANEL_TOP + PANEL_H:.1f}" class="aux"/>')
        segs = contour_segments(cval / 2.0)
        for seg in segs:
            pieces.append(f'  <path d="{path_d(left, seg)}" class="zvc"/>')
        pieces.append(f'  <circle cx="{sx(left, -MU):.1f}" cy="{cy:.1f}" r="6" class="earth"/>')
        pieces.append(f'  <circle cx="{sx(left, 1 - MU):.1f}" cy="{cy:.1f}" r="4" class="moon"/>')
        for name, (lx, ly) in L_POINTS.items():
            pieces.append(f'  <circle cx="{sx(left, lx):.1f}" cy="{sy(ly):.1f}" r="3" class="lp"/>')
        pieces.append(f'  <text x="{sx(left, XMIN) + 8:.1f}" y="{PANEL_TOP + 20:.0f}" class="math">y</text>')
        pieces.append(f'  <text x="{left + PANEL_W - 12:.1f}" y="{cy + 18:.1f}" class="math">x</text>')
        # Panel-specific annotations
        pieces.append(f'  <text x="{cx:.0f}" y="{PANEL_TOP + PANEL_H + 32:.0f}" text-anchor="middle" class="zh">{title}</text>')
        pieces.append(f'  <text x="{cx:.0f}" y="{PANEL_TOP + PANEL_H + 54:.0f}" text-anchor="middle" class="small">{subtitle}</text>')
    # Left panel point labels and object labels
    left = PANELS[0][0]
    pieces.append(f'  <text x="{sx(left, -0.005):.1f}" y="{cy + 22:.0f}" text-anchor="middle" class="tiny">地球</text>')
    pieces.append(f'  <text x="{sx(left, 1 - MU):.1f}" y="{cy + 22:.0f}" text-anchor="middle" class="tiny">月球</text>')
    for name, (lx, ly) in L_POINTS.items():
        if name == "L3":
            pieces.append(f'  <text x="{sx(left, lx):.1f}" y="{sy(ly) - 10:.1f}" text-anchor="middle" class="math">L₃</text>')
        elif name == "L1":
            pieces.append(f'  <text x="{sx(left, lx):.1f}" y="{sy(ly) - 10:.1f}" text-anchor="middle" class="math">L₁</text>')
        elif name == "L2":
            pieces.append(f'  <text x="{sx(left, lx) + 6:.1f}" y="{sy(ly) - 14:.1f}" class="math">L₂</text>')
        elif name == "L4":
            pieces.append(f'  <text x="{sx(left, lx) + 8:.1f}" y="{sy(ly) + 4:.1f}" class="math">L₄</text>')
        else:
            pieces.append(f'  <text x="{sx(left, lx) + 8:.1f}" y="{sy(ly) + 4:.1f}" class="math">L₅</text>')
    # Right panel: annotate the two forbidden islands
    right = PANELS[1][0]
    lx4, ly4 = L_POINTS["L4"]
    ix4, iy4 = sx(right, lx4) + 24, sy(ly4) - 18
    pieces.append(f'  <text x="{ix4:.1f}" y="{iy4:.1f}" class="tiny">L₄ 禁飞岛</text>')
    pieces.append(f'  <line x1="{ix4 - 4:.1f}" y1="{iy4 + 4:.1f}" x2="{sx(right, lx4) + 4:.1f}" y2="{sy(ly4) - 2:.1f}" class="aux"/>')
    lx5, ly5 = L_POINTS["L5"]
    ix5, iy5 = sx(right, lx5) + 24, sy(ly5) + 16
    pieces.append(f'  <text x="{ix5:.1f}" y="{iy5:.1f}" class="tiny">L₅ 禁飞岛</text>')
    pieces.append(f'  <line x1="{ix5 - 4:.1f}" y1="{iy5 - 4:.1f}" x2="{sx(right, lx5) + 4:.1f}" y2="{sy(ly5) + 3:.1f}" class="aux"/>')
    pieces.append('  <text x="400" y="506" text-anchor="middle" class="small">曲线为 xy 平面内的零速度曲线（ZVC，Ω = C/2），曲线围成的禁飞区（Ω &lt; C/2）内速度虚数。</text>')
    pieces.append('  <text x="400" y="530" text-anchor="middle" class="small">C 不变时航天器不能穿越零速度曲线。跨越区域需施加 Δv 改变 C。示意，天体大小不成比例。</text>')
    pieces.append('</svg>')
    return "\n".join(pieces) + "\n"


if __name__ == "__main__":
    from pathlib import Path

    out = Path(__file__).with_name("zero-velocity-curves.svg")
    out.write_text(build(), encoding="utf-8")
    print(f"wrote {out}")
