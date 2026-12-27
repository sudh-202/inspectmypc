---
title: "Can My PC Run Forza Horizon 6? Why a GTX 1080 May Not"
description: "Forza Horizon 6 lists a GTX 1650 as its minimum, yet a faster GTX 1080 isn't supported. See which cards are cut off and what Horizon 5 players should check."
publishDate: "2027-01-04"
publishAt: "2027-01-04T13:30:00.000Z"
order: 78
category: "Gaming"
tools: ["/can-my-gpu-run/", "/gpu-detector/", "/check-my-pc-specs/", "/ram-checker/"]
keywords: ["can my pc run forza horizon 6", "forza horizon 6 system requirements", "forza horizon 6 gtx 1080", "forza horizon 6 gtx 1650", "forza horizon 6 steam deck", "forza horizon 6 vs forza horizon 5 requirements"]
searchNames: ["Forza Horizon 6", "FH6", "Forza 6", "Horizon 6"]
games: ["forza-horizon-6"]
related: ["is-gtx-1650-still-good-for-gaming", "gpu-tier-list-by-generation", "switch-2-vs-steam-deck"]
---
Forza Horizon 6 is easy on graphics cards, as long as yours isn't too old. A GTX 1650 with 16 GB of RAM is enough for 1080p at 60 fps on Low. A GTX 1070 or GTX 1080 is faster than that and still below the minimum, because the studio only supports newer designs. You'll also want 167 GB free on an SSD.

## Old but fast doesn't count

Days after launch, the Forza team [explained the cut-off](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1833334318572053). It goes by the design inside the chip and not by speed.

| Card family | Examples | Official position |
|---|---|---|
| NVIDIA Turing and newer | GTX 1650, GTX 1660, every RTX card | Supported |
| NVIDIA Pascal and older | GTX 970, 1050 Ti, 1060, 1070, 1080 | Not guaranteed to work |
| AMD RX 6500 XT and similar or better | RX 6600, RX 6700 XT, RX 7600 | Supported |
| AMD Polaris, Vega and older | RX 470, RX 570, RX 580, Vega 56 | Will not work |
| Intel Arc | A380 and up | Supported |

Note the different wording. For GTX 10 cards, the studio says the game may be unstable or slow, and that NVIDIA no longer gives those cards the driver support it did. Some owners may get it running. For an RX 580, it says the game won't work at all.

This is why comparing speed figures can mislead you here. In our [GPU database](/gpu/), a [GTX 1080](/gpu/geforce-gtx-1080/) has about three times the compute figure of a [GTX 1650](/gpu/geforce-gtx-1650/). The slower card is the supported one.

If you have a GTX 10 card and want to try anyway, buy it on Steam, play for under two hours, and ask for a refund if it crashes.

## If Forza Horizon 5 runs well for you

Many people will assume the new game is a small step up. For some PCs it's a hard stop.

| | Forza Horizon 5 | Forza Horizon 6 |
|---|---|---|
| Minimum card | GTX 970, RX 470 or Arc A380 | GTX 1650, RX 6500 XT or Arc A380 |
| Recommended card | GTX 1070, RX 590 or Arc A750 | RTX 3060 Ti, RX 6700 XT or Arc A580 |
| Minimum RAM | 8 GB | 16 GB |
| Minimum processor | i5-4460 or Ryzen 3 1200 | i5-8400 or Ryzen 5 1600 |
| Storage | 110 GB | 167 GB, SSD required |

Read the second row again. Horizon 5's **recommended** GeForce and Radeon cards, the GTX 1070 and RX 590, are both outside Horizon 6's supported families. Someone with a PC built exactly to the older game's advice needs a new graphics card for this one.

RAM is the other jump. An 8 GB PC met Horizon 5's minimum and doesn't meet this one. The [RAM checker](/ram-checker/) gives you a first look, and Task Manager shows the exact amount.

## Which preset should you pick?

The [official spec sheet](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1827626365768402) ties each preset to a card and a target.

| Preset | Target | Cards | Processor | RAM |
|---|---|---|---|---|
| Low | 1080p, 60 fps | GTX 1650, RX 6500 XT, Arc A380 | i5-8400 or Ryzen 5 1600 | 16 GB |
| High | 1440p, 60+ fps | RTX 3060 Ti, RX 6700 XT, Arc A580 | i5-12400F or Ryzen 5 5600X | 16 GB |
| Extreme | 4K, 60+ fps | RTX 4070 Ti, RX 7900 XT | i7-12700K or Ryzen 7 7700X | 24 GB |
| Extreme with ray tracing | 4K upscaled, 60+ fps | RTX 5070 Ti, RX 9070 XT | i7-12700K or Ryzen 7 7700X | 32 GB |

