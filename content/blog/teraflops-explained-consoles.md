---
title: "What Are Teraflops and Do They Matter for Consoles?"
description: "What are teraflops? The shader cores x 2 x clock formula for PS5, Xbox and Steam Deck, why TFLOPS don't compare across GPU designs, and the PS5 Pro figures."
publishDate: "2026-12-28"
publishAt: "2026-12-28T13:30:00.000Z"
order: 59
category: "Hardware explained"
tools: ["/consoles/", "/gpu/", "/check-my-pc-performance/"]
keywords: ["what are teraflops", "teraflops ps5 vs xbox", "are teraflops important", "tflops gpu comparison", "fp32 vs fp16 teraflops"]
related: ["ps5-pro-pc-equivalent", "ps5-gpu-pc-equivalent", "gpu-tier-list-by-generation"]
---
A teraflop is a trillion floating-point calculations per second, and a console's headline figure is a theoretical peak worked out from its specs. It's not a speed you can measure in a game. It does a fair job of comparing two chips from the same family. It does a poor job across different designs, and the PS5 Pro's three published numbers are the best recent example.

This guide shows the formula, works it through for the consoles on our site, and explains where it breaks. We haven't benchmarked any of these machines, so there are no frame rates here. Every figure comes from a named source: the vendor's own page, a vendor document, our data files, or in a few marked cases Wikipedia or press coverage.

## What a teraflop counts

FLOPS stands for floating-point operations per second, and a tera is 10^12. Floating-point math is the kind of arithmetic graphics shaders do on decimals, such as lighting and positions. When a spec sheet gives one TFLOPS number for a GPU, it's almost always for 32-bit (FP32) math. Valve says so outright, listing the Steam Deck's GPU as "1.6 TFlops FP32".

Chips also have a 16-bit (FP16) rate, which is listed separately. AMD's page for the Radeon RX 6800 XT shows 20.74 TFLOPs at FP32 and 41.47 at FP16, which is double. A console's headline number is the FP32 one unless the maker says otherwise.

## The formula: shader cores x 2 x clock

The calculation is simple.

**TFLOPS = shader cores x 2 x clock speed in GHz / 1,000**

The "x 2" is there because each core can do a fused multiply-add per clock, which counts as two operations. You can check the formula against AMD's own numbers. The [RX 6800 XT page](https://www.amd.com/en/products/graphics/desktops/radeon/6000-series/amd-radeon-rx-6800-xt.html) lists 4,608 stream processors, 72 compute units and a boost clock of up to 2250 MHz. Multiply 4,608 by 2 by 2.25 and you get 20.736, which AMD rounds to its listed 20.74 TFLOPs.

The same page shows 64 stream processors per compute unit (4,608 divided by 72). Using 64 per unit for the consoles below reproduces every published figure, so the compute unit count is enough to work with. Here's the formula applied to every console with a vendor-stated figure.

| Console | Compute units | GPU clock | Formula result | Published figure |
|---|---|---|---|---|
| PS5 | 36 | 2.23 GHz | 10.28 | 10.3 (Sony) |
| Xbox Series X | 52 | 1.825 GHz | 12.15 | 12 (Microsoft) |
| Xbox Series S | 20 | 1.565 GHz | 4.01 | 4 (Microsoft) |
| Steam Deck | 8 | 1.6 GHz | 1.64 | 1.6 (Valve) |
| PS4 | 18 | 0.8 GHz | 1.84 | 1.84 (Sony) |
| PS4 Pro | 36 | 0.911 GHz | 4.20 | 4.20 (Sony) |
| Xbox One X | 40 | 1.172 GHz | 6.00 | 6 (Microsoft) |

