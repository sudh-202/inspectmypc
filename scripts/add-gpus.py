#!/usr/bin/env python3
"""Add cards that build-gpu-data.py does not cover to data/gpus.json, and re-link data/games.json.

AMD values are transcribed from Wikipedia's AMD comparison table templates (Template:AMD_Radeon_*, read 2026-12-27);
NVIDIA values are parsed from the same gpu.json as the rest, with build-gpu-data.py's parser.
Safe to run again. Run after build-gpu-data.py: python3 -I scripts/add-gpus.py
"""
import importlib.util
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def load(name):
    spec = importlib.util.spec_from_file_location(name.replace("-", "_"), os.path.join(ROOT, "scripts", name + ".py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod
B, G = load("build-gpu-data"), load("fetch-game-reqs")

N28, N7, N4, VEGA = "28 nm", "TSMC N7", "TSMC N4P", "GloFo 14LPP"
# name, launch, codename, architecture, process, memory options (GB), type, bus, GB/s, watts, FP32 GFLOPS (boost), config, USD
AMD = [
 ("HD 7750", "2012-02-15", "Cape Verde", "GCN 1", N28, [1, 2, 4], "GDDR5", 128, 72, 55, 921.6, "512:32:16", 110),
 ("HD 7850", "2012-03-19", "Pitcairn", "GCN 1", N28, [1, 2], "GDDR5", 256, 153.6, 130, 1761, "1024:64:32", 250),
 ("HD 7870", "2012-03-19", "Pitcairn", "GCN 1", N28, [2], "GDDR5", 256, 153.6, 175, 2560, "1280:80:32", 350),
 ("HD 7950", "2012-01-31", "Tahiti", "GCN 1", N28, [3], "GDDR5", 384, 240, 200, 2867, "1792:112:32", 450),
 ("R9 270", "2013-11-13", "Pitcairn", "GCN 1", N28, [2], "GDDR5", 256, 179.2, 150, 2368, "1280:80:32", 179),
 ("R9 270X", "2013-08-08", "Pitcairn", "GCN 1", N28, [2, 4], "GDDR5", 256, 179.2, 180, 2688, "1280:80:32", 199),
 ("R9 280", "2014-03-04", "Tahiti", "GCN 1", N28, [3], "GDDR5", 384, 240, 250, 3344, "1792:112:32", 249),
 ("R9 280X", "2013-08-08", "Tahiti", "GCN 1", N28, [3], "GDDR5", 384, 288, 250, 4096, "2048:128:32", 299),
 ("R9 290", "2013-11-05", "Hawaii", "GCN 2", N28, [4], "GDDR5", 512, 320, 250, 4849, "2560:160:64", 399),
 ("R9 290X", "2013-10-24", "Hawaii", "GCN 2", N28, [4, 8], "GDDR5", 512, 320, 250, 5632, "2816:176:64", 549),
 ("R9 380", "2015-06-18", "Tonga", "GCN 3", N28, [2, 4], "GDDR5", 256, 182.4, 190, 3477, "1792:112:32", 199),
 ("R9 390", "2015-06-18", "Grenada", "GCN 2", N28, [8], "GDDR5", 512, 384, 275, 5120, "2560:160:64", 329),
 ("RX Vega 56", "2017-08-28", "Vega 10", "GCN 5", VEGA, [8], "HBM2", 2048, 409.6, 210, 10544, "3584:224:64 (56 CU)", 399),
 ("RX Vega 64", "2017-08-14", "Vega 10", "GCN 5", VEGA, [8], "HBM2", 2048, 483.8, 295, 12665, "4096:256:64 (64 CU)", 499),
 ("VII", "2019-02-07", "Vega 20", "GCN 5", N7, [16], "HBM2", 4096, 1024, 300, 13824, "3840:240:64 (60 CU)", 699),
 ("RX 5500 XT", "2019-12-07", "Navi 14", "RDNA", N7, [4, 8], "GDDR6", 128, 224, 130, 5196, "1408:88:32 (22 CU)", 169),
 ("RX 5600 XT", "2020-01-21", "Navi 10", "RDNA", N7, [6], "GDDR6", 192, 336, 150, 7188, "2304:144:64 (36 CU)", 279),
 ("RX 5700", "2019-07-07", "Navi 10", "RDNA", N7, [8], "GDDR6", 256, 448, 180, 7949, "2304:144:64 (36 CU)", 349),
 ("RX 5700 XT", "2019-07-07", "Navi 10", "RDNA", N7, [8], "GDDR6", 256, 448, 225, 9754, "2560:160:64 (40 CU)", 399),
 ("RX 9050", "2026-07-28", "Navi 44", "RDNA 4", N4, [4, 8], "GDDR6", 128, 288, 92, 10560, "1024:64:64 (16 CU)", 279),
 ("RX 9060 XT", "2025-06-05", "Navi 44", "RDNA 4", N4, [8, 16], "GDDR6", 128, 320, 160, 25640, "2048:128:64 (32 CU)", 349),
 ("RX 9070 GRE", None, "Navi 48", "RDNA 4", N4, [12], "GDDR6", 192, 432, 220, 34280, "3072:192:96 (48 CU)", None),
 ("RX 9070", "2025-03-06", "Navi 48", "RDNA 4", N4, [16], "GDDR6", 256, 640, 220, 36120, "3584:224:128 (56 CU)", 549),
 ("RX 9070 XT", "2025-03-06", "Navi 48", "RDNA 4", N4, [16], "GDDR6", 256, 640, 304, 48660, "4096:256:128 (64 CU)", 599),
]
NVIDIA_ROWS = ["GK106-400-A1", "GK104-225-A2", "GM107-400-A2", "GK110-300-A1", "GK104-425-A2", "GK104-325-A2",
               "GK106-220-A1", "GF114-325-A1", "GM107-300-A2", "GP108-300-A1"]
FIELDS = ["launch", "codename", "architecture", "process", "memoryGB", "memoryType", "busWidth", "bandwidthGBs", "tdpW",
          "fp32Gflops", "coreConfig", "coreConfigFormat", "directx", "opengl", "vulkan", "msrpUsd"]


def entry(vendor, name, f, mems):
    aliases = B.aliases_for(vendor, name, None)
    aliases += [f"{a} {m}gb" for m in mems for a in aliases[:]]
    e = {"slug": B.slugify(name), "name": name, "vendor": vendor, "fullName": f"{vendor} {name}",
         **{k: f.get(k) for k in FIELDS}, "sourceUrl": B.SOURCE_URLS[vendor], "aliases": aliases}
    if len(mems) > 1:
        e["memoryOptionsGB"] = mems
    return e


def main():
    new = []
    for name, launch, code, arch, proc, mems, mt, bus, bw, tdp, fp, cfg, usd in AMD:
        new.append(entry("AMD", "Radeon " + name, {"launch": launch, "codename": code, "architecture": arch, "process": proc,
            "memoryGB": mems[-1], "memoryType": mt, "busWidth": bus, "bandwidthGBs": bw, "tdpW": tdp,
            "fp32Gflops": B.as_int(fp), "coreConfig": cfg, "msrpUsd": usd}, mems))
    data = json.load(open(B.SRC))
    for key in NVIDIA_ROWS:
        row = data["NVIDIA_" + key]
        f = B.parse_row("NVIDIA", row, row["Model"], None)
        if not f["architecture"]:
            f["architecture"] = {"GK": "Kepler", "GF": "Fermi"}.get(f["codename"][:2])
        new.append(entry("NVIDIA", row["Model"], f, f["_memOpts"]))

    gpus = json.load(open(B.OUT))
    slugs = {e["slug"] for e in new}
    gpus = [g for g in gpus if g["slug"] not in slugs] + new
    gpus.sort(key=lambda g: (["NVIDIA", "AMD", "Intel"].index(g["vendor"]), g["launch"] or "9999", g["name"]))
    meta = json.load(open(B.META))
    meta["notes"] = [n for n in meta["notes"] if not n.startswith(("Not present in the source", "scripts/add-gpus"))]
    meta["notes"].append("scripts/add-gpus.py adds older GeForce cards from the same dataset and Radeon HD 7000, R9, Vega, "
                         "VII, RX 5000 and RX 9000 desktop cards from Wikipedia's AMD comparison table templates.")
    meta["counts"] = {"total": len(gpus), **{v: sum(g["vendor"] == v for g in gpus) for v in ("NVIDIA", "AMD", "Intel")}}
    write(B.OUT, gpus, 2)
    write(B.META, meta, 2)

    idx = G.build_alias_index(gpus)
    games = json.load(open(G.OUT))
    linked = 0
    for game in games:
        for tier in ("minimum", "recommended"):
            for r in (game.get(tier) or {}).get("gpus", []):
                if r["gpuSlug"] is None:
                    r["gpuSlug"] = G.resolve(idx, r["name"], None)
                    linked += bool(r["gpuSlug"])
    write(G.OUT, games)
    gm = json.load(open(G.META))
    gm["unresolvedGpus"] = [u for u in gm["unresolvedGpus"] if not G.resolve(idx, u.rsplit("]: ", 1)[1], None)]
    write(G.META, gm)
    print(f"added {len(new)} cards ({len(gpus)} total); linked {linked} mentions, {len(gm['unresolvedGpus'])} left")


def write(path, value, indent=1):
    with open(path, "w") as fh:
        json.dump(value, fh, indent=indent, ensure_ascii=False)
        fh.write("\n")


if __name__ == "__main__":
    main()
