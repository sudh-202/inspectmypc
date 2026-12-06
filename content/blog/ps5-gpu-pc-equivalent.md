---
title: "What PC Graphics Card Is the PS5 Equivalent To?"
description: "The PS5 GPU equivalent on PC is closest to a Radeon RX 6700, or roughly an RTX 2070 Super from Nvidia. See the published specs side by side and the caveats."
publishDate: "2099-01-01"
order: 8
category: "Consoles"
tools: ["/consoles/", "/gpu/", "/gpu-detector/", "/check-my-pc-performance/"]
keywords: ["ps5 gpu equivalent", "what gpu is the ps5 equivalent to", "ps5 equivalent nvidia gpu", "ps5 vs rtx 3060 ti", "ps5 vs rx 6700"]
related: ["ps5-vs-gaming-pc", "how-to-check-gpu-windows-11", "how-much-vram-do-i-have"]
---
The closest PC graphics card to the PS5 is AMD's Radeon RX 6700, the 10 GB card without "XT" in the name. Both are built on AMD's RDNA 2 architecture with 36 compute units, and the desktop card simply runs at a higher clock speed. If you want an Nvidia name, the GeForce RTX 2070 Super is the usual answer, and the RTX 3060 Ti sits a little above the console.

"Equivalent" needs a caveat, though. A PS5 isn't a PC with a graphics card plugged into it. Its GPU shares one pool of memory with the processor, and every game is tuned for that single machine. So this comparison sticks to published specs and explains its reasoning. It won't promise you matching frame rates, because nobody honestly can.

## The PS5's GPU specs, from Sony

