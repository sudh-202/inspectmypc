#!/usr/bin/env python3
"""Fetch official PC system requirements from the Steam store API and build data/games.json.

Raw API responses are cached in /Volumes/External Storage/Downloads/inspectmypc-data/steam/
(re-run with --refresh to re-download). GPU names in each Graphics line are resolved
against data/gpus.json (run scripts/build-gpu-data.py first).

Run: python3 -I scripts/fetch-game-reqs.py [--refresh]
"""
import datetime
import html
import json
import os
import re
import sys
import time
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = "/Volumes/External Storage/Downloads/inspectmypc-data/steam"
GPUS = os.path.join(ROOT, "data", "gpus.json")
OUT = os.path.join(ROOT, "data", "games.json")
META = os.path.join(ROOT, "data", "games.meta.json")
API = "https://store.steampowered.com/api/appdetails?appids={}&l=english&cc=us"

# (appid, expected name substring). The returned `name` is checked against this.
GAMES = [
    (730, "Counter-Strike 2"),
    (570, "Dota 2"),
    (1172470, "Apex Legends"),
    (1091500, "Cyberpunk 2077"),
    (1245620, "ELDEN RING"),
    (3240220, "Grand Theft Auto V"),
    (271590, "Grand Theft Auto V"),
    (1174180, "Red Dead Redemption 2"),
    (1086940, "Baldur's Gate 3"),
    (252490, "Rust"),
    (578080, "PUBG"),
    (1623730, "Palworld"),
    (990080, "Hogwarts Legacy"),
    (1551360, "Forza Horizon 5"),
    (553850, "HELLDIVERS"),
    (2358720, "Black Myth: Wukong"),
    (2767030, "Marvel Rivals"),
    (2246340, "Monster Hunter Wilds"),
    (1716740, "Starfield"),
    (292030, "The Witcher 3"),
    (1938090, "Call of Duty"),
    (359550, "Rainbow Six"),
    (1966720, "Lethal Company"),
    (413150, "Stardew Valley"),
    (1326470, "Sons Of The Forest"),
    (892970, "Valheim"),
    (1085660, "Destiny 2"),
    (230410, "Warframe"),
    (2694490, "Path of Exile 2"),
    (2357570, "Overwatch"),
    (440, "Team Fortress 2"),
    (2807960, "Battlefield"),
]

UA = "Mozilla/5.0 (compatible; inspectmypc-data-builder/1.0)"


def fetch(appid, refresh):
    os.makedirs(CACHE, exist_ok=True)
    path = os.path.join(CACHE, f"{appid}.json")
    if os.path.exists(path) and not refresh:
        return json.load(open(path)), False
    req = urllib.request.Request(API.format(appid), headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=30) as r:
        body = json.loads(r.read().decode("utf-8"))
    with open(path, "w") as fh:
        json.dump(body, fh)
    return body, True


# ------------------------------------------------------------ requirement parsing

def html_lines(h):
    """Return requirement lines ('Label: value') from Steam's requirement HTML, one per <li>."""
    if not h:
        return []
    items = re.findall(r"(?is)<li[^>]*>(.*?)</li>", h)
    if not items:  # some pages use <br> separated text instead of a list
        items = re.split(r"(?i)<br\s*/?>", h)
    out = []
    for it in items:
        it = re.sub(r"(?i)<br\s*/?>", " ", it)
        ln = html.unescape(re.sub(r"<[^>]+>", "", it))
        ln = re.sub(r"\s+", " ", ln.replace(" ", " ")).strip()
        ln = re.sub(r"^(Minimum|Recommended)\s*:\s*", "", ln, flags=re.I)
        if ln:
            out.append(ln)
    return out


GRAPHICS_LABEL = re.compile(r"^(Graphics|Video Card|Video|GPU|Graphics Card)\s*:", re.I)


def field(lines, rx):
    for ln in lines:
        if re.match(rx, ln, re.I):
            return ln
    return None


def gb(value, unit):
    v = float(value)
    return v / 1024 if unit.upper().startswith("M") else v


def num(v):
    return int(v) if v == int(v) else round(v, 2)


def parse_ram(lines):
    ln = field(lines, r"^(Memory|RAM)\s*:")
    if not ln:
        return None
    m = re.search(r"(\d+(?:\.\d+)?)\s*(GB|MB)\b", ln, re.I)
    return num(gb(m.group(1), m.group(2))) if m else None


VRAM_RX = [
    re.compile(r"(\d+(?:\.\d+)?)\s*(GB|MB)\s*\+?\s*(?:of\s+)?(?:dedicated\s+)?(?:VRAM|video\s*memory|video\s*RAM|graphics\s*memory)", re.I),
    re.compile(r"(?:VRAM|video\s*memory|video\s*RAM)\s*[:\-]?\s*(\d+(?:\.\d+)?)\s*(GB|MB)", re.I),
]


def parse_vram(lines):
    """Explicit VRAM statements only. Several (e.g. per vendor) -> the smallest stated."""
    vals = []
    for ln in lines:
        for rx in VRAM_RX:
            for m in rx.finditer(ln):
                vals.append(gb(m.group(1), m.group(2)))
    return num(min(vals)) if vals else None


