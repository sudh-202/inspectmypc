---
title: "Can My PC Run Gears of War: E-Day? Check Ray Tracing"
description: "Gears of War: E-Day won't accept a graphics card without ray tracing hardware, so even a GTX 1080 Ti is out. Find your card on the yes and no list here."
publishDate: "2027-01-05"
publishAt: "2027-01-05T13:30:00.000Z"
order: 81
category: "Gaming"
tools: ["/can-my-gpu-run/", "/gpu-detector/", "/gpu/", "/check-my-pc-specs/"]
keywords: ["can my pc run gears of war e-day", "gears of war e-day system requirements", "gears of war e-day ray tracing required", "gears of war e-day gtx 1080", "gears of war e-day intel arc", "gears of war e-day steam deck"]
searchNames: ["Gears of War E-Day", "Gears of War: E-Day", "Gears E-Day", "Gears 6", "GOW E-Day"]
games: ["gears-of-war-e-day"]
related: ["nvidia-gpu-names-explained", "gpu-tier-list-by-generation", "can-my-pc-run-this-game"]
---
Look at your graphics card's name first. If it's a GeForce GTX, the answer is no, however fast it is. Gears of War: E-Day requires a card with ray tracing hardware, and the official list starts at an RTX 2060, RTX 5050 or RX 6600. You also need 12 GB of RAM and 115 GB on an SSD.

## Does my card have ray tracing hardware?

This is a yes or no question, and the name usually settles it.

| Your card | Ray tracing hardware | E-Day |
|---|---|---|
| GeForce GTX 900, 10 or 16 series | No | Not supported |
| GeForce RTX 20 series and newer | Yes | Yes, from the RTX 2060 up |
| Radeon RX 400, 500, Vega | No | Not supported |
| Radeon RX 5000 (5500 XT, 5600 XT, 5700) | No | Not supported |
| Radeon RX 6000 and newer | Yes | Yes, from the RX 6600 up |
| Intel Arc A and B series | Yes | Not on the current list, see below |

Two names cause trouble. The **GTX 1660 Super** is from 2019, newer than the first RTX cards, and still has no ray tracing hardware. The **RX 5700 XT** sounds like a step above an RX 6600, but it belongs to the generation before AMD added the feature.

