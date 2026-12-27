---
title: "The Blood of Dawnwalker PC: Is a GTX 1060 Enough?"
description: "A 6 GB GTX 1060 meets Dawnwalker's minimum, but only for 1080p Low at 30 fps with upscaling. See what each tier needs and which settings to lower first."
publishDate: "2027-01-04"
publishAt: "2027-01-04T05:30:00.000Z"
order: 77
category: "Gaming"
tools: ["/gpu-detector/", "/check-my-pc-specs/", "/gpu/", "/upgrade-advisor/"]
keywords: ["can my pc run the blood of dawnwalker", "blood of dawnwalker system requirements", "blood of dawnwalker gtx 1060", "blood of dawnwalker rx 580", "blood of dawnwalker rtx 3060", "blood of dawnwalker steam deck"]
searchNames: ["The Blood of Dawnwalker", "Blood of Dawnwalker", "Dawnwalker"]
related: ["how-much-vram-do-i-have", "how-to-increase-fps-low-end-pc", "cpu-gpu-bottleneck-explained"]
---
A GTX 1060 is enough to meet the minimum for The Blood of Dawnwalker, if it's the 6 GB version and you can live with 30 fps. The official target for that card is 1080p on Low, with upscaling set to Balanced. Go above Low and it falls apart. An RX 580 with 8 GB is in the same position.

## What a GTX 1060 really gets you

Three details sit behind that "yes".

