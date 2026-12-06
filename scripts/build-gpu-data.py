#!/usr/bin/env python3
"""Build data/gpus.json from the voidful/gpu-info-api scrape of Wikipedia's GPU tables.

Input : /Volumes/External Storage/Downloads/inspectmypc-data/gpu.json  (override with argv[1])
Output: data/gpus.json, data/gpus.meta.json  (relative to the repo root)

Every value comes from the input dataset (cleaned/parsed). Missing or unparseable
fields become null. Architecture may be derived from an unambiguous codename prefix.

Run: python3 -I scripts/build-gpu-data.py [path/to/gpu.json]
"""
import datetime
import json
import os
import re
import sys
from collections import defaultdict

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = sys.argv[1] if len(sys.argv) > 1 else "/Volumes/External Storage/Downloads/inspectmypc-data/gpu.json"
OUT = os.path.join(ROOT, "data", "gpus.json")
META = os.path.join(ROOT, "data", "gpus.meta.json")

SOURCE_URLS = {
    "NVIDIA": "https://en.wikipedia.org/wiki/List_of_Nvidia_graphics_processing_units",
    "AMD": "https://en.wikipedia.org/wiki/List_of_AMD_graphics_processing_units",
    "Intel": "https://en.wikipedia.org/wiki/Intel_Arc",
}

# ---------------------------------------------------------------- helpers

def clean(s):
    """Strip HTML fragments, footnote markers and whitespace noise from a raw cell."""
    if s is None:
        return None
    s = str(s)
    s = re.sub(r"<[^>]*>", " ", s)           # html tags
    s = re.sub(r"^.*?'>", "", s) if "'>" in s else s  # leftover attr junk like ...}]]}'>
    s = re.sub(r"\[[^\]]*\]", "", s)          # [1] footnotes
    s = s.replace(" ", " ").replace("×", "x")
    s = re.sub(r"\s+", " ", s).strip()
    if s.lower() in ("", "-n/a", "n/a", "-", "none", "nan", "unknown", "tba", "?"):
        return None
    return s


def get(row, *patterns):
    """First non-empty value whose key matches any regex (in pattern order)."""
    for p in patterns:
        rx = re.compile(p)
        for k, v in row.items():
            if rx.search(k):
                c = clean(v)
                if c is not None:
                    return k, c
    return None, None


NUM = r"\d[\d,]*(?:\.\d+)?"


def nums(s):
    if s is None:
        return []
    if re.search(r"\d\s*[-–]\s*\d", s):  # a range such as 60-115 => not a single spec
        return None
    return [float(x.replace(",", "")) for x in re.findall(NUM, s)]


def last_num(s):
    n = nums(s)
    return n[-1] if n else None


def first_num(s):
    n = nums(s)
    return n[0] if n else None


def as_int(x):
    if x is None:
        return None
    return int(round(x)) if abs(x - round(x)) < 1e-6 or x >= 100 else x


