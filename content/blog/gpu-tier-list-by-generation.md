---
title: "GPU Tier List: Where Your Graphics Card Sits by Generation"
description: "A GPU tier list built from published specs: see where your graphics card sits by generation and class, from GTX 10 to RTX 50, Radeon RX and Intel Arc."
publishDate: "2026-12-16"
publishAt: "2026-12-16T13:30:00.000Z"
order: 23
category: "Gaming"
tools: ["/gpu/", "/gpu-detector/", "/can-my-gpu-run/", "/compare/"]
keywords: ["gpu tier list", "graphics card tiers explained", "gpu hierarchy by generation", "is my gpu entry level or high end", "nvidia amd gpu classes"]
related: ["nvidia-gpu-names-explained", "is-8gb-vram-enough", "how-to-check-gpu-windows-11"]
---
Your graphics card's tier is hiding in its name. On Nvidia cards, the first digits tell you the generation and the last two tell you the class, so an RTX 3060 and an RTX 4060 are the same class a generation apart, while an RTX 4060 and an RTX 4080 are the same generation but very different cards.

This page lays out published specs by generation and class, so you can see where a card sits at a glance. It doesn't rank anything by speed, because we haven't benchmarked these cards and won't make up frame rates. For tested rankings, [Tom's Hardware's GPU benchmarks hierarchy](https://www.tomshardware.com/reviews/gpu-hierarchy) is the one to open next.

## How to read a graphics card name

