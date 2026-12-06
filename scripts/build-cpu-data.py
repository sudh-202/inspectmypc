#!/usr/bin/env python3
"""Build data/cpus.json, data/cpus-lite.json, data/cpus.meta.json (and, with the
`blender` stage, data/blender-cpu.json + data/blender-gpu.json).

Sources
  * CPU specs: English Wikipedia processor list tables (CC BY-SA 4.0), fetched
    as rendered HTML through the MediaWiki API (action=parse) and parsed here
    with the standard library only. Raw responses are cached outside the repo.
  * Benchmark medians: Blender Open Data daily snapshot (CC0), see stage `blender`.

Rules
  * A value is only emitted when the source states it. Anything else is null.
  * Which CPUs are included is a curated allowlist (ALLOW below); every value
    for them is parsed, not typed in by hand. The few derived values are listed
    under "derivations" in cpus.meta.json.

Usage
  python3 scripts/build-cpu-data.py            # cpus (uses cache, fetches what is missing)
  python3 scripts/build-cpu-data.py blender    # blender medians from the extracted snapshot
  python3 scripts/build-cpu-data.py all
  add --refresh to re-download Wikipedia pages
"""
import datetime
import html as htmllib
import json
import os
import re
import statistics
import sys
import time
import urllib.parse
import urllib.request
from collections import defaultdict
from html.parser import HTMLParser

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "data")
RAW = "/Volumes/External Storage/Downloads/inspectmypc-data/cpu/wiki"
BLENDER_RAW = "/Volumes/External Storage/Downloads/inspectmypc-data/blender/snapshot/extracted"
FETCHED = "2026-12-06"
UA = "inspectmypc-data-builder/1.0 (static site data script)"
WIKI = "https://en.wikipedia.org/wiki/"

# cache file name -> Wikipedia page title
PAGES = {
    "List_of_Intel_Core_processors": "List_of_Intel_processors",
    "List_of_AMD_Ryzen_processors": "List_of_AMD_Ryzen_processors",
    "List_of_AMD_FX_processors": "List_of_AMD_FX_processors",
    "Apple_silicon": "Apple_silicon",
    "List_of_Qualcomm_Snapdragon_systems_on_chips": "List_of_Qualcomm_Snapdragon_systems_on_chips",
    "Sandy_Bridge": "Sandy_Bridge",
    "Ivy_Bridge_microarchitecture": "Ivy_Bridge_(microarchitecture)",
    "Haswell_microarchitecture": "Haswell_(microarchitecture)",
    "Skylake_microarchitecture": "Skylake_(microarchitecture)",
    "Kaby_Lake": "Kaby_Lake",
    "Coffee_Lake": "Coffee_Lake",
    "Comet_Lake": "Comet_Lake",
    "Ice_Lake_microprocessor": "Ice_Lake_(microprocessor)",
    "Tiger_Lake": "Tiger_Lake",
    "Rocket_Lake": "Rocket_Lake",
    "Alder_Lake": "Alder_Lake",
    "Raptor_Lake": "Raptor_Lake",
    "Meteor_Lake": "Meteor_Lake",
    "Arrow_Lake_microprocessor": "Arrow_Lake_(microprocessor)",
    "Lunar_Lake": "Lunar_Lake",
    "Panther_Lake_microprocessor": "Panther_Lake_(microprocessor)",
    "Whiskey_Lake": "Whiskey_Lake",
    "Amber_Lake": "Amber_Lake",
    "Piledriver_microarchitecture": "Piledriver_(microarchitecture)",
}

# Intel codename prefix -> cache key of the generation article (infobox: process node, sockets)
INTEL_ARTICLES = [
    ("Sandy Bridge", "Sandy_Bridge"), ("Ivy Bridge", "Ivy_Bridge_microarchitecture"), ("Haswell", "Haswell_microarchitecture"),
    ("Skylake", "Skylake_microarchitecture"), ("Kaby Lake", "Kaby_Lake"), ("Coffee Lake", "Coffee_Lake"),
    ("Comet Lake", "Comet_Lake"), ("Ice Lake", "Ice_Lake_microprocessor"), ("Tiger Lake", "Tiger_Lake"),
    ("Rocket Lake", "Rocket_Lake"), ("Alder Lake", "Alder_Lake"), ("Raptor Lake", "Raptor_Lake"),
    ("Meteor Lake", "Meteor_Lake"), ("Arrow Lake", "Arrow_Lake_microprocessor"), ("Lunar Lake", "Lunar_Lake"),
    ("Panther Lake", "Panther_Lake_microprocessor"), ("Whiskey Lake", "Whiskey_Lake"), ("Amber Lake", "Amber_Lake"),
]

# ------------------------------------------------------------------ curated selection
# Model strings as they appear in the source tables. Selection only; no spec values here.
ALLOW = {
    "intel-desktop": """
      2500K 2600K 3570K 3770K 4460 4690K 4770K 4790K
      6100 6500 6600K 6700 6700K
      7100 7500 7600K 7700 7700K
      8100 8400 8600K 8700 8700K
      9100F 9400F 9600K 9700K 9900K
      10100 10400 10400F 10600K 10700 10700K 10900K
      11400 11400F 11600K 11700K 11900K
      12100 12100F 12400 12400F 12600K 12700 12700K 12900K
      13100 13100F 13400 13400F 13600K 13600KF 13700 13700K 13700KF 13900K 13900KS
      14100 14400 14400F 14600K 14600KF 14700 14700K 14700KF 14900K
      225 235 245K 265 265K 285K
      250K|Plus 270K|Plus
    """,
    "intel-laptop": """
      6200U 6500U 6700HQ
      7200U 7500U 7700HQ
      8250U 8550U 8565U 8300H 8750H
      10210U 1065G7 10300H 10750H
      1135G7 1165G7 11400H 11800H
      1255U 1260P 12450H 12500H 12700H 12900H 12900HX
      1335U 1355U 1360P 13500H 13620H 13700H 13900H 13900HX 13980HX
      14700HX 14900HX
      120U 150U
      155U 125H 155H 185H
      225H 255H 285H 256V 258V 275HX 285HX
      358H 388H
    """,
    "amd-desktop": """
      1600 1600X 1800X
      2200G 2400G 2600 2600X 2700X
      3400G 3600 3600X 3700X 3900X 3950X
      5600 5600X 5600G 5700G 5700X 5700X3D 5800X 5800X3D 5900X 5950X
      7500F 7600 7600X 7700 7700X 7800X3D 7900X 7950X 7950X3D
      8500G 8600G 8700G
      9600X 9700X 9800X3D 9900X 9950X 9950X3D
      FX-6300 FX-8350
    """,
    "amd-laptop": """
      2500U 3500U 3700U
      4500U 4700U 4600H 4800H
      5500U 5700U 5625U 5825U 5600H 5800H 5900HX
      6800H 6800U 6900HX
      7520U 7530U 7730U 7735HS 7840U 7640HS 7840HS 7940HS 7945HX
      8840U 8845HS 8945HS
      HX|370 365 350 340 395
    """,
    "qualcomm": "X1-26-100 X1P-42-100 X1P-64-100 X1E-78-100 X1E-80-100 X1E-84-100 X2P-64-100 X2E-80-100 X2E-88-100 X2E-96-100",
    "apple": "M1 M2 M3 M4 M5",
}
ALLOW = {k: {m.replace("|", " ") for m in v.split()} for k, v in ALLOW.items()}

# ------------------------------------------------------------------ fetch

def fetch(key, refresh=False):
    path = os.path.join(RAW, key + ".json")
    if os.path.exists(path) and not refresh:
        with open(path, encoding="utf-8") as f:
            head = f.read(1)
        if head == "{":
            return json.load(open(path, encoding="utf-8"))["parse"]
    os.makedirs(RAW, exist_ok=True)
    url = ("https://en.wikipedia.org/w/api.php?action=parse&page=" + urllib.parse.quote(PAGES[key])
           + "&prop=text%7Crevid&format=json&formatversion=2&redirects=1&maxlag=5")
    for attempt in range(4):
        time.sleep(8 + attempt * 20)  # be polite: the API rate-limits bursts
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=60) as r:
                body = r.read().decode("utf-8")
            if body.startswith("{") and '"parse"' in body[:20]:
                with open(path, "w", encoding="utf-8") as f:
                    f.write(body)
                return json.loads(body)["parse"]
        except Exception as e:  # noqa: BLE001
            print("fetch retry", key, e, file=sys.stderr)
    raise SystemExit("Could not fetch " + key)

# ------------------------------------------------------------------ HTML tables (stdlib only)

