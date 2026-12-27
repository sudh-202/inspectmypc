#!/usr/bin/env python3
"""Fetch official PC system requirements from the Steam store API and build data/games.json.

Raw API responses are cached in /Volumes/External Storage/Downloads/inspectmypc-data/games/
(re-run with --refresh to re-download). Each game's `fetched` date is the date its cached
response was downloaded, so re-running does not change entries that were not re-fetched. GPU names in each Graphics line are resolved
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
import urllib.error
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = "/Volumes/External Storage/Downloads/inspectmypc-data/games"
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
    # --- expansion (2026-12-06): Steam most-played / top-seller charts plus long-running favourites ---
    # shooters
    (1422450, "Deadlock"),
    (2507950, "Delta Force"),
    (1808500, "ARC Raiders"),
    (2073850, "THE FINALS"),
    (1144200, "Ready or Not"),
    (1517290, "Battlefield"),
    (550, "Left 4 Dead 2"),
    (782330, "DOOM Eternal"),
    (3017860, "DOOM"),
    (1285190, "Borderlands 4"),
    (2369390, "Far Cry"),
    (1240440, "Halo Infinite"),
    (594650, "Hunt: Showdown"),
    (2073620, "Arena Breakout"),
    (236390, "War Thunder"),
    (4435490, "Call of Duty"),
    (1962663, "Warzone"),
    (3065800, "Marathon"),
    (393380, "Squad"),
    (1237970, "Titanfall"),
    (1272080, "PAYDAY 3"),
    (218620, "PAYDAY 2"),
    (2183900, "Space Marine 2"),
    (1361210, "Darktide"),
    (548430, "Deep Rock Galactic"),
    (1172710, "Dune: Awakening"),
    (3932890, "Escape from Tarkov"),
    # online / MOBA / live service
    (2437170, "SMITE 2"),
    (444090, "Paladins"),
    (1203220, "NARAKA"),
    (381210, "Dead by Daylight"),
    (4162040, "Zenless"),
    (3513350, "Wuthering Waves"),
    (3564740, "Where Winds Meet"),
    (1599340, "LOST ARK"),
    (1063730, "New World"),
    (39210, "FINAL FANTASY XIV"),
    (306130, "Elder Scrolls"),
    (2139460, "Once Human"),
    (552990, "World of Warships"),
    (1407200, "World of Tanks"),
    (238960, "Path of Exile"),
    (1151340, "Fallout 76"),
    (252950, "Rocket League"),
    (582660, "Black Desert"),
    # survival / co-op
    (105600, "Terraria"),
    (2399830, "ARK: Survival Ascended"),
    (346110, "ARK: Survival Evolved"),
    (251570, "7 Days"),
    (242760, "The Forest"),
    (264710, "Subnautica"),
    (1962700, "Subnautica 2"),
    (815370, "Green Hell"),
    (108600, "Project Zomboid"),
    (221100, "DayZ"),
    (526870, "Satisfactory"),
    (427520, "Factorio"),
    (1203620, "Enshrouded"),
    (1604030, "V Rising"),
    (962130, "Grounded"),
    (3164500, "Schedule I"),
    (3241660, "R.E.P.O"),
    (3527290, "PEAK"),
    (739630, "Phasmophobia"),
    (2881650, "Content Warning"),
    (440900, "Conan Exiles"),
    (322330, "Don't Starve"),
    (427410, "Abiotic Factor"),
    (1374490, "RuneScape"),
    # RPG / action-adventure
    (489830, "Skyrim"),
    (377160, "Fallout 4"),
    (22380, "Fallout: New Vegas"),
    (2623190, "Oblivion"),
    (1771300, "Kingdom Come"),
    (2054970, "Dragon's Dogma 2"),
    (1903340, "Clair Obscur"),
    (374320, "DARK SOULS"),
    (570940, "DARK SOULS"),
    (814380, "Sekiro"),
    (1627720, "Lies of P"),
    (2344520, "Diablo"),
    (1643320, "S.T.A.L.K.E.R. 2"),
    (582010, "Monster Hunter: World"),
    (1462040, "FINAL FANTASY VII REMAKE"),
    (2909400, "FINAL FANTASY VII REBIRTH"),
    (3489700, "Stellar Blade"),
    (2215430, "Ghost of"),
    (1593500, "God of War"),
    (2322010, "God of War"),
    (2561580, "Horizon"),
    (1817070, "Spider-Man"),
    (1888930, "The Last of Us"),
    (3159330, "Creed"),
    (2208920, "Creed"),
    (2457220, "Avowed"),
    (2050650, "Resident Evil 4"),
    (3764200, "Resident Evil"),
    (2124490, "SILENT HILL 2"),
    (2947440, "SILENT HILL f"),
    (870780, "Control"),
    (534380, "Dying Light 2"),
    (1774580, "Jedi"),
    (2161700, "Persona 3"),
    (2622380, "NIGHTREIGN"),
    (1888160, "ARMORED CORE"),
    (3321460, "Crimson Desert"),
    (4115450, "Phantom Blade Zero"),
    (1845910, "Dragon Age"),
    (1145350, "Hades II"),
    (1030300, "Hollow Knight"),
    (3357650, "PRAGMATA"),
    (2592160, "Dispatch"),
    (3768760, "007"),
    (3010850, "Gears of War"),
    (2417610, "METAL GEAR SOLID"),
    (546560, "Half-Life: Alyx"),
    (620, "Portal 2"),
    (220, "Half-Life 2"),
    # racing / simulation
    (1293830, "Forza Horizon 4"),
    (2483190, "Forza Horizon 6"),
    (2440510, "Forza Motorsport"),
    (1849250, "WRC"),
    (3059520, "F1"),
    (805550, "Assetto Corsa Competizione"),
    (244210, "Assetto Corsa"),
    (1846380, "Need for Speed"),
    (227300, "Euro Truck"),
    (270880, "American Truck"),
    (284160, "BeamNG"),
    (2537590, "Flight Simulator"),
    (266410, "iRacing"),
    (2300320, "Farming Simulator 25"),
    (228380, "Wreckfest"),
    # sports
    (4080220, "EA SPORTS FC"),
    (3405690, "EA SPORTS FC"),
    (2669320, "EA SPORTS FC"),
    (3940610, "Madden"),
    (4356430, "NBA 2K"),
    (4032350, "College Football"),
    (1665460, "eFootball"),
    (4530370, "Football Manager"),
    # strategy / builders
    (289070, "Civilization"),
    (1295660, "Civilization"),
    (1142710, "Total War"),
    (949230, "Cities: Skylines II"),
    (813780, "Age of Empires II"),
    (1158310, "Crusader Kings"),
    (394360, "Hearts of Iron"),
    (281990, "Stellaris"),
    (261550, "Bannerlord"),
    (3219030, "Planet Zoo"),
    (1222670, "The Sims"),
    (294100, "RimWorld"),
    (2272360, "Dawn of War"),
    (529340, "Victoria 3"),
    (1363080, "Manor Lords"),
    (107410, "Arma 3"),
    # indie hits and party games
    (632360, "Risk of Rain 2"),
    (250900, "Binding of Isaac"),
    (1942280, "Brotato"),
    (960090, "Bloons TD 6"),
    (322170, "Geometry Dash"),
    (1426210, "It Takes Two"),
    (2001120, "Split Fiction"),
    (4000, "Garry's Mod"),
    (438100, "VRChat"),
    (1449850, "Yu-Gi-Oh"),
    (945360, "Among Us"),
    (1097150, "Fall Guys"),
    (2379780, "Balatro"),
    (1868140, "Dave the Diver"),
    (504230, "Celeste"),
    (2868840, "Slay the Spire 2"),
    (311210, "Black Ops III"),
]

# --- SteamSpy expansion (2026-12-06) ---
# Extra candidates from SteamSpy's free keyless API (top100in2weeks, top100forever, top100owned, request=all pages 0-2)
# plus Steam's ISteamChartsService most-played chart, ranked by CCU / recent playtime / owners / review count, deduplicated
# against GAMES above and written to CANDIDATES (a cached JSON list of {"appid", "name"}). Their expected-name check is
# skipped (SteamSpy names are not authoritative); appdetails `type == "game"` and the usual requirement filters still apply.
CANDIDATES = "/Volumes/External Storage/Downloads/inspectmypc-data/steamspy/candidates.json"
if os.path.exists(CANDIDATES):
    _have = {a for a, _ in GAMES}
    GAMES += [(c["appid"], "") for c in json.load(open(CANDIDATES)) if c["appid"] not in _have]

# Fetched and parseable, but left out so the dataset stays at about 120 games: lower in Steam's
# most-played / top-seller charts than the games kept, or a near-duplicate of a kept title (ratings are by judgment, not a metric).
TRIMMED = {
    107410, 427410, 815370, 962130, 1604030, 228380, 2881650, 1145350, 2161700, 2669320, 1849250,
    2440510, 1462040, 393380, 1363080, 1599340, 1063730, 534380, 2561580, 2208920, 1888160, 1845910,
    2215430, 1593500, 814380, 438100, 1449850, 1374490, 2592160, 440900, 582660, 4530370, 529340,
    1407200, 2369390, 1237970, 1517290, 1293830,
}

# A game is kept only if at least one GPU named in its requirements exists in data/gpus.json, otherwise
# the can-my-gpu-run page has nothing to compare. These two shipped in the first release and stay.
KEEP_UNRESOLVED = {570, 271590}

# Games people ask about that have no Steam store page to read requirements from (no appid to fetch).
NOT_ON_STEAM = [
    ("Minecraft: Java Edition", "not sold on Steam (Minecraft launcher only); Steam's store search returns only spin-offs (Dungeons, Legends)"),
    ("Fortnite", "not on Steam (Epic Games Store only)"),
    ("VALORANT", "not on Steam (Riot client only)"),
    ("League of Legends", "not on Steam (Riot client only)"),
    ("Genshin Impact", "not on Steam (HoYoverse launcher only)"),
    ("Roblox", "not on Steam (Roblox client only)"),
]

UA = "Mozilla/5.0 (compatible; inspectmypc-data-builder/1.0)"


def fetch(appid, refresh):
    """Return (body, fetched_date). One polite request per uncached app; backs off on HTTP 429/403."""
    os.makedirs(CACHE, exist_ok=True)
    path = os.path.join(CACHE, f"{appid}.json")
    if os.path.exists(path) and not refresh:
        day = datetime.date.fromtimestamp(os.path.getmtime(path)).isoformat()
        return json.load(open(path)), False, day
    last = None
    for attempt in range(5):
        try:
            req = urllib.request.Request(API.format(appid), headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=30) as r:
                body = json.loads(r.read().decode("utf-8"))
            if not isinstance(body, dict):  # rate-limited responses can be a bare null
                raise ValueError("unexpected response body")
            with open(path, "w") as fh:
                json.dump(body, fh)
            return body, True, datetime.date.today().isoformat()
        except urllib.error.HTTPError as e:
            last = e
            time.sleep(30 * (attempt + 1) if e.code in (429, 403) else 5)
        except Exception as e:
            last = e
            time.sleep(5)
    raise last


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
                # "12GB VRAM or above recommended to play on 4k resolution" is advice for 4K, not this tier's line.
                if re.match(r"[^.]*\b(?:play(?:ing)?|run(?:ning)?)\b[^.]*\b(?:4k|2160p)\b", ln[m.end():], re.I):
                    continue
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
    seen_names, seen_slugs = set(), set()
    for appid, expect in GAMES:
        try:
            body, fetched, fetched_on = fetch(appid, refresh)
        except Exception as e:  # network error: record and move on
            dropped.append({"appid": appid, "reason": f"fetch failed: {e}"})
            continue
        if fetched:
            time.sleep(1.6)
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
        if d.get("type") != "game":
            dropped.append({"appid": appid, "name": name, "reason": f"Steam type is '{d.get('type')}', not a game"})
            continue
        if appid in TRIMMED:
            dropped.append({"appid": appid, "name": name, "reason": "left out to keep the dataset to about 120 games (lower priority than the games kept)"})
            continue
        req = d.get("pc_requirements") or {}
        if not isinstance(req, dict):
            req = {}
        if not (req.get("minimum") or "").strip():
            dropped.append({"appid": appid, "name": name, "reason": "Steam page lists no PC system requirements"})
            continue
        mn = section(idx, req.get("minimum"))
        rc = section(idx, req.get("recommended"))
        if not mn or not mn["gpus"]:
            g = mn["_graphics"] if mn else None
            dropped.append({"appid": appid, "name": name, "reason": f"minimum Graphics line names no specific GPU model: {g!r}"})
            continue
        if appid not in KEEP_UNRESOLVED and not any(g["gpuSlug"] for sec in (mn, rc) if sec for g in sec["gpus"]):
            named = "; ".join(g["name"] for sec in (mn, rc) if sec for g in sec["gpus"])
            dropped.append({"appid": appid, "name": name, "reason": f"none of the GPUs named in its requirements is in data/gpus.json ({named}), so the page could not compare a card"})
            continue
        for sec_name, sec in (("minimum", mn), ("recommended", rc)):
            if sec:
                sec.pop("_graphics")
                for g in sec["gpus"]:
                    if g["gpuSlug"] is None:
                        unresolved.append(f"{name} [{sec_name}]: {g['name']}")
        slug = slugify(re.sub(r"[®™]", "", name))
        if slug in seen_slugs:
            dropped.append({"appid": appid, "name": name, "reason": f"slug '{slug}' already used by another game"})
            continue
        seen_names.add(name)
        seen_slugs.add(slug)
        games.append({
            "slug": slug,
            "name": re.sub(r"[®™]", "", name).strip(),
            "steamAppId": appid,
            "sourceUrl": f"https://store.steampowered.com/app/{appid}/",
            "fetched": fetched_on,
            "minimum": mn,
            "recommended": rc,
        })
    for name, why in NOT_ON_STEAM:
        dropped.append({"name": name, "reason": why})
    games.sort(key=lambda g: g["name"].lower())
    with open(OUT, "w") as fh:
        json.dump(games, fh, indent=1, ensure_ascii=False)
        fh.write("\n")
    meta = {
        "generated": today,
        "fetchDates": sorted({g["fetched"] for g in games}),
        "source": "Steam store API appdetails (pc_requirements), https://store.steampowered.com/api/appdetails",
        "notes": [
            "text lines are the publisher's requirement lines with HTML removed.",
            "gpus lists every specific GPU model named in the Graphics line ('GTX 600 series' style ranges are skipped); gpuSlug is null when the model is not in data/gpus.json. A missing GTX/RTX prefix (e.g. 'GeForce 1080 Ti') is filled from GeForce numbering.",
            "recommended is null when Steam lists no recommended section or it has no labelled requirement lines.",
            "Second batch (2026-12-06): further candidates from SteamSpy's keyless API (top100in2weeks, top100forever, top100owned, request=all pages 0-2) and Steam's most-played chart, ranked by CCU, recent playtime, owners and review count; only appdetails type 'game' with usable minimum requirements was kept. Cached under /Volumes/External Storage/Downloads/inspectmypc-data/steamspy/.",
            "Candidate games were picked from Steam's own most-played chart (ISteamChartsService/GetMostPlayedGames) and top-sellers store listing on 2026-12-06, plus long-running favourites; requirements come only from the appdetails API, one request per game with a delay. Each game's `fetched` date is when its raw response was downloaded (see fetchDates).",
            "dropped lists every game tried and left out, with the reason: the Steam page has no PC requirements, the minimum Graphics line names no specific GPU model, the API call failed, or the game is not on Steam. A game stays in the dataset when its GPU is named but missing from data/gpus.json (see unresolvedGpus).",
            "ramGB / vramGB are set only when stated explicitly; vramGB comes only from explicit VRAM/video-memory wording anywhere in the section (smallest value if several). A model name with a memory size (e.g. GTX 1060 6GB) is not treated as a VRAM statement.",
        ],
        "counts": {"games": len(games), "dropped": len(dropped), "tried": len(GAMES)},
        "dropped": dropped,
        "unresolvedGpus": unresolved,
    }
    with open(META, "w") as fh:
        json.dump(meta, fh, indent=1, ensure_ascii=False)
        fh.write("\n")
    print(f"wrote {len(games)} games -> {OUT}; dropped {len(dropped)}; unresolved GPU mentions {len(unresolved)}")


if __name__ == "__main__":
    main()
