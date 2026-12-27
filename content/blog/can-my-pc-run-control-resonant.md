---
title: "Can My PC Run Control Resonant? RT and Path Tracing Too"
description: "Control Resonant needs a GTX 1070 for 1080p at 30 fps, and that already includes upscaling. See what each ray tracing tier needs and which cards miss out."
publishDate: "2027-01-03"
publishAt: "2027-01-03T13:30:00.000Z"
order: 75
category: "Gaming"
tools: ["/gpu-detector/", "/gpu/", "/check-my-pc-specs/", "/upgrade-advisor/"]
keywords: ["can my pc run control resonant", "control resonant system requirements", "control resonant pc specs", "control resonant gtx 1660", "control resonant ray tracing requirements", "control resonant rtx 3060"]
searchNames: ["Control Resonant", "CONTROL Resonant", "Control 2"]
related: ["is-8gb-vram-enough", "gpu-tier-list-by-generation", "is-gtx-1650-still-good-for-gaming"]
---
Control Resonant starts at a GTX 1070, RX 5600 XT or Arc A580, with 16 GB of RAM and 120 GB on an SSD. That buys you 1080p at 30 fps on Low. If you played the first Control on a GTX 1060 or GTX 1660, this is the part to notice: those cards were recommended last time, and they're below the minimum now.

## First, how far the bar has moved

Control from 2019 and Control Resonant are different games, but many people will judge one by the other. Here are the two Steam pages side by side.

| | Control Ultimate Edition | Control Resonant |
|---|---|---|
| Minimum card | GTX 780 or R9 280X | GTX 1070, RX 5600 XT or Arc A580 |
| Recommended card | GTX 1660, GTX 1060 or RX 580 | RTX 3060 Ti, RX 6700 XT or Arc B580 |
| Minimum RAM | 8 GB | 16 GB |
| Minimum processor | i5-4690 or FX-4350 | i5-8500 or Ryzen 5 3500 |
| Storage | 42 GB | 120 GB, SSD required |

If your PC was built around the first game's recommended list, expect to need more than one part.

## Six targets, all with upscaling

