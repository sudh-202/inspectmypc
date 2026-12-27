---
title: "Can My PC Run 007 First Light? Every Tier, by Card"
description: "007 First Light starts at a GTX 1660 for 1080p at 30 fps and an RTX 3060 Ti for 60 fps. Find your card in one table, and see what path tracing really costs."
publishDate: "2027-01-02"
publishAt: "2027-01-02T13:30:00.000Z"
order: 72
category: "Gaming"
tools: ["/can-my-gpu-run/", "/gpu-detector/", "/gpu/", "/check-my-pc-specs/"]
keywords: ["can my pc run 007 first light", "007 first light system requirements", "007 first light pc specs", "007 first light path tracing requirements", "007 first light rtx 3060", "007 first light steam deck"]
searchNames: ["007 First Light", "First Light", "James Bond game", "007 game", "Bond First Light"]
games: ["007-first-light"]
related: ["can-my-pc-run-this-game", "gpu-tier-list-by-generation", "nvidia-gpu-names-explained"]
---
Yes, if you have a GTX 1660 or RX 5700, 16 GB of RAM and 80 GB free on an SSD. That gets you 1080p at 30 fps on Low. For 60 fps at 1080p, IO Interactive asks for an RTX 3060 Ti or RX 6700 XT. Path tracing is separate, and it starts at an RTX 5070.

## Find your card