def slugify(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")


# ---------------------------------------------------------------- selection

NV_INCLUDE = re.compile(r"^GeForce (GTX 9[5-8]0|GTX 10[5-8]0|GTX 16[3-6]0|RTX [2-5]0[5-9]0)\b", re.I)
AMD_INCLUDE = re.compile(r"^Radeon (RX [45]\d0|RX Vega|Vega|RX [5679]\d00)\b", re.I)
INTEL_INCLUDE = re.compile(r"^Arc [AB]\d{3}\b")

# Rows that are not the main retail product (name-level). Logged in meta.
EXCLUDE_NAME = [
    (re.compile(r"\bOEM\b", re.I), "OEM-only variant"),
    (re.compile(r"Low Power", re.I), "low-power variant"),
    (re.compile(r"Max-Q|Notebook|Laptop|Mobile|\d{3,4}M\b", re.I), "laptop GPU (ranged/inconsistent specs)"),
    (re.compile(r"\bGDDR\d+X?\b"), "memory-type re-release of an existing model"),
    (re.compile(r"(\d{3,4}D\b| D(?: V2)?$)"), "China-market 'D' variant"),
    (re.compile(r"\bGME\b|\d{3,4}SP\b"), "regional/cut-down variant"),
]


def row_name(vendor, row):
    if vendor == "NVIDIA":
        _, n = get(row, r"^Model$")
        return n, None
    if vendor == "AMD":
        _, n = get(row, r"^Model \(Code ?name\)$")
        if not n:
            return None, None
        m = re.match(r"^(.*?)\s*\(([^)]*)\)\s*$", n)
        return (m.group(1), m.group(2)) if m else (n, None)
    if vendor == "Intel":
        _, b = get(row, r"^Branding and Model$")
        _, m = get(row, r"^Branding and Model Branding and Model\.1$")
        if b and m and b.startswith("Arc"):
            return "Arc " + m, None
    return None, None


def normalise_name(vendor, name):
    name = re.sub(r"^Geforce", "GeForce", name)
    name = re.sub(r"\bSuper\b", "SUPER", name)
    name = re.sub(r"\s+Rev\. ?\d+$", "", name)
    return name


def split_mem_suffix(name):
    """'GeForce RTX 3060 12 GB' -> ('GeForce RTX 3060', 12)."""
    m = re.match(r"^(.*?)\s+(\d+)\s?GB$", name)
    return (m.group(1), int(m.group(2))) if m else (name, None)


# ---------------------------------------------------------------- field parsing

ARCH_BY_PREFIX = [
    (r"^GM\d", "Maxwell"), (r"^GP\d", "Pascal"), (r"^TU\d", "Turing"), (r"^GA\d", "Ampere"),
    (r"^AD\d", "Ada Lovelace"), (r"^GB2\d", "Blackwell"),
    (r"^Navi 1\d", "RDNA"), (r"^Navi 2\d", "RDNA 2"), (r"^Navi 3\d", "RDNA 3"),
    (r"^Polaris", "GCN 4"), (r"^Vega", "GCN 5"), (r"^(ACM|Alchemist)", "Xe-HPG"),
]


def parse_row(vendor, row, name, codename_from_name):
    f = {}
    # launch
    launch = row.get("Launch")
    f["launch"] = str(launch)[:10] if launch else None

    # codename
    _, cn = get(row, r"^Code ?[Nn]ame( Code Name Code Name)?$", r"^Code name Code name Code name$")
    if vendor == "NVIDIA" and cn:
        m = re.match(r"^([A-Z]{2}\d{3})", cn)
        codename = m.group(1) if m else cn
    elif vendor == "Intel" and cn:
        codename = re.sub(r"\s*\(.*\)$", "", cn)
    else:
        codename = codename_from_name
    f["codename"] = codename

    # architecture + process (AMD has a combined "Architecture & fab" column)
    arch, process = None, None
    _, af = get(row, r"^Architecture ?(&|\() ?[Ff]ab")
    if af:
        m = re.match(r"^(RDNA \d|RDNA|GCN \d)(?: gen)?\s*(.*)$", af)
        if m:
            arch = m.group(1)
            proc = m.group(2).strip()
            if re.fullmatch(r"\([^()]*\)", proc):  # '(14 nm)' -> '14 nm'
                proc = proc[1:-1]
            process = proc or None
    if arch is None and codename:
        for rx, a in ARCH_BY_PREFIX:
            if re.match(rx, codename):
                arch = a
                break
    if process is None:
        _, p = get(row, r"^Fab \(nm\)", r"^Process$")
        process = p
    f["architecture"], f["process"] = arch, process

    # memory size (GB). Units come from the column header.
    mem_opts = None
    k, v = get(row, r"^Memory Configuration Size \(GB\)", r"^Memory Size \(GiB\)$", r"^Memory Size \(GB\)$", r"^Memory Size$",
               r"^Memory Configuration Size \(MB\)$", r"^Memory Size \(MiB\)$", r"^Memory Size \(MB\)$")
    if v:
        vals = nums(re.sub(r"\b(GB|GiB|MB|MiB)\b", "", v)) or []
        if re.search(r"\((MB|MiB)\)", k) or re.search(r"\b(MB|MiB)\b", v):
            vals = [x / 1024 for x in vals]
        vals = sorted(set(as_int(x) for x in vals))
        if vals:
            mem_opts = vals
    f["memoryGB"] = mem_opts[-1] if mem_opts else None
    f["_memOpts"] = mem_opts

    # memory type + bus width
    _, bt = get(row, r"^Memory Configuration (Bus Type|DRAM Type)", r"^Memory Bus type & width", r"^Memory Bus type$", r"^Memory Type$")
    mt = re.search(r"(GDDR\d+X?|HBM\d?e?|DDR\d)", bt or "")
    f["memoryType"] = mt.group(1) if mt else None
    _, bw = get(row, r"^Memory Configuration Bus Width", r"^Memory Bus width", r"^Memory Bus type & width")
    m = re.search(r"(\d+)(?:\.0)?\s*(?:-bit)?$", bw or "") if bw else None
    f["busWidth"] = int(m.group(1)) if m else None

    # bandwidth: if several values are listed they line up with the memory options; take the last
    _, bwv = get(row, r"^Memory Configuration Bandwidth", r"^Memory Bandwidth")
    b = last_num(bwv)
    f["bandwidthGBs"] = (int(b) if b == int(b) else round(b, 1)) if b is not None else None

    # memory data rate (GT/s) for consistency checks only
    rate = None
    k, v = get(row, r"^Clock Rate Memory.*\(GT/s\)", r"^Memory Clock \(MT/s\)$")
    if v:
        if "MT/s" in k:
            r_ = last_num(v)
            rate = r_ / 1000 if r_ else None
        else:
            m = re.search(r"\(\s*(" + NUM + r")\s*\)", v)
            rate = float(m.group(1)) if m else None
    f["_rateGTs"] = rate

    # TDP / TBP
    _, t = get(row, r"^TDP \(Watts\)( TDP)?", r"^TBP", r"^TDP$", r"^TDP \(W\)$")
    tv = first_num(t) if (t and not re.search(r"[<>~]", t)) else None
    f["tdpW"] = as_int(tv) if tv else None

    # FP32: prefer explicit single-precision columns; the unit is in the header.
    fp = None
    for k, v in row.items():
        kl = k.lower()
        if ("single" in kl or "fp32" in kl) and "processing" in kl and "tensor" not in kl:
            val = last_num(clean(v))
            if val is None:
                continue
            unit = "T" if "tflops" in kl else "G"
            # Source typos: e.g. GTX 1660 Ti '4.608 (5,437)' in a TFLOPS column. No consumer GPU
            # exceeds 1000 TFLOPS FP32, so a figure that large is already in GFLOPS.
            if unit == "T" and val > 1000:
                unit = "G"
            fp = val * 1000 if unit == "T" else val
            break
    if fp is None:  # plain 'Processing power (GFLOPS)' (single-precision-only tables)
        k, v = get(row, r"^Processing power \(GFLOPS\)$")
        if v:
            fp = last_num(v)
    f["fp32Gflops"] = as_int(fp) if fp else None

    # core config
    k, cc = get(row, r"^Core [Cc]onfig( Core Config Core Config)?$", r"^Core config,?,?$")
    fmt = None
    raw = None
    for kk, vv in row.items():
        if re.match(r"^Core [Cc]onfig", kk) and vv:
            raw = str(vv)
            break
    if raw:
        m = re.match(r"^([A-Za-z][A-Za-z :]+?)</span>", raw)
        if m:
            fmt = m.group(1).strip()
    if cc:
        cc = re.sub(r"\s*:\s*", ":", cc)
        mcu = re.match(r"^([\d:]+)\s+(\d+) CU$", cc)
        if mcu:
            cc = f"{mcu.group(1)} ({mcu.group(2)} CU)"
    f["coreConfig"] = cc
    f["coreConfigFormat"] = fmt

    # APIs (mostly absent for desktop rows in this scrape)
    _, dx = get(row, r"(API|Supported API).*Direct3D$", r"DirectX$")
    _, gl = get(row, r"(API|Supported API).*OpenGL$")
    _, vk = get(row, r"(API|Supported API).*Vulkan$")
    f["directx"], f["opengl"], f["vulkan"] = dx, gl, (vk if vk else None)

    # MSRP (USD)
    _, pr = get(row, r"^Release Price \(USD\) MSRP$", r"^MSRP \(USD\)$", r"^MSRP USD$", r"^Release price \(USD\)$",
                r"^Release Price \(USD\)$", r"^Release Price \(USD\) Founders Edition")
    pm = re.search(r"\$\s?(" + NUM + ")", pr or "")
    f["msrpUsd"] = as_int(float(pm.group(1).replace(",", ""))) if pm else None
    return f


# ---------------------------------------------------------------- aliases

def aliases_for(vendor, name, mem_label, main_variant=True):
    """Lowercase match strings. Bare model aliases go to the main variant only; other memory
    variants get only '<model> <n>gb' aliases so matching stays unambiguous."""
    n = name.lower()
    out = [n]
    if vendor == "NVIDIA":
        short = re.sub(r"^geforce ", "", n)
        out += [short]
    elif vendor == "AMD":
        short = re.sub(r"^radeon ", "", n)
        out += [short, "amd " + n]
    elif vendor == "Intel":
        model = n.replace("arc ", "")
        out += ["intel " + n, "intel(r) arc(tm) " + model]
    if mem_label:
        sized = [a + " " + mem_label for a in out]
        out = out + sized if main_variant else sized
    seen, res = set(), []
    for a in out:
        a = re.sub(r"\s+", " ", a).strip()
        if a not in seen:
            seen.add(a)
            res.append(a)
    return res


# ---------------------------------------------------------------- main

def main():
    data = json.load(open(SRC))
    excluded = []
    candidates = defaultdict(list)  # (vendor, base) -> [(memsize_from_name, rowkey, row, codename_from_name, rawname)]

    for key, row in data.items():
        vendor = row.get("Vendor")
        name, cn_from_name = row_name(vendor, row)
        if not name:
            continue
        name = normalise_name(vendor, name)
        inc = {"NVIDIA": NV_INCLUDE, "AMD": AMD_INCLUDE, "Intel": INTEL_INCLUDE}.get(vendor)
        if not inc or not inc.search(name):
            continue
        if vendor == "NVIDIA" and not any(k.startswith("Launch Date") for k in row):
            excluded.append({"row": key, "name": name, "reason": "row from laptop/secondary table (no launch-date column)"})
            continue
        if vendor == "AMD" and not any(k.startswith("Release Date") for k in row):
            excluded.append({"row": key, "name": name, "reason": "laptop GPU table (generic dates, no release info)"})
            continue
        reason = next((r for rx, r in EXCLUDE_NAME if rx.search(name)), None)
        if reason:
            excluded.append({"row": key, "name": name, "reason": reason})
            continue
        if not row.get("Launch"):
            excluded.append({"row": key, "name": name, "reason": "no launch date (unreleased or alternate die)"})
            continue
        base, mem_in_name = split_mem_suffix(name)
        candidates[(vendor, base)].append((mem_in_name, key, row, cn_from_name, name))

    gpus = []
    for (vendor, base), rows in candidates.items():
        parsed = []
        for mem_in_name, key, row, cn, rawname in rows:
            f = parse_row(vendor, row, base, cn)
            parsed.append((f, key, rawname))
        # group by memory size; earliest launch per size wins
        by_mem = {}
        for f, key, rawname in sorted(parsed, key=lambda t: (t[0]["launch"] or "9999", -(t[0]["memoryGB"] or 0))):
            m = f["memoryGB"]
            if m in by_mem:
                excluded.append({"row": key, "name": rawname, "reason": f"duplicate row for {base} {m} GB (kept earliest launch: {by_mem[m][1]})"})
                continue
            by_mem[m] = (f, key, rawname)
        variants = sorted(by_mem.values(), key=lambda t: (t[0]["launch"] or "9999", -(t[0]["memoryGB"] or 0)))
        multi = len(variants) > 1
        for i, (f, key, rawname) in enumerate(variants):
            main_variant = i == 0
            mem = f["memoryGB"]
            mem_label = f"{mem}gb" if (multi and mem is not None) else None
            name = base if main_variant else f"{base} {mem} GB"
            slug = slugify(base) if main_variant else f"{slugify(base)}-{mem}gb"
            vendor_prefix = {"NVIDIA": "NVIDIA", "AMD": "AMD", "Intel": "Intel"}[vendor]
            entry = {
                "slug": slug,
                "name": name,
                "vendor": vendor,
                "fullName": f"{vendor_prefix} {name}",
                "launch": f["launch"],
                "codename": f["codename"],
                "architecture": f["architecture"],
                "process": f["process"],
                "memoryGB": mem,
                "memoryType": f["memoryType"],
                "busWidth": f["busWidth"],
                "bandwidthGBs": f["bandwidthGBs"],
                "tdpW": f["tdpW"],
                "fp32Gflops": f["fp32Gflops"],
                "coreConfig": f["coreConfig"],
                "coreConfigFormat": f["coreConfigFormat"],
                "directx": f["directx"],
                "opengl": f["opengl"],
                "vulkan": f["vulkan"],
                "msrpUsd": f["msrpUsd"],
                "sourceUrl": SOURCE_URLS[vendor],
                "aliases": aliases_for(vendor, base, mem_label, main_variant),
            }
            if f["_memOpts"] and len(f["_memOpts"]) > 1:
                entry["memoryOptionsGB"] = f["_memOpts"]
            entry["_rate"] = f["_rateGTs"]
            entry["_row"] = key
            gpus.append(entry)

    gpus.sort(key=lambda g: (["NVIDIA", "AMD", "Intel"].index(g["vendor"]), g["launch"] or "9999", g["name"]))

    # ---- consistency checks (flag only; values are left as published in the source)
    warnings = []
    for g in gpus:
        r, bw, bus = g.pop("_rate"), g["bandwidthGBs"], g["busWidth"]
        g["_srcRow"] = g.pop("_row")
        if r and bw and bus:
            calc = r * bus / 8
            if abs(calc - bw) / calc > 0.03:
                warnings.append(f"{g['slug']}: bandwidthGBs {bw} disagrees with source memory rate {r} GT/s x {bus}-bit = {calc:g} GB/s")
        cc, fp = g["coreConfig"], g["fp32Gflops"]
        if not fp:
            warnings.append(f"{g['slug']}: fp32Gflops missing in source")
        for fld in ("memoryGB", "busWidth", "bandwidthGBs", "tdpW", "launch", "architecture"):
            if g[fld] is None:
                warnings.append(f"{g['slug']}: {fld} missing")
    slugs = [g["slug"] for g in gpus]
    dups = {s for s in slugs if slugs.count(s) > 1}
    if dups:
        raise SystemExit(f"duplicate slugs: {dups}")

    src_rows = {g["slug"]: g.pop("_srcRow") for g in gpus}
    # Manual correction: the source lists 336/224 GB/s for the RTX 3060 12 GB/8 GB,
    # which contradicts its own 15 Gbps memory speed x 192/128-bit bus (360/240).
    for g in gpus:
        if g["slug"] == "geforce-rtx-3060":
            g["bandwidthGBs"] = 360
        elif g["slug"] == "geforce-rtx-3060-8gb":
            g["bandwidthGBs"] = 240
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w") as fh:
        json.dump(gpus, fh, indent=1, ensure_ascii=False)
        fh.write("\n")

    counts = defaultdict(int)
    for g in gpus:
        counts[g["vendor"]] += 1
    meta = {
        "generated": datetime.date.today().isoformat(),
        "licence": "Data derived from Wikipedia GPU comparison tables (CC BY-SA 4.0) via voidful/gpu-info-api",
        "sources": {
            "dataset": "https://github.com/voidful/gpu-info-api",
            "wikipedia": list(SOURCE_URLS.values()),
        },
        "notes": [
            "Values are parsed from the source dataset; null means missing or unparseable in the source.",
            "fp32Gflops uses the boost-clock figure where the source gives base and boost. RDNA 3 figures in the source count dual-issue FP32.",
            "When a model has several memory-size rows, the earliest-launched (then largest) is the unsuffixed slug; other sizes get a '-<n>gb' slug.",
            "memoryOptionsGB lists sizes the source gives for a single row (e.g. RX 480 4/8 GB); memoryGB is the largest and bandwidthGBs is the matching (last) figure.",
            "Architecture is from the source's architecture column (AMD) or derived from the codename prefix; null when not determinable (e.g. Intel BMG).",
            "Not present in the source dataset at generation time: Radeon RX Vega 56/64, Radeon VII, RX 5000 series, RX 9000 series.",
        ],
        "counts": {"total": len(gpus), **counts},
        "sourceRows": src_rows,
        "excluded": excluded,
        "warnings": warnings,
    }
    with open(META, "w") as fh:
        json.dump(meta, fh, indent=1, ensure_ascii=False)
        fh.write("\n")
    print(f"wrote {len(gpus)} GPUs -> {OUT}  ({dict(counts)}); {len(excluded)} excluded rows; {len(warnings)} warnings")


if __name__ == "__main__":
    main()
