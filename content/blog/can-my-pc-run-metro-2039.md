---
title: "Can My PC Run Metro 2039? Ray Tracing and Expected Specs"
description: "Metro 2039 needs a ray tracing capable card, so most GTX PCs are out. Which cards qualify, plus our estimate of the PC specs until 4A Games publishes them."
publishDate: "2026-12-30"
publishAt: "2026-12-30T05:30:00.000Z"
order: 62
category: "Gaming"
tools: ["/gpu-detector/", "/gpu/", "/upgrade-advisor/", "/can-my-gpu-run/"]
keywords: ["can my pc run metro 2039", "metro 2039 pc requirements", "metro 2039 ray tracing", "metro 2039 gtx 1660", "metro 2039 system requirements"]
searchNames: ["Metro 2039", "Metro2039", "Metro 4", "Metro Exodus 2"]
related: ["pc-games-that-require-ray-tracing", "is-gtx-1650-still-good-for-gaming", "nvidia-gpu-names-explained", "biggest-pc-games-early-2027-requirements"]
---
Metro 2039 will require a ray tracing capable graphics card, and that is the only PC requirement 4A Games has given so far. Our estimate is that an RTX 2060 or RX 6600 will be the floor and something like an RTX 3070 the comfortable choice, but the studio has yet to publish a list.

The release date is settled: 4 February 2027 on PC, PS5 and Xbox Series X|S, with the PC version arriving alongside the consoles.

## Does your card have ray tracing hardware?

This one question decides most cases. Read the name of your card in the [GPU detector](/gpu-detector/), then find its family here.

| Card family | Ray tracing hardware? |
|---|---|
| Nvidia GTX 900, GTX 10 (such as GTX 1060, 1080 Ti) | No |
| Nvidia GTX 16 (GTX 1630, 1650, 1660, Super and Ti versions) | No |
| Nvidia RTX 20, 30, 40, 50 | Yes |
| AMD RX 400, RX 500, RX 5000 | No |
| AMD RX 6000, 7000, 9000 | Yes |
| Intel Arc A and B series | Yes |

Two traps are worth knowing.

**A fast old card still fails.** The [GTX 1080 Ti](/gpu/geforce-gtx-1080-ti/) has more raw compute than an [RTX 2060](/gpu/geforce-rtx-2060/) in our data, and 11 GB of memory against 6 GB. It still has no ray tracing cores.