# Memory written next to a model ("GTX 1060 6GB", "RX 580 (8 GB)"), but not "(8GB VRAM)" / "(8GB+ of VRAM)".
MEM = r"(?:\s*[-(]?\s*(\d{1,2})\s?GB(?!\s*\+)(?!\s*(?:of\s+)?VRAM)\)?)?"
NV_SUFFIX = r"(M)?(?:\s?-?(Ti|SUPER))?(?:\s?(GTX|GTS|GT))?\b"
GPU_PATTERNS = [
    # NVIDIA with GTX/RTX/GT prefix, optionally preceded by NVIDIA/GeForce
    ("NVIDIA", re.compile(r"\b(?:(?:NVIDIA|GeForce)\s*)*(GTX|RTX|GT)\s?-?(\d{3,4})" + NV_SUFFIX + MEM, re.I)),
    # NVIDIA bare number after NVIDIA/GeForce ("GeForce 1080 Ti", "Nvidia 2060 Super")
    ("NVIDIA", re.compile(r"\b(?:NVIDIA|GeForce)(?:\s*(?:NVIDIA|GeForce))*\s*()(\d{3,4})" + NV_SUFFIX + MEM, re.I)),
    ("AMD", re.compile(r"\b(?:(?:AMD|ATI)\s*)?(?:Radeon\s*)?(RX\s?Vega\s?\d{2}|RX\s?\d{3,4}(?:\s?-?(?:XTX|XT|GRE))?|Vega\s?\d{2}|R[579]\s?\d{3}X?|HD\s?\d{4}|Radeon\s?VII)" + MEM, re.I)),
    ("Intel", re.compile(r"\b(?:Intel\s*)?(Arc\s*[AB]\d{3}M?)" + MEM, re.I)),
]
# "GTX 970 / 1060": a bare number right after a slash continues the previous NVIDIA model list
NV_CONT = re.compile(r"\s*/\s*(\d{3,4})" + NV_SUFFIX + MEM, re.I)


def nv_prefix(n):
    """GeForce numbering: 6xx-9xx, 10xx, 16xx -> GTX; x0x0 from 2000-5999 -> RTX; else none (old)."""
    if 600 <= n <= 999 or 1000 <= n <= 1099 or 1600 <= n <= 1699:
        return "GTX"
    if 2000 <= n <= 5999 and n % 10 == 0:
        return "RTX"
    return ""


def nv_name(prefix, number, mobile, tier, oldsuffix):
    prefix = (prefix or "").upper() or nv_prefix(int(number))
    s = "GeForce " + (prefix + " " if prefix else "") + number + (mobile.upper() if mobile else "")
    if tier:
        s += " Ti" if tier.lower() == "ti" else " SUPER"
    if oldsuffix and not prefix:
        s += " " + oldsuffix.upper()
    return s


def amd_name(model):
    m = re.sub(r"\s+", " ", model).strip()
    m = re.sub(r"(?i)^(RX|HD|R[579])\s?(\d)", lambda x: x.group(1).upper() + " " + x.group(2), m)
    m = re.sub(r"(?i)(\d)\s?-?(XTX|XT|GRE)\b", lambda x: x.group(1) + " " + x.group(2).upper(), m)
    m = re.sub(r"(?i)^RX ?vega ?(\d+)", r"RX Vega \1", m)
    m = re.sub(r"(?i)^vega ?(\d+)", r"Vega \1", m)
    m = re.sub(r"(?i)^radeon ?vii$", "Radeon VII", m)
    return m if m.startswith("Radeon") else "Radeon " + m


def intel_name(model):
    m = re.sub(r"(?i)^arc\s*", "", model).strip().upper()
    return "Arc " + m


def build_alias_index(gpus):
    idx = {}
    for g in gpus:
        for a in g["aliases"]:
            idx[a] = g["slug"]
    return idx


def resolve(idx, name, mem):
    base = name.lower()
    tries = ([f"{base} {mem}gb"] if mem else []) + [base]
    for t in tries:
        if t in idx:
            return idx[t]
    return None


