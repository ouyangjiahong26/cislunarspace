#!/usr/bin/env python3
"""生成 CR3BP 演示用的周期轨道家族数据。

需要 e2m2e 的 Python 环境，运行方式例如：

    ~/codes/e2m2e/.venv/bin/python scripts/cr3bp-wasm/gen_families.py

输出 web/.vuepress/public/wasm/cr3bp-families.json。
"""

from __future__ import annotations

import json
from pathlib import Path

from e2m2e.algorithm.dynamics import CR3BPDynamics
from e2m2e.algorithm.family.orbits.dro import design_dro_family
from e2m2e.algorithm.family.orbits.lyapunov import design_lyapunov_family
from e2m2e.status import ConvergenceState
from e2m2e.data.templates.enums import LibrationPoint
from e2m2e.algorithm.family.orbits.walk import (
    _moon_distance_minmax,
    _y_amplitude_max,
    earth_moon_system,
)

OUT = Path(__file__).resolve().parents[2] / "web/.vuepress/public/wasm/cr3bp-families.json"
DRO_RANGE_KM = (1737.0, 480000.0)
LYAPUNOV_RANGE_KM = (5000.0, 200000.0)
DRO_ORBITS = 300
LYAPUNOV_ORBITS = 81


def main() -> None:
    system = earth_moon_system()
    dynamics = CR3BPDynamics(system)
    du = system.characteristic_length
    assert du is not None

    dro_result = design_dro_family(*DRO_RANGE_KM, n_orbits=DRO_ORBITS)
    lya_result = design_lyapunov_family(1, *LYAPUNOV_RANGE_KM, n_orbits=LYAPUNOV_ORBITS)

    def rows(result, measure):
        items = []
        for orbit in result.family.orbits:
            state = orbit.states[0]
            items.append(
                {
                    "amplitude_km": round(float(measure(orbit) * du), 3),
                    "x0": float(state[0]),
                    "y0": float(state[1]),
                    "vx0": float(state[3]),
                    "vy0": float(state[4]),
                    "period": float(orbit.period),
                    "jacobi": float(system.get_jacobi_constant(state)),
                }
            )
        items.sort(key=lambda item: item["amplitude_km"])
        return items

    dro_rows = rows(
        dro_result, lambda orbit: 0.5 * sum(_moon_distance_minmax(dynamics, orbit))
    )
    lya_rows = rows(lya_result, lambda orbit: _y_amplitude_max(dynamics, orbit))

    def check(result, label, items, min_amp, max_amp):
        if result.status is not ConvergenceState.CONVERGED:
            raise RuntimeError(f"{label} 族生成未收敛：{result.status}，{result.message}")
        if not items:
            raise RuntimeError(f"{label} 族生成没有成员")
        if items[0]["amplitude_km"] > min_amp or items[-1]["amplitude_km"] < max_amp:
            raise RuntimeError(
                f"{label} 振幅覆盖不足：{items[0]['amplitude_km']:.1f} 到 "
                f"{items[-1]['amplitude_km']:.1f} km，要求至少覆盖 "
                f"{min_amp} 到 {max_amp} km"
            )

    # 阈值是当前提交数据的回归护栏，不是公开包络的可用域。族行走实际端点
    # 为 DRO 1812 到 477100 km、L1 Lyapunov 5230 到 199146 km。
    check(dro_result, "DRO", dro_rows, 1820.0, 477000.0)
    check(lya_result, "L1 Lyapunov", lya_rows, 5240.0, 199000.0)

    payload = {
        "source": "e2m2e",
        "mu": float(system.mu),
        "characteristic_length_km": float(du),
        "libration_points": {
            "l1": float(system.get_libration_point(LibrationPoint.L1)[0]),
            "l2": float(system.get_libration_point(LibrationPoint.L2)[0]),
        },
        "families": {
            "dro": dro_rows,
            "lyapunov": lya_rows,
        },
    }

    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(
        f"wrote {OUT}: "
        f"dro={len(payload['families']['dro'])} "
        f"lyapunov={len(payload['families']['lyapunov'])}"
    )


if __name__ == "__main__":
    main()
