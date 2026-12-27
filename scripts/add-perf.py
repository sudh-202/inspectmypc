#!/usr/bin/env python3
"""Add `perf` (relative gaming speed) and `rt` (ray tracing hardware) to every card in data/gpus.json.
Run after add-gpus.py: python3 -I scripts/add-perf.py

perf: 1080p Ultra rasterisation results from Tom's Hardware's GPU hierarchy, on its current scale (RTX 5090 = 100).
  NEW  https://www.tomshardware.com/reviews/gpu-hierarchy,4388.html (read 2026-12-27)
  OLD  the same page as archived 2023-06: https://web.archive.org/web/20230601000000id_/https://www.tomshardware.com/reviews/gpu-hierarchy,4388.html
       (scale RTX 4090 = 100), which still tests GTX 900/10/16, RX 500, Vega and RX 5000 cards.
Cards only in OLD are moved onto the NEW scale by the median NEW/OLD ratio of the slower cards found in both.
Cards in neither are estimated as FP32 x the median perf-per-FP32 of tested cards of the same architecture.
FP32 alone is never compared across architectures. GCN 1-2 use the one GCN 2 result (R9 390). No Kepler or Fermi
card was tested: they get 0.8 x the Maxwell figure, which is our own cautious assumption, not a measurement.

rt: hardware ray tracing: GeForce RTX (not GTX or GT), Radeon RX 6000 and later, every Intel Arc.
"""
import json
import os
import re
from statistics import median

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PATH = os.path.join(ROOT, "data", "gpus.json")
NEW = {"RTX 5090": 100.0, "RTX 4090": 90.1, "RTX 5080": 81.9, "RX 7900 XTX": 79.3, "RTX 4080 Super": 78.0, "RTX 4080": 77.2, "RTX 5070 Ti": 76.2, "RX 9070 XT": 76.9, "RX 7900 XT": 71.3, "RTX 4070 Ti Super": 69.3, "RX 9070": 69.1, "RTX 3090 Ti": 64.7, "RTX 4070 Ti": 66.3, "RTX 5070": 65.1, "RTX 3090": 60.3, "RTX 4070 Super": 62.2, "RX 6950 XT": 60.5, "RTX 3080 Ti": 58.7, "RX 9070 GRE": 59.2, "RX 7800 XT": 58.1, "RX 6900 XT": 57.4, "RTX 3080": 54.8, "RX 6800 XT": 54.9, "RTX 4070": 54.7, "RTX 5060 Ti 16GB": 51.6, "RX 7700 XT": 50.5, "RX 9060 XT 16GB": 48.2, "RTX 5060 Ti 8GB": 49.3, "RTX 3070 Ti": 46.4, "RX 9060 XT 8GB": 45.7, "RTX 4060 Ti 16GB": 43.8, "RX 7600 XT": 50.1, "RTX 3070": 42.8, "RTX 4060 Ti 8GB": 43.2, "RX 6750 XT": 40.8, "RTX 5060": 43.4, "RX 6700 XT": 38.9, "Arc B580": 35.1, "RTX 3060 Ti": 36.4, "RTX 4060": 35.1, "RX 7600": 34.3, "RTX 5050": 34.0, "Arc B570": 31.1, "RTX 3060 12GB": 30.2, "RX 6650 XT": 31.5, "RX 6600 XT": 30.8, "RX 6600": 25.5, "RTX 3050": 21.9}
OLD = {"RTX 4090": 100.0, "RX 7900 XTX": 97.3, "RTX 4080": 94.0, "RX 7900 XT": 93.1, "RX 6950 XT": 89.6, "RTX 4070 Ti": 89.3, "RTX 3090 Ti": 87.5, "RX 6900 XT": 87.0, "RTX 3090": 84.1, "RX 6800 XT": 84.0, "RTX 3080 Ti": 83.1, "RTX 3080 12GB": 81.9, "RTX 4070": 81.5, "RTX 3080": 78.5, "RX 6800": 76.7, "RTX 3070 Ti": 69.8, "RX 6750 XT": 68.7, "RTX 4060 Ti": 67.1, "RTX 3070": 66.3, "RX 6700 XT": 66.1, "Titan RTX": 65.5, "RTX 2080 Ti": 64.7, "RTX 3060 Ti": 60.9, "RTX 2080 Super": 57.3, "RX 6700 10GB": 56.9, "RTX 2080": 55.1, "RX 7600": 54.2, "RX 6650 XT": 52.7, "RTX 2070 Super": 51.6, "RX 6600 XT": 51.5, "Arc A770 16GB": 50.6, "RX 5700 XT": 48.3, "Arc A770 8GB": 48.3, "RTX 3060": 48.1, "RTX 2070": 46.4, "VII": 45.9, "Arc A750": 44.8, "RX 6600": 44.4, "GTX 1080 Ti": 43.8, "RTX 2060 Super": 43.6, "RX 5700": 42.6, "RX 5600 XT": 38.1, "RX Vega 64": 37.4, "RTX 2060": 36.9, "GTX 1080": 35.0, "RTX 3050": 34.2, "GTX 1070 Ti": 33.7, "RX Vega 56": 33.4, "GTX 1660 Super": 29.8, "GTX 1660 Ti": 29.7, "GTX 1070": 29.5, "GTX 1660": 26.6, "RX 5500 XT 8GB": 26.2, "RX 590": 25.9, "GTX 980 Ti": 23.7, "RX 580 8GB": 23.3, "R9 Fury X": 23.2, "GTX 1650 Super": 22.3, "RX 5500 XT 4GB": 22.0, "GTX 1060 6GB": 21.1, "RX 6500 XT": 20.2, "R9 390": 19.6, "GTX 980": 19.1, "GTX 1650 GDDR6": 19.0, "Arc A380": 18.7, "RX 570 4GB": 18.5, "GTX 1650": 17.8, "GTX 970": 17.5, "RX 6400": 15.9, "GTX 1050 Ti": 13.1, "GTX 1630": 11.1, "RX 560 4GB": 9.7}
# Our card names where the table's label differs.
NEW_NAMES = {"RTX 4060 Ti": "RTX 4060 Ti 8GB", "RTX 4060 Ti 16 GB": "RTX 4060 Ti 16GB", "RTX 5060 Ti": "RTX 5060 Ti 16GB",
             "RTX 5060 Ti 8 GB": "RTX 5060 Ti 8GB", "RTX 3060": "RTX 3060 12GB", "RX 9060 XT": "RX 9060 XT 16GB"}