**It has to be the 6 GB card.** NVIDIA also sold a [GTX 1060 with 3 GB](/gpu/geforce-gtx-1060-3gb/). The [Steam page](https://store.steampowered.com/app/3751260/) asks for 6 GB of video memory at minimum, so that version misses out. The same goes for the RX 580 with 4 GB. Our guide to [checking your VRAM](/blog/how-much-vram-do-i-have/) shows where Windows lists it.

**The picture isn't drawn at 1080p.** The studio's figures use Balanced upscaling, a detail that [PC Gamer noted](https://pcgamer.com/hardware/the-blood-of-dawnwalkers-final-system-requirements-include-upscaling-set-to-balanced-so-unsurprisingly-theyre-lower) was in a reply on X and not on the spec image. In [AMD's FSR](https://gpuopen.com/fidelityfx-superresolution-3/), Balanced at 1080p means the game draws about 1129 x 635 and enlarges it.

**Low means Low.** The site GameGPU [tested old cards on the High preset](https://en.gamegpu.com/news/igry/geforce-gtx-1060-i-radeon-rx-580-ne-spravlyayutsya-s-the-blood-of-dawnwalker-v-1080p-dazhe-s-fsr) just before release. At 1080p with FSR on, the GTX 1060 averaged 20 fps and the RX 580 averaged 24. That doesn't contradict the official minimum, because High is a much heavier setting. It does show there's no slack to raise anything.

So if you want to see the story and don't mind a soft, 30 fps picture, go ahead. If you're used to 60 fps, this card won't get you there.

## The processor could stop you first

This is what most GTX 1060 owners will miss. The minimum processor is a Core i5-11400F or a Ryzen 7 2700X.

The GTX 1060 came out in 2016, and the i5-11400F in 2021. Plenty of PCs with that graphics card have a four-core processor from the same years, such as an i5-6500 or i5-7500. Those are below the minimum here, even though the graphics card passes.

Before you blame the GPU, find your processor's name in **Task Manager > Performance > CPU**. The Radeon side is kinder: a Ryzen 7 2700X is a 2018 part with eight cores.

## The full list, from Low to Ultra

Rebel Wolves [first lowered its requirements in June](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1835871199315719), then gave four tiers in August. All use Balanced upscaling, 16 GB of RAM and 60 GB on an SSD.

| | Low | Medium | High | Ultra |
|---|---|---|---|---|
| Target | 1080p, 30 fps | 1080p, 60 fps | 1440p, 60 fps | 4K, 60 fps |
| GeForce | GTX 1060 | RTX 2060 Super or GTX 1070 Ti | RTX 4060 | RTX 4070 Ti |
| Radeon | RX 580 | RX 5700 | RX 7600 XT | RX 9070 |
| Arc | None listed | A750 | B580 | None listed |
| Video memory | 6 GB | 8 GB | 8 GB | 12 GB |
| Processor | i5-11400F or Ryzen 7 2700X | i7-11700K or Ryzen 7 5700X | i7-11700K or Ryzen 7 5700X | i7-12700K or Ryzen 7 7800X3D |

Steam shows only two of these. Its "recommended" line is the High column, so don't be put off if your card falls below it. The Medium column is what most people playing at 1080p should compare with.

## Other cards people ask about

These placings lean on compute figures from our [GPU database](/gpu/), which are a loose guide between different designs.

- **GTX 1650:** no. It has 4 GB of video memory and is slower than the GTX 1060.
- **GTX 1660 or 1660 Super:** a little faster than the GTX 1060 with the same 6 GB. Stay on Low, with a bit more breathing room.
- **RX 6600:** not named, but its 8 GB and its figure put it around the Medium tier. Aim for 1080p.
- **RTX 3060:** above the Medium cards and below the RTX 4060. 1080p at 60 on Medium is the sensible goal, and its 12 GB leaves room for better textures.
- **RTX 4060:** the official 1440p High card, with a warning below.

## Even the recommended card needs some help

PC Gamer [checked the 1440p claim](https://www.pcgamer.com/hardware/the-blood-of-dawnwalker-best-settings-to-tweak/) with an RTX 4060. In a demanding forest section on High, with DLSS on Balanced, it found you'd be lucky to average 50 fps. Going down to DLSS Performance added only about 6 fps.

What worked was lowering four settings:

| Setting | Changed to |
|---|---|
| Shadow Quality | Low |
| Light Quality | Medium |
| Foliage Quality | Medium |
| Detail Quality | Medium |

That brought the average to 62 fps. Shadows made the last bit of difference: with all four on Medium, it was 57.

You can use the same idea on a slower card. Forests are the heavy part of this game, so test your settings among trees and not in a quiet building. Start with shadows, then foliage. If you want more ideas, our guide to [getting more fps from a low-end PC](/blog/how-to-increase-fps-low-end-pc/) covers the Windows side.

## Laptops and Steam Deck

On a **16 GB laptop**, you have the RAM. A laptop RTX 4060 usually runs slower than the desktop card in the table, so plan for 1080p instead of 1440p.

The **Steam Deck** is out. Valve marks the game [Unsupported](https://store.steampowered.com/saleaction/ajaxgetdeckappcompatibilityreport?nAppID=3751260) for graphics performance, which fits a game that wants more than integrated graphics.

One bit of good news is storage. At 60 GB, this takes far less space than many big 2026 releases.

## Should you upgrade for it?

If your PC still has its original 2016 or 2017 parts, a graphics card alone won't meet the list. The processor falls short too, and a newer one normally means a new motherboard and RAM. At that point, price up the whole job before buying a single part.

If you have a Ryzen 7 2700X or better and a GTX 1060, the graphics card is the clear upgrade. Anything at the Medium line with 8 GB doubles the target from 30 to 60 fps. Moving to a Ryzen 7 5700X later may not need a new board, but check your motherboard maker's list first.

## FAQ

### Is my i5-9400F or i7-8700 enough?
Neither is named, and both are older than the listed i5-11400F. The i7-8700 has six cores and twelve threads like the 11400F, so it's the closer of the two. The i5-9400F has six threads in total. Try either one with a refund available.

### Has performance been patched since launch?
The studio keeps updating the game. Hotfix 1.2.1 in December brought changes to reduce out-of-memory crashes, for example. As of 27 December 2026, the Steam page still shows the minimum and recommended figures above.

## Sources

- [The Blood of Dawnwalker on Steam](https://store.steampowered.com/app/3751260/)
- [Rebel Wolves: an update on PC system requirements](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1835871199315719)
- [Rebel Wolves: Hotfix 1.2.1](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1851729137133245)
- [PC Gamer: the final system requirements](https://pcgamer.com/hardware/the-blood-of-dawnwalkers-final-system-requirements-include-upscaling-set-to-balanced-so-unsurprisingly-theyre-lower)
- [PC Gamer: best settings to tweak](https://www.pcgamer.com/hardware/the-blood-of-dawnwalker-best-settings-to-tweak/)
- [GameGPU: GTX 1060 and RX 580 test](https://en.gamegpu.com/news/igry/geforce-gtx-1060-i-radeon-rx-580-ne-spravlyayutsya-s-the-blood-of-dawnwalker-v-1080p-dazhe-s-fsr)
- [AMD GPUOpen: FSR 3 quality modes](https://gpuopen.com/fidelityfx-superresolution-3/)