class TableParser(HTMLParser):
    """Collects top-level tables with the heading path and the prose that precedes each one."""

    VOID = ("br", "img", "hr", "input", "meta", "link", "wbr")

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.tables, self.stack, self.headings = [], [], {}
        self.in_heading, self.hbuf, self.cell, self.skip, self.pre = None, [], None, 0, []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        cls = a.get("class") or ""
        if self.skip:
            if tag not in self.VOID:
                self.skip += 1
            return
        if tag in ("style", "script") or (tag == "sup" and "reference" in cls) or (tag == "span" and "mw-editsection" in cls):
            self.skip = 1
            return
        if tag in ("h2", "h3", "h4", "h5", "h6"):
            self.in_heading, self.hbuf = int(tag[1]), []
            return
        if tag == "table":
            self.stack.append({"headings": [self.headings[k] for k in sorted(self.headings)], "caption": "", "rows": [],
                               "pre": re.sub(r"\s+", " ", "".join(self.pre)).strip()[-4000:], "_cur": None, "_cap": False})
            self.pre = []
            return
        if not self.stack:
            if tag in ("li", "p", "br"):
                self.pre.append(" ")
            return
        t = self.stack[-1]
        if tag == "caption":
            t["_cap"] = True
        elif tag == "tr":
            t["_cur"] = []
        elif tag in ("td", "th"):
            if t["_cur"] is None:
                t["_cur"] = []

            def n(v):
                m = re.match(r"\d+", v or "1")
                return max(1, int(m.group())) if m else 1
            self.cell = {"th": tag == "th", "rs": n(a.get("rowspan")), "cs": n(a.get("colspan")), "buf": []}
        elif tag in ("br", "li") and self.cell is not None:
            self.cell["buf"].append(" / ")

    def handle_endtag(self, tag):
        if self.skip:
            self.skip -= 1
            return
        if tag in ("h2", "h3", "h4", "h5", "h6") and self.in_heading:
            lvl, self.in_heading = self.in_heading, None
            self.headings = {k: v for k, v in self.headings.items() if k < lvl}
            self.headings[lvl] = re.sub(r"\s+", " ", "".join(self.hbuf)).strip()
            self.pre = []
            return
        if not self.stack:
            return
        t = self.stack[-1]
        if tag == "caption":
            t["_cap"] = False
        elif tag in ("td", "th") and self.cell is not None:
            c, self.cell = self.cell, None
            c["text"] = re.sub(r"\s+", " ", "".join(c.pop("buf"))).strip(" /;")
            t["_cur"].append(c)
        elif tag == "tr" and t["_cur"] is not None:
            t["rows"].append(t["_cur"])
            t["_cur"] = None
        elif tag == "table":
            t = self.stack.pop()
            t.pop("_cur"), t.pop("_cap")
            t["grid"] = expand(t.pop("rows"))
            t["caption"] = re.sub(r"\s+", " ", t["caption"]).strip()
            if not self.stack:
                self.tables.append(t)

    def handle_data(self, data):
        if self.skip:
            return
        if self.in_heading:
            self.hbuf.append(data)
        elif self.stack:
            t = self.stack[-1]
            if t["_cap"]:
                t["caption"] += data
            elif self.cell is not None:
                self.cell["buf"].append(data)
        else:
            self.pre.append(data)


def expand(rows):
    """Expand rowspan/colspan into a rectangular grid of (text, is_header)."""
    grid, pending = [], {}
    for cells in rows:
        out, ci, k = [], 0, 0
        while k < len(cells) or any(c >= ci for c in pending):
            if ci in pending:
                rem, cell = pending[ci]
                out.append(cell)
                if rem <= 1:
                    del pending[ci]
                else:
                    pending[ci] = [rem - 1, cell]
                ci += 1
                continue
            if k >= len(cells):
                if not any(c > ci for c in pending):
                    break
                out.append(("", False))
                ci += 1
                continue
            c = cells[k]
            k += 1
            val = (c["text"], c["th"])
            for _ in range(c["cs"]):
                out.append(val)
                if c["rs"] > 1:
                    pending[ci] = [c["rs"] - 1, val]
                ci += 1
        grid.append(out)
    return grid


def header_and_rows(t):
    g, nh = t["grid"], 0
    for row in g:
        if row and all(th for _, th in row):
            nh += 1
        else:
            break
    width = max((len(r) for r in g), default=0)
    hdr = []
    for c in range(width):
        parts = []
        for r in g[:nh]:
            if c < len(r) and r[c][0] and (not parts or parts[-1] != r[c][0]):
                parts.append(r[c][0])
        hdr.append(" | ".join(parts))
    rows = [[x[0] for x in r] for r in g[nh:] if not all(th for _, th in r)]
    return hdr, rows


def tables_of(parse):
    p = TableParser()
    p.feed(parse["text"])
    return p.tables

# ------------------------------------------------------------------ cell parsing

NA = re.compile(r"^(—|-|–)?\s*(n/?a|none|no|tba|tbd|\?|unknown)?$", re.I)


def clean(s):
    if s is None:
        return None
    s = re.sub(r"\[[^\]]*\]", "", str(s)).replace(" ", " ").replace("­", "").replace("​", "")
    s = re.sub(r"\s+", " ", s).strip(" /;")
    return None if NA.match(s) else s


def fnum(s):
    s = clean(s)
    if not s:
        return None
    m = re.search(r"\d+(?:\.\d+)?", s.replace(",", ""))
    return float(m.group()) if m else None


def ghz(s):
    """Clock in GHz. Cells are GHz unless they say MHz."""
    v = fnum(s)
    if v is None:
        return None
    if re.search(r"mhz", s, re.I):
        v /= 1000
    return round(v, 2) if 0.4 <= v <= 7.5 else None


def mb(s):
    s = clean(s)
    if not s:
        return None
    m = re.search(r"(\d+(?:\.\d+)?)\s*(MB|KB|GB)", s, re.I)
    if not m:
        return None
    v = float(m.group(1)) * {"mb": 1, "kb": 1 / 1024, "gb": 1024}[m.group(2).lower()]
    return int(v) if v == int(v) else round(v, 2)


def watts(s):
    """-> (single, [lo, hi]) ; exactly one of them is set, or neither."""
    s = clean(s)
    if not s:
        return None, None
    s = re.sub(r"\([^)]*\)", "", s)
    nums = [float(x) for x in re.findall(r"\d+(?:\.\d+)?", s)]
    nums = [int(x) if x == int(x) else x for x in nums if 1 <= x <= 500]
    if len(nums) == 1:
        return nums[0], None
    if len(nums) == 2 and nums[0] != nums[1]:
        return None, sorted(nums)
    if len(nums) == 2:
        return nums[0], None
    return None, None


def price(s):
    s = clean(s)
    if not s:
        return None
    m = re.search(r"\$\s*([\d,]+)", s)
    if not m:
        return None
    v = int(m.group(1).replace(",", ""))
    return v if 20 <= v <= 20000 else None


MONTHS = {m: i + 1 for i, m in enumerate(["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"])}


def date(s):
    """-> (iso 'YYYY-MM-DD' | None, text as printed | None, year | None). First date in the cell wins."""
    s = clean(s)
    if not s:
        return None, None, None
    m = re.search(r"(\d{4})-(\d{2})-(\d{2})", s)
    if m:
        return m.group(0), m.group(0), int(m.group(1))
    m = re.search(r"([A-Za-z]{3,9})\.? (\d{1,2})(?:st|nd|rd|th)?,? (\d{4})", s)
    if m and m.group(1)[:3].lower() in MONTHS:
        iso = "%04d-%02d-%02d" % (int(m.group(3)), MONTHS[m.group(1)[:3].lower()], int(m.group(2)))
        return iso, m.group(0), int(m.group(3))
    m = re.search(r"(\d{1,2}) ([A-Za-z]{3,9}) (\d{4})", s)
    if m and m.group(2)[:3].lower() in MONTHS:
        iso = "%04d-%02d-%02d" % (int(m.group(3)), MONTHS[m.group(2)[:3].lower()], int(m.group(1)))
        return iso, m.group(0), int(m.group(3))
    m = re.search(r"([A-Za-z]{3,9}) (\d{4})", s)
    if m and m.group(1)[:3].lower() in MONTHS:
        return None, m.group(0), int(m.group(2))
    m = re.search(r"(Q[1-4]|[12]H) (\d{4})", s)
    if m:
        return None, m.group(0), int(m.group(2))
    m = re.search(r"\b(20[0-3]\d)\b", s)
    if m:
        return None, m.group(1), int(m.group(1))
    return None, None, None


def nh(h):
    h = h.replace("­", "").replace(" / ", " ").lower()
    h = re.sub(r"\[[^\]]*\]", "", h)
    h = re.sub(r"\s+", " ", h).strip()
    return re.sub(r"^cpu \| ", "", h)


GPU_GROUP = re.compile(r"^(gpu|igp|igpu|arc graphics|graphics|uhd|integrated|intel iris|intel graphics|npu|tops|memory|motherboard \| (interface|memory))")