OLD_NAMES = {"RTX 4060 Ti 16 GB": None, "RTX 3060 8 GB": None, "RTX 3080 12 GB": "RTX 3080 12GB", "RX Vega 56": "RX Vega 56",
             "VII": "VII", "RX 5500 XT": "RX 5500 XT 8GB", "RX 580": "RX 580 8GB", "RX 570": "RX 570 4GB",
             "RX 560": "RX 560 4GB", "RX 550": "RX 550 4GB", "RX 6700": "RX 6700 10GB", "GTX 1060": "GTX 1060 6GB",
             "GTX 1060 3 GB": "GTX 1060 3GB", "GTX 1660 SUPER": "GTX 1660 Super", "GTX 1650 SUPER": "GTX 1650 Super",
             "RTX 2060 SUPER": "RTX 2060 Super", "RTX 2070 SUPER": "RTX 2070 Super", "RTX 2080 SUPER": "RTX 2080 Super",
             "Arc A770": "Arc A770 16GB", "Arc A770 8 GB": "Arc A770 8GB", "GTX 1650": "GTX 1650"}


def key(name, names):
    n = re.sub(r"^(GeForce|Radeon) ", "", name)
    if n in names:
        return names[n]
    return n.replace("SUPER", "Super")


def has_rt(g):
    n = g["name"]
    if g["vendor"] == "Intel":
        return n.startswith("Arc")
    if g["vendor"] == "NVIDIA":
        return "RTX" in n
    return bool(re.search(r"RX [679]\d{3}", n))


def main():
    gpus = json.load(open(PATH))
    both = [NEW[k] / OLD[k] for k in NEW if k in OLD and OLD[k] < 55]
    scale = median(both)
    measured = {}
    for g in gpus:
        new, old = key(g["name"], NEW_NAMES), key(g["name"], OLD_NAMES)
        if new in NEW:
            measured[g["slug"]] = NEW[new]
        elif old in OLD and OLD[old]:
            measured[g["slug"]] = OLD[old] * scale
    ratios = {}
    for g in gpus:
        if g["slug"] in measured and g["fp32Gflops"]:
            ratios.setdefault(g["architecture"], []).append(measured[g["slug"]] / g["fp32Gflops"])
    factor = {a: median(v) for a, v in ratios.items()}
    factor["GCN 1"] = factor["GCN 3"] = factor["GCN 2"]
    factor["Kepler"] = factor["Fermi"] = 0.8 * factor["Maxwell"]
    for g in gpus:
        p = measured.get(g["slug"])
        if p is None and g["fp32Gflops"]:
            arch = g["architecture"] or ("Xe2" if g["vendor"] == "Intel" else None)
            p = g["fp32Gflops"] * factor[arch]
        g["perf"] = None if p is None else round(p, 2)
        g["rt"] = has_rt(g)
        if g["slug"] == "radeon-rx-9060-xt":  # 16 GB version: https://ir.amd.com/news-events/press-releases/detail/1253
            g["msrpUsd"] = 349
    with open(PATH, "w") as fh:
        json.dump(gpus, fh, indent=2, ensure_ascii=False)
        fh.write("\n")
    print(f"{len(measured)} measured, {len(gpus) - len(measured)} estimated, scale {scale:.3f}")
    print({k: round(v * 1000, 2) for k, v in factor.items() if k})


if __name__ == "__main__":
    main()
