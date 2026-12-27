---
title: "Can My PC Run Resident Evil Requiem? 30 vs 60 FPS"
description: "Resident Evil Requiem needs a GTX 1660 for 30 fps or an RTX 2060 Super for 60 fps, and both targets use upscaling. See what that means for your own PC."
publishDate: "2026-12-31"
publishAt: "2026-12-31T13:30:00.000Z"
order: 66
category: "Gaming"
tools: ["/can-my-gpu-run/", "/gpu-detector/", "/check-my-pc-specs/", "/upgrade-advisor/"]
keywords: ["can my pc run resident evil requiem", "resident evil requiem system requirements", "resident evil requiem gtx 1650", "resident evil requiem steam deck", "resident evil 9 pc requirements", "resident evil requiem path tracing"]
searchNames: ["Resident Evil Requiem", "Resident Evil 9", "RE9", "RE Requiem", "Requiem"]
games: ["resident-evil-requiem"]
related: ["is-8gb-vram-enough", "is-my-pc-windows-11-compatible", "is-gtx-1650-still-good-for-gaming"]
---
For 30 fps at 1080p you need about a GTX 1660 or RX 5500 XT 8GB. For 60 fps, Capcom lists an RTX 2060 Super or RX 6600. Both come with 16 GB of RAM, an SSD and Windows 11. Those are modest cards for a 2026 game, and there's a reason: neither target is real 1080p.

## The small print: 1080p that starts at 640p