**"Supports ray tracing" is not the same as having the hardware.** In 2019 [Nvidia enabled ray tracing in its drivers](https://www.nvidia.com/en-gb/geforce/news/geforce-gtx-ray-tracing-coming-soon) for the GTX 1060 6GB and higher GTX cards. The work runs on the ordinary shader cores, and Nvidia itself put RTX cards at up to 2 to 3 times faster in ray traced games. Whether Metro 2039 will even start that way hasn't been said. Don't buy the game hoping for it.

## Why there is no off switch

In most games ray tracing is a menu option you turn off on a weak PC. Here the lighting is built on it. 4A calls hardware ray tracing a ["foundational part"](https://kotaku.com/metro-2039s-producer-explains-how-theyre-running-the-game-on-ps5-at-60fps-with-advanced-ray-tracing-all-bits-and-corners-of-the-gpu-and-cpu-are-utilized-2001007894) of the engine, which also uses it for physics, particles, AI and sound.

The studio has done this before. Metro Exodus Enhanced Edition, a different game from 2021, dropped support for cards without it. Back then you could fall back on the original version. This time there is no other version to fall back on.

## The specs you may have seen are fake

For a short time the Steam page showed a list with some startling hardware on it. A 4A community manager called those entries ["literally made up placeholders that were put live by accident"](https://www.pcguide.com/news/devs-say-metro-2039-system-requirements-on-steam-absolutely-not-correct-but-confirm-one-important-detail/). They have been removed, and the [Steam fields](https://store.steampowered.com/app/2590240/) are empty as of 27 December.

Copies still float around. If a site quotes exact processors, RAM or an install size as official, it is probably repeating them. 4A says the real ones come closer to launch.

## Our estimate until then, not official (27 Dec 2026)

| Part | Likely minimum | Likely recommended | Confidence |
|---|---|---|---|
| Graphics | RTX 2060 to RTX 2060 Super, or RX 6600 | RTX 3060 Ti to RTX 3080, or RX 6700 XT to RX 6800 | Medium |
| Video memory | 6 to 8 GB | 8 to 12 GB | Medium |
| Memory | 12 to 16 GB | 16 GB (32 GB possible) | Medium |
| Storage | 80 to 120 GB | Same | Low |
| Drive | SSD | SSD | High |

**Graphics.** The RTX 2060 and RX 6600 are among the weaker desktop cards with this hardware, so the floor can't fall much lower. Other games that require ray tracing agree with each other:

| Game that requires ray tracing | Minimum card | Recommended card |
|---|---|---|
| [Gears of War: E-Day](/can-my-gpu-run/gears-of-war-e-day/) | RTX 2060 or RX 6600 | RTX 3060 Ti or RX 6700 XT |
| [Indiana Jones and the Great Circle](/can-my-gpu-run/indiana-jones-and-the-great-circle/) | RTX 2060 Super or RX 6600 | RTX 3080 Ti or RX 7700 XT |
| [DOOM: The Dark Ages](/can-my-gpu-run/doom-the-dark-ages/) | RTX 2060 Super or RX 6600 | RTX 3080 or RX 6800 |

**The console clue.** 4A promises a [4K, 60 fps mode with ray tracing](https://80.lv/articles/metro-2039-runs-at-4k-with-60-fps-and-ray-tracing-even-on-ps5-and-xbox/) on PS5 and Xbox Series X. The base PS5 is near an RX 6700, so the engine must be efficient. That is why we don't expect a brutal minimum.

**Memory and storage.** Gears asks for 12 GB of RAM at minimum, the other two for 16 GB. On disk space, [Metro Exodus](/can-my-gpu-run/metro-exodus/) needs 59 GB, while those three games list 100 to 120 GB. Current consoles all have SSDs, so a hard drive would be a surprise.

What could prove us wrong: a 60 fps target for the minimum would push the card up a class, and 8 GB of video memory as a hard rule would cut off the RTX 2060.

## Five common PCs

- **GTX 1650 or GTX 1660 desktop:** no. This isn't about lowering settings, and it won't be fixed by a patch.
- **RTX 3060:** qualifies, with 12 GB of memory in hand. By our estimate you'd be above minimum and just under recommended.
- **RTX 4060:** qualifies, and should sit near the recommended line at 1080p.
- **RX 6600:** qualifies, but it is the minimum Radeon in all three games above. Expect 1080p on low settings.
- **Steam Deck:** its RDNA 2 chip does have ray tracing hardware, and Indiana Jones and DOOM: The Dark Ages are both rated Verified despite requiring it. Metro 2039 has no rating yet. Possible, not promised.

On a laptop, check that you are reading the dedicated chip. Many show the browser their integrated graphics first, and our guide to [integrated and dedicated GPUs](/blog/integrated-vs-dedicated-graphics-laptop/) shows how to see both.

## Buy a card now, or hold on?

If you have a GTX card and Metro is the game you're waiting for, you will need a new one. That much is certain. The model isn't, and the official list should appear within weeks, so hold on until you can read it. The same goes for pre-ordering at $69.99 on a borderline PC.

If you can't wait, choose at least an RTX 3060 Ti, RTX 4060 or RX 6700 XT class card. It covers our estimate, and it meets the published recommendation for Gears too.

If you already own any RTX 30, 40 or 50 series card, do nothing. You pass the one confirmed test.

We will replace the estimate with the official requirements as soon as 4A Games publishes them.

## FAQ

### Can I play Metro Exodus on a GTX card while I wait?
Yes. The original version lists a GTX 1050 as minimum. Skip the Enhanced Edition, which needs an RTX card or a ray tracing capable Radeon.

### Does Metro 2039 need an Nvidia card?
No. The wording is "ray tracing capable card", with no brand named. AMD RX 6000 and newer and Intel Arc cards have the hardware too.

### Is Metro 2039 on Steam for Linux or Mac?
Steam lists Windows only as of 27 December 2026.

## Sources

- [PC Guide: 4A Games on Metro 2039's requirements](https://www.pcguide.com/news/devs-say-metro-2039-system-requirements-on-steam-absolutely-not-correct-but-confirm-one-important-detail/)
- [Metro 2039 on Steam](https://store.steampowered.com/app/2590240/)
- [Kotaku: interview with producer Jon Bloch](https://kotaku.com/metro-2039s-producer-explains-how-theyre-running-the-game-on-ps5-at-60fps-with-advanced-ray-tracing-all-bits-and-corners-of-the-gpu-and-cpu-are-utilized-2001007894)
- [80 Level: Metro 2039 console modes](https://80.lv/articles/metro-2039-runs-at-4k-with-60-fps-and-ray-tracing-even-on-ps5-and-xbox/)
- [NVIDIA: ray tracing on GeForce GTX](https://www.nvidia.com/en-gb/geforce/news/geforce-gtx-ray-tracing-coming-soon)
- [Metro Exodus on Steam](https://store.steampowered.com/app/412020/)
- [Gears of War: E-Day on Steam](https://store.steampowered.com/app/3010850/)
- [Indiana Jones and the Great Circle on Steam](https://store.steampowered.com/app/2677660/)
- [DOOM: The Dark Ages on Steam](https://store.steampowered.com/app/3017860/)
