---
title: "Is the GTX 1650 Still Good for Gaming? A Spec-Based Look"
description: "Is the GTX 1650 good for gaming in 2026? A spec check against Steam minimums: 4 GB VRAM, no ray tracing, which games fit, and how it compares with an RTX 3050."
publishDate: "2026-12-28"
publishAt: "2026-12-28T05:30:00.000Z"
order: 58
category: "Gaming"
tools: ["/gpu/", "/can-my-gpu-run/", "/gpu-detector/"]
keywords: ["is gtx 1650 good for gaming", "gtx 1650 2026", "gtx 1650 vs rtx 3050", "games that run on gtx 1650", "gtx 1650 4gb vram enough"]
related: ["is-8gb-vram-enough", "gpu-tier-list-by-generation", "xbox-series-s-pc-equivalent"]
---
The GTX 1650 still meets the minimum for a good number of games, and it falls short of many newer ones. The reasons are on its spec sheet: 4 GB of video memory and no ray tracing hardware. It's a fine card for esports and older releases. For recent big-budget games it's below the line.

It's also still common. In Valve's November 2026 [Steam Hardware Survey](https://store.steampowered.com/hwsurvey/Steam-Hardware-Software-Survey-Welcome-to-Steam), the GTX 1650 sits ninth in the video card list at 2.29% of surveyed PCs, ahead of the GTX 1060 and GTX 1660 SUPER. This guide checks it against what publishers print on Steam. There are no frame rates, because we haven't benchmarked the card and won't invent numbers.

## What the card is

The GTX 1650 launched in April 2019 on NVIDIA's Turing design. NVIDIA's [comparison table](https://www.nvidia.com/en-us/geforce/graphics-cards/compare/) lists it with 896 CUDA cores, a 75 W power rating and 4 GB of memory. It also lists dashes for ray tracing and DLSS, meaning the card has neither.

Two versions of the plain card exist. NVIDIA lists a GDDR5 one with a 1665 MHz boost clock and a GDDR6 one with a 1590 MHz boost clock, both at 4 GB. The 1650 SUPER is a separate card with 1280 cores, 4 GB of GDDR6 and a 100 W rating. A browser can't tell these apart, so check the box or the maker's spec sheet. Our [GPU database page](/gpu/geforce-gtx-1650/) holds the GDDR5 figures.

## GTX 1650 vs RTX 3050

People often ask about the RTX 3050 next, so here are both from our GPU data.

| Spec | GTX 1650 | RTX 3050 (8 GB) |
|---|---|---|
| Launch | April 2019 | January 2022 |
| Memory | 4 GB GDDR5 | 8 GB GDDR6 |
| Memory bandwidth | 128.1 GB/s | 224 GB/s |
| Peak FP32 | 2.98 TFLOPS | 9.10 TFLOPS |
| Board power | 75 W | 130 W |
| Ray tracing and DLSS | Neither (NVIDIA) | RT cores, DLSS Super Resolution |

The 3050 has more than three times the FP32 figure, but treat that as a ceiling. NVIDIA's own [Ampere whitepaper](https://www.nvidia.com/content/PDF/nvidia-ampere-ga-102-gpu-architecture-whitepaper-v2.pdf) says the design doubled peak FP32 per multiprocessor, and that gains vary by workload. Our [teraflops guide](/blog/teraflops-explained-consoles/) explains why. Memory is the clearer gap: twice the capacity and 75% more bandwidth.

A 6 GB RTX 3050 also exists, so check which one you're comparing. Use the [GPU compare tool](/compare/) to set any two cards side by side. See the [RTX 3050 page](/gpu/geforce-rtx-3050/) for its full figures.

## What publishers' minimums say

Our [Can my GPU run it?](/can-my-gpu-run/) tool holds the Steam requirements for 27 popular games, read from the store pages on December 5, 2026. We re-checked the ones below on December 6.

| Game | Publisher's minimum GPU line | Against the GTX 1650 |
|---|---|---|
| Tom Clancy's Rainbow Six Siege | GTX 1650 4GB, RX 5500 XT 4GB or Arc A380 6GB | Names the 1650 itself |
| Helldivers 2 | GTX 1050 Ti or RX 470 | A 4 GB card with a lower FP32 figure (2.14 TFLOPS) |
| Grand Theft Auto V Enhanced | GTX 1630 or RX 6400, 4 GB VRAM | Same 4 GB, and the 1630 has a lower FP32 figure |
| Hogwarts Legacy | GTX 960 4GB or RX 470 4GB | Older card; publisher's target is 720p, 30 fps, Low |
| Baldur's Gate 3 | GTX 970, RX 480 or Arc A380, 4GB+ VRAM | Meets the 4 GB line, but the GTX 970 has more raw FP32 and bandwidth |
| Monster Hunter Wilds | GTX 1660 with 6 GB VRAM | Asks for 6 GB; target is 1080p upscaled from 720p, 30 fps, Lowest |
| The Witcher 3: Wild Hunt Remastered | GTX 1660, VRAM 6 GB | Asks for 6 GB |
| Cyberpunk 2077 | GTX 1060 6GB, RX 580 8GB or Arc A380 | Asks for a 6 GB class card |
| DOOM: The Dark Ages | Ray-tracing GPU with 8 GB dedicated VRAM | The 1650 has no ray tracing |
| Indiana Jones and the Great Circle | RTX 2060 SUPER 8 GB, RX 6600 8 GB or Arc A580 | Hardware ray tracing required |

The pattern is clear. Games that name 4 GB cards are within reach. Games that ask for 6 GB, 8 GB or hardware ray tracing are not.

Our GPU page for the card runs this comparison on all the games that name an NVIDIA card. It finds 10 of 24 minimum specs met and none of the recommended ones. The method is rough. It compares raw FP32 and memory against the lowest NVIDIA card each game names, so it's a screen and not a benchmark. It's also why Baldur's Gate 3 comes up short even though 4 GB satisfies its memory line.

## The 4 GB question

The 4 GB figure is the main limit. Monster Hunter Wilds and The Witcher 3 Remastered both state 6 GB of VRAM in their minimums, and Baldur's Gate 3 recommends 8 GB or more. Our guide on [whether 8 GB of VRAM is enough](/blog/is-8gb-vram-enough/) covers the newer games that now treat 8 GB as the entry point.

NVIDIA's [VRAM explainer](https://www.nvidia.com/en-us/geforce/news/rtx-40-series-vram-video-memory-explained/) describes what happens when a card runs short: some games purge memory and you feel a hitch, others load new assets more slowly. The usual first fix is to lower texture-related settings in the game and see if the stutter goes away.

## No ray tracing, no DLSS

The dashes in NVIDIA's table matter more every year. DOOM: The Dark Ages and Indiana Jones and the Great Circle both require ray-tracing hardware, so a 1650 can't run them as shipped. DLSS is out too. NVIDIA's [DLSS page](https://www.nvidia.com/en-us/geforce/technologies/dlss/) lists only GeForce RTX series.

AMD's FSR is different. AMD's FSR 3 page says it works across a wide range of products, including AMD and select competitors, so games that offer it may still give a 1650 an upscaling option. Check the game's menu, because support varies by title.

### Pros of the GTX 1650

- Meets the minimum for older and lighter games on Steam, including Rainbow Six Siege, which names it
- 75 W rating, so it's undemanding on the power supply
- Still widely used, so games and drivers remain aimed at it
- Fine for esports and backlog games

### Cons of the GTX 1650

- 4 GB of VRAM is below the minimum in several newer games
- No ray tracing hardware, which a few new releases require
- No DLSS
- Meets none of the recommended specs on our list

## Keep it, upgrade or buy used?

**Keep it** if you play esports titles, older games or anything on the "met" list in the table. Nothing there says you must replace it.

**Upgrade** if the games you want name 6 GB or more, or require ray tracing. The newest requirement pages already treat 8 GB as the floor for some titles, and our [GPU tier list](/blog/gpu-tier-list-by-generation/) shows what sits above the 1650.

**Buying one used?** Check which version it is, because the GDDR5, GDDR6 and SUPER cards differ. Don't pay for a card that doesn't meet the minimum of the games you care about.

Start with the [GPU detector](/gpu-detector/) to see which card your browser reports. Then open the card's [GPU page](/gpu/) and read the list of games it meets, and look up the ones you're planning to buy in Can my GPU run it?.

## FAQ

### Is the GTX 1650 good for gaming in 2026?
It's good for esports and older games, and below the minimum for many recent ones. Rainbow Six Siege names it as a minimum card. Monster Hunter Wilds and The Witcher 3 Remastered ask for a 6 GB class card, and DOOM: The Dark Ages needs ray tracing.

### Is 4GB of VRAM enough for the GTX 1650?
For older and lighter games, yes. Several newer games state 6 GB or more in their minimum requirements. When a card runs out of VRAM, NVIDIA says some games hitch while memory reloads and others load assets more slowly.

### Can the GTX 1650 run ray tracing?
No. NVIDIA's comparison table lists no ray tracing for the 1650 and the 1650 SUPER. Games that require ray-tracing hardware, such as DOOM: The Dark Ages and Indiana Jones and the Great Circle, can't run on it.

### GTX 1650 vs RTX 3050: which is better?
The RTX 3050 has twice the memory, more bandwidth, ray tracing cores and DLSS support. Its higher FP32 figure overstates the real gap because of how that design counts, so check game-specific reviews. The 3050 is the stronger card on paper.

### Does the GTX 1650 support DLSS?
No. NVIDIA's DLSS page lists only GeForce RTX series. You can still use upscalers such as FSR when a game includes it, since AMD says FSR works on select competing hardware.

## Sources

- [Steam Hardware & Software Survey, November 2026 (Valve)](https://store.steampowered.com/hwsurvey/Steam-Hardware-Software-Survey-Welcome-to-Steam)
- [GeForce graphics cards compare (NVIDIA)](https://www.nvidia.com/en-us/geforce/graphics-cards/compare/)
- [NVIDIA Ampere GA102 GPU Architecture whitepaper (NVIDIA)](https://www.nvidia.com/content/PDF/nvidia-ampere-ga-102-gpu-architecture-whitepaper-v2.pdf)
- [NVIDIA DLSS](https://www.nvidia.com/en-us/geforce/technologies/dlss/)
- [A Deeper Look At VRAM On GeForce RTX 40 Series Graphics Cards (NVIDIA)](https://www.nvidia.com/en-us/geforce/news/rtx-40-series-vram-video-memory-explained/)
- [AMD FidelityFX Super Resolution 3 (AMD GPUOpen)](https://gpuopen.com/fidelityfx-super-resolution-3/)
- [List of Nvidia graphics processing units (Wikipedia)](https://en.wikipedia.org/wiki/List_of_Nvidia_graphics_processing_units)
- [Tom Clancy's Rainbow Six Siege on Steam](https://store.steampowered.com/app/359550/)
- [Helldivers 2 on Steam](https://store.steampowered.com/app/553850/)
- [Grand Theft Auto V Enhanced on Steam](https://store.steampowered.com/app/3240220/)
- [Hogwarts Legacy on Steam](https://store.steampowered.com/app/990080/)
- [Baldur's Gate 3 on Steam](https://store.steampowered.com/app/1086940/)
- [Monster Hunter Wilds on Steam](https://store.steampowered.com/app/2246340/)
- [The Witcher 3: Wild Hunt on Steam](https://store.steampowered.com/app/292030/)
- [Cyberpunk 2077 on Steam](https://store.steampowered.com/app/1091500/)
- [DOOM: The Dark Ages on Steam](https://store.steampowered.com/app/3017860/)
- [Indiana Jones and the Great Circle on Steam](https://store.steampowered.com/app/2677660/)