def parse_gpus(idx, graphics_line):
    if not graphics_line:
        return []
    text = GRAPHICS_LABEL.sub("", graphics_line)
    text = re.sub(r"[™®]", "", text)
    text = re.sub(r"(?i)\bGForce\b", "GeForce", text)  # publisher typo (Lethal Company)
    found, spans, seen = [], [], set()

    def add(start, end, vendor, name, mem):
        if re.match(r"\s*series\b", text[end:], re.I):  # "GTX 600 series" is not a specific model
            spans.append((start, end))
            return
        spans.append((start, end))
        if (name, mem) in seen:
            return
        seen.add((name, mem))
        found.append((start, {"vendor": vendor, "name": name + (f" {mem}GB" if mem else ""),
                              "gpuSlug": resolve(idx, name, mem)}))

    for vendor, rx in GPU_PATTERNS:
        for m in rx.finditer(text):
            if any(s <= m.start() < e or s < m.end() <= e for s, e in spans):
                continue
            if vendor == "NVIDIA":
                add(m.start(), m.end(), vendor, nv_name(m.group(1), m.group(2), m.group(3), m.group(4), m.group(5)), m.group(6))
                pos, prev_prefix = m.end(), m.group(1)
                while True:  # slash continuations
                    c = NV_CONT.match(text, pos)
                    if not c:
                        break
                    add(c.start(), c.end(), vendor, nv_name(None, c.group(1), c.group(2), c.group(3), c.group(4)), c.group(5))
                    pos = c.end()
            elif vendor == "AMD":
                add(m.start(), m.end(), vendor, amd_name(m.group(1)), m.group(2))
            else:
                add(m.start(), m.end(), vendor, intel_name(m.group(1)), m.group(2))
    return [g for _, g in sorted(found, key=lambda t: t[0])]


def section(idx, h):
    lines = html_lines(h)
    # a section with no labelled requirement (e.g. only "Requires a 64-bit processor...") counts as absent
    if not any(re.match(r"^[A-Za-z][A-Za-z /&-]{1,30}:", ln) for ln in lines):
        return None
    gl = field(lines, GRAPHICS_LABEL.pattern)
    return {
        "text": lines,
        "ramGB": parse_ram(lines),
        "vramGB": parse_vram(lines),
        "gpus": parse_gpus(idx, gl),
        "_graphics": gl,
    }


def slugify(s):
    s = s.replace("'", "").replace("’", "")
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")


def main():
    refresh = "--refresh" in sys.argv
    gpus = json.load(open(GPUS))
    idx = build_alias_index(gpus)
    today = datetime.date.today().isoformat()
    games, dropped, unresolved = [], [], []
    seen_names = set()
    for appid, expect in GAMES:
        try:
            body, fetched = fetch(appid, refresh)
        except Exception as e:  # network error: record and move on
            dropped.append({"appid": appid, "reason": f"fetch failed: {e}"})
            continue
        if fetched:
            time.sleep(1.1)
        entry = body.get(str(appid), {})
        if not entry.get("success"):
            dropped.append({"appid": appid, "reason": "API returned success=false"})
            continue
        d = entry["data"]
        name = d.get("name", "")
        if expect.lower() not in name.lower():
            dropped.append({"appid": appid, "name": name, "reason": f"name mismatch (expected '{expect}')"})
            continue
        if name in seen_names:
            dropped.append({"appid": appid, "name": name, "reason": "duplicate title"})
            continue
        req = d.get("pc_requirements") or {}
        if not isinstance(req, dict):
            req = {}
        mn = section(idx, req.get("minimum"))
        rc = section(idx, req.get("recommended"))
        if not mn or not mn["gpus"]:
            g = mn["_graphics"] if mn else None
            dropped.append({"appid": appid, "name": name, "reason": f"minimum Graphics line names no specific GPU model: {g!r}"})
            continue
        for sec_name, sec in (("minimum", mn), ("recommended", rc)):
            if sec:
                sec.pop("_graphics")
                for g in sec["gpus"]:
                    if g["gpuSlug"] is None:
                        unresolved.append(f"{name} [{sec_name}]: {g['name']}")
        seen_names.add(name)
        games.append({
            "slug": slugify(re.sub(r"[®™]", "", name)),
            "name": re.sub(r"[®™]", "", name).strip(),
            "steamAppId": appid,
            "sourceUrl": f"https://store.steampowered.com/app/{appid}/",
            "fetched": today,
            "minimum": mn,
            "recommended": rc,
        })
    games.sort(key=lambda g: g["name"].lower())
    with open(OUT, "w") as fh:
        json.dump(games, fh, indent=1, ensure_ascii=False)
        fh.write("\n")
    meta = {
        "generated": today,
        "source": "Steam store API appdetails (pc_requirements), https://store.steampowered.com/api/appdetails",
        "notes": [
            "text lines are the publisher's requirement lines with HTML removed.",
            "gpus lists every specific GPU model named in the Graphics line ('GTX 600 series' style ranges are skipped); gpuSlug is null when the model is not in data/gpus.json. A missing GTX/RTX prefix (e.g. 'GeForce 1080 Ti') is filled from GeForce numbering.",
            "recommended is null when Steam lists no recommended section or it has no labelled requirement lines.",
            "ramGB / vramGB are set only when stated explicitly; vramGB comes only from explicit VRAM/video-memory wording anywhere in the section (smallest value if several). A model name with a memory size (e.g. GTX 1060 6GB) is not treated as a VRAM statement.",
        ],
        "counts": {"games": len(games), "dropped": len(dropped)},
        "dropped": dropped,
        "unresolvedGpus": unresolved,
    }
    with open(META, "w") as fh:
        json.dump(meta, fh, indent=1, ensure_ascii=False)
        fh.write("\n")
    print(f"wrote {len(games)} games -> {OUT}; dropped {len(dropped)}; unresolved GPU mentions {len(unresolved)}")


if __name__ == "__main__":
    main()