[BGR's explainer on Nvidia numbering](https://www.bgr.com/2251032/what-nvidia-gpu-graphics-cards-numbers-means/) breaks it down. The first digits show the generation. The last two show where the card sits in the lineup:

- **50** is entry level.
- **60** is mainstream, described as good for 1080p.
- **70** is a step up and is described as suited to 1440p.
- **80** is the high-end tier, the one BGR says you need for 4K.
- **90** is the top card of a generation, usually more than most people need.

A **Ti** suffix means a slightly faster version of the card without it. Those descriptions are BGR's, not Nvidia's, and they're a rough guide. Memory size and your own screen matter as much, as our guide to [whether 8 GB of VRAM is enough](/blog/is-8gb-vram-enough/) shows.

AMD uses the same last-digits idea with its own spin. We've grouped Radeon cards below by those digits, with 400 and 500 as entry, 600 as mainstream, 700 as upper mid-range and 800 and 900 as high end. That grouping is our own, so treat it as a convenience.

## Nvidia by generation and class

Each cell shows the card, its video memory and its peak FP32 compute in teraflops (TF), taken from the specs in our [GPU database](/gpu/). Click any card to see its full page.

| Generation | 50-class | 60-class | 70-class | 80-class |
|---|---|---|---|---|
| Pascal (GTX 10) | [GTX 1050](/gpu/geforce-gtx-1050/): 2 GB, 1.9 TF | [GTX 1060](/gpu/geforce-gtx-1060/): 6 GB, 4.4 TF | [GTX 1070](/gpu/geforce-gtx-1070/): 8 GB, 6.5 TF | [GTX 1080](/gpu/geforce-gtx-1080/): 8 GB, 8.9 TF |
| Turing (GTX 16, RTX 20) | [GTX 1650](/gpu/geforce-gtx-1650/): 4 GB, 3.0 TF | [RTX 2060](/gpu/geforce-rtx-2060/): 6 GB, 6.5 TF | [RTX 2070](/gpu/geforce-rtx-2070/): 8 GB, 7.5 TF | [RTX 2080](/gpu/geforce-rtx-2080/): 8 GB, 10.1 TF |
| Ampere (RTX 30) | [RTX 3050](/gpu/geforce-rtx-3050/): 8 GB, 9.1 TF | [RTX 3060](/gpu/geforce-rtx-3060/): 12 GB, 12.7 TF | [RTX 3070](/gpu/geforce-rtx-3070/): 8 GB, 20.3 TF | [RTX 3080](/gpu/geforce-rtx-3080/): 10 GB, 29.8 TF |
| Ada Lovelace (RTX 40) | None | [RTX 4060](/gpu/geforce-rtx-4060/): 8 GB, 15.1 TF | [RTX 4070](/gpu/geforce-rtx-4070/): 12 GB, 29.1 TF | [RTX 4080](/gpu/geforce-rtx-4080/): 16 GB, 48.7 TF |
| Blackwell (RTX 50) | [RTX 5050](/gpu/geforce-rtx-5050/): 8 GB, 13.2 TF | [RTX 5060](/gpu/geforce-rtx-5060/): 8 GB, 19.2 TF | [RTX 5070](/gpu/geforce-rtx-5070/): 12 GB, 30.7 TF | [RTX 5080](/gpu/geforce-rtx-5080/): 16 GB, 56.3 TF |

A few notes on the grid:

- **Ada has no desktop 50-class card** in the database, so that cell is empty.
- **Turing's entry slot belongs to the GTX 16 series.** [Wikipedia's RTX 20 series article](https://en.wikipedia.org/wiki/GeForce_20_series) says the RTX 20 series "has no entry-level range, leaving it to the GeForce GTX 16 series." The GTX 1660, 1660 SUPER and 1660 Ti, all with 6 GB, sit next to the RTX 2060.
- **The grid shows base models.** Mid-cycle refreshes slot in between, such as the [RTX 4070 SUPER](/gpu/geforce-rtx-4070-super/) (12 GB, 35.5 TF), the [RTX 4070 Ti SUPER](/gpu/geforce-rtx-4070-ti-super/) (16 GB, 44.1 TF) and the [RTX 4080 SUPER](/gpu/geforce-rtx-4080-super/) (16 GB, 52.2 TF). The RTX 50 series also has Ti cards, such as the [RTX 5070 Ti](/gpu/geforce-rtx-5070-ti/) and [RTX 5060 Ti](/gpu/geforce-rtx-5060-ti/).

Nvidia's own [comparison page](https://www.nvidia.com/en-us/geforce/graphics-cards/compare/) lists seven RTX 50 series cards: the 5050, 5060, 5060 Ti, 5070, 5070 Ti, 5080 and 5090. That matches what the database holds.

## The 90-class and Ti flagships

The top card of each generation sits outside the 50 to 80 grid, so it gets its own table.

| Generation | Top card | Memory | FP32 TFLOPS | Board power |
|---|---|---|---|---|
| Pascal | [GTX 1080 Ti](/gpu/geforce-gtx-1080-ti/) | 11 GB GDDR5X | 11.3 | 250 W |
| Turing | [RTX 2080 Ti](/gpu/geforce-rtx-2080-ti/) | 11 GB GDDR6 | 13.4 | 250 W |
| Ampere | [RTX 3090](/gpu/geforce-rtx-3090/) | 24 GB GDDR6X | 35.6 | 350 W |
| Ada Lovelace | [RTX 4090](/gpu/geforce-rtx-4090/) | 24 GB GDDR6X | 82.6 | 450 W |
| Blackwell | [RTX 5090](/gpu/geforce-rtx-5090/) | 32 GB GDDR7 | 104.8 | 575 W |

Board power is the rated figure from the specs table. Check it before fitting one of these into an older case, since the power supply and cooling have to cope.

## AMD Radeon by generation and class

| Generation | Entry | Mainstream | Upper mid-range | High end |
|---|---|---|---|---|
| GCN 4 (RX 400, RX 500) | [RX 560](/gpu/radeon-rx-560/): 4 GB, 2.6 TF | [RX 580](/gpu/radeon-rx-580/): 8 GB, 6.2 TF | [RX 590](/gpu/radeon-rx-590/): 8 GB, 7.1 TF | None |
| RDNA 2 (RX 6000) | [RX 6400](/gpu/radeon-rx-6400/): 4 GB, 3.6 TF | [RX 6600](/gpu/radeon-rx-6600/): 8 GB, 8.9 TF | [RX 6700 XT](/gpu/radeon-rx-6700-xt/): 12 GB, 13.2 TF | [RX 6800 XT](/gpu/radeon-rx-6800-xt/): 16 GB, 20.7 TF |
| RDNA 3 (RX 7000) | [RX 7400](/gpu/radeon-rx-7400/): 8 GB, 7.9 TF | [RX 7600](/gpu/radeon-rx-7600/): 8 GB, 21.8 TF | [RX 7700 XT](/gpu/radeon-rx-7700-xt/): 12 GB, 35.2 TF | [RX 7900 XTX](/gpu/radeon-rx-7900-xtx/): 24 GB, 61.4 TF |

Two gaps to know about. The database doesn't hold the RX 5000 series or the RX 9000 series, because neither was in the source data it was built from. That means no RDNA 1 row and no RDNA 4 row, even though the RX 9060 XT and RX 9070 cards exist. The RX 400 and 500 cards also came in several memory sizes, and the RX 560 and RX 580 shown here are the larger versions; their pages list the smaller ones.

Wikipedia lists the RX 7400's launch as an OEM release, meaning it went to PC makers, which is why it's the odd one out among the 7000-series cards.

## Intel Arc

Intel's lineup is small enough to fit in one table.

| Card | Generation | Memory | FP32 TFLOPS | Launch year |
|---|---|---|---|---|
| [Arc A380](/gpu/arc-a380/) | Alchemist | 6 GB | 4.2 | 2022 |
| [Arc A580](/gpu/arc-a580/) | Alchemist | 8 GB | 10.4 | 2023 |
| [Arc A750](/gpu/arc-a750/) | Alchemist | 8 GB | 17.2 | 2022 |
| [Arc A770](/gpu/arc-a770/) | Alchemist | 16 GB | 19.7 | 2022 |
| [Arc B570](/gpu/arc-b570/) | Battlemage | 10 GB | 11.5 | 2025 |
| [Arc B580](/gpu/arc-b580/) | Battlemage | 12 GB | 13.7 | 2024 |

Arc doesn't use the 50 to 90 numbering. The A-series is Intel's first generation, called Alchemist, and the B-series is the second, called Battlemage.

## What this grid can't tell you

**Teraflops only compare within a family.** The FP32 figure is peak compute at boost clock, copied from Wikipedia's tables. It ranks cards reasonably inside one generation. Across generations and across companies it misleads. Our data notes that the RDNA 3 figures count dual-issue FP32, which is why the RX 7600 shows 21.8 TF next to the RX 6600's 8.9 TF, with the same 8 GB of memory. Sony's Mark Cerny has said that doubling a GPU's teraflops doesn't necessarily double its performance, a point covered in our [PS5 Pro guide](/blog/ps5-pro-pc-equivalent/).

**The same name can mean different cards.** The RTX 3060 has 12 GB, and the RTX 3070 above it has 8 GB. The database also carries a [GTX 1060 with 3 GB](/gpu/geforce-gtx-1060-3gb/) whose compute figure differs from the 6 GB version's, and an [RTX 4060 Ti with 16 GB](/gpu/geforce-rtx-4060-ti-16gb/) alongside the 8 GB one. Always check the memory size, not just the model name.

## Find where your own card sits

1. Open the [GPU detector](/gpu-detector/) to see which graphics card your browser reports. On a laptop with two graphics chips it may show only one of them.
2. Find that card in the [GPU database](/gpu/) and note its generation, memory and class digits.
3. Use [GPU comparison](/compare/) to put it next to the card you're thinking of buying, or the [Can my GPU run it?](/can-my-gpu-run/) tool to check it against a publisher's listed requirements.

To confirm your card's memory, our guide to [checking your GPU in Windows 11](/blog/how-to-check-gpu-windows-11/) shows where Windows reports it.

## This list needs a yearly refresh

The grid reflects our database as of December 2026. New generations arrive and the numbers shift, so if you're reading this a year from now, check the [GPU database](/gpu/) for anything newer. The data comes from Wikipedia's GPU tables, licensed under CC BY-SA 4.0, and it will need refreshing once new cards land.

## FAQ

### What does the 60 in RTX 4060 mean?
It's the class. On Nvidia cards, the first digits give the generation and the last two give the tier, with 50 as entry level, 60 as mainstream, 70 and 80 as progressively higher and 90 as the top card. BGR describes the 60 tier as good for 1080p.

### How do I know if my GPU is entry level or high end?
Look at the last two digits of the model name, then at the memory size. A 50 or 60 card is entry or mainstream, and an 80 or 90 is high end. Look the card up in the GPU database to see its generation and memory, since the same name can cover different versions.

### Is a newer generation always better in the same class?
Specs alone can't settle that. FP32 figures aren't comparable across generations or between companies, so the honest answer needs tested results. A tested ranking like Tom's Hardware's GPU hierarchy is the right place to look.

### Where can I find a GPU tier list with FPS?
Tom's Hardware publishes a GPU benchmarks hierarchy that ranks cards by testing. This page doesn't include frame rates because we haven't benchmarked these cards ourselves.

### Is the RX 7900 XTX in the same class as the RTX 4080?
They're both described as high-end, but that's a loose grouping by model number. The two aren't a spec match. The XTX has 24 GB and the RTX 4080 has 16 GB, and the compute figures aren't comparable across the two companies.

## Sources

- [GPU Benchmarks Hierarchy (Tom's Hardware)](https://www.tomshardware.com/reviews/gpu-hierarchy)
- [What Nvidia GPU numbers mean (BGR)](https://www.bgr.com/2251032/what-nvidia-gpu-graphics-cards-numbers-means/)
- [GeForce graphics card comparison (NVIDIA)](https://www.nvidia.com/en-us/geforce/graphics-cards/compare/)
- [GeForce 10 series (Wikipedia)](https://en.wikipedia.org/wiki/GeForce_10_series)
- [GeForce 20 series (Wikipedia)](https://en.wikipedia.org/wiki/GeForce_20_series)
- [GeForce 30 series (Wikipedia)](https://en.wikipedia.org/wiki/GeForce_30_series)
- [GeForce 40 series (Wikipedia)](https://en.wikipedia.org/wiki/GeForce_40_series)
- [GeForce RTX 50 series (Wikipedia)](https://en.wikipedia.org/wiki/GeForce_RTX_50_series)
- [Radeon RX 6000 series (Wikipedia)](https://en.wikipedia.org/wiki/Radeon_RX_6000_series)
- [Radeon RX 7000 series (Wikipedia)](https://en.wikipedia.org/wiki/Radeon_RX_7000_series)
- [Radeon RX 9000 series (Wikipedia)](https://en.wikipedia.org/wiki/Radeon_RX_9000_series)
- [Intel Arc (Wikipedia)](https://en.wikipedia.org/wiki/Intel_Arc)
