---
title: "Xbox Series S PC Equivalent: What GPU Matches It?"
description: "Xbox Series S GPU equivalent: the Radeon RX 6400 and RX 6500 XT are closest by design, while RX 5500 XT and GTX 1650 Super get named too. See the specs and why."
publishDate: "2026-12-22"
publishAt: "2026-12-22T13:30:00.000Z"
order: 41
category: "Consoles"
tools: ["/consoles/", "/gpu/", "/gpu-detector/"]
keywords: ["xbox series s gpu equivalent", "series s equivalent pc", "series s vs gtx 1650 super", "series s vs rx 6500 xt", "build pc like xbox series s"]
related: ["xbox-series-x-vs-series-s-specs", "ps5-gpu-pc-equivalent", "teraflops-explained-consoles"]
---
There's no exact PC match for the Xbox Series S, and the sites that name one don't agree. The closest by design are AMD's Radeon RX 6400 and RX 6500 XT, which use the same RDNA 2 architecture. The older Radeon RX 5500 XT and the GeForce GTX 1650 Super are the names you'll see most often elsewhere.

The reason for the disagreement is that the Series S sits in an awkward spot. It has 20 compute units, more than either RDNA 2 desktop card, but they run at a much higher clock speed. This guide lays out the published specs side by side so you can see why. It doesn't promise matching frame rates, because we haven't tested any of this hardware.

## What Microsoft says the Series S has