Speed doesn't help. A [GTX 1080 Ti](/gpu/geforce-gtx-1080-ti/) has a higher compute figure in our database than the [RX 6600](/gpu/radeon-rx-6600/) and much more memory than an RTX 2060. It's still out. The [Steam page](https://store.steampowered.com/app/3010850/) says a ray tracing GPU is required, and the studio's [launch spec sheet](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1844115010492663) adds that cards without the hardware aren't supported.

If you don't know what you have, the [GPU detector](/gpu-detector/) shows the name in your browser. The [E-Day checker](/can-my-gpu-run/gears-of-war-e-day/) then compares it with the official cards.

## You passed. How well will it run?

The Coalition aimed all three tiers at 60 fps, which is higher than many games set their minimum. This is its [own final list](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1844115010492663), corrected by the studio on 28 September.

| | Minimum | Recommended | Ultra |
|---|---|---|---|
| Target | 1080p, 60 fps, Medium | 1440p, 60+ fps, High | 4K, 60+ fps, Ultra |
| GeForce | RTX 2060 or RTX 5050 | RTX 3060 Ti or RTX 5060 | RTX 5070 Ti |
| Radeon | RX 6600 or RX 9060 | RX 6700 XT or RX 9060 XT | RX 9070 XT |
| Video memory | 6 GB | 8 GB | 12 GB |
| Processor | Ryzen 5 2600X, i5-10400 or i7-6850K | Ryzen 5 5600 or i5-11600K | Ryzen 7 7800X3D or i7-14700K |
| RAM | 12 GB | 16 GB | 16 GB |

The sheet prints DLSS, FSR, TSR and XeSS next to every target, so read these as 60 fps **with** upscaling on. It doesn't say which quality mode. If you prefer a native picture, aim a tier higher than the table suggests.

Some articles still show an RX 7900 XT in the Ultra column. The corrected sheet has the RX 9070 XT.

Using compute figures from our [GPU database](/gpu/) as a rough guide:

- **[RTX 3050 8GB](/gpu/geforce-rtx-3050/):** has the hardware and the memory, and its figure is above the RTX 2060's. It isn't named, and figures flatter newer generations, so expect about minimum-level results at best.
- **RX 6600:** named as minimum. 1080p, Medium, 60 fps.
- **RTX 3060:** comfortably above minimum, below the RTX 3060 Ti. A good 1080p card here, with 12 GB.
- **RTX 4060:** close to the recommended line, with its 8 GB. Try 1440p with DLSS on, or 1080p on High. The built-in benchmark will tell you which feels better.
- **RX 6500 XT and RX 6400:** these do have ray tracing hardware, but they're well below the RX 6600. We wouldn't buy the game for them.

A GTX 1650 laptop or desktop is a no, for the reason at the top of this page.

## Intel Arc is unclear

Arc cards have ray tracing hardware, so you'd expect a simple yes. The official word has moved around instead.

In June, PC Gamer [printed a list](https://pcgamer.com/hardware/gears-of-war-e-day-system-requirements-are-here-and-it-might-be-bad-news-for-gtx-10-series-cards-and-well-storage-in-general/) with the Arc A580 as minimum and the Arc B580 as recommended. The launch sheet and today's Steam page name no Arc card at all, although Intel's XeSS upscaling is supported. In between, the August beta did run on Arc. The [known issues page](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1840310314340201) said shaders were rebuilt at every launch, making for long starts, and that the A580 and B580 could be much slower with Resizable BAR turned off.

We found no official explanation for the change. If you have an Arc card, turn on Resizable BAR, update the driver, and use a refund window or one month of Game Pass to test before you commit.

## Steam Deck: the store page and Valve disagree

The game's own description on Steam says it's optimized for handhelds, and names the Steam Deck. Valve's [compatibility report](https://store.steampowered.com/saleaction/ajaxgetdeckappcompatibilityreport?nAppID=3010850) says **Unsupported**, giving graphics performance as the reason.

We'd trust Valve's rating when money is involved. It may change after a patch, so look at the badge on the store page on the day you buy.

## Before you install

- **Update your graphics driver.** During the beta, the game refused to start on older NVIDIA drivers. This is the first thing to try if it won't open.
- **Update Windows.** The minimum is a specific late build of Windows 10 22H2 (19045.7291), and the recommended tier asks for Windows 11 25H2. Press **Windows + R** and type `winver` to see yours.
- **Use the SSD.** The studio said hard drives [weren't supported in the beta](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1840944183774867) and could cause missing assets and crashes. The final list requires an SSD too.
- **Clear 115 GB.** Older articles say 130 GB. The final figure is 115.
- **On a 16 GB laptop,** RAM is fine for every tier. Make sure the game runs on the dedicated graphics chip, not the one inside the processor.

## If your card is a no

There's no setting or upscaler that gets around missing hardware. You have three ways to play:

1. **Replace the card.** The RTX 5050, RTX 2060 and RX 6600 are the official entry points. A step up to an RTX 5060 or RX 9060 XT buys the 1440p tier, and lasts longer if more games drop older cards. Check your power supply before ordering.
2. **Stream it.** The studio lists [cloud play](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1845383656381827) through Game Pass Ultimate and GeForce NOW, which needs a good connection instead of a good graphics card.
3. **Play it on an Xbox Series X or Series S.** It's on both, and it's part of Game Pass Ultimate.

If you only want some Gears on an old GTX card, [Gears 5](/can-my-gpu-run/gears-5/) is a different story. It lists a GTX 760 as its Windows 10 minimum.

## FAQ

### Can I turn ray tracing off to run it on a GTX card?
No. The requirement covers the whole game, not one graphics option. The studio says cards without the hardware aren't supported, with no exception for lower settings.

### Is 12 GB of RAM really enough?
It's the official minimum, for 1080p on Medium. If you have two 8 GB sticks you're already at the recommended 16 GB. With only 8 GB, add memory before you buy the game.

## Sources

- [Gears of War: E-Day on Steam](https://store.steampowered.com/app/3010850/)
- [The Coalition: final PC specifications](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1844115010492663)
- [PC Gamer: the June requirements](https://pcgamer.com/hardware/gears-of-war-e-day-system-requirements-are-here-and-it-might-be-bad-news-for-gtx-10-series-cards-and-well-storage-in-general/)
- [The Coalition: beta known issues](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1840310314340201)
- [The Coalition: beta weekend 2 updates](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1840944183774867)
- [The Coalition: Early Access and cloud play](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1845383656381827)
- [Gears 5 on Steam](https://store.steampowered.com/app/1097840/)
