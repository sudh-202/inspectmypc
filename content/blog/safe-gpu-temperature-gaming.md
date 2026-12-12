---
title: "What's a Safe GPU Temperature While Gaming?"
description: "What's a safe GPU temperature while gaming? There's no single number. See NVIDIA's published maximums, AMD's junction reading and what to do if yours runs hot."
publishDate: "2026-12-18"
publishAt: "2026-12-18T05:30:00.000Z"
order: 28
category: "Troubleshooting"
tools: ["/check-my-pc-performance/", "/gpu-detector/", "/gpu/", "/gpu-stress-test/"]
keywords: ["safe gpu temperature while gaming", "is 85c too hot for gpu", "normal gpu temp", "gpu hotspot temperature", "gpu junction temperature amd"]
related: ["how-to-check-thermal-throttling", "laptop-overheating-loud-fan", "how-to-check-gpu-windows-11"]
---
There isn't one safe number for every graphics card, but the maker of yours usually publishes the limit. NVIDIA lists a maximum GPU temperature of 90°C for the RTX 4070 family and the RTX 5090, and 88°C for the RTX 5080. So a card sitting in the 70s or 80s under load is inside what NVIDIA allows. The reading to worry about is one that stays close to your card's own limit, or that comes with slowdowns and crashes.

A lot of the worry about GPU temperatures comes from a second number, the hotspot or junction reading, which runs well above the one you're used to. This guide explains the difference and shows what each company has actually published. Where nobody has published a figure, I'll say so and I won't make one up.

## What the vendors actually publish

Here's what the vendor pages I could open say.