[Xbox's Series S page](https://www.xbox.com/en-US/consoles/xbox-series-s) lists a custom RDNA 2 GPU with 20 compute units at 1.565 GHz and 4 teraflops. Memory is 10 GB of GDDR6 on a 128-bit bus, with 8 GB at 224 GB/s and 2 GB at 56 GB/s. The gaming resolution is listed as 1440p with a performance target of up to 120 FPS, and it's all digital with no disc drive.

[Wikipedia](https://en.wikipedia.org/wiki/Xbox_Series_X_and_Series_S) gives the same GPU as 4.006 teraflops and says the console is intended to render games nominally at 1440p, with an upscaler for 4K TVs. On the processor, it's an eight-core Zen 2. Sources disagree on its clock speed. Xbox's page lists 3.8 GHz (3.6 GHz with SMT), the same line as the Series X, while Wikipedia lists 3.6 GHz (3.4 GHz with SMT) for the Series S. Our [Series X vs Series S guide](/blog/xbox-series-x-vs-series-s-specs/) covers the differences between the two consoles.

You can see the full numbers on our [Xbox Series S console page](/consoles/xbox-series-s/).

## Series S vs the candidate graphics cards

Card figures come from Wikipedia's tables for the [Radeon RX 6000 series](https://en.wikipedia.org/wiki/Radeon_RX_6000_series), the RX 5000 series and the GeForce 16 series. Where one has a page in our [GPU database](/gpu/), the name links to it.

| Graphics chip | Architecture | Compute units | FP32 TFLOPS | Memory |
|---|---|---|---|---|
| Xbox Series S | Custom RDNA 2 | 20 | 4.0 | 10 GB, shared |
| [Radeon RX 6400](/gpu/radeon-rx-6400/) | RDNA 2 | 12 | 3.57 | 4 GB |
| [Radeon RX 6500 XT](/gpu/radeon-rx-6500-xt/) | RDNA 2 | 16 | 5.77 | 4 GB (8 GB versions exist) |
| [Radeon RX 6600](/gpu/radeon-rx-6600/) | RDNA 2 | 28 | 8.93 | 8 GB |
| Radeon RX 5500 XT | RDNA (first gen) | 22 | 5.20 | 4 GB or 8 GB |
| [GeForce GTX 1650 Super](/gpu/geforce-gtx-1650-super/) | Turing | 1,280 CUDA cores | 4.42 | 4 GB |

The RX 5500 XT isn't in our GPU database, which is why it has no link. The RX 6600 is in the table as a step up, not as a match. At 8.93 teraflops it has more than double the console's compute.

## Why the closest card depends on how you measure

**By teraflops, the RX 6400 is nearest.** Its 3.57 is the closest RDNA 2 figure to the Series S's 4.0. Our console pages use that kind of rule: the same maker, the same architecture family and a compute figure within 25% either way. The RX 6400 is the nearest RDNA 2 card by that measure.

**By compute units, the RX 6500 XT is nearest.** It has 16 against the Series S's 20, and the RX 6400 has 12. But the desktop cards make up for fewer units with speed. The RX 6400 boosts to 2,321 MHz and the RX 6500 XT to 2,815 MHz, against the console's 1.565 GHz. That's why the RX 6500 XT ends up at 5.77 teraflops with fewer units than the console.

**By older design, the RX 5500 XT and GTX 1650 Super come up.** The RX 5500 XT has 22 compute units and 5.20 teraflops. The GTX 1650 Super is rated at 4.42. Both predate RDNA 2, so neither has the console's RDNA 2 hardware ray tracing, and the GTX 1650 Super has only 4 GB of memory.

Teraflops compare fairly between chips of the same family. Across AMD and Nvidia they don't, which is why the GTX 1650 Super's 4.42 can't be set against the console's 4.0 as if it were the same measuring stick.

## Why the sources disagree

BGR's [Series S equivalent](https://www.bgr.com/2255560/amd-gpu-equivalent-to-xbox-series-s/) picks the Radeon RX 5500 XT or RX 6500 XT. It argues that the 5500 XT matches on memory and is close on clock speed, while the 6500 XT matches the architecture. It also compares how a couple of games behave on each, and notes that the 6500 XT's 4 GB of memory held it back in one of them. One caution: the article lists the Series S with 8 GB of memory, which matches only the faster of Microsoft's two pools. Microsoft lists 10 GB in total.

WePC's [equivalent page](https://wepc.com/gpu/faq/what-gpu-is-equivalent-to-the-xbox-series-s) picks the RX 5500 XT, with the GeForce GTX 1650 Super as the Nvidia counterpart. It says it based that on how the Series S performs in demanding PC games since launch. It also names the RX 6500 XT and GTX 1660 as alternatives.

So one source goes by architecture and another goes by observed game behavior. Neither is wrong, and neither can account for the fact that the console's games are tuned for one machine. Each writer picked a different thing to hold constant.

## Why "equivalent" is only approximate

**Memory is shared.** The Series S's 10 GB serves the whole system, and 8 GB of it runs at 224 GB/s. A desktop card has its own 4 GB or 8 GB on top of separate system RAM. The RX 6400 and RX 6500 XT also have modest memory bandwidth, 128 GB/s and 144 GB/s per Wikipedia, against the console's 224 GB/s on its main 8 GB.

**Both small RDNA 2 cards use a narrow connection.** Wikipedia lists a PCIe 4.0 x4 interface for the RX 6400 and RX 6500 XT. In an older motherboard with only PCIe 3.0, the card runs at that slower link speed.

**One machine, one target.** Series S games are tuned for exactly this hardware and a 1440p target. A PC game has to run on thousands of combinations.

**The rest of the machine.** The console pairs its GPU with an eight-core Zen 2 and a fast SSD. A matching graphics card in a PC with a much older processor won't behave the same. Our guide to [CPU and GPU bottlenecks](/blog/cpu-gpu-bottleneck-explained/) shows how to tell what's limiting you.

## Building a PC to match the Series S

If you're building toward Series S-class graphics, the table gives you the shape of it. A card in the RX 6400 to RX 6500 XT range, or an older GTX 1650 Super, is the territory. Because of the 4 GB memory limit, check how much video memory the games you want actually ask for before buying. Our post on [whether the GTX 1650 is still good for gaming](/blog/is-gtx-1650-still-good-for-gaming/) goes into that card in particular.

System memory matters too, since the console's 10 GB covers everything. Our [RAM for gaming guide](/blog/how-much-ram-for-gaming/) shows what publishers ask for.

## See where your own card lands

1. Open the [GPU detector](/gpu-detector/) to see which card your browser reports. On a laptop with two graphics chips it may show the integrated one.
2. Look it up in the [GPU database](/gpu/) and compare its architecture, memory and teraflops with the table above.
3. Open the [consoles index](/consoles/) to see how the Series S compares with other consoles.

If your card is at or above an RX 6500 XT or GTX 1650 Super, you're in the same neighborhood as the console on paper. If it's below that, the graphics card is the part to look at first.

## FAQ

### What GPU is equivalent to the Xbox Series S?
There's no exact match. The Radeon RX 6400 and RX 6500 XT are the closest by architecture, since all three use RDNA 2. Other sites name the Radeon RX 5500 XT or the GeForce GTX 1650 Super.

### Is the Series S like a GTX 1650 Super?
WePC names it as the Nvidia counterpart, and it's roughly similar by compute at 4.42 teraflops against the console's 4. It's a different architecture without hardware ray tracing, and it has only 4 GB of video memory.

### Is the Xbox Series S GPU better than the RX 6500 XT?
They're in the same range. The RX 6500 XT has a higher teraflop figure of 5.77 and a much higher clock, while the Series S has more compute units, 20 against 16, and a bigger shared memory pool.

### How many teraflops is the Xbox Series S?
Microsoft lists 4 teraflops, and Wikipedia gives 4.006. It's 20 RDNA 2 compute units running at 1.565 GHz.

### Is the Series S GPU like an RX 6600?
No, the RX 6600 is a step above it. It has 28 compute units and 8.93 teraflops, more than double the Series S's 4. If you buy one for a Series S-class PC, you're getting a good deal more graphics power than the console has.

## Sources

- [Xbox Series S tech specs (Xbox)](https://www.xbox.com/en-US/consoles/xbox-series-s)
- [Xbox Series X and Series S (Wikipedia)](https://en.wikipedia.org/wiki/Xbox_Series_X_and_Series_S)
- [Radeon RX 6000 series (Wikipedia)](https://en.wikipedia.org/wiki/Radeon_RX_6000_series)
- [Radeon RX 5000 series (Wikipedia)](https://en.wikipedia.org/wiki/Radeon_RX_5000_series)
- [GeForce 16 series (Wikipedia)](https://en.wikipedia.org/wiki/GeForce_16_series)
- [Which AMD GPU is equivalent to the Xbox Series S? (BGR)](https://www.bgr.com/2255560/amd-gpu-equivalent-to-xbox-series-s/)
- [What GPU is equivalent to the Xbox Series S? (WePC)](https://wepc.com/gpu/faq/what-gpu-is-equivalent-to-the-xbox-series-s)