The results are my arithmetic using 64 shader cores per compute unit, and they line up with every published figure. Microsoft and Valve state the compute units and clocks for their consoles. For the PS5 and the two PS4 models, the compute unit counts and clocks come from Wikipedia's articles, which our [console pages](/consoles/) credit. Sony's [PS5 spec list](https://blog.playstation.com/2020/03/18/unveiling-new-details-of-playstation-5-hardware-technical-specs/) gives only "up to 2.23 GHz (10.3 TFLOPS)".

Our pages for the [PS5](/consoles/ps5/), [Xbox Series X](/consoles/xbox-series-x/), [Xbox Series S](/consoles/xbox-series-s/), [Steam Deck](/consoles/steam-deck/), [PS4](/consoles/ps4/), [PS4 Pro](/consoles/ps4-pro/) and [Xbox One X](/consoles/xbox-one-x/) show the full specs behind each row.

## It's a ceiling, not a measurement

The formula multiplies the highest clock by every core, and nothing in a real game does that continuously. AMD's page says its boost clock "is the maximum frequency achievable on the GPU running a bursty workload," and that how long it's sustained varies with thermal conditions and the workload. Sony's PS5 list uses the same wording, "variable frequency, up to 2.23 GHz."

So a TFLOPS figure tells you what the hardware could do if every unit were busy with nothing but arithmetic. Games also wait on memory, on the CPU, and on other parts of the chip. A larger number makes a faster GPU more likely. It doesn't promise it.

## Why teraflops don't compare across designs

Two chips can give the same formula result and behave differently, because "a shader core" isn't the same thing in every design. NVIDIA's own documents show it. Its [Ampere architecture whitepaper](https://www.nvidia.com/content/PDF/nvidia-ampere-ga-102-gpu-architecture-whitepaper-v2.pdf) says each GA10x streaming multiprocessor can run 128 FP32 operations per clock, double the 64 of the Turing generation before it. Its comparison table lists the RTX 2080 Super at 11.2 peak FP32 TFLOPS and the RTX 3080 at 29.8 (8,704 cores at 1,710 MHz).

NVIDIA doesn't claim a 2.7 times speedup. The whitepaper says performance gains "will vary at the shader and application level depending on the mix of instructions," because games also run integer work on the same hardware. The paper figure jumped without the whole GPU doing 2.7 times the work.

That's why our [GPU database](/gpu/) lists FP32 next to memory size and bandwidth, and why you can set two cards side by side in the [compare tool](/compare/). Our console pages only suggest a PC graphics card when it's from the same vendor and the same architecture family, within 25% of the console's stated figure. A GCN card and an RDNA 2 card, or an AMD card and an NVIDIA card, aren't treated as comparable on this number alone. For more on matching consoles to cards, see our guides to the [PS5's GPU equivalent](/blog/ps5-gpu-pc-equivalent/) and the [GPU tier list by generation](/blog/gpu-tier-list-by-generation/).

## The PS5 Pro and its three numbers

The PS5 Pro shows the problem well, because you'll see 16.7, 18.05 and 33.5 quoted for the same console.

| Figure | Where it comes from | How to read it |
|---|---|---|
| 16.7 TFLOPS | Tom's Hardware, reporting Mark Cerny's PS5 Pro technical seminar | The number Sony's system architect gave, against 10 for the PS5 |
| 18.05 TFLOPS | Wikipedia, from 60 compute units at 2.35 GHz | A peak calculated from the maximum clock |
| 33.5 TFLOPS | A pre-launch leak | Called "erroneous" by Cerny, per Tom's Hardware |

Sony's launch announcement gave no TFLOPS number at all. It said the Pro's GPU has [67% more compute units than the PS5](https://blog.playstation.com/2024/09/10/welcome-playstation-5-pro-the-most-visually-impressive-way-to-play-games-on-playstation/) and 28% faster memory, which is why our [PS5 Pro page](/consoles/ps5-pro/) stores no TFLOPS figure.

The 18.05 result checks out with the same formula as the table above: 60 x 64 x 2 x 2.35 GHz is 18.05. Wikipedia's footnote says Sony advertised 16.7 but later confirmed the 2.35 GHz maximum clock, which gives 18.05. The sources disagree, and we can't say which one Sony would call official.

The 33.5 figure is double 16.7. [Tom's Hardware](https://www.tomshardware.com/video-games/playstation/playstation-5-pro-specifications-thoroughly-explained-flopflation-debunked-by-ps5-system-architect-mark-cerny) reports that Cerny addressed the "FLOPflation" rumor. Its account is that the 33.5 number came from a leaker who assumed deeper use of RDNA 3-inspired architecture. Same chip, wildly different headline.

If you want the rest of that story, our [PS5 Pro PC equivalent guide](/blog/ps5-pro-pc-equivalent/) goes through it in more depth.

## Consoles with no official figure

Two more consoles have no vendor TFLOPS number. Neither Nintendo nor NVIDIA has published one for the [Switch 2](/consoles/switch-2/) or the original [Switch](/consoles/switch/). Wikipedia lists 3.07 TFLOPS docked and 1.71 handheld for the Switch 2, and 393 and 197 GFLOPS for the original, all derived from reported clock speeds. We store none of them, because a number worked out from leaked clocks is the same kind of figure that caused the PS5 Pro confusion.

## What else matters besides teraflops

Teraflops are one input. These other published specs affect real performance as well.

- **Memory bandwidth.** The Series X lists 560 GB/s on 10 GB of its memory and 336 GB/s on the other 6 GB, while the Series S lists 224 GB/s on 8 GB. Sony lists 448 GB/s for the PS5.
- **CPU.** Games need the processor to feed the GPU. The PS5 and both Xbox Series consoles use eight Zen 2 cores.
- **Ray tracing and upscaling.** Sony's PS5 Pro announcement lists more powerful ray tracing and AI-driven upscaling (PSSR) next to the GPU upgrade, and quotes up to 45% faster rendering for the extra compute units. That is Sony's claim, and we haven't tested it.

## How to use the number

Use TFLOPS to compare two chips from the same vendor and family, such as the PS5 and Series X, which are both RDNA 2. Don't use it to rank chips from different generations or companies. For your own PC, a measured score is more honest than a spec figure. Run the [PC performance test](/check-my-pc-performance/) for a CPU and GPU benchmark that runs in your browser, then look up your card's published figures in the [GPU database](/gpu/).

## FAQ

### What are teraflops?
A teraflop is a trillion floating-point operations per second. A GPU's headline number is a theoretical peak at FP32, worked out as shader cores x 2 x clock speed. It's not a measured game speed.

### How many teraflops is the PS5 compared with the Xbox Series X?
Sony lists 10.3 TFLOPS for the PS5 and Microsoft lists 12 for the Series X. Both are AMD RDNA 2 designs, so the two numbers are fair to compare. The Series S is listed at 4 TFLOPS.

### Are teraflops important?
They matter within one design family and mislead across families. NVIDIA's Ampere whitepaper shows its paper FP32 rate doubling per multiplier while saying real gains vary by workload. Memory bandwidth, the CPU and game software also shape how a console performs.

### Why is the PS5 Pro quoted at 16.7, 18.05 and 33.5 TFLOPS?
Sony's announcement gave no figure. Cerny's seminar gave 16.7, Wikipedia calculates 18.05 from a 2.35 GHz peak, and 33.5 was a leak that Cerny called erroneous. Our page stores none of them.

### What is the difference between FP32 and FP16 teraflops?
FP32 uses 32-bit numbers and FP16 uses 16-bit ones. On AMD's RX 6800 XT, the FP16 rate is double the FP32 rate, at 41.47 against 20.74 TFLOPs. Console headline numbers are FP32.

## Sources

- [PlayStation Blog: PS5 hardware technical specs (Sony)](https://blog.playstation.com/2020/03/18/unveiling-new-details-of-playstation-5-hardware-technical-specs/)
- [PlayStation Blog: PS5 Pro announcement (Sony)](https://blog.playstation.com/2024/09/10/welcome-playstation-5-pro-the-most-visually-impressive-way-to-play-games-on-playstation/)
- [PS5 Pro specifications explained, "FLOPflation" debunked by Mark Cerny (Tom's Hardware)](https://www.tomshardware.com/video-games/playstation/playstation-5-pro-specifications-thoroughly-explained-flopflation-debunked-by-ps5-system-architect-mark-cerny)
- [PS4 tech specs (Sony Interactive Entertainment)](https://www.sie.com/en/corporate/release/2013/130221a.html)
- [Xbox Series X tech specs (Xbox)](https://www.xbox.com/en-US/consoles/xbox-series-x)
- [Xbox Series S tech specs (Xbox)](https://www.xbox.com/en-US/consoles/xbox-series-s)
- [Steam Deck tech specs (Valve)](https://www.steamdeck.com/en/tech)
- [Radeon RX 6800 XT specifications (AMD)](https://www.amd.com/en/products/graphics/desktops/radeon/6000-series/amd-radeon-rx-6800-xt.html)
- [NVIDIA Ampere GA102 GPU Architecture whitepaper (NVIDIA)](https://www.nvidia.com/content/PDF/nvidia-ampere-ga-102-gpu-architecture-whitepaper-v2.pdf)
- [PlayStation 5 (Wikipedia)](https://en.wikipedia.org/wiki/PlayStation_5)
- [Xbox Series X and Series S (Wikipedia)](https://en.wikipedia.org/wiki/Xbox_Series_X_and_Series_S)
- [Nintendo Switch 2 (Wikipedia)](https://en.wikipedia.org/wiki/Nintendo_Switch_2)
- [FLOPS (Wikipedia)](https://en.wikipedia.org/wiki/FLOPS)