| Card or family | Published maximum | Where it comes from |
|---|---|---|
| GeForce RTX 4070, 4070 SUPER, 4070 Ti, 4070 Ti SUPER | 90°C | [NVIDIA's RTX 4070 family page](https://www.nvidia.com/en-us/geforce/graphics-cards/40-series/rtx-4070-family/), "Maximum GPU Temperature (in C)" |
| GeForce RTX 5080 | 88°C | [NVIDIA's RTX 5080 page](https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5080/) |
| GeForce RTX 5090 | 90°C | [NVIDIA's RTX 5090 page](https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5090/) |
| Radeon RX 5700 series | Up to 110°C junction in typical gaming | AMD's 2019 statement, quoted by [PCGamesN](https://www.pcgamesn.com/amd/amd-rx-5700-gpu-110c) |
| Intel Arc B580 | None listed | [Intel's specifications page](https://www.intel.com/content/www/us/en/products/sku/241598/intel-arc-b580-graphics/specifications.html) lists power, not temperature |

Two things stand out. The limits differ by card, even inside one brand. And Intel's page for the Arc B580 doesn't list a temperature limit at all. If you own an Intel card, check Intel's documentation for your specific model, because I couldn't find a published figure.

I also tried to open AMD's current Radeon spec pages and couldn't load them, so I have no AMD figure for newer cards. The RX 5700 statement is the one AMD number I can point to. Don't assume it carries over to a different card. Look at your card's own page on AMD's site.

## Core temperature vs hotspot (junction)

Your card has more than one temperature, and they aren't supposed to match.

The **core** reading is the one most overlays show. The **hotspot**, which AMD calls the **junction** temperature, is the hottest single point found anywhere on the chip. It's usually higher than the core reading, sometimes by a wide margin.

AMD explained how this works when it launched the RX 5700 series. Instead of one cautious throttling temperature for the whole chip, the card uses a network of sensors across the die to find the hottest spot, and it keeps raising clock speeds until any one of those sensors reaches the 110°C junction limit. AMD's Mithun Chandrasekhar wrote in August 2019 that running at up to 110°C junction temperature during typical gaming is expected and within spec.

So a junction reading in the 90s or 100s on a Radeon doesn't by itself mean something's broken. It means the card is working close to the point it was designed to work at. The same statement was made for the RX 5700 specifically, so check your own card's documentation before leaning on it.

NVIDIA's spec pages list a single "Maximum GPU Temperature" and don't say which sensor it refers to. So if you see two readings in a monitoring tool, compare the main GPU temperature with NVIDIA's figure, and treat the hotspot as the extra number that runs higher.

## Is 85°C too hot for a GPU?

Compare it with the published limit for your card.

On an RTX 4070 family card with a 90°C limit, 85°C is inside spec. On an RTX 5080 with an 88°C limit, 85°C is three degrees from the maximum, which is closer than you'd want to sit for long. On an Arc B580 or any card with no listed limit, the reading alone can't tell you.

What matters more is what the card does at that temperature. These are the signs of a problem:

- Clock speeds dropping partway through a long session, so the game gets slower the longer you play
- Fans running at full speed all the time
- Crashes, black screens or driver resets while the card is under load
- A reading that's noticeably higher than the same game gave you when the card was new

The last one is the most useful. Your own baseline beats any rule of thumb. Note the temperature in a game you play often, and check again in a few months.

## How to see your GPU temperature

A web page can't read your temperature. Browsers don't expose it, so no browser-based tool can show it, including ours. You need software on the PC.

The [NVIDIA app](https://nvidia.com/en-us/geforce/news/nvidia-app-download-and-features) has a customizable statistics overlay that shows hardware stats during gameplay, and you pick which readouts appear. AMD's Radeon software has a similar performance metrics overlay. A third-party monitor such as HWiNFO works across brands.

Then find out what you own. Our [GPU detector](/gpu-detector/) reports the card your browser sees, and our [GPU database](/gpu/) gives its published specs. The database doesn't list maximum temperatures, so take the model name to the maker's spec page for that figure. If you're not sure how to confirm the exact model, [how to check your GPU on Windows 11](/blog/how-to-check-gpu-windows-11/) covers it.

## What to do if your card runs hot

None of this needs tools beyond a screwdriver and a can of air.

1. **Clean it.** Dust on the heatsink and fans is the most common reason a card runs hotter than it used to.
2. **Check the case airflow.** The case needs fans bringing cool air in and moving hot air out, and the filters and cables shouldn't be blocking them.
3. **Cap the frame rate.** A game rendering far above your screen's refresh rate is just making heat. A frame cap cuts the load without touching your graphics settings.
4. **Turn down the settings that cost the most.** Ray tracing and the highest texture and shadow presets are the usual culprits.
5. **Reproduce it under a controlled load.** The [GPU stress test](/gpu-stress-test/) puts the card under sustained work, and you can watch your overlay while it runs. For a quick benchmark that checks whether performance holds steady, use the [PC performance test](/check-my-pc-performance/).

If the card keeps hitting its limit after a clean and some airflow changes, it may be a fan failing or a heatsink that needs attention, and that's a job for the manufacturer or a repair shop. Our guide on [checking thermal throttling](/blog/how-to-check-thermal-throttling/) shows how to confirm that the slowdowns are heat.

## Laptops

I couldn't find a published maximum temperature for NVIDIA's laptop GPUs comparable to the desktop figures above. NVIDIA's laptop pages list core counts, memory and power, but no temperature limit. For a laptop, the manufacturer's support pages are the better place to look, and the laptop's fans and chassis matter as much as the chip. If yours is loud and hot, [laptop overheating and a loud fan](/blog/laptop-overheating-loud-fan/) is a good next read.

## FAQ

### What is a safe GPU temperature while gaming?
It depends on the card, and the maker publishes the limit. NVIDIA lists 90°C for the RTX 4070 family and the RTX 5090, and 88°C for the RTX 5080. A card running below its published maximum is operating inside spec.

### Is 85°C too hot for a GPU?
Not on a card with a 90°C limit, like the RTX 4070 family. On an RTX 5080, whose limit is 88°C, it's three degrees below the maximum. Look at your card's published limit and at whether the clocks are dropping.

### What is GPU hotspot or junction temperature?
It's the hottest point found by the sensors spread across the chip, so it always reads higher than the core temperature. AMD calls it the junction temperature and said in 2019 that up to 110°C during typical gaming is within spec on RX 5700 cards.

### Can a GPU temperature damage the card?
I haven't found a published figure that marks where damage begins. The published maximums are the makers' own operating limits, and staying well under them is the cautious choice.

### How can I check my GPU temperature?
Use software on the PC, such as the overlay in the NVIDIA app, AMD's Radeon software or a monitor like HWiNFO. A website can't read your temperature, because browsers don't expose it.

## Sources

- [GeForce RTX 4070 family (NVIDIA)](https://www.nvidia.com/en-us/geforce/graphics-cards/40-series/rtx-4070-family/)
- [GeForce RTX 5080 (NVIDIA)](https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5080/)
- [GeForce RTX 5090 (NVIDIA)](https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5090/)
- [NVIDIA app download and features (NVIDIA)](https://nvidia.com/en-us/geforce/news/nvidia-app-download-and-features)
- [Intel Arc B580 Graphics specifications (Intel)](https://www.intel.com/content/www/us/en/products/sku/241598/intel-arc-b580-graphics/specifications.html)
- [AMD says 110C is within spec on RX 5700 (PCGamesN)](https://www.pcgamesn.com/amd/amd-rx-5700-gpu-110c)
