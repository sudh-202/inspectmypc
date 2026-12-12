---
title: "Laptop GPU TGP Explained: How to Check Your GPU's Wattage"
description: "What laptop GPU TGP means, why two laptops with the same GPU name differ, and how to check your GPU's wattage on a spec sheet or in NVIDIA Control Panel."
publishDate: "2026-12-25"
publishAt: "2026-12-25T05:30:00.000Z"
order: 49
category: "How-to"
tools: ["/gpu-detector/", "/gpu/", "/check-my-pc-performance/"]
keywords: ["laptop gpu tgp", "how to check gpu tgp laptop", "rtx 4060 laptop 60w vs 115w", "maximum graphics power nvidia control panel", "what is tgp"]
related: ["laptop-gpu-vs-desktop-gpu", "nvidia-gpu-names-explained", "integrated-vs-dedicated-graphics-laptop"]
---
TGP stands for total graphics power, the most electrical power, in watts, that a laptop's graphics chip is allowed to draw. Two laptops can both say "RTX 4060" on the box and have very different TGPs, because the laptop maker picks the number. NVIDIA's own table gives the RTX 4060 laptop chip a range from 35 W to 115 W.

You can find your laptop's figure in two places: the manufacturer's spec sheet before you buy, and the **System Information** window in NVIDIA Control Panel after you own it. Neither is perfect, and this guide covers what to trust.

## What TGP means

ASUS's [guide to laptop TGP](https://rog.asus.com/in/articles/guides/what-is-tgp-in-laptop/) defines it as the maximum power the graphics card can draw, and says it covers the GPU core and the parts around it, such as video memory and the circuitry that feeds it. The page puts it in plain terms: it shows how much power is available for the GPU to run at its full potential.

A desktop graphics card has one set of power figures. ASUS notes that laptop makers set their own power levels for the same GPU, which is why identical names can behave differently. A bigger chassis with better cooling can feed the chip more watts. A thin one can't.

## Why the same GPU name means different wattage

