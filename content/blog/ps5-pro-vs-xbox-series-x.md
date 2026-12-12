---
title: "PS5 Pro vs Xbox Series X: Specs Compared Side by Side"
description: "PS5 Pro vs Xbox Series X specs side by side: 60 vs 52 compute units, 16.7 or 18.05 vs 12 teraflops, memory, CPU, and why Sony's figures get quoted three ways."
publishDate: "2026-12-21"
publishAt: "2026-12-21T17:00:00.000Z"
order: 39
category: "Consoles"
tools: ["/consoles/", "/gpu/", "/gpu-detector/"]
keywords: ["ps5 pro vs xbox series x", "ps5 pro vs series x specs", "is ps5 pro more powerful than xbox series x", "ps5 pro teraflops vs series x", "series x vs ps5 pro graphics"]
related: ["ps5-vs-ps5-pro-specs", "xbox-series-x-vs-series-s-specs", "teraflops-explained-consoles"]
---
On paper, the PS5 Pro is the more powerful console. Its GPU has 60 compute units against the Series X's 52, and Sony's advertised 16.7 teraflops compares with Microsoft's 12. The CPUs are close to a tie, because both are eight-core Zen 2 designs running at almost the same clock speed.

The catch is that the Pro's teraflop number gets quoted three ways, and Sony's announcement skipped most of the spec sheet. This guide sorts out which figures come from Sony, Microsoft or Wikipedia, and what each one does and doesn't tell you. There are no frame rates here, because we haven't tested either console and won't invent numbers.

## PS5 Pro vs Xbox Series X specs