IO Interactive published a target for each tier, which makes this an easy game to plan for. The first five rows come from the [spec sheet as reported by Game Informer](https://gameinformer.com/2026/05/08/007-first-light-here-are-the-full-pc-specs-and-requirements). The last three are the [path tracing tiers](https://beebom.com/007-first-light-adds-path-tracing-for-pc-players/), added in September.

| Graphics card | Video memory | What it's meant to do |
|---|---|---|
| GTX 1660 or RX 5700 | 6 GB | 1080p, 30 fps, Low |
| RTX 3060 Ti or RX 6700 XT | 8 GB | 1080p, 60 fps, Medium |
| RTX 4070 or RX 7800 XT | 12 GB | 1440p, 60 fps, High |
| RTX 4080 or RX 7900 XTX | 16 GB | 4K, 60 fps, High |
| RTX 5080 | 16 GB | 4K, 200+ fps, Ultra, with DLSS 4.5 |
| RTX 5070, path tracing | 12 GB | 1080p, 60 fps, Medium path tracing |
| RTX 5080, path tracing | 16 GB | 1440p, 60 fps, Medium path tracing |
| RTX 5090, path tracing | 32 GB | 4K, 200+ fps, High path tracing, with DLSS 4.5 |

The studio says DLSS was **not** used for the minimum, recommended and two 60 fps enthusiast tiers. That's rare now, and it's good news. Many games print a card that only reaches its target with upscaling. Here you still have upscaling in your pocket, so a card slightly below a row has a fair chance of reaching it.

## If your card sits between two rows

Most people's does. These placings use compute figures from our [GPU database](/gpu/), which are only a rough comparison between generations and brands.

- **GTX 1650:** below the first row. It has 4 GB of memory against a 6 GB minimum, and it's a slower chip than the GTX 1660. It can't use DLSS either. This is a no.
- **RX 6600:** between the first two rows, with the 8 GB the second one wants. Think 1080p with upscaling if you're after 60 fps.
- **RTX 3060:** also between the first two, but closer to the second. Its 12 GB is more memory than the RTX 3060 Ti has, while the chip is slower. Turn on DLSS Quality and lower a setting or two.
- **RTX 4060:** its figure is a touch under the RTX 3060 Ti's, with the same 8 GB. Treat it as a 1080p at 60 card.
- **RTX 5070:** beyond the 1440p row. Gizbot [measured one](https://www.gizbot.com/features/007-first-light-pc-performance-review-125859.html) at 88 fps on average at 1080p Ultra with no DLSS, paired with a very fast processor.

That Gizbot test has a second lesson. Dropping from Ultra to Low only raised the average from 88 to 105 fps. Lowering presets may not rescue a slow card, so upscaling is the first thing to try.

You can check your own card with the [007 First Light checker](/can-my-gpu-run/007-first-light/).

## Path tracing: read this before you spend

Path tracing makes light behave far more like it does in real life. It's the reason some players will look at a new graphics card, so be clear on what you'd get.

**It's for RTX 50 cards.** According to Beebom's report on the September update, only GeForce RTX 50 series cards can switch it on. An [RTX 4090](/gpu/geforce-rtx-4090/) has more raw compute than an RTX 5080 and still isn't on the list. Radeon and Arc cards aren't either.

**The 60 fps targets need help.** After launch, players complained about performance, and IO Interactive [answered with clearer settings](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1844751498223899). With DLSS on Auto, it says to expect around 60 fps on an RTX 5070 at 1080p and on an RTX 5080 at 1440p, varying by mission. To stay above 60 all the way through, it suggests adding 2X frame generation.

Put plainly, the cheapest listed path tracing card is a 1080p card once the feature is on. If you own a 1440p screen and an RTX 5070, choose between path tracing and your monitor's full resolution.

**The studio's own settings advice:**

1. Update the game and your graphics driver.
2. In **Options > Graphics**, restore the defaults.
3. Choose **Medium** path tracing on an RTX 5070 or 5080. High is for the RTX 5090.
4. Set 1080p on an RTX 5070, 1440p on an RTX 5080, or up to 4K on an RTX 5090.
5. Set DLSS Super Resolution to **Auto**, then add Multi Frame Generation if you want more.

## The processor line is easy to miss

Look past the graphics card and you'll see a big jump. The minimum processor is a Core i5-9500 or Ryzen 5 3500. Recommended is a Core i5-13500 or Ryzen 5 7600.

Those two are several generations newer, and both sit on newer motherboards. The same pair covers everything from 1080p Medium to 4K High, so the studio wants a modern processor for a steady 60 fps at any resolution.

If you have an RTX 3060 Ti next to a Ryzen 5 3600, don't rush to replace anything. You're above the minimum on both. Just know that if the frame rate won't rise when you lower the resolution, the processor is the likely reason. Our [bottleneck guide](/blog/cpu-gpu-bottleneck-explained/) shows how to confirm it.

Memory is simpler. 16 GB is enough for every tier apart from the two 200+ fps ones, which list 32 GB.

## Laptops, Steam Deck and Intel Arc

**Gaming laptop with 16 GB:** the RAM is fine. The cards in the table are desktop models, though, and a laptop RTX 4060 or 4070 is a different part with its own power limit. Look one row lower than the name suggests. Our guide to [laptop and desktop graphics cards](/blog/laptop-gpu-vs-desktop-gpu/) explains the gap.

**Steam Deck:** Valve marks the game [Unsupported](https://store.steampowered.com/saleaction/ajaxgetdeckappcompatibilityreport?nAppID=3768760), and the reason given is graphics performance. It isn't an anti-cheat problem that a patch could switch off, so don't buy it for a Deck.

**Intel Arc:** the [Steam page](https://store.steampowered.com/app/3768760/) says "Intel discrete GPU equivalent" and names no model. With no official card to compare, test it inside the refund window.

## If you want to upgrade

For 1080p at 60, something at RTX 3060 Ti level with at least 8 GB does the job. For 1440p, the table's step is an RTX 4070 or RX 7800 XT, both with 12 GB or more. We wouldn't buy an 8 GB card for 1440p in this game, since the studio lists 12 GB there.

If you own an older GTX card and 60 fps is the goal, check the processor before you order. A new card in an old PC solves half of this list.

## FAQ

### Can I play 007 First Light on a hard drive?
Not officially. Every tier asks for an SSD with 80 GB free.

### Does it need Windows 11?
No. Both 64-bit Windows 10 and Windows 11 are listed for every tier.

### Is it as light as the Hitman games?
No. IO Interactive made both, but Hitman World of Assassination lists a GTX 660 as its minimum on [Steam](https://store.steampowered.com/app/1659040/), which is far older than a GTX 1660. A PC that runs Hitman well can still fall short here.

## Sources

- [Game Informer: 007 First Light PC specs](https://gameinformer.com/2026/05/08/007-first-light-here-are-the-full-pc-specs-and-requirements)
- [Beebom: 007 First Light path tracing requirements](https://beebom.com/007-first-light-adds-path-tracing-for-pc-players/)
- [IO Interactive: Game Update 1.2.2 and path tracing settings](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1844751498223899)
- [007 First Light on Steam](https://store.steampowered.com/app/3768760/)
- [Gizbot: 007 First Light PC performance review](https://www.gizbot.com/features/007-first-light-pc-performance-review-125859.html)
- [Hitman World of Assassination on Steam](https://store.steampowered.com/app/1659040/)
