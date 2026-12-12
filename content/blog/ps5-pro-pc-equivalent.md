---
title: "PS5 Pro PC Equivalent: Which GPU and CPU Match It?"
description: "The PS5 Pro has no exact PC equivalent. See its specs next to RX and RTX candidates, why its teraflops are quoted three ways, and which CPU matches it."
publishDate: "2026-12-16"
publishAt: "2026-12-16T17:00:00.000Z"
order: 24
category: "Consoles"
tools: ["/consoles/", "/gpu/", "/gpu-detector/", "/check-my-pc-performance/", "/compare/"]
keywords: ["ps5 pro pc equivalent", "ps5 pro gpu equivalent", "ps5 pro vs rtx 4070", "ps5 pro teraflops", "ps5 pro vs rx 7800 xt"]
related: ["ps5-gpu-pc-equivalent", "ps5-vs-gaming-pc", "teraflops-explained-consoles"]
---
There isn't one PC graphics card that matches the PS5 Pro, and the people who've tried to name one don't agree. BGR's AMD article picks the Radeon RX 7700 XT or the RX 9060 XT, while its Nvidia article picks the GeForce RTX 5060 Ti. On raw size, the Pro's GPU has 60 compute units, the same count as the RX 6800 and RX 7800 XT.

The console's teraflop figure doesn't help, because it's quoted three different ways: 16.7, 18.05 and 33.5. This guide explains where each comes from, lists candidate PC cards with their published specs, and stays away from frame rates. We haven't tested any of this hardware, and the only fair comparisons need the same game, resolution and upscaler on both machines.

## What Sony has actually published

Sony's [PS5 Pro announcement](https://blog.playstation.com/2024/09/10/welcome-playstation-5-pro-the-most-visually-impressive-way-to-play-games-on-playstation/) is short on numbers. It says the GPU has 67% more compute units than the PS5's and the memory is 28% faster, for up to 45% faster rendering in gameplay. It says ray tracing runs at double, and at times triple, the speed of the PS5, and that an AI-driven upscaler called PSSR is included. The console ships with a 2 TB SSD and no disc drive.