Sony's [PS5 Pro announcement](https://blog.playstation.com/2024/09/10/welcome-playstation-5-pro-the-most-visually-impressive-way-to-play-games-on-playstation/) gives percentages, not totals. The raw numbers for the Pro come from [Wikipedia's PS5 Pro article](https://en.wikipedia.org/wiki/PlayStation_5_Pro), and the Series X figures from [Xbox's own spec page](https://www.xbox.com/en-US/consoles/xbox-series-x). The last column is my arithmetic on those numbers.

| Spec | PS5 Pro | Xbox Series X | What it means |
|---|---|---|---|
| GPU compute units | 60 | 52 | Pro has about 15% more |
| Max GPU clock | 2.35 GHz | 1.825 GHz | Pro clocks about 29% higher |
| Peak compute | 16.7 or 18.05 TFLOPS | 12 TFLOPS | Roughly 40 to 50% more on paper |
| CPU | 8-core Zen 2, up to 3.85 GHz | 8-core Zen 2, 3.8 GHz (3.6 with SMT) | Close to a tie |
| Main memory | 16 GB GDDR6 plus 2 GB DDR5 | 16 GB GDDR6 | Same main pool |
| Memory speed | 28% faster than PS5 | 10 GB at 560 GB/s, 6 GB at 336 GB/s | Different layouts |
| Storage | 2 TB SSD | 1 TB SSD (2 TB on the Galaxy Black edition) | Pro has more as standard |
| Disc drive | None built in | 4K UHD Blu-ray on disc models | Pro needs an add-on |

You can see both on our console pages, the [PS5 Pro](/consoles/ps5-pro/) and the [Xbox Series X](/consoles/xbox-series-x/), or put them next to other machines on the [consoles index](/consoles/).

## The GPU: 60 compute units against 52

A compute unit is AMD's building block for a Radeon GPU. More of them, running faster, means more raw calculation per second. The Pro has both: 15% more units and a clock about 29% higher, per Wikipedia and Microsoft.

That's where the comparison gets less tidy. The Series X uses AMD's RDNA 2 design. Wikipedia describes the Pro's GPU as a mix of RDNA 2 and RDNA 3 technology with RDNA 4 ray tracing cores. So the two chips aren't built from the same blueprint, and a compute unit on each isn't strictly the same unit of work.

Sony's own performance claim is relative to the base PS5, not the Series X. It says the Pro has 67% more compute units than the PS5 and up to 45% faster rendering for gameplay. It also says ray tracing runs at double, and at times triple, the speed of the PS5. We don't have a Sony number for how it stacks up against Microsoft's console, and I won't make one.

## Why the PS5 Pro has three teraflop numbers

You'll see 16.7, 18.05 and 33.5 for the same machine.

**16.7 TFLOPS** is the figure Sony advertised. Tom's Hardware, reporting on a PS5 Pro [technical seminar](https://www.tomshardware.com/video-games/playstation/playstation-5-pro-specifications-thoroughly-explained-flopflation-debunked-by-ps5-system-architect-mark-cerny) by Sony's Mark Cerny, put it as 16.7 against the base PS5's 10.

**18.05 TFLOPS** is the peak Wikipedia calculates for 60 compute units at the confirmed maximum clock of 2.35 GHz. Wikipedia's footnote says Sony advertised 16.7 but confirmed the 2.35 GHz clock, which gives 18.05. My own check agrees. Sixty units times 64 shaders times two operations times 2.35 GHz comes to 18.05, and about 2.17 GHz gives 16.7.

**33.5 TFLOPS** is double 16.7. It came from pre-launch leaks that counted a dual-issue trick found in newer AMD designs. Tom's Hardware's headline says Cerny debunked it as "flopflation".

Microsoft's number is simpler. The Series X is listed at 12 teraflops, which Wikipedia lists as 12.155, so the fair comparison is 12 against either 16.7 or 18.05. That's 39% to 49% more on paper, depending on which one you use. For more on the three numbers, our [PS5 Pro PC equivalent](/blog/ps5-pro-pc-equivalent/) guide goes into detail, and [teraflops explained](/blog/teraflops-explained-consoles/) covers why the figure is a limited yardstick.

## CPU: effectively a tie

Both consoles use eight Zen 2 cores. Xbox's page lists the Series X at 3.8 GHz, or 3.6 GHz with SMT enabled. Wikipedia gives the Pro a maximum of 3.85 GHz. Sony's announcement doesn't describe the CPU at all, so treat the 3.85 figure as Wikipedia's, not Sony's.

On those numbers the processors are within a few percent of each other. If you hear that one console has a much faster CPU, the spec sheets don't say that.

## Memory: same size, different shape

Both consoles have 16 GB of GDDR6 as their main pool. The differences are in how it's arranged.

The Pro adds 2 GB of DDR5 for system tasks, according to Wikipedia. Sony's [teardown post](https://blog.playstation.com/2025/04/21/playstation-5-pro-teardown-an-inside-look-at-the-most-advanced-playstation-console-to-date/) confirms a ninth memory chip that's DDR5 and dedicated to the slower processing, with the eight GDDR6 chips handling gameplay. It also says those GDDR6 chips are faster than the ones in earlier models. Sony doesn't give a capacity or bandwidth in that post.

The announcement's only speed claim is 28% faster memory than the PS5, which has 448 GB/s. The arithmetic puts that at about 573 GB/s, but that's my calculation and Sony hasn't published the figure.

The Series X splits its memory in two. Ten gigabytes run at 560 GB/s and six run at 336 GB/s, per Xbox. Wikipedia says about 13.5 GB of the 16 GB is available to games. I haven't found a Sony figure for the Pro.

## Features that aren't on a spec table

The Pro includes PlayStation Spectral Super Resolution, or PSSR, an AI upscaler that Sony says uses machine learning. Sony's caveat is that its performance features apply to select games enhanced for the Pro and vary by game. That's the practical limit on any Pro advantage: a game has to be patched for it.

Both consoles support hardware ray tracing and output 4K. Xbox lists up to 120 FPS and up to 8K HDR for the Series X, and Sony lists 60 and 120 Hz displays and 8K support for the Pro.

## Pros and cons of the PS5 Pro against the Series X

### Pros of the PS5 Pro
- More compute units and a higher peak compute figure on paper
- Faster ray tracing than the base PS5, per Sony, plus the PSSR upscaler
- 2 TB of storage as standard
- A separate DDR5 chip handles system tasks, leaving the faster GDDR6 chips to gameplay, per Sony

### Cons of the PS5 Pro
- No disc drive built in, so a disc player is an extra purchase
- Pro-specific upgrades only appear in games that have been enhanced for it
- Sony published fewer spec numbers, and the ones that exist are quoted inconsistently
- No Sony figure for memory bandwidth, while Microsoft lists both Series X pools

## Which one should you choose

**You care about the library.** Look at the games you want first. The hardware gap isn't big enough on paper to outweigh a game you can only play on one of them.

**You want the most powerful of the two.** On the published numbers, that's the Pro, but I can't say how big the difference is in a given game.

**You still play from discs.** The Series X disc model has a built-in drive. The Pro needs an add-on.

Prices change often and differ by country, so check a current retailer listing instead of relying on an old article.

If you're weighing consoles against a gaming PC, the [GPU detector](/gpu-detector/) shows which graphics card your browser reports, and the [GPU database](/gpu/) lists published specs for desktop cards. Keep in mind that a console GPU shares memory with the processor, so a PC card is only an approximate match.

## FAQ

### Is the PS5 Pro more powerful than the Xbox Series X?
On paper, yes. The Pro's GPU has 60 compute units against 52 and is listed at 16.7 or 18.05 teraflops against 12. How that translates to a specific game depends on the game, and neither company publishes a direct comparison.

### How many teraflops is the PS5 Pro compared with the Series X?
Sony advertised 16.7 teraflops for the Pro, and Wikipedia calculates 18.05 at its maximum clock. Microsoft lists the Series X at 12. A 33.5 figure circulated before launch but doubles the real number.

### Does the PS5 Pro have a disc drive?
Not built in. Sony sells an Ultra HD Blu-ray disc drive separately. The Series X comes with a 4K UHD Blu-ray drive on its disc models, and the Digital Edition has none.

### Do they have the same CPU?
They use the same type, an eight-core AMD Zen 2. Xbox lists 3.8 GHz for the Series X, and Wikipedia lists a 3.85 GHz maximum for the Pro, so the two are nearly identical on paper.

### How much memory does each have?
Both have 16 GB of GDDR6. The Pro adds 2 GB of DDR5 for system tasks. The Series X splits its memory into a 10 GB pool at 560 GB/s and a 6 GB pool at 336 GB/s.

## Sources

- [Welcome PlayStation 5 Pro (PlayStation.Blog)](https://blog.playstation.com/2024/09/10/welcome-playstation-5-pro-the-most-visually-impressive-way-to-play-games-on-playstation/)
- [PlayStation 5 Pro Teardown (PlayStation.Blog)](https://blog.playstation.com/2025/04/21/playstation-5-pro-teardown-an-inside-look-at-the-most-advanced-playstation-console-to-date/)
- [PlayStation 5 Pro (Wikipedia)](https://en.wikipedia.org/wiki/PlayStation_5_Pro)
- [Xbox Series X tech specs (Xbox)](https://www.xbox.com/en-US/consoles/xbox-series-x)
- [Xbox Series X and Series S (Wikipedia)](https://en.wikipedia.org/wiki/Xbox_Series_X_and_Series_S)
- [PS5 Pro specifications explained by Mark Cerny (Tom's Hardware)](https://www.tomshardware.com/video-games/playstation/playstation-5-pro-specifications-thoroughly-explained-flopflation-debunked-by-ps5-system-architect-mark-cerny)