Sony [published the hardware specs in March 2020](https://blog.playstation.com/2020/03/18/unveiling-new-details-of-playstation-5-hardware-technical-specs/). The graphics side is a custom AMD Radeon chip based on RDNA 2 with ray tracing acceleration, running at a variable frequency of up to 2.23 GHz. Sony's table rounds its compute power to 10.3 teraflops, and the exact figure usually quoted is 10.28. It's paired with 16 GB of GDDR6 memory with 448 GB/s of bandwidth.

[Wikipedia's PS5 spec table](https://en.wikipedia.org/wiki/PlayStation_5) adds the detail that matters most for finding a PC match: the GPU has 36 compute units. A compute unit is AMD's building block for a Radeon GPU, so two chips of the same generation with the same count are doing the same amount of work per clock tick.

## PS5 vs RX 6700, RX 6700 XT and RTX 3060 Ti

Here's the console next to the three desktop cards people compare it with most. The card figures come from Wikipedia's GPU tables, which are also what our [GPU database](/gpu/) is built from.

| Spec | PS5 | Radeon RX 6700 | Radeon RX 6700 XT | GeForce RTX 3060 Ti |
|---|---|---|---|---|
| Architecture | Custom AMD RDNA 2 | AMD RDNA 2 | AMD RDNA 2 | Nvidia Ampere |
| Compute units | 36 | 36 | 40 | Different design |
| Peak compute (FP32) | 10.28 TFLOPS | 11.29 TFLOPS | 13.2 TFLOPS | 16.2 TFLOPS |
| Memory | 16 GB GDDR6, shared with the CPU | 10 GB GDDR6 | 12 GB GDDR6 | 8 GB GDDR6 |
| Memory bandwidth | 448 GB/s | 320 GB/s | 384 GB/s | 448 GB/s |
| Hardware ray tracing | Yes | Yes | Yes | Yes |
| Launched | November 2020 | June 2021 | March 2021 | December 2020 |

## Why the RX 6700 is the closest match

Three things line up.

The architecture generation is the same. The PS5's chip and the RX 6700 are both RDNA 2, the first Radeon generation with hardware ray tracing.

The size is the same. Both have 36 compute units, so the only on-paper difference in raw compute is clock speed. The PS5 tops out at 2.23 GHz and the RX 6700 boosts to 2.45 GHz, which is why its peak figure is 11.29 teraflops against 10.28. That's about 10% more on paper.

The feature set is the same generation too, so a game that uses ray tracing on PS5 has the matching hardware feature on the card.

The RX 6700 XT is the same idea one size up, with 40 compute units, 13.2 teraflops and 12 GB of memory. [BGR's AMD comparison](https://bgr.com/2252854/amd-gpu-equivalent-to-playstation-5) picks it as the nearest match and describes it as slightly more powerful than the console. If you're shopping for a card to match or beat a PS5 with some headroom, that's the sensible reading. If you're asking which card is most like the chip inside the console, it's the plain RX 6700.

## The Nvidia answer: RTX 2070 Super, with the 3060 Ti above it

Nvidia cards use a completely different design, so there's no compute-unit count to line up. You have to go by overall performance class.

[BGR's Nvidia comparison](https://bgr.com/2233620/nvidia-gpu-equivalent-to-playstation-5) lands on the RTX 2070 Super as the closest match, while saying plainly that no exact equivalent exists. The 2070 Super is a Turing-generation card with 8 GB of GDDR6 and hardware ray tracing. The RTX 3060 Ti gets compared with the PS5 a lot, but the same article says it isn't quite the right match and is closer to an Xbox Series X.

This is where teraflops stop being useful. The 2070 Super is listed at 9.06 teraflops, below the PS5's 10.28. The 3060 Ti is listed at 16.2, far above it. Yet both sit in the same neighborhood as the console in practice. Teraflops rank chips well inside one family, like the PS5, RX 6700 and RX 6700 XT. They don't translate between AMD and Nvidia, or even between generations from the same company.

## Why "equivalent" is only approximate

**Shared memory.** The PS5's 16 GB is the whole system's memory. The game's code, the operating system and the graphics data all live in it. A PC with an RX 6700 has 10 GB reserved for graphics on the card plus separate system RAM. Neither setup is simply bigger than the other, and how a console game splits its 16 GB varies from game to game.

**One target.** Every PS5 has the same parts, so developers tune their games around exactly that hardware. A PC version has to run on thousands of combinations, and some ports are better optimized than others.

**The rest of the machine.** The PS5 pairs its GPU with an eight-core Zen 2 processor at up to 3.5 GHz and a fast SSD. Put an RX 6700 in a PC with a much older processor and the graphics card won't be what holds you back. Our guide to [CPU and GPU bottlenecks](/blog/cpu-gpu-bottleneck-explained/) shows how to tell.

**Settings aren't labeled.** Console games don't publish which PC preset their quality and performance modes correspond to, so "same GPU" doesn't guarantee "same picture".

## What Sony's own PC ports ask for

Sony sells many of its PS5 games on Steam now, and the recommended graphics cards on those store pages are a useful cross-check. These lines were on Steam on December 6, 2026.

| Sony game on Steam | Recommended graphics card |
|---|---|
| God of War Ragnarök | RTX 2060 Super, RX 5700 or Arc A770 |
| Marvel's Spider-Man 2 | RTX 3060 or RX 5700 |
| The Last of Us Part II Remastered | RTX 3060 or RX 5700 |
| Horizon Forbidden West Complete Edition | RTX 3060 or RX 5700 |

Steam's text doesn't say these cards reproduce the PS5 version, so don't read them as Sony's own equivalence. What they show is where Sony's port teams think these games play comfortably: the RX 5700, an older-generation Radeon without hardware ray tracing, and Nvidia cards from the RTX 2060 Super to the RTX 3060. If your card is at or above the RX 6700, you're past what Sony recommends for its own games.

## What about the PS5 Pro?

The PS5 Pro is a different comparison. Sony's [launch announcement](https://blog.playstation.com/2024/09/10/welcome-playstation-5-pro-the-most-visually-impressive-way-to-play-games-on-playstation/) says its GPU has 67% more compute units than the PS5 and 28% faster memory, for up to 45% faster rendering, plus faster ray tracing and an AI upscaler called PSSR.

Sixty-seven percent more than 36 works out to 60 compute units, which matches Wikipedia's table. That's the same count as a Radeon RX 6800, although the Pro's chip mixes in newer technology, so it isn't a like-for-like match the way the base PS5 and RX 6700 are.

You'll see two teraflop numbers for the Pro. Wikipedia lists 18.05 at the chip's 2.35 GHz maximum clock, and notes that a lower 16.7 figure, which first surfaced in pre-launch leaks, has also been attributed to Sony. They describe the same chip at different clock speeds. Sony's public announcement doesn't quote either one.

## See how your own card compares

1. Open the [GPU detector](/gpu-detector/) to see which graphics card your browser reports. On a laptop with two graphics chips it may show the integrated one, and our guide to [checking your GPU in Windows 11](/blog/how-to-check-gpu-windows-11/) covers how to see both.
2. Look your card up in the [GPU database](/gpu/) and compare its architecture, memory and compute figure with the table above. Remember the teraflop number is only a fair comparison against other RDNA 2 cards.
3. Open the [console specs page](/consoles/) to see the PS5 and other consoles next to their nearest PC parts.
4. Run the [PC performance test](/check-my-pc-performance/) for an in-browser CPU and GPU benchmark. It's a rough check that your hardware is performing as it should, not a console comparison.

If your card sits at or above the RX 6700 or RTX 2070 Super, your PC has PS5-class graphics, give or take the caveats above. If it's below, that's the part to upgrade first, and [PS5 vs gaming PC](/blog/ps5-vs-gaming-pc/) walks through whether that's worth it compared with buying the console.

## FAQ

### What GPU is the PS5 equivalent to?
The closest match is AMD's Radeon RX 6700. It uses the same RDNA 2 architecture and the same 36 compute units as the PS5's graphics chip, running at a slightly higher clock speed. The match is approximate because the console shares its memory with the CPU and games are tuned specifically for it.

### What Nvidia GPU is equivalent to the PS5?
The GeForce RTX 2070 Super is the Nvidia card most often named as the closest match. Nvidia uses a different GPU design from the AMD chip in the console, so it's a performance-class comparison and not a spec-for-spec one.

### Is the PS5 as powerful as an RTX 3060 Ti?
Not quite. The RTX 3060 Ti is generally placed a little above the PS5, and BGR's comparison puts it closer to an Xbox Series X. It has 8 GB of dedicated memory, while the PS5 shares 16 GB between its CPU and GPU.

### Is the RX 6700 the same chip as the PS5 GPU?
No. The PS5 uses a custom AMD chip that combines the processor and graphics in one package. The RX 6700 is a separate desktop card with the same architecture generation and compute unit count, which is why it's the closest comparison.

### How many teraflops is the PS5?
The PS5's GPU is rated at 10.28 teraflops, which Sony rounds to 10.3 in its spec table. Teraflops only compare fairly between chips of the same family, so the number doesn't tell you how the PS5 stacks up against an Nvidia card.

## Sources

- [Unveiling New Details of PlayStation 5: Hardware Technical Specs (PlayStation.Blog)](https://blog.playstation.com/2020/03/18/unveiling-new-details-of-playstation-5-hardware-technical-specs/)
- [Welcome PlayStation 5 Pro (PlayStation.Blog)](https://blog.playstation.com/2024/09/10/welcome-playstation-5-pro-the-most-visually-impressive-way-to-play-games-on-playstation/)
- [PlayStation 5 (Wikipedia)](https://en.wikipedia.org/wiki/PlayStation_5)
- [Radeon RX 6000 series (Wikipedia)](https://en.wikipedia.org/wiki/Radeon_RX_6000_series)
- [GeForce RTX 30 series (Wikipedia)](https://en.wikipedia.org/wiki/GeForce_RTX_30_series)
- [GeForce RTX 20 series (Wikipedia)](https://en.wikipedia.org/wiki/GeForce_RTX_20_series)
- [Which Nvidia GPU Is Equivalent To The PlayStation 5? (BGR)](https://bgr.com/2233620/nvidia-gpu-equivalent-to-playstation-5)
- [Which AMD GPU Is Equivalent To The PlayStation 5? (BGR)](https://bgr.com/2252854/amd-gpu-equivalent-to-playstation-5)
- [God of War Ragnarök on Steam](https://store.steampowered.com/app/2322010/)
- [Marvel's Spider-Man 2 on Steam](https://store.steampowered.com/app/2651280/)
- [The Last of Us Part II Remastered on Steam](https://store.steampowered.com/app/2531310/)
- [Horizon Forbidden West Complete Edition on Steam](https://store.steampowered.com/app/2420110/)