Capcom is unusually honest on the [Steam page](https://store.steampowered.com/app/3764200/). Under each list it says which resolution the game really draws before upscaling stretches the picture to 1080p.

| | Minimum | Recommended |
|---|---|---|
| Result on screen | 1080p, 30 fps | 1080p, 60 fps |
| Drawn at | 640p | 720p |
| Share of 1080p's pixels | About 35% | About 44% |
| Graphics | GTX 1660 6GB or RX 5500 XT 8GB | RTX 2060 Super 8GB or RX 6600 8GB |
| Processor | i5-8500 or Ryzen 5 3500 | i7-8700 or Ryzen 5 5500 |
| RAM | 16 GB | 16 GB |

The pixel shares are our own arithmetic for a widescreen picture. At minimum, your card draws roughly one pixel in three and software fills in the rest.

This changes how you should read the list. A minimum-spec PC has no hidden reserve, because the usual trick for a struggling PC, turning on upscaling, is already used up. If your card is weaker than a GTX 1660, there isn't much left to lower.

It also means the recommended cards aren't 1440p cards here. If you have a 1440p monitor and want a sharp picture, aim well above the RTX 2060 Super.

Capcom adds that the frame rate may drop in heavy scenes, on both tiers.

## Your card against the two lines

The order below uses compute figures from our [GPU database](/gpu/). They're a rough yardstick between brands and generations, so read them as "clearly above" or "clearly below".

**[GTX 1650](/gpu/geforce-gtx-1650/): below minimum.** It has 4 GB of memory where the listed GTX 1660 has 6 GB, and about 60% of its compute figure. Since minimum already means 30 fps from 640p, we'd skip it on this card.

**GTX 1060 6GB: just below.** The memory matches, the speed is a little short. Try it only with a refund in mind.

**[RX 6600](/gpu/radeon-rx-6600/): exactly the recommended card.** 1080p at 60 with upscaling is what Capcom has in mind for you.

**[RTX 3060](/gpu/geforce-rtx-3060/): above recommended.** It also has 12 GB, so texture settings should worry you less than on an 8 GB card.

**[RTX 4060](/gpu/geforce-rtx-4060/): above recommended.** Its 8 GB matches the listed cards. Raise settings one at a time and watch the memory bar.

**Intel Arc: not listed.** Capcom names no Arc card on either line, so there's no official target to compare with.

The [Requiem GPU checker](/can-my-gpu-run/resident-evil-requiem/) does this comparison for the card in your PC.

## What testing showed on older hardware

PC Gamer [ran the game on a spread of PCs](https://www.pcgamer.com/hardware/resident-evil-requiem-pc-performance-analysis-great-visuals-and-decent-frame-rates-all-round-though-path-tracings-an-obvious-frame-rate-killer) in February. Its view was that a PC meeting the requirements shouldn't struggle to find a good balance. Three of its findings are useful if your hardware is modest:

- A laptop with an RTX 4050 ran 1080p Low with normal ray tracing on and DLSS at Quality. Its 6 GB of video memory was what stopped it going higher.
- An RTX 3060 Ti was tested at 1440p on Normal with DLSS Quality and also coped with ray tracing.
- Frame generation used up too much of the RTX 4050's memory to be worth it.

That last point applies to any 6 GB card. Get the memory use down first, and treat frame generation as an extra for cards with room to spare.

## Steam Deck: yes, with work

Valve rates Requiem **Playable**, one step below Verified. The reason in [Valve's report](https://store.steampowered.com/saleaction/ajaxgetdeckappcompatibilityreport?nAppID=3764200) is that the default settings don't run well, so you need to lower them yourself. Controls, button icons and text size all pass. You also need to be online the first time you start it.

Don't assume other handhelds match it. PC Gamer had a poor time on an Asus ROG Ally, even at 720p on the lowest preset, and suspected its graphics driver. The site later added that the Steam Deck runs the game fine.

## Coming from Resident Evil 4?

If your PC handled the Resident Evil 4 remake, don't assume Requiem will follow. That's a different game, but it's the comparison many players will make.

| | Resident Evil 4 | Resident Evil Requiem |
|---|---|---|
| Minimum card | GTX 1050 Ti or RX 560, 4 GB | GTX 1660 6GB or RX 5500 XT 8GB |
| Minimum RAM | 8 GB | 16 GB |
| Recommended card | GTX 1070 or RX 5700 | RTX 2060 Super or RX 6600 |
| Windows | 10 | 11 |

The RAM and Windows lines catch people as easily as the graphics card does. An older PC with 8 GB and Windows 10 misses two lines before you even look at the card. If yours can't move to Windows 11, our [Windows 11 compatibility guide](/blog/is-my-pc-windows-11-compatible/) shows which part is blocking it.

## Path tracing is a different game

Path tracing is the option that gives Requiem its most realistic light and reflections. It's also the option to ignore unless you own a very fast GeForce card.

NVIDIA [describes it](https://www.nvidia.com/en-us/geforce/news/resident-evil-requiem-path-tracing-dlss-4-multi-frame-gen-out-now/) as a feature for GeForce RTX PCs, and turning it on also turns on DLSS Ray Reconstruction. The page boasts of over 200 fps at 1440p on an RTX 5070 Ti, but that figure uses DLSS and 4X Multi Frame Generation, which inserts three generated frames for each normal one. Only RTX 50 cards can do that.

The cost without that help is easier to see in PC Gamer's test. In one reflective scene, an RTX 5090 went from 157 fps with High ray tracing to 77 fps with path tracing. Capcom publishes no graphics card list for path tracing, so we won't guess at one. On an RTX 3060 or 4060, normal ray tracing is the sensible limit.

## Which upgrade helps most

If you have 8 GB of RAM, start there. It's a hard line on both tiers and usually the cheaper fix. A hard drive is next, since an SSD is required.

After that comes the graphics card, and 8 GB of video memory is the least we'd buy, because it's what both recommended cards have. The [upgrade advisor](/upgrade-advisor/) can help you see which part is holding your PC back.

## FAQ

### How much storage does Resident Evil Requiem need?
Capcom doesn't list a size on Steam. It only says an SSD is required. Steam shows the space needed before the install starts, so check it there.

### Is an RTX 2060 (not Super) enough for 60 fps?
It falls between the two lines. It's clearly faster than the GTX 1660, but it has 6 GB of memory where the RTX 2060 Super has 8 GB. Expect to lower textures and a few other settings to stay near 60.

## Sources

- [Resident Evil Requiem on Steam](https://store.steampowered.com/app/3764200/)
- [Resident Evil 4 on Steam](https://store.steampowered.com/app/2050650/)
- [Valve's Steam Deck compatibility report for Requiem](https://store.steampowered.com/saleaction/ajaxgetdeckappcompatibilityreport?nAppID=3764200)
- [NVIDIA: Resident Evil Requiem path tracing and DLSS 4](https://www.nvidia.com/en-us/geforce/news/resident-evil-requiem-path-tracing-dlss-4-multi-frame-gen-out-now/)
- [PC Gamer: Resident Evil Requiem PC performance analysis](https://www.pcgamer.com/hardware/resident-evil-requiem-pc-performance-analysis-great-visuals-and-decent-frame-rates-all-round-though-path-tracings-an-obvious-frame-rate-killer)