There's a wide gap between the first two rows, and most gaming PCs live in it. As a rough placing from our compute figures:

- **GTX 1650:** 1080p on Low, as listed. Don't expect to go much higher with 4 GB of video memory.
- **GTX 1660 Super:** 1080p with some settings raised.
- **RX 6600 or RTX 3060:** 1080p on High is a fair starting point. Use upscaling for 1440p.
- **RTX 4060:** near the RTX 3060 Ti, so start with 1440p on High.

You don't need to guess for long. The game has a built-in benchmark, and it shows how much video memory your settings use. Settings also change without a restart, so you can find your level in ten minutes. The [Horizon 6 checker](/can-my-gpu-run/forza-horizon-6/) will tell you which side of the two Steam lines your card is on.

## The processor works harder than you'd think

PC Gamer [tested the game before launch](https://www.pcgamer.com/hardware/forza-horizon-6-pc-performance-analysis-heavy-on-your-cpu-with-uninspiring-ray-tracing-but-at-least-it-all-runs-very-nicely/) and found the official claims mostly accurate. A Ryzen 5 5600X with an RTX 3060 Ti matched the 1440p High target. It also saw that processor running mostly in the 70 to 80% range, which is high for a game.

That matters if you're upgrading an older PC. Put a fast new card next to a first-generation Ryzen, and the processor may hold it back in busy city races. Our [bottleneck guide](/blog/cpu-gpu-bottleneck-explained/) explains how to spot that.

A newer mid-range PC has it easy. In the same test, an RTX 5060 with a Core Ultra 5 245K stayed well over 60 fps at 1440p with High settings, ray tracing and DLSS Quality.

## Is ray tracing worth it here?

You can skip it with a clear conscience. It's optional, it adds reflections and more natural indirect light, and GTX 16 cards can't use it because they lack the hardware. PC Gamer called the results uninspiring for the cost.

If you have an RTX card with frames to spare, try it with the benchmark on and off. If you're choosing between ray tracing and a steady 60 fps in a racing game, take the frame rate.

## Steam Deck, laptops and storage

**Steam Deck:** this is one of the good ones. Valve rates it [Verified](https://store.steampowered.com/saleaction/ajaxgetdeckappcompatibilityreport?nAppID=2483190), so the default settings, controls and text all pass. The studio supports the Deck but says other Linux systems aren't supported. Space is the bigger worry, since 167 GB would fill most of a 256 GB model.

**A 16 GB gaming laptop:** you meet the RAM line for Low and High. Even a GTX 1650 laptop is in a supported family, though the laptop chip is a different part from the desktop card on the list.

**Any PC:** the 167 GB is on Steam today. The studio quoted 160 GB before release, so leave room for growth. Only the Extreme tiers ask for an NVMe drive. A normal SATA SSD is fine for the rest.

## What to upgrade

With a GTX 10 or RX 500 card, the graphics card comes first, since that's a compatibility problem and not a speed one. Any RTX card or an RX 6600 fixes it. With 8 GB of RAM, a second stick comes next. If you already have both sorted, a larger SSD will do more for you than another step in graphics.

## FAQ

### Do I need an Xbox account on Steam?
Yes. The Steam page lists an Xbox account as required, and it can be linked to your Steam account.

### Is a GTX 1630 enough because it's Turing?
It's in a supported family, but it's clearly slower than the GTX 1650 that the minimum names. The 1080p at 60 target isn't meant for it.

## Sources

- [Forza Horizon 6 on Steam](https://store.steampowered.com/app/2483190/)
- [Forza Horizon 5 on Steam](https://store.steampowered.com/app/1551360/)
- [Forza team: supported graphics cards after launch](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1833334318572053)
- [Forza team: PC features and spec sheet](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1827626365768402)
- [Forza team: preload sizes and Steam Deck](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1832065502824777)
- [PC Gamer: Forza Horizon 6 PC performance analysis](https://www.pcgamer.com/hardware/forza-horizon-6-pc-performance-analysis-heavy-on-your-cpu-with-uninspiring-ray-tracing-but-at-least-it-all-runs-very-nicely/)