def classify(hdr):
    """Map table columns to roles from their (multi-row) header text."""
    roles = defaultdict(list)
    H = [nh(h) for h in hdr]
    for i, h in enumerate(H):
        segs = h.split(" | ")
        tail = segs[-1]
        if re.search(r"brand|processor family|^product name$", h) or h == "processor family":
            roles["brandmodel"].append(i)
        elif h in ("model", "sku", "model number"):
            roles["model"].append(i)
        elif GPU_GROUP.match(h):
            if h.startswith(("npu", "tops", "memory", "motherboard")):
                continue
            if re.search(r"\| (gpu|model|branding|processor)$", h) or h in ("gpu", "gpu model"):
                roles["gpu"].append(i)
            elif re.search(r"eus$|xe cores|\| cus$|config$", h):
                roles["gpu_units"].append(i)
            if " | " in h:
                roles["gpu_group"].append(i)
        elif re.match(r"^(\[modules/fpus\] )?cores", h):
            sub = tail if len(segs) > 1 else ""
            key = {"p": "cores_p", "e": "cores_e", "lp-e": "cores_lpe", "total": "cores", "threads": "cores", "": "cores"}.get(sub)
            if key:
                roles[key].append(i)
        elif h == "threads":
            roles["threads"].append(i)
        elif "clock" in h and not h.startswith("ht"):
            if tail in ("e", "lp-e") or "xfr" in h or re.search(r"all[- ]core|full-load", h):
                continue
            is_base = any(s.startswith(("base", "normal")) for s in segs)
            is_turbo = any(re.search(r"turbo|boost|pbo|pb2", s) for s in segs) or (not is_base and "max" in h)
            if is_base and not is_turbo:
                roles["base_min" if tail == "min" else "base"].append(i)
            elif is_turbo or "max" in tail:
                roles["turbo"].append(i)
            else:
                roles["base"].append(i)
        elif re.search(r"smart ?cache|\bl3\b", h):
            roles["l3"].append(i)
        elif re.match(r"^(tdp|power)\b", h):
            if tail == "turbo":
                roles["tdp_turbo"].append(i)
            elif tail == "min":
                roles["tdp_min"].append(i)
            elif tail not in ("up", "down"):
                roles["tdp"].append(i)
        elif re.search(r"price|msrp", h):
            roles["price"].append(i)
        elif re.search(r"release|launch", h):
            roles["launch"].append(i)
        elif "socket" in h:
            roles["socket"].append(i)
        elif re.search(r"code ?name", h):
            roles["codename"].append(i)
    if len(roles["brandmodel"]) >= 2 and not roles["model"]:
        roles["brand"], roles["model"] = [roles["brandmodel"][0]], [roles["brandmodel"][1]]
    elif roles["brandmodel"]:
        roles["brand"] = [roles["brandmodel"][0]]
    return roles, H


def cores_cell(s):
    raw = (s or "").strip()
    s = clean(s)
    if not s:
        return None, None
    m = re.match(r"\[\d+\]\s*(\d+)$", raw)  # AMD FX "[modules] cores/threads"
    if m:
        return int(m.group(1)), int(m.group(1))
    m = re.match(r"(\d+)\s*(?:\((\d+)\))?", s)
    if not m:
        return None, None
    return int(m.group(1)), int(m.group(2)) if m.group(2) else None


def row_specs(roles, H, row):
    """Generic spec extraction from one table row."""
    def cell(role, k=0):
        idx = roles.get(role) or []
        return row[idx[k]] if k < len(idx) and idx[k] < len(row) else None

    out = {}
    c, t = cores_cell(cell("cores"))
    p, pt = cores_cell(cell("cores_p"))
    e, et = cores_cell(cell("cores_e"))
    lp, lpt = cores_cell(cell("cores_lpe"))
    out["_mismatch"] = None
    if p is not None and c is not None and (e is not None or lp is not None) and c != p + (e or 0) + (lp or 0):
        out["_mismatch"] = f"total column says {c}, P/E columns add up to {p + (e or 0) + (lp or 0)}"
        c = None
    if c is None and p is not None:
        c = p + (e or 0) + (lp or 0)
    if t is None and cell("threads") is not None:
        t = int(fnum(cell("threads"))) if fnum(cell("threads")) else None
    if p is not None and pt is not None:
        parts = [(p, pt), (e, et), (lp, lpt)]
        if all(n is None or th is not None for n, th in parts):
            tsum = sum(th for n, th in parts if n is not None)
            if t is not None and t != tsum:
                out["_mismatch"] = "; ".join(x for x in [out["_mismatch"], f"total column says {t} threads, P/E columns add up to {tsum}"] if x)
            t = tsum
    out["cores"], out["threads"] = c, t
    hybrid = p is not None and ((e or 0) + (lp or 0)) > 0
    out["pCores"] = p if hybrid else None
    out["eCores"] = (e or 0) + (lp or 0) if hybrid else None
    out["coreConfig"] = " + ".join(x for x in [f"{p}P", f"{e}E" if e else None, f"{lp}LP-E" if lp else None] if x) if hybrid else None
    base = [ghz(row[i]) for i in roles.get("base", []) if i < len(row)]
    base = [b for b in base if b]
    out["baseGhz"] = max(base) if base else None  # several "base" columns only happen for base-at-max-TDP layouts
    turbo = [ghz(row[i]) for i in roles.get("turbo", []) if i < len(row)]
    turbo = [x for x in turbo if x]
    out["maxGhz"] = max(turbo) if turbo else None
    out["l3MB"] = mb(cell("l3"))
    w, rng = watts(cell("tdp"))
    wmin, _ = watts(cell("tdp_min"))
    if w is not None and wmin is not None and wmin != w and not rng:
        rng = sorted([wmin, w])
    out["tdpW"], out["tdpRangeW"] = (None, rng) if rng else (w, None)
    out["turboPowerW"] = watts(cell("tdp_turbo"))[0]
    prices = [price(row[i]) for i in roles.get("price", []) if i < len(row)]
    out["msrpUsd"] = next((x for x in prices if x), None)
    out["launch"], out["launchText"], out["year"] = date(cell("launch"))
    out["socket"] = clean(cell("socket"))
    if out["socket"]:
        out["socket"] = re.sub(r"\s*/\s*", " ", out["socket"])
        out["socket"] = re.sub(r"^(LGA|BGA|PGA)\s*(\d)", r"\1 \2", out["socket"])
    out["codename"] = clean(cell("codename"))
    gcell = cell("gpu")
    out["_gpu_raw"] = gcell
    out["_gpu_units"] = clean(cell("gpu_units"))
    out["_gpu_group"] = hdr_group(H, roles)
    return out


def hdr_group(H, roles):
    idx = roles.get("gpu_group") or []
    return H[idx[0]].split(" | ")[0] if idx else None