What the post leaves out is any teraflop figure, a clock speed or a CPU description. Those come from other places, mostly [Wikipedia's PS5 Pro article](https://en.wikipedia.org/wiki/PlayStation_5_Pro), which is why the next table credits it.

## PS5 vs PS5 Pro, side by side

| Spec | PS5 | PS5 Pro | Source |
|---|---|---|---|
| GPU compute units | 36 | 60 | Wikipedia; Sony says 67% more |
| Max GPU clock | 2.23 GHz | 2.35 GHz | Wikipedia |
| Peak teraflops | 10.28 | 18.05 | Wikipedia |
| CPU | 8-core Zen 2, up to 3.5 GHz | 8-core Zen 2, up to 3.85 GHz | Wikipedia |
| Main memory | 16 GB GDDR6 | 16 GB GDDR6 plus 2 GB DDR5 for the system | Wikipedia |

Thirty-six compute units to 60 is a 67% increase, which matches Sony's wording. Our [console specs](/consoles/) section has the rest of the details for the [PS5 Pro](/consoles/ps5-pro/) and lets you compare it with other consoles.

## Why you see three teraflop numbers

**18.05 TFLOPS.** This is what Wikipedia lists as the peak for 60 compute units at 2.35 GHz. The same method gives the base PS5 its 10.28 figure with 36 compute units at 2.23 GHz, so the two are calculated alike.

**16.7 TFLOPS.** Wikipedia's footnote says Sony advertised this number for the Pro, but also confirmed a maximum GPU clock of 2.35 GHz, which puts the peak at 18.05. The 16.7 figure fits the "67% more" claim, because adding 67% to roughly 10 teraflops lands near 16.7. That calculation ignores the Pro's higher clock, which is why it comes out lower.

**33.5 and 36.1 TFLOPS.** These came from pre-launch leaks. Notebookcheck reports that Digital Foundry found a 2.35 GHz boost clock in Sony's developer documents, and that 60 compute units at that clock gives a theoretical 36.1 TFLOPS. It worked backward from 33.5 and got about 2.18 GHz. The 36.1 figure is exactly double 18.05, and 33.5 is double Sony's 16.7. That doubling is what you get from counting AMD's dual-issue FP32 trick. Our own GPU data notes the same thing for Radeon RX 7000 cards, which is why their teraflop figures look so large.

Sony's Mark Cerny called the 33.5 number wrong, according to [Gizmodo's report](https://gizmodo.com/the-ps5-pro-is-selling-well-sony-finally-explains-how-it-works-2000540853). He also said that doubling a GPU's teraflops doesn't necessarily double its performance, a habit he called flopflation. Our [teraflops guide](/blog/teraflops-explained-consoles/) explains why the figure is a weak yardstick.

For comparing the Pro with the base PS5, the like-for-like pair is 18.05 against 10.28. None of the three transfers cleanly to an Nvidia card.

## Why no card is an exact match

The Pro's GPU isn't a desktop design. Wikipedia describes it as a mixed design based on RDNA 2 and RDNA 3 with RDNA 4 ray tracing cores, and Cerny called it a hybrid, "RDNA 2.x," that mixes features from several AMD generations. He said it doesn't use more RDNA 3 technology because one game package has to support both the PS5 and the Pro.

That's why our [console page](/consoles/ps5-pro/) doesn't name a single equivalent for the Pro. For the base PS5, the answer was easy: same generation, same compute unit count, so the RX 6700 is the clear match, as we explain in our [PS5 GPU equivalent guide](/blog/ps5-gpu-pc-equivalent/). The Pro has no such twin.

**Upscaling.** Sony's PSSR is an AI-driven upscaler that runs on the console. PC cards use their own: Nvidia has DLSS and AMD has FSR, and BGR notes that RTX 50 cards add multi-frame generation, which the Pro can't match. These are different technologies from different companies, so don't expect a PC with a similar GPU to produce the same image as the console. PS5 Pro-enhanced features also only appear in games that have been updated for the Pro.

## Candidate PC cards and their published specs

This table lists cards people ask about, with specs from our [GPU database](/gpu/) and Wikipedia. Compute units and Nvidia's SMs are different building blocks, so don't compare those two columns directly.

| Card | Architecture | Compute units or SMs | Memory | Why it's here |
|---|---|---|---|---|
| [RX 6800](/gpu/radeon-rx-6800/) | RDNA 2 | 60 CU | 16 GB GDDR6 | Same compute unit count as the Pro |
| [RX 7700 XT](/gpu/radeon-rx-7700-xt/) | RDNA 3 | 54 CU | 12 GB GDDR6 | Named by BGR's AMD article |
| [RX 7800 XT](/gpu/radeon-rx-7800-xt/) | RDNA 3 | 60 CU | 16 GB GDDR6 | Same compute unit count; often searched |
| RX 9060 XT | RDNA 4 | 32 CU | 8 GB or 16 GB GDDR6 | Named by BGR's AMD article |
| [RTX 4070](/gpu/geforce-rtx-4070/) | Ada Lovelace | 46 SMs | 12 GB GDDR6X | Often searched; none of our sources names it |
| [RTX 5060 Ti](/gpu/geforce-rtx-5060-ti/) | Blackwell | 36 SMs | 16 GB GDDR7 (an 8 GB version exists) | Named by BGR's Nvidia article |

The RX 9060 XT row has no link because it isn't in our database yet. Its figures come from Wikipedia's RX 9000 series page. The RTX 4070 and RX 7800 XT are here because people search for them, not because a source we read picked them.

## Where the sources disagree, and why

[BGR's AMD article](https://www.bgr.com/2249912/amd-gpu-equivalent-to-playstation-5-pro/) splits its answer between the RX 7700 XT and the RX 9060 XT. It gives the newer card the edge for ray tracing, a feature the Pro improved, and the author admits the benchmark data is limited and inconsistent. Some of the comparisons it found weren't like-for-like, with the console and the PC running at different resolutions or upscalers.

[BGR's Nvidia article](https://www.bgr.com/2255965/nvidia-gpu-equivalent-to-playstation-5-pro/) picks the RTX 5060 Ti, says its specs and clocks are similar, and concedes that sometimes the card wins and sometimes the console does. It also says no Nvidia card can be an exact match, since the Pro's GPU is custom AMD hardware.

Neither article is wrong. They're answering a question that has no clean answer, because the result changes with the game, the upscaler and the frame rate cap. That's why we won't pick a winner.

## What about the CPU?

The Pro's processor is an 8-core Zen 2 design with a maximum clock of 3.85 GHz, per Wikipedia. The nearest desktop match on paper is an 8-core Zen 2 chip such as the Ryzen 7 3700X, which our [CPU database](/cpu/) lists with 8 cores, 16 threads and clocks up to 4.4 GHz.

The Pro's memory is one 16 GB GDDR6 pool plus 2 GB of DDR5 for system tasks, per Wikipedia. A PC splits it, with video memory on the card and separate system RAM. Our [comparison tool](/compare/) puts two CPUs, or two GPUs, side by side.

## See how your own PC compares

1. Open the [GPU detector](/gpu-detector/) to see which graphics card your browser reports.
2. Look it up in the [GPU database](/gpu/) and compare its architecture and memory with the table above.
3. Visit the [PS5 Pro page](/consoles/ps5-pro/) for the console's specs, and run the [PC performance test](/check-my-pc-performance/) for a rough in-browser check of your own hardware. It isn't a console comparison.

If you're deciding between building a PC and buying the console, [PS5 vs gaming PC](/blog/ps5-vs-gaming-pc/) walks through that choice.

## FAQ

### What is the PS5 Pro's PC equivalent?
There isn't an exact one. Its GPU has 60 compute units, but it's a hybrid of several AMD generations. BGR's AMD article suggests the RX 7700 XT or RX 9060 XT, and its Nvidia article suggests the RTX 5060 Ti. All three are rough matches, not spec twins.

### How many teraflops is the PS5 Pro?
It depends on the source. Wikipedia lists 18.05 teraflops at the maximum 2.35 GHz clock, and notes Sony advertised 16.7. Leaked documents suggested around 33.5, which Mark Cerny called wrong. For comparing against the base PS5's 10.28, use 18.05.

### Is the PS5 Pro as good as an RTX 4070?
Specs alone can't answer that. No source we read names the RTX 4070 as a match, and the PS5 Pro's teraflops don't convert to Nvidia's. A fair comparison needs the same game, resolution and upscaler on both.

### Is the PS5 Pro like an RX 7800 XT?
They share a compute unit count of 60, but the Pro's GPU mixes RDNA 2, RDNA 3 and RDNA 4 technology and the RX 7800 XT is a full RDNA 3 design. It's a convenient yardstick, not a confirmed match.

### What CPU does the PS5 Pro have?
An 8-core Zen 2 processor with a maximum clock of 3.85 GHz, per Wikipedia. Sony's announcement doesn't describe the CPU, so that clock speed isn't an official Sony figure.

## Sources

- [Welcome PlayStation 5 Pro (PlayStation.Blog)](https://blog.playstation.com/2024/09/10/welcome-playstation-5-pro-the-most-visually-impressive-way-to-play-games-on-playstation/)
- [PlayStation 5 Pro (Wikipedia)](https://en.wikipedia.org/wiki/PlayStation_5_Pro)
- [PlayStation 5 (Wikipedia)](https://en.wikipedia.org/wiki/PlayStation_5)
- [PS5 Pro leaked specs and TFLOPS discussion (Notebookcheck)](https://www.notebookcheck.net/PlayStation-5-Pro-GPU-potentially-offers-higher-than-33-5-TFLOPs-of-performance-alongside-more-cache-and-VRS-support.834697.0.html)
- [The PS5 Pro is selling well, Sony finally explains how it works (Gizmodo)](https://gizmodo.com/the-ps5-pro-is-selling-well-sony-finally-explains-how-it-works-2000540853)
- [Which AMD GPU Is Equivalent To The PlayStation 5 Pro? (BGR)](https://www.bgr.com/2249912/amd-gpu-equivalent-to-playstation-5-pro/)
- [Which Nvidia GPU Is Equivalent To The PlayStation 5 Pro? (BGR)](https://www.bgr.com/2255965/nvidia-gpu-equivalent-to-playstation-5-pro/)
- [Radeon RX 9000 series (Wikipedia)](https://en.wikipedia.org/wiki/Radeon_RX_9000_series)
- [Radeon RX 7000 series (Wikipedia)](https://en.wikipedia.org/wiki/Radeon_RX_7000_series)
- [Radeon RX 6000 series (Wikipedia)](https://en.wikipedia.org/wiki/Radeon_RX_6000_series)