Remedy split its requirements by what you want to switch on. These come from [KitGuru's copy of the spec sheet](https://www.kitguru.net/gaming/matthew-wilson/control-resonant-pc-system-requirements-revealed/). Every tier lists 16 GB of RAM.

| What you want | Target | Upscaling | Graphics card | Video memory |
|---|---|---|---|---|
| Just play it | 1080p, 30 fps, Low | Quality | GTX 1070, RX 5600 XT, Arc A580 | 6 GB |
| Play it well | 1440p, 60 fps, Medium | Balanced | RTX 3060 Ti, RX 6700 XT, Arc B580 | 8 GB |
| Sharp 4K | 4K, 60 fps, High | Performance | RTX 3080, RX 6800 XT | 10 GB |
| Try ray tracing | 1080p, 30 fps, Low | Quality | RTX 2060 Super, RX 6600, Arc A580 | 8 GB |
| Ray tracing at 60 | 1440p, 60 fps, Medium | Balanced | RTX 4070 Ti, RX 9070 | 10 GB |
| Path tracing | 4K, 60 fps, High | Performance | RTX 5080 | 12 GB |

The upscaling column is the one to read twice. Upscaling draws a smaller picture and enlarges it. With the [usual scale factors AMD publishes for FSR](https://gpuopen.com/fidelityfx-superresolution-3/), those modes work out like this:

- **1080p with Quality** is drawn at 1280 x 720.
- **1440p with Balanced** is drawn at about 1506 x 847.
- **4K with Performance** is drawn at 1920 x 1080.

So the minimum card is really doing 720p at 30 fps, and the 4K tier is doing 1080p work. There's nothing wrong with that, and modern upscaling can look good. It just means a card below the minimum can't count on upscaling to save it, because it's already included.

It also explains a surprise in the table. The RTX 3080 appears at 4K because its real workload is close to 1080p.

## Which cards clear which line

We used the compute figures and memory sizes in our [GPU database](/gpu/) to place cards that Remedy doesn't name. Between brands and generations that's only a rough guide.

**GTX 1650, GTX 1060, GTX 1660 family: below minimum.** The GTX 1660 comes closest. It has the 6 GB, but its figure is about a fifth lower than the GTX 1070's. If you have a GTX 1650, both speed and memory fall short.

**RTX 2060 6GB: level with the minimum.** Its compute figure is almost the same as the GTX 1070's. It has ray tracing hardware, but the ray tracing tier wants 8 GB, so leave that off.

**RX 6600: past the minimum, and named for entry ray tracing.** That tier means 1080p at 30 fps. Most people will be happier with ray tracing off and a higher frame rate.

**RTX 3060: between "just play it" and "play it well".** Plan on 1080p instead of 1440p for 60 fps. Its 12 GB clears every memory line in the table, though the chip is too slow for the upper ones.

**RTX 4060: very close to the RTX 3060 Ti,** with the same 8 GB. The 1440p Balanced target is reasonable. For ray tracing at 60 fps it's well short of the RTX 4070 Ti.

**Arc B580: named as recommended.** It's one of the cheaper ways onto that line, and it has 12 GB.

You can see your own card's name with the [GPU detector](/gpu-detector/) and look it up from there.

## Ray tracing costs more than the presets do

Ray tracing is optional here, and the list shows the price. At 1440p and 60 fps, the step from no ray tracing to Medium ray tracing goes from an RTX 3060 Ti to an RTX 4070 Ti. That second card has about two and a half times the compute figure in our data.

PC Gamer's [settings test](https://www.pcgamer.com/hardware/graphics-cards/dont-bother-turning-control-resonant-up-to-the-maximum-for-mind-bending-graphics-theres-both-performance-and-beauty-in-the-lower-graphics-presets-too/) points the same way. On an RTX 5070 Ti at 1440p with ray tracing on High and DLSS Quality, it averaged 80 fps on the High preset and 86 on Low. Dropping the whole preset by two steps gained six frames. The writer also thought the game still looked good with everything at its lowest.

That gives a simple order for tuning:

1. Turn ray tracing off, or down.
2. Check that upscaling is on, starting with Quality.
3. Only then lower the main preset.
4. Leave Ultra alone. In the same test it was the most expensive step, at 71 fps.

## Path tracing: one card on the list

Path tracing has a single named card, the RTX 5080, for 4K at 60 fps with Performance upscaling. Remedy doesn't give a cheaper tier, and it names no Radeon or Arc card there. If you have something slower, there's no official target for it, so treat the setting as a curiosity to try and not a reason to buy.

## Laptops and Steam Deck

A 16 GB laptop meets the RAM line on every tier. Check the free space, because 120 GB is a lot on a 512 GB drive that already holds Windows and a few games. Laptop graphics chips also run slower than desktop cards of the same name, so an RTX 3060 laptop belongs nearer the minimum than our desktop placing suggests. Our [laptop and desktop GPU guide](/blog/laptop-gpu-vs-desktop-gpu/) explains why.

Valve rates the game [Unsupported on Steam Deck](https://store.steampowered.com/saleaction/ajaxgetdeckappcompatibilityreport?nAppID=3669870) because of graphics performance.

## Where to spend money

With a GTX 10 or 16 series card, a new graphics card is the upgrade that matters. Aim for the recommended line with 8 GB or more and you're covered for 1440p at 60. Paying extra to add ray tracing at that speed means jumping to RTX 4070 Ti or RX 9070 level, which is a much bigger bill.

If you already have an RTX 3060 or RX 6600, we'd stay put and play at 1080p. The [upgrade advisor](/upgrade-advisor/) can check the rest of the PC first.

## FAQ

### Is there a Mac version of Control Resonant?
Not yet. A macOS version is due in early 2027, according to [Wikipedia](https://en.wikipedia.org/wiki/Control_Resonant). The Steam page lists Windows only for now.

### Do I need Windows 11?
No. Steam lists 64-bit Windows 10 and Windows 11 on both lines.

## Sources

- [Control Resonant on Steam](https://store.steampowered.com/app/3669870/)
- [Control Ultimate Edition on Steam](https://store.steampowered.com/app/870780/)
- [KitGuru: Control Resonant PC system requirements](https://www.kitguru.net/gaming/matthew-wilson/control-resonant-pc-system-requirements-revealed/)
- [AMD GPUOpen: FSR 3 quality modes](https://gpuopen.com/fidelityfx-superresolution-3/)
- [PC Gamer: Control Resonant settings tested](https://www.pcgamer.com/hardware/graphics-cards/dont-bother-turning-control-resonant-up-to-the-maximum-for-mind-bending-graphics-theres-both-performance-and-beauty-in-the-lower-graphics-presets-too/)
- [Control Resonant on Wikipedia](https://en.wikipedia.org/wiki/Control_Resonant)