def slugify(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")

# ------------------------------------------------------------------ Intel

NO_SMT = {}  # codename prefix -> article URL, filled from the generation articles


def infobox(parse):
    m = re.search(r'<table class="infobox.*?</table>', parse["text"], re.S)
    if not m:
        return ""
    t = re.sub(r"<(style|sup).*?</\1>", " ", m.group(0), flags=re.S)
    return re.sub(r"\s+", " ", htmllib.unescape(re.sub(r"<[^>]+>", " ", t)))


def intel_article_facts(pages):
    facts = {}
    for prefix, key in INTEL_ARTICLES:
        parse = pages[key]
        ib = infobox(parse)
        node = None
        m = re.search(r"Technology node (.*?) (?:Microarchitecture|Instruction set|Instructions|Products, models|History)", ib)
        if m:
            node = clean(re.sub(r"\s+([,)])", r"\1", m.group(1)).replace("( ", "("))
            if node and len(node) > 70:
                node = None  # multi-tile lists: too long to be a clean single value
            if node:  # an infobox list of several nodes arrives space-joined: "Intel 4 TSMC N5" -> "Intel 4, TSMC N5"
                node = re.sub(r"(?<=\S) (?=(?:Intel|TSMC|Samsung) \S)", ", ", node)
        m = re.search(r"Sockets? (.*?) (?:Cache|Architecture and classification|Performance|Products)", ib)
        lgas = sorted(set(re.findall(r"LGA\s?\d{3,4}(?:-v?\d)?", m.group(1)))) if m else []
        lgas = [re.sub(r"LGA\s?", "LGA ", x) for x in lgas]
        text = re.sub(r"\s+", " ", htmllib.unescape(re.sub(r"<[^>]+>", " ", parse["text"])))
        no_smt = bool(re.search(r"\(SMT\) has been removed from " + re.escape(prefix), text)) or bool(
            re.search(re.escape(prefix) + r" CPUs omit hyper-?threading", text)) or bool(
            re.search(re.escape(prefix) + r"[^.]{0,120}(?:does not|do not|no longer) (?:support|feature|have|include)s? (?:simultaneous multithreading|hyper-?threading|SMT)", text, re.I))
        facts[prefix] = {"node": node, "desktopLga": lgas[0] if len(lgas) == 1 else None, "noSmt": no_smt,
                         "url": WIKI + PAGES[key], "revid": parse["revid"]}
    return facts


def intel_fact_for(codename, facts):
    if not codename:
        return None
    best = None
    for prefix in facts:
        if codename.lower().startswith(prefix.lower()) and (best is None or len(prefix) > len(best)):
            best = prefix
    return best


def intel_name(brand, model):
    brand = re.sub(r"\s*/\s*", " ", brand).strip()
    model = re.sub(r"\s+", " ", model).strip()
    if re.fullmatch(r"Core i\d", brand):
        return f"{brand}-{model}"
    return f"{brand} {model}"


def intel_gen_label(h1, brand):
    m = re.match(r"(\d+)(?:st|nd|rd|th) generation", h1)
    if m:
        return f"{m.group(0)} Core", int(m.group(1))
    m = re.match(r"Core Series (\d)", h1)
    if m:
        n = int(m.group(1))
        return (f"Core Ultra Series {n}" if "Ultra" in brand else f"Core Series {n}"), 14 + n
    return None, None


def article_launches(pages):
    """(codename prefix, name) -> (iso, text, year, url) from the generation articles' own processor tables."""
    res = {}
    for prefix, key in INTEL_ARTICLES:
        for tb in tables_of(pages[key]):
            hdr, rows = header_and_rows(tb)
            roles, _ = classify(hdr)
            if not roles.get("model") or not roles.get("brand") or not roles.get("launch"):
                continue
            bi, mi, li = roles["brand"][0], roles["model"][0], roles["launch"][0]
            for r in rows:
                if max(bi, mi, li) >= len(r):
                    continue
                brand, model = clean(r[bi]), clean(r[mi])
                if not brand or not model or not brand.startswith("Core"):
                    continue
                d = date(r[li])
                if d[2]:
                    res.setdefault((prefix, intel_name(brand, model)), (*d, WIKI + PAGES[key]))
    return res


def parse_intel(pages, facts):
    out = []
    listp = pages["List_of_Intel_Core_processors"]
    list_url = WIKI + PAGES["List_of_Intel_Core_processors"]
    for ti, t in enumerate(tables_of(listp)):
        hd = t["headings"]
        if not hd or hd[0] != "Latest" or len(hd) < 2:
            continue
        path = " > ".join(hd[1:])
        if re.search(r"Xeon|Embedded|IoT|Handheld", path):
            continue
        hdr, rows = header_and_rows(t)
        roles, H = classify(hdr)
        if not roles.get("brand") or not roles.get("model"):
            continue
        if hd[1] == "Mainstream desktop processors":
            seg, gen_h, code = "desktop", "6th generation Core i", "Skylake"
        elif hd[1] == "Mobile processors":
            seg, gen_h, code = "laptop", "6th generation Core i", "Skylake"
        else:
            seg = "desktop" if re.search(r"Desktop", " ".join(hd[2:3])) else "laptop" if re.search(r"Mobile", " ".join(hd[2:3])) else None
            gen_h = hd[1]
            m = re.search(r'[Cc]o\w+med ?\(?"([^"]+)"?', t["caption"]) or re.search(r'codenamed "([^"]+)"', hd[-1])
            code = m.group(1).strip() if m else None
        if seg is None:
            continue
        pre_socket = re.search(r"Socket:?\s+(LGA\s?\d{3,4})", t["pre"])
        pre_launch = re.search(r"(?:launched|released) on ([A-Z][a-z]+ \d{1,2}, \d{4})", t["pre"])
        for row in rows:
            brand, model = clean(row[roles["brand"][0]]), clean(row[roles["model"][0]])
            if not brand or not model or not brand.startswith("Core"):
                continue
            s = row_specs(roles, H, row)
            codename = s["codename"] or code
            fk = intel_fact_for(codename, facts)
            fact = facts.get(fk) if fk else None
            gen, gen_n = intel_gen_label(gen_h, brand)
            notes = []
            if s["threads"] is None and s["cores"] is not None and fact and fact["noSmt"]:
                s["threads"] = s["cores"]
                notes.append("threads")
            if not s["socket"] and pre_socket:
                s["socket"] = re.sub(r"LGA\s?", "LGA ", pre_socket.group(1))
            if not s["socket"] and seg == "desktop" and fact and fact["desktopLga"]:
                s["socket"] = fact["desktopLga"]
                notes.append("socket")
            mismatch = s.pop("_mismatch")
            raw, units, group = s.pop("_gpu_raw"), s.pop("_gpu_units"), s.pop("_gpu_group")
            igpu, has = None, None
            g = clean(raw)
            if g:
                g = re.sub(r"\s*/\s*", " ", g)
                igpu = g if g.startswith("Intel") else "Intel " + g
                has = True
            elif raw is not None and raw.strip() and NA.match(raw.strip()):
                has = False
            elif raw is None and units:
                n = re.match(r"\d+", units)
                label = {"uhd graphics": "Intel UHD Graphics", "intel iris xe graphics": "Intel Iris Xe Graphics"}.get(group or "")
                kind = "Xe cores" if "xe cores" in " ".join(H) else "execution units"
                igpu = (label or "Intel integrated graphics") + (f" ({n.group()} {kind})" if n else "")
                has = True
            elif raw is None and roles.get("gpu_units") and model.rstrip().endswith("F"):
                has = False
            out.append({**s, "vendor": "Intel", "family": re.sub(r"\s*/\s*", " ", brand), "model": model, "name": intel_name(brand, model),
                        "generation": gen, "_genN": gen_n, "segment": seg, "codename": codename,
                        "architecture": None, "process": fact["node"] if fact else None,
                        "igpu": igpu, "hasIgpu": has, "sourceUrl": list_url,
                        "processSourceUrl": fact["url"] if fact and fact["node"] else None,
                        "_derived": notes, "_factUrl": fact["url"] if fact else None, "_table": f"intel-list#{ti}",
                        "_mismatch": mismatch, "_fk": fk, "_preLaunch": pre_launch.group(1) if pre_launch else None})
    # 2nd-4th generation desktop chips from the microarchitecture articles
    for key, code, gen, gen_n, head in [("Sandy_Bridge", "Sandy Bridge", "2nd generation Core", 2, "Desktop platform"),
                                         ("Ivy_Bridge_microarchitecture", "Ivy Bridge", "3rd generation Core", 3, "Desktop processors"),
                                         ("Haswell_microarchitecture", "Haswell", "4th generation Core", 4, "Desktop processors")]:
        url = WIKI + PAGES[key]
        fact = facts.get(code)
        for ti, t in enumerate(tables_of(pages[key])):
            if not t["headings"] or t["headings"][-1] != head:
                continue
            hdr, rows = header_and_rows(t)
            roles, H = classify(hdr)
            if not roles.get("brand") or not roles.get("model"):
                continue
            for row in rows:
                brand, model = clean(row[roles["brand"][0]]), clean(row[roles["model"][0]])
                if not brand or not model or not re.fullmatch(r"Core i\d", brand):
                    continue
                s = row_specs(roles, H, row)
                raw = s.pop("_gpu_raw")
                s.pop("_gpu_units"), s.pop("_gpu_group"), s.pop("_mismatch")
                g = clean(raw)
                out.append({**s, "vendor": "Intel", "family": brand, "model": model, "name": intel_name(brand, model),
                            "generation": gen, "_genN": gen_n, "segment": "desktop", "codename": s["codename"] or code,
                            "architecture": None, "process": fact["node"] if fact else None,
                            "igpu": ("Intel " + re.sub(r"\s*/\s*", " ", g)) if g else None, "hasIgpu": True if g else None,
                            "sourceUrl": url, "processSourceUrl": fact["url"] if fact and fact["node"] else None,
                            "_derived": [], "_factUrl": None, "_table": f"{key}#{ti}"})
    return out

# ------------------------------------------------------------------ AMD

def parse_amd(pages):
    out = []
    url = WIKI + PAGES["List_of_AMD_Ryzen_processors"]
    for ti, t in enumerate(tables_of(pages["List_of_AMD_Ryzen_processors"])):
        hd = t["headings"]
        if not hd or not re.match(r"(Desktop|Mobile|Handheld)", hd[0]):
            continue
        seg = "desktop" if hd[0].startswith("Desktop") else "laptop"
        hdr, rows = header_and_rows(t)
        roles, H = classify(hdr)
        if not roles.get("brand") or not roles.get("model"):
            continue
        last = hd[-1]
        m = re.match(r"\(?([^()]*?)\s*\((.*)\)", last)
        code = clean(m.group(1)) if m else None
        inner = m.group(2) if m else last
        am = re.search(r"Zen ?\d?\+?", inner)
        arch = re.sub(r"Zen(\d)", r"Zen \1", am.group(0).strip()) if am and "multiple" not in inner else None
        gen = hd[1] if len(hd) > 1 and re.search(r"series", hd[1]) else None
        if hd[0].startswith("Handheld"):
            gen = re.sub(r"\s*\(.*", "", hd[-1])
        pre = t["pre"]
        ms = re.search(r"Socket: ([^.]+)\.", pre)
        socket = clean(re.sub(r" All the CPUs.*", "", ms.group(1))) if ms else None
        mp = re.search(r"(?:Node/fabrication|Fabrication) process: ([^.]+?)(?:\.|$)", pre)
        process = clean(mp.group(1)) if mp else None
        no_igpu = bool(re.search(r"No integrated graphics", pre))
        mg = re.search(r"[Ii]ncludes integrated ((?:RDNA ?[\d.]+|GCN[^ ]*(?: \d\w+ generation)?)) GPU", pre)
        f_rule = bool(re.search(r'"F" suffix(?:es)? (?:are|is) without iGPU', pre))
        for row in rows:
            brand, model = clean(row[roles["brand"][0]]), clean(row[roles["model"][0]])
            if not brand or not model:
                continue
            brand = re.sub(r"\s*/\s*", " ", brand)
            model = re.sub(r"^\(PRO\)\s*", "", re.sub(r"\s*/\s*", " ", model)).strip()
            if not brand.startswith("Ryzen") or re.search(r"Threadripper|PRO", brand + " " + model):
                continue
            s = row_specs(roles, H, row)
            raw, units = s.pop("_gpu_raw"), s.pop("_gpu_units")
            s.pop("_gpu_group"), s.pop("_mismatch")
            igpu, has = None, None
            g = clean(raw)
            if g:
                g = re.sub(r"\s*/\s*", " ", g)
                g = re.sub(r"\s+\d+ CUs?$", "", g)
                igpu = g if g.startswith("Radeon") else "Radeon " + g
                has = True
            elif roles.get("gpu_units") or roles.get("gpu_group"):
                igpu, has = "Radeon Graphics", True
            elif no_igpu:
                has = False
            elif mg:
                if f_rule and re.search(r"F$", model):
                    has = False
                else:
                    igpu, has = f"Radeon Graphics ({mg.group(1)})", True
            s["socket"] = s["socket"] or socket
            out.append({**s, "vendor": "AMD", "family": brand, "model": model, "name": f"{brand} {model}", "generation": gen,
                        "_genN": None, "segment": seg, "codename": code, "architecture": arch, "process": process,
                        "igpu": igpu, "hasIgpu": has, "sourceUrl": url, "processSourceUrl": None, "_derived": [], "_factUrl": None,
                        "_table": f"amd-ryzen#{ti}"})
    # FX (Bulldozer family)
    url = WIKI + PAGES["List_of_AMD_FX_processors"]
    pile = infobox(pages["Piledriver_microarchitecture"])
    mnode = re.search(r"Technology node (.*?) (?:Instruction set|Microarchitecture)", pile)
    fx_text = re.sub(r"\s+", " ", htmllib.unescape(re.sub(r"<[^>]+>", " ", pages["List_of_AMD_FX_processors"]["text"])))
    fx_am3 = bool(re.search(r"package AM3\+ socket", fx_text))  # the page states the Bulldozer-family FX package/socket in prose
    for ti, t in enumerate(tables_of(pages["List_of_AMD_FX_processors"])):
        hd = t["headings"]
        if len(hd) < 3 or "Bulldozer Family" not in hd[1]:
            continue
        hdr, rows = header_and_rows(t)
        roles, H = classify(hdr)
        mi = next((i for i, h in enumerate(H) if h == "model"), None)
        m = re.match(r"(\w+) Core \((\w+), (\d+ nm)\)", hd[-1])
        ms = re.search(r"Socket (AM3\+?)", t["pre"])
        for row in rows:
            model = clean(row[mi]) if mi is not None else None
            if not model or not model.startswith("FX-"):
                continue
            s = row_specs(roles, H, row)
            s.pop("_gpu_raw"), s.pop("_gpu_units"), s.pop("_gpu_group"), s.pop("_mismatch")
            # "Half-load turbo" is the highest step; classify() drops the full-load column.
            s["socket"] = s["socket"] or (ms.group(1) if ms else None) or ("AM3+" if fx_am3 else None)
            is_pile = bool(m and m.group(1) == "Piledriver")
            out.append({**s, "vendor": "AMD", "family": "FX", "model": model, "name": model, "generation": "FX series", "_genN": None,
                        "segment": "desktop", "codename": m.group(2) if m else None, "architecture": m.group(1) if m else None,
                        "process": (clean(mnode.group(1)) if (mnode and is_pile) else (m.group(3) if m else None)),
                        "igpu": None, "hasIgpu": None, "sourceUrl": url,
                        "processSourceUrl": (WIKI + PAGES["Piledriver_microarchitecture"]) if (mnode and is_pile) else None,
                        "_derived": [], "_factUrl": None, "_table": f"amd-fx#{ti}"})
    return out

# ------------------------------------------------------------------ Apple / Qualcomm

def parse_apple(pages):
    out = []
    url = WIKI + PAGES["Apple_silicon"]
    for t in tables_of(pages["Apple_silicon"]):
        if not t["headings"] or not re.match(r"Comparison of M-series processors", t["headings"][-1]):
            continue
        hdr, rows = header_and_rows(t)
        H = [nh(h) for h in hdr]

        def col(rx):
            return next((i for i, h in enumerate(H) if re.search(rx, h)), None)
        c = {k: col(rx) for k, rx in {
            "name": r"general \| name", "code": r"codename", "proc": r"\| process$", "isa": r"cpu isa",
            "sn": r"super core \| core name", "sc": r"super core \| cores", "sf": r"super core \| core speed",
            "pn": r"performance core \| core name", "pc": r"performance core \| cores", "pf": r"performance core \| core speed",
            "en": r"efficiency core \| core name", "ec": r"efficiency core \| cores", "ef": r"efficiency core \| core speed",
            "all": r"overall cores", "gpu": r"^gpu \| cores", "rel": r"first release"}.items()}
        seen = {}
        for row in rows:
            def v(k):
                return clean(row[c[k]]) if c[k] is not None and c[k] < len(row) else None
            name = v("name")
            if not name or not re.fullmatch(r"M\d( Pro| Max| Ultra)?", name):
                continue
            tiers = []
            for label, n, f, cn in (("super", "sc", "sf", "sn"), ("performance", "pc", "pf", "pn"), ("efficiency", "ec", "ef", "en")):
                cnt = fnum(v(n))
                if cnt:
                    tiers.append((label, int(cnt), ghz(v(f)) if v(f) and "–" not in v(f) else (ghz(v(f).split("–")[-1]) if v(f) else None), v(cn)))
            total = sum(x[1] for x in tiers)
            stated = fnum(v("all"))
            if not tiers or (stated and int(stated) != total):
                continue
            key = (name, tuple((x[0], x[1]) for x in tiers))
            gpu_n = fnum(v("gpu"))
            iso, txt, yr = date(v("rel"))
            if key in seen:
                e = seen[key]
                if gpu_n and int(gpu_n) not in e["_gpus"]:
                    e["_gpus"].append(int(gpu_n))
                if iso and e["launch"] and iso < e["launch"]:
                    e["launch"], e["launchText"], e["year"] = iso, txt, yr
                continue
            top, rest = tiers[0], tiers[1:]
            e = {"cores": total, "threads": None, "pCores": top[1] if rest else None, "eCores": sum(x[1] for x in rest) if rest else None,
                 "coreConfig": " + ".join(f"{x[1]} {x[0]}" for x in tiers), "baseGhz": None, "maxGhz": top[2], "l3MB": None,
                 "tdpW": None, "tdpRangeW": None, "turboPowerW": None, "msrpUsd": None, "launch": iso, "launchText": txt, "year": yr,
                 "socket": None, "codename": None, "vendor": "Apple", "family": re.match(r"M\d", name).group(0), "model": name,
                 "name": name, "generation": "Apple " + re.match(r"M\d", name).group(0) + " family", "_genN": None, "segment": "soc",
                 "architecture": v("isa"), "process": re.sub(r"\s*/\s*", " ", v("proc")) if v("proc") else None,
                 "igpu": None, "hasIgpu": True, "_gpus": [int(gpu_n)] if gpu_n else [], "sourceUrl": url, "processSourceUrl": None,
                 "_derived": [], "_factUrl": None, "_table": "apple-m", "_coreNames": [x[3] for x in tiers if x[3]]}
            seen[key] = e
            out.append(e)
    by_name = defaultdict(list)
    for e in out:
        by_name[e["name"]].append(e)
    for name, lst in by_name.items():
        totals = [e["cores"] for e in lst]
        for e in lst:
            gp = sorted(e.pop("_gpus"))
            e["igpu"] = f"Apple GPU ({'/'.join(str(g) for g in gp)}-core)" if gp else "Apple GPU"
            names = e.pop("_coreNames")
            e["codename"] = " / ".join(names) if names else None
            if len(lst) > 1:
                e["name"] = f"{name} ({e['cores']}-core)" if totals.count(e["cores"]) == 1 else f"{name} ({e['cores']}-core, {e['coreConfig'].replace(' performance', 'P').replace(' efficiency', 'E').replace(' super', 'S')})"
            e["model"] = e["name"]
    return out


def parse_snapdragon(pages):
    out = []
    url = WIKI + PAGES["List_of_Qualcomm_Snapdragon_systems_on_chips"]
    for t in tables_of(pages["List_of_Qualcomm_Snapdragon_systems_on_chips"]):
        hd = t["headings"]
        if len(hd) < 2 or hd[0] != "Snapdragon X series":
            continue
        hdr, rows = header_and_rows(t)
        H = [nh(h) for h in hdr]

        def col(rx):
            return next((i for i, h in enumerate(H) if re.search(rx, h)), None)
        ci = {"name": col(r"^product name"), "model": col(r"^model number"), "fab": col(r"^fab"), "cpu": col(r"^cpu"),
              "gpu": col(r"^gpu"), "ann": col(r"announcement"), "avail": col(r"availability")}
        for row in rows:
            def v(k):
                return clean(row[ci[k]]) if ci[k] is not None and ci[k] < len(row) else None
            name, model, cpu = v("name"), v("model"), v("cpu")
            if not name or not model or not cpu:
                continue
            m = re.match(r"(\w+) (\d+) core \(([\d.]+) GHz(?:, (.*))?\)", cpu)
            if not m:
                continue
            boost = [float(x) for x in re.findall(r"up to ([\d.]+) GHz", m.group(4) or "")]
            gpu = v("gpu")
            gm = re.match(r"(Adreno)\s*/?\s*(X\d-\d+)", gpu or "")
            iso, txt, yr = date(v("avail"))
            if not yr:
                iso, txt, yr = date(v("ann"))
            out.append({"cores": int(m.group(2)), "threads": None, "pCores": None, "eCores": None, "coreConfig": None,
                        "baseGhz": float(m.group(3)), "maxGhz": max(boost) if boost else None, "l3MB": None, "tdpW": None,
                        "tdpRangeW": None, "turboPowerW": None, "msrpUsd": None, "launch": iso, "launchText": txt, "year": yr,
                        "socket": None, "codename": m.group(1), "vendor": "Qualcomm", "family": name, "model": model,
                        "name": f"{name} {model}", "generation": hd[1], "_genN": None, "segment": "laptop", "architecture": "ARM (Oryon)",
                        "process": re.sub(r"\s*/\s*", " ", v("fab")) if v("fab") else None,
                        "igpu": f"{gm.group(1)} {gm.group(2)}" if gm else None, "hasIgpu": True if gm else None, "sourceUrl": url,
                        "processSourceUrl": None, "_derived": [], "_factUrl": None, "_table": "snapdragon-x"})
    return out

# ------------------------------------------------------------------ assemble

FIELDS = ["slug", "name", "fullName", "vendor", "family", "generation", "segment", "launch", "launchText", "year", "cores", "threads",
          "pCores", "eCores", "coreConfig", "baseGhz", "maxGhz", "l3MB", "tdpW", "tdpRangeW", "turboPowerW", "socket", "process",
          "architecture", "codename", "igpu", "hasIgpu", "msrpUsd", "sourceUrl", "processSourceUrl", "aliases"]


def aliases(e):
    n = e["name"].lower()
    out = [n]
    if e["vendor"] == "Intel":
        m = re.match(r"core (i\d)-(.+)", n)
        if m:
            out += [f"{m.group(1)}-{m.group(2)}", f"{m.group(1)} {m.group(2)}", f"core {m.group(1)} {m.group(2)}"]
        else:
            out += [n.replace("core ", "", 1)] if n.startswith("core ultra") else []
    elif e["vendor"] == "AMD":
        m = re.match(r"ryzen (\d) (.+)", n)
        if m:
            out += [f"r{m.group(1)} {m.group(2)}", m.group(2)]
        elif n.startswith("fx-"):
            out += [n.replace("fx-", "fx ")]
    elif e["vendor"] == "Apple":
        out += ["apple " + n]
    elif e["vendor"] == "Qualcomm":
        out += [e["model"].lower()]
    seen, res = set(), []
    for a in out:
        if a not in seen:
            seen.add(a)
            res.append(a)
    return res


# Hand corrections. Each needs a reason and a source; they are copied into cpus.meta.json.
_ARL_K = {"set": {"launch": "2024-10-24", "launchText": "October 24, 2024", "year": 2024},
          "reason": "The list page prints 2025 for the Arrow Lake-S K launch; the Arrow Lake article (infobox 'Launched October 24, 2024' and its processor table) gives 2024.",
          "source": WIKI + "Arrow_Lake_(microprocessor)"}
MANUAL = {s: _ARL_K for s in ("core-ultra-5-245k", "core-ultra-7-265k", "core-ultra-9-285k")}
MANUAL["core-i7-7500u"] = {"set": {"launch": None, "launchText": "Q3 2016", "year": 2016},
                           "reason": "The list page prints Q1 2017 for this row while the Kaby Lake article lists the i7-7500U (and the list page its sibling i5-7200U) as Q3 2016.",
                           "source": WIKI + "Kaby_Lake"}


# Values read by hand from the source tables on 2026-12-06. The build fails if the parser disagrees.
SPOT_CHECKS = {
    "ryzen-5-5600x": {"cores": 6, "threads": 12, "baseGhz": 3.7, "maxGhz": 4.6, "l3MB": 32, "tdpW": 65, "socket": "AM4", "msrpUsd": 299},
    "core-i5-12400": {"cores": 6, "threads": 12, "baseGhz": 2.5, "maxGhz": 4.4, "l3MB": 18, "tdpW": 65, "socket": "LGA 1700"},
    "apple-m1": {"cores": 8, "pCores": 4, "eCores": 4, "maxGhz": 3.2},
    "ryzen-7-7800x3d": {"cores": 8, "threads": 16, "l3MB": 96, "tdpW": 120, "socket": "AM5"},
    "core-i7-14700k": {"cores": 20, "threads": 28, "pCores": 8, "eCores": 12, "baseGhz": 3.4, "maxGhz": 5.6, "l3MB": 33, "tdpW": 125, "turboPowerW": 253},
    "core-i5-13600k": {"cores": 14, "threads": 20, "pCores": 6, "eCores": 8, "maxGhz": 5.1, "l3MB": 24},
    "ryzen-7-9800x3d": {"cores": 8, "threads": 16, "baseGhz": 4.7, "maxGhz": 5.2, "l3MB": 96, "tdpW": 120},
    "core-i7-4790k": {"cores": 4, "threads": 8, "baseGhz": 4.0, "maxGhz": 4.4, "tdpW": 88, "socket": "LGA 1150"},
    "core-i5-2500k": {"cores": 4, "threads": 4, "baseGhz": 3.3, "maxGhz": 3.7, "tdpW": 95, "socket": "LGA 1155"},
    "fx-8350": {"cores": 8, "threads": 8, "baseGhz": 4.0, "maxGhz": 4.2, "l3MB": 8, "tdpW": 125},
    "core-ultra-9-285k": {"cores": 24, "pCores": 8, "eCores": 16, "baseGhz": 3.7, "maxGhz": 5.7, "l3MB": 36, "tdpW": 125, "turboPowerW": 250, "socket": "LGA 1851"},
    "core-i9-14900k": {"cores": 24, "threads": 32, "baseGhz": 3.2, "maxGhz": 6.0, "l3MB": 36},
    "ryzen-9-5950x": {"cores": 16, "threads": 32, "baseGhz": 3.4, "maxGhz": 4.9, "l3MB": 64, "tdpW": 105, "msrpUsd": 799},
    "ryzen-7-1800x": {"cores": 8, "threads": 16, "baseGhz": 3.6, "maxGhz": 4.0, "l3MB": 16, "tdpW": 95, "msrpUsd": 499},
    "core-i7-6700k": {"cores": 4, "threads": 8, "baseGhz": 4.0, "maxGhz": 4.2, "l3MB": 8, "tdpW": 91, "socket": "LGA 1151", "msrpUsd": 339},
    "core-i9-10900k": {"cores": 10, "threads": 20, "baseGhz": 3.7, "maxGhz": 5.3, "l3MB": 20, "tdpW": 125, "msrpUsd": 488},
    "apple-m3-pro-12-core": {"cores": 12, "pCores": 6, "eCores": 6, "maxGhz": 4.05},
    "snapdragon-x-elite-x1e-80-100": {"cores": 12, "baseGhz": 3.4, "maxGhz": 4.0},
    "core-ultra-7-155h": {"cores": 16, "threads": 22, "pCores": 6, "eCores": 10, "maxGhz": 4.8, "l3MB": 24},
    "ryzen-9-7950x3d": {"cores": 16, "threads": 32, "baseGhz": 4.2, "maxGhz": 5.7, "l3MB": 128, "tdpW": 120, "msrpUsd": 699},
    "ryzen-7-5800h": {"cores": 8, "threads": 16, "baseGhz": 3.2, "maxGhz": 4.4, "l3MB": 16, "tdpRangeW": [35, 54]},
}


def select(entries):
    picked, missing = [], []
    groups = {"intel-desktop": lambda e: e["vendor"] == "Intel" and e["segment"] == "desktop",
              "intel-laptop": lambda e: e["vendor"] == "Intel" and e["segment"] == "laptop",
              "amd-desktop": lambda e: e["vendor"] == "AMD" and e["segment"] == "desktop",
              "amd-laptop": lambda e: e["vendor"] == "AMD" and e["segment"] == "laptop"}
    for g, pred in groups.items():
        found = set()
        for e in entries:
            if pred(e) and e["model"] in ALLOW[g] and (e["vendor"], e["name"]) not in {(p["vendor"], p["name"]) for p in picked}:
                picked.append(e)
                found.add(e["model"])
        missing += [f"{g}: {m}" for m in sorted(ALLOW[g] - found)]
    picked += [e for e in entries if e["vendor"] == "Apple" and e["family"] in ALLOW["apple"]]
    picked += [e for e in entries if e["vendor"] == "Qualcomm" and e["model"] in ALLOW["qualcomm"]]
    return picked, missing


def build_cpus(refresh=False):
    pages = {k: fetch(k, refresh) for k in PAGES}
    facts = intel_article_facts(pages)
    entries = parse_intel(pages, facts) + parse_amd(pages) + parse_apple(pages) + parse_snapdragon(pages)
    picked, missing = select(entries)
    art = article_launches(pages)
    cml = re.search(r"desktop Comet Lake-S CPUs on ([A-Z][a-z]+ \d{1,2}, \d{4})",
                    re.sub(r"\s+", " ", htmllib.unescape(re.sub(r"<[^>]+>", " ", pages["Comet_Lake"]["text"]))))
    cpus, slugs, derived, conflicts, corrections = [], set(), [], [], []
    for e in picked:
        e["fullName"] = e["vendor"] + " " + e["name"]
        slug = slugify(("apple-" if e["vendor"] == "Apple" else "") + e["name"])
        hit = art.get((e.get("_fk"), e["name"])) if e["vendor"] == "Intel" else None
        if hit and not e["year"]:
            e["launch"], e["launchText"], e["year"] = hit[0], hit[1], hit[2]
            e["_derived"].append("launch-article")
            e["_factUrl"] = hit[3]
        elif not e["year"] and e.get("_preLaunch"):
            e["launch"], e["launchText"], e["year"] = date(e["_preLaunch"])
            e["_derived"].append("launch")
        elif not e["year"] and e["vendor"] == "Intel" and e["segment"] == "desktop" and e.get("_fk") == "Comet Lake" and cml:
            e["launch"], e["launchText"], e["year"] = None, f"{cml.group(1)} (announced)", int(cml.group(1)[-4:])
            e["_derived"].append("launch-prose")
        elif hit and e["year"] != hit[2]:
            conflicts.append({"slug": slug, "listPage": e["launch"] or e["launchText"], "generationArticle": hit[0] or hit[1], "articleUrl": hit[3]})
        if e.get("_mismatch"):
            corrections.append({"slug": slug, "field": "cores/threads", "value": f"{e['cores']}/{e['threads']}",
                                "reason": "Source row is internally inconsistent (" + e["_mismatch"] + "); the per-core-type columns are used."})
        fix = MANUAL.get(slug)
        if fix:
            for k, v in fix["set"].items():
                corrections.append({"slug": slug, "field": k, "from": e.get(k), "value": v, "reason": fix["reason"], "source": fix["source"]})
                e[k] = v
        if slug in slugs:
            print("duplicate slug skipped:", slug, e["_table"], file=sys.stderr)
            continue
        slugs.add(slug)
        e["slug"] = slug
        e["aliases"] = aliases(e)
        for what in e["_derived"]:
            derived.append({"slug": slug, "field": what})
        cpus.append({k: e.get(k) for k in FIELDS})
    by_slug = {c["slug"]: c for c in cpus}
    bad = [(slug, k, v, by_slug.get(slug, {}).get(k)) for slug, exp in SPOT_CHECKS.items() for k, v in exp.items()
           if by_slug.get(slug, {}).get(k) != v]
    if bad:
        raise SystemExit("Spot-check failed (slug, field, expected, parsed): " + repr(bad))
    blender_meta = None
    bpath = os.path.join(DATA, "blender-cpu.json")
    if os.path.exists(bpath):
        bj = json.load(open(bpath, encoding="utf-8"))
        gj = json.load(open(os.path.join(DATA, "blender-gpu.json"), encoding="utf-8"))
        blender_meta = {
            "source": bj["source"], "licence": bj["licence"],
            "licenceVerified": "Read on 2026-12-06: https://opendata.blender.org/download/ says 'The data in this archive is licensed under the CC0 - Creative Commons Zero license'; README.txt and LICENSE.txt (CC0 1.0 Universal) inside the archive say the same.",
            "download": "https://opendata.blender.org/snapshots/opendata-latest.zip (103 MB zip, 1.9 GB JSON lines; kept outside the repo)",
            "snapshot": bj["snapshot"], "versions": bj["versions"], "minSamples": bj["minSamples"], "method": bj["method"], "score": bj["score"],
            "credit": "Benchmark medians: Blender Open Data (opendata.blender.org), CC0.",
            "files": {"data/blender-cpu.json": {"cpusWithScore": len(bj["scores"]), "match": bj["match"]},
                      "data/blender-gpu.json": {"gpusWithScore": len(gj["scores"]), "match": gj["match"]}},
            "notUsed": "No Geekbench, PassMark, Cinebench or UserBenchmark figures are used anywhere.",
        }
    order = {"Intel": 0, "AMD": 1, "Apple": 2, "Qualcomm": 3}

    cpus.sort(key=lambda c: (order[c["vendor"]], c["segment"], -(c["year"] or 0), c["name"]))
    with open(os.path.join(DATA, "cpus.json"), "w", encoding="utf-8") as f:
        json.dump(cpus, f, indent=1, ensure_ascii=False)
        f.write("\n")
    lite = [{"slug": c["slug"], "name": c["name"], "vendor": c["vendor"], "segment": c["segment"], "year": c["year"],
             "cores": c["cores"], "threads": c["threads"], "aliases": c["aliases"]} for c in cpus]
    with open(os.path.join(DATA, "cpus-lite.json"), "w", encoding="utf-8") as f:
        json.dump(lite, f, ensure_ascii=False, separators=(",", ":"))
    counts = defaultdict(int)
    for c in cpus:
        counts[c["vendor"]] += 1
        counts[c["segment"]] += 1
    nulls = {k: sum(1 for c in cpus if c.get(k) is None) for k in ["threads", "baseGhz", "maxGhz", "l3MB", "socket", "process", "year", "launch", "msrpUsd", "igpu", "hasIgpu"]}
    meta = {
        "generated": FETCHED,
        "fetched": FETCHED,
        "licence": "CPU specifications are derived from English Wikipedia tables, licensed CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). This derived dataset is shared under the same licence.",
        "sources": {k: {"url": WIKI + PAGES[k], "revid": pages[k]["revid"]} for k in PAGES},
        "method": "Rendered page HTML from the MediaWiki API (action=parse), tables parsed by scripts/build-cpu-data.py. Which models are included is a hand-picked allowlist of widely sold consumer chips; all values come from the tables or, where noted, the section text and generation article infobox.",
        "counts": {"total": len(cpus), **dict(counts)},
        "nullCounts": nulls,
        "fieldNotes": {
            "segment": "desktop or laptop from the section the table sits in. Apple M-series rows are 'soc': the source table does not split them by device type (the same chips ship in laptops, desktops and tablets).",
            "threads": "From the 'cores (threads)' cell or a threads column. Apple and Qualcomm tables give no thread count (null).",
            "baseGhz / maxGhz": "Hybrid Intel chips: P-core figures. maxGhz is the highest single/dual-core turbo or boost column (Turbo Boost Max 3.0 and Thermal Velocity Boost included, AMD XFR excluded). Apple: speed of the fastest core type, base not listed. Tiger Lake rows give base clocks at minimum and maximum TDP; the maximum-TDP figure is used.",
            "tdpW / tdpRangeW": "tdpW is the single base power / TDP figure. When the source gives a range or two configurations (for example 35-54 W, or minimum and maximum TDP), tdpRangeW holds [low, high] and tdpW is null.",
            "turboPowerW": "Intel maximum turbo power column where the table has one.",
            "l3MB": "L3 / 'smart cache' total. Apple's system-level cache is not mapped to L3 (null).",
            "socket": "Table column where present; otherwise the section text above the table (AMD 'Socket:' line, Intel 'Socket LGA ...'); otherwise, desktop Intel only, the generation article infobox when it lists exactly one LGA socket.",
            "process": "AMD: 'Fabrication process' line above each table. Intel: 'Technology node' in the generation article infobox (processSourceUrl). Apple/Qualcomm: table column.",
            "igpu / hasIgpu": "hasIgpu is true/false only when the row or section says so; null means the source does not say.",
            "msrpUsd": "Launch / list price column in USD where it is a number; OEM-only and blank cells are null.",
            "launch": "ISO date when the source gives a full date; launchText keeps coarser values such as 'Q1 2022'; year is always set when either is known.",
        },
        "derivations": [
            {"rule": "threads = cores for Intel families whose Wikipedia article states simultaneous multithreading was removed, applied only when the table gives no thread count",
             "families": sorted(k for k, v in facts.items() if v["noSmt"]), "rows": sorted(d["slug"] for d in derived if d["field"] == "threads")},
            {"rule": "socket from the generation article infobox (single desktop LGA socket)", "rows": sorted(d["slug"] for d in derived if d["field"] == "socket")},
            {"rule": "launch date from the sentence above the table ('launched on ...') when the table has no release column", "rows": sorted(d["slug"] for d in derived if d["field"] == "launch")},
            {"rule": "Comet Lake desktop: year from the Comet Lake article sentence giving the desktop announcement date (launchText says 'announced'; no exact launch date is set)", "rows": sorted(d["slug"] for d in derived if d["field"] == "launch-prose")},
            {"rule": "launch date from the same model's row in the generation article when the list page gives none", "rows": sorted(d["slug"] for d in derived if d["field"] == "launch-article")},
        ],
        "spotChecks": {"note": "Fields below were read by hand from the source tables and are asserted on every build.",
                       "checked": len(SPOT_CHECKS), "result": "all match", "rows": SPOT_CHECKS},
        "blenderOpenData": blender_meta,
        "manualCorrections": corrections,
        "launchConflictsNotChanged": [c for c in conflicts if c["slug"] not in MANUAL],
        "knownGaps": [
            "Thread counts for Apple M-series and Snapdragon X are not in the source tables.",
            "Laptop sockets/packages are only listed for some Intel generations; most laptop chips are soldered and have none here.",
            "Process node is missing where the generation article lists several nodes per tile (Arrow Lake, Lunar Lake, Panther Lake) or none (Sandy Bridge).",
            "Launch price is missing for most laptop chips and for 7th-9th generation Intel desktop rows (no price column in the source).",
            "Core i5-1135G7 and Core i7-1165G7 have no launch date in the source table.",
            "Integrated graphics is unknown (null) where the source cell is blank: Core i9-13900K/KS, 2nd/3rd generation Core, AMD FX.",
            "Not included: Threadripper, Xeon, Pentium/Celeron/Athlon, PRO/vPro-only and embedded parts, low-power T/S desktop variants, Ryzen Z-series handheld chips, and Apple M6 (too new, incomplete rows).",
        ],
        "allowlistNotFound": missing,
    }
    return cpus, meta, entries


def write_meta(meta):
    with open(os.path.join(DATA, "cpus.meta.json"), "w", encoding="utf-8") as f:
        json.dump(meta, f, indent=1, ensure_ascii=False)
        f.write("\n")


# ------------------------------------------------------------------ Blender Open Data (CC0)

BLENDER_VERSIONS = ["4.5.0", "5.2.0 LTS"]   # compared only within one version; first one with data for both sides wins
BLENDER_SCENES = {"monster", "junkshop", "classroom"}
BLENDER_MIN_SAMPLES = 3
GPU_BACKEND = {"NVIDIA": ("OPTIX", "OptiX"), "AMD": ("HIP", "HIP"), "Intel": ("ONEAPI", "oneAPI")}


def norm_cpu(name):
    n = name.replace("(R)", "").replace("(TM)", "").replace("(tm)", "")
    n = re.sub(r"\b\d+(?:st|nd|rd|th) Gen\b", " ", n)
    n = re.sub(r"\bw/.*$|\bwith Radeon.*$|@.*$", " ", n)
    n = re.sub(r"\b\d+-Core Processor\b|\bProcessor\b|\bCPU\b", " ", n)
    return re.sub(r"\s+", " ", n).strip().lower()


def norm_gpu(name):
    n = name.replace("(R)", "").replace("(TM)", "")
    n = re.sub(r"^(NVIDIA|AMD|Intel)\s+", "", n.strip())
    n = re.sub(r"\s+Graphics$", "", n)
    return re.sub(r"\s+", " ", n).strip().lower()


def build_blender():
    files = [f for f in os.listdir(BLENDER_RAW) if f.endswith(".jsonl")]
    if not files:
        raise SystemExit("No snapshot .jsonl in " + BLENDER_RAW)
    snap = sorted(files)[-1]
    cpu = defaultdict(lambda: defaultdict(list))   # (name, cores) -> version -> [score]
    gpu = defaultdict(lambda: defaultdict(list))   # (name, backend) -> version -> [score]
    used = 0
    with open(os.path.join(BLENDER_RAW, snap), encoding="utf-8") as f:
        for line in f:
            if '"v4"' not in line:
                continue
            try:
                d = json.loads(line)
            except ValueError:
                continue
            data = d.get("data") or []
            if d.get("schema_version") != "v4" or len(data) != 3:
                continue
            if {(x.get("scene") or {}).get("label") for x in data} != BLENDER_SCENES:
                continue
            e = data[0]
            ver = (e.get("blender_version") or {}).get("version")
            if ver not in BLENDER_VERSIONS:
                continue
            di, si = e.get("device_info") or {}, e.get("system_info") or {}
            devs = di.get("compute_devices") or []
            if len(devs) != 1 or not devs[0].get("name"):
                continue
            try:
                score = sum(float(x["stats"]["samples_per_minute"]) for x in data)
            except (KeyError, TypeError, ValueError):
                continue
            if not score > 0:
                continue
            used += 1
            if di.get("device_type") == "CPU":
                if si.get("num_cpu_sockets") not in (None, 1):
                    continue
                cpu[(norm_cpu(devs[0]["name"]), si.get("num_cpu_cores"))][ver].append(score)
            else:
                gpu[(norm_gpu(devs[0]["name"]), di.get("device_type"))][ver].append(score)

    def summarise(by_ver):
        out = {}
        for v in BLENDER_VERSIONS:
            xs = by_ver.get(v) or []
            if len(xs) >= BLENDER_MIN_SAMPLES:
                out[v] = {"median": round(statistics.median(xs), 1), "n": len(xs)}
        return out

    cpus = json.load(open(os.path.join(DATA, "cpus.json"), encoding="utf-8"))
    cpu_scores = {}
    for c in cpus:
        names = {c["fullName"].lower(), c["name"].lower()}
        if c["vendor"] == "Apple":
            names = {"apple " + re.sub(r" \(.*", "", c["name"]).lower()}
        merged = defaultdict(list)
        if sum(1 for o in cpus if o["vendor"] == "Apple" == c["vendor"] and o["cores"] == c["cores"]
               and re.sub(r" \(.*", "", o["name"]) == re.sub(r" \(.*", "", c["name"])) > 1:
            continue  # two Apple variants share a name and core count: a submission can't be told apart
        for (n, cores), by_ver in cpu.items():
            hit = n in names
            if c["vendor"] == "Qualcomm":
                hit = c["aliases"][-1].replace("-", "") in n.replace("-", "").replace(" ", "")
            # the benchmark reports physical cores; a mismatch means a different chip or a VM, so skip it
            if hit and cores == c["cores"]:
                for v, xs in by_ver.items():
                    merged[v] += xs
        s = summarise(merged)
        if s:
            cpu_scores[c["slug"]] = s
    gpus = json.load(open(os.path.join(DATA, "gpus.json"), encoding="utf-8"))
    gpu_scores = {}
    for g in gpus:
        backend = GPU_BACKEND.get(g["vendor"])
        if not backend:
            continue
        s = summarise(gpu.get((g["name"].lower(), backend[0])) or {})
        if s:
            gpu_scores[g["slug"]] = {"backend": backend[1], **s}
    common = {
        "source": "Blender Open Data, https://opendata.blender.org/",
        "licence": "CC0 1.0 Universal (public domain dedication), as stated on https://opendata.blender.org/download/ and in LICENSE.txt inside the snapshot archive",
        "snapshot": snap,
        "fetched": FETCHED,
        "score": "Blender Benchmark score: estimated Cycles path-tracing samples per minute, summed over the monster, junkshop and classroom scenes. Higher is better.",
        "versions": BLENDER_VERSIONS,
        "minSamples": BLENDER_MIN_SAMPLES,
        "method": "Median of community submissions per device and Blender version (single-device runs with all three scenes). Scores from different Blender versions are not comparable and are never mixed.",
    }
    with open(os.path.join(DATA, "blender-cpu.json"), "w", encoding="utf-8") as f:
        json.dump({**common, "match": "Exact CPU model name (vendor decorations removed) and the same physical core count as our entry.",
                   "scores": cpu_scores}, f, ensure_ascii=False, separators=(",", ":"))
    with open(os.path.join(DATA, "blender-gpu.json"), "w", encoding="utf-8") as f:
        json.dump({**common, "match": "Exact desktop GPU model name; laptop/Max-Q names are not matched. Backend per vendor: NVIDIA OptiX, AMD HIP, Intel oneAPI. Blender device names do not include memory size, so memory variants of one model share a name and only the base entry gets a score.",
                   "scores": gpu_scores}, f, ensure_ascii=False, separators=(",", ":"))
    print(f"blender: {used} usable runs in {BLENDER_VERSIONS}; CPUs matched {len(cpu_scores)}/{len(cpus)}, GPUs matched {len(gpu_scores)}/{len(gpus)}")
    return cpu, gpu, cpu_scores, gpu_scores


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    stage = args[0] if args else "cpus"
    if stage in ("cpus", "all"):
        cpus, meta, _ = build_cpus("--refresh" in sys.argv)
        write_meta(meta)
        print(f"cpus.json: {len(cpus)} CPUs", meta["counts"])
        print("null counts:", meta["nullCounts"])
        if meta["allowlistNotFound"]:
            print("allowlist entries not found in source:", meta["allowlistNotFound"])
    if stage in ("blender", "all"):
        build_blender()