NVIDIA explained this itself when it launched the RTX 40 laptop family. In its [power and efficiency article](https://www.nvidia.com/en-in/geforce/news/geforce-rtx-40-series-laptop-power-and-efficiency/) from February 2023, it said its power ranges for laptop GPUs begin at the point of peak efficiency. For the RTX 4070 laptop chip the supported range starts at 35 W, which NVIDIA says delivers twice the performance per watt of the 115 W maximum.

Read that carefully. Twice the performance per watt is about efficiency. It doesn't mean the 35 W version is faster, and a chip drawing a third of the power does less work in total. NVIDIA's point is that a 35 W part suits a very thin 14-inch design.

NVIDIA also says a wide array of power targets lets buyers choose what fits them, and that other things shape performance too: CPU and memory choice, thermal design, performance modes and the maker's own software.

## What NVIDIA publishes, and where it stops

On its [laptop comparison page](https://www.nvidia.com/en-us/geforce/laptops/compare/), NVIDIA lists a power range for each RTX 50 and RTX 40 laptop GPU. It labels the column "GPU Subsystem Power" and doesn't use the word TGP.

| Laptop GPU | Published range |
|---|---|
| RTX 5090 | 95 to 150 W |
| RTX 5080 | 80 to 150 W |
| RTX 5070 Ti | 60 to 115 W |
| RTX 5070 | 50 to 100 W |
| RTX 5060 | 45 to 100 W |
| RTX 5050 | 35 to 100 W |
| RTX 4070, 4060, 4050 | 35 to 115 W |

The same page lists the RTX 4090 at 80 to 150 W and the RTX 4080 at 60 to 150 W. It doesn't give ranges for older RTX 30, RTX 20 or GTX laptop chips.

There's a conflict worth knowing about. ASUS lists the RTX 5090 in its ROG Scar 18 at up to 175 W, above NVIDIA's 150 W ceiling. NVIDIA doesn't say what its column includes. On a separate page for professional laptop GPUs, a footnote describes TGP as the maximum possible power including the Dynamic Boost algorithm. ASUS says Dynamic Boost isn't counted in TGP. I can't tell you which definition a given spec sheet is using, so treat 175 W and 150 W as numbers from different accounting until a maker explains.

NVIDIA says it works with laptop makers so that they list the power on their own product pages. The compare page itself defers to the maker on other details. On NVIDIA's professional page, the footnote tells you to consult your OEM for system-specific TGP.

So NVIDIA publishes the range for each chip and doesn't publish a figure for each laptop. It also doesn't publish a rule for what wattage suits what resolution.

## Find the TGP before you buy

1. Open the manufacturer's product page, not a retailer's listing, and find the graphics line in the full specifications.
2. Look for a wattage next to the GPU name, such as "RTX 4060 Laptop GPU, 105 W". On ASUS's site, ASUS says to open **Tech Specs** and check the graphics entry.
3. If the page lists no wattage, search for a review of the exact model. Reviewers measure it.

Don't count on every maker to print it. Notebookcheck reported in February 2021 that NVIDIA would require laptop makers to disclose TGP and clock speeds for RTX 30 laptops. Digital Trends' roundup of laptop power limits says several brands, including ASUS, Razer and Lenovo, didn't list them, and that the only way to learn the figure was to test a model. Policies may have moved since, so check the specific model you're eyeing.

Our [laptop GPU vs desktop GPU](/blog/laptop-gpu-vs-desktop-gpu/) guide goes through other differences you'd see on a spec sheet. If the chip names confuse you, [NVIDIA GPU names explained](/blog/nvidia-gpu-names-explained/) covers the suffixes.

## Check the TGP on a laptop you already own

ASUS and NVIDIA both point to the same screen. NVIDIA says laptops report graphics power in the **System Information** window of NVIDIA Control Panel.

1. Open **NVIDIA Control Panel**. If your laptop doesn't have it installed, use the spec-sheet route above.
2. Click **System Information**.
3. Open the **Graphics** or **Display** tab, depending on your driver version, and look for **Maximum Graphics Power**. ASUS also calls this line the power limit.

Your laptop needs an NVIDIA GPU for this. Intel and AMD systems have no equivalent window that I could confirm.

If the line is missing, update the graphics driver. Notebookcheck reported that NVIDIA's release driver 461.40 dropped the value for RTX 30 laptops in 2021, and a later hotfix, 461.51, restored it. That's old history and the driver names will differ today, but it shows why a missing line often means a driver problem.

## Why the number on screen isn't a promise

The Control Panel value is a target. Notebookcheck's [2021 tests on RTX 30 laptops](https://www.notebookcheck.net/The-maximum-GPU-TGP-listed-on-Nvidia-control-panel-isn-t-always-telling-the-truth.573919.0.html) show the gap:

- A Maingear Vector Pro showed a 165 W target for its RTX 3070, and the reviewer couldn't get it past 130 W in any application.
- An ADATA XPG Xenia 15 showed 145 W, but its measured board power peaked at 125 W. The maker said 125 W was the true target for the ultrathin chassis.
- An Alienware x15 R1 held about 108 W against a 110 W target.

Those are three laptops from one review period, so don't read them as a rule. The takeaway is that a laptop's cooling can cap the power before the stated limit. ASUS says the same: weak cooling can cause thermal throttling, which lowers the power the GPU uses.

## What TGP does and doesn't predict

ASUS says an 80 W RTX 4060 will consistently perform better than a 60 W RTX 4060 when everything else is equal. That's a fair rule for two laptops with the same chip and similar cooling. I haven't benchmarked either and I won't invent a percentage.

ASUS also suggests loose bands: 40 to 80 W for basic gaming, 80 to 100 W for 1080p, and over 100 W for 1440p and heavy work. Those are one manufacturer's guidance and not an industry standard, and NVIDIA doesn't publish such a scale.

Dynamic Boost complicates the picture. NVIDIA describes it as an AI feature that shifts power between the GPU, GPU memory and CPU. ASUS describes it as a way for a lower-TGP laptop to temporarily raise the GPU's effective power at the CPU's expense.

Digital Trends makes a related point about the RTX 30 generation: a laptop RTX 3070 Ti with plenty of power could outrun a more power-starved RTX 3080 Ti, so the model name alone ranks nothing.

## Use the tools to see what your laptop reports

The [GPU detector](/gpu-detector/) shows which graphics chip your browser sees. It can't read watts. Many laptops also have integrated graphics, and the detector may name that one if the browser is using it, so check which chip it reports before drawing conclusions.

Our [GPU database](/gpu/) holds specs for desktop graphics cards, so its power figures describe the desktop board, not a laptop version. Don't copy a desktop wattage onto a laptop chip.

To see whether your laptop is holding its speed, run [Check my PC performance](/check-my-pc-performance/) several times in a row and watch for a falling score. It can't show you wattage, but a steady slide hints that cooling or a power cap is limiting the chip. See [how to check thermal throttling](/blog/how-to-check-thermal-throttling/) for how to read it.

Before buying, write down the exact model, the GPU name and the wattage from the maker's page. If the wattage isn't listed, treat it as unknown and let a review decide.

## FAQ

### What is TGP on a laptop GPU?
TGP, or total graphics power, is the maximum power in watts the laptop's graphics card is allowed to draw. It covers the GPU and its memory and supporting circuitry. The laptop maker chooses it within the range the GPU vendor supports.

### How do I check my laptop's GPU TGP?
Before buying, look in the manufacturer's specifications for a wattage next to the GPU. On a laptop you own with an NVIDIA GPU, open NVIDIA Control Panel, click System Information and look for Maximum Graphics Power. That figure is a target, so a thin laptop may not reach it.

### Is a higher TGP always better?
For the same GPU model with similar cooling, a higher TGP usually means better performance, as ASUS notes. It doesn't help if the chassis can't cool the chip, which is the gap Notebookcheck measured between stated and delivered power.

### Why is NVIDIA Control Panel showing a lower wattage than the box says?
The panel shows a target the system reports, and Notebookcheck's tests found real power can fall short of it. Definitions also differ: a footnote on NVIDIA's professional GPU page counts Dynamic Boost in TGP, while ASUS says it doesn't. Check the laptop maker's page for the exact model.

### Does the RTX 4060 laptop GPU always run at 115 W?
No. NVIDIA's published range for the RTX 4060 laptop GPU is 35 to 115 W, and each laptop maker picks a value inside it. Two RTX 4060 laptops can differ by a wide margin.

## Sources

- [ASUS ROG: What is TGP in a laptop](https://rog.asus.com/in/articles/guides/what-is-tgp-in-laptop/)
- [NVIDIA: Understanding the power, performance and efficiency of GeForce RTX 40 Series laptops](https://www.nvidia.com/en-in/geforce/news/geforce-rtx-40-series-laptop-power-and-efficiency/)
- [NVIDIA: Compare GeForce laptops](https://www.nvidia.com/en-us/geforce/laptops/compare/)
- [NVIDIA: Professional laptop GPU comparison](https://www.nvidia.com/en-us/products/workstations/professional-laptops/compare/)
- [NVIDIA: Max-Q technologies](https://nvidia.com/en-us/geforce/laptops/max-q-technologies)
- [Notebookcheck: The maximum GPU TGP listed in NVIDIA Control Panel isn't always telling the truth](https://www.notebookcheck.net/The-maximum-GPU-TGP-listed-on-Nvidia-control-panel-isn-t-always-telling-the-truth.573919.0.html)
- [Notebookcheck: NVIDIA now requires OEMs to add TGPs and clock speeds of RTX 30 laptops](https://www.notebookcheck.net/NVIDIA-now-requires-OEMs-to-add-TGPs-and-clock-speeds-of-RTX-30-series-laptops-to-product-listings-while-removing-TGP-values-from-its-official-release-drivers.518537.0.html)
- [Digital Trends: Laptop GPU power limits (TGP) for NVIDIA and AMD](https://digitaltrends.com/computing/laptop-gpu-power-limits-tgp-nvidia-amd)
