---
title: "Xbox Series X vs Series S: Specs Difference Explained"
description: "Xbox Series X vs Series S specs side by side: 12 vs 4 teraflops, 16 vs 10 GB of memory, 4K vs 1440p, the disc drive and the closest PC graphics cards."
publishDate: "2026-12-17"
publishAt: "2026-12-17T05:30:00.000Z"
order: 25
category: "Consoles"
tools: ["/consoles/", "/gpu/", "/screen-resolution/"]
keywords: ["xbox series x vs series s specs", "series s vs series x difference", "is series s 1440p", "series s teraflops", "series x vs s ram"]
related: ["ps5-gpu-pc-equivalent", "xbox-series-s-pc-equivalent", "teraflops-explained-consoles"]
---
The Series X has three times the graphics power of the Series S on paper: 12 teraflops against 4, from 52 compute units against 20. It also has 16 GB of memory to the Series S's 10 GB, a 4K target to the Series S's 1440p, and a disc drive the Series S doesn't have. The processor is the same eight-core Zen 2 design in both.

That's the whole story in one breath. The rest of this page is what those numbers mean when you're choosing between them, what the two consoles share, and which desktop graphics cards they sit closest to. Every figure comes from Microsoft's own pages unless it says Wikipedia, and there are no frame rates here, because we haven't benchmarked these consoles.

## Series X vs Series S specs side by side

Microsoft publishes full spec sheets for the [Series X](https://www.xbox.com/en-US/consoles/xbox-series-x) and the [Series S](https://www.xbox.com/en-US/consoles/xbox-series-s), and both launched on November 10, 2020. This table pulls the lines that differ, plus the ones that don't.

| Spec | Xbox Series X | Xbox Series S |
|---|---|---|
| GPU | Custom RDNA 2, 52 compute units at 1.825 GHz | Custom RDNA 2, 20 compute units at 1.565 GHz |
| Compute power | 12 TFLOPS | 4 TFLOPS |
| CPU | 8 cores, custom Zen 2 | 8 cores, custom Zen 2 |
| Memory | 16 GB GDDR6, 320-bit bus | 10 GB GDDR6, 128-bit bus |
| Memory speed | 10 GB at 560 GB/s, 6 GB at 336 GB/s | 8 GB at 224 GB/s, 2 GB at 56 GB/s |
| Internal storage | 1 TB (2 TB on the Galaxy Black edition) | 512 GB or 1 TB |
| Resolution listed | True 4K | 1440p |
| Frame rate target | Up to 120 FPS | Up to 120 FPS |
| Disc drive | 4K UHD Blu-ray on disc models | None, all digital |
| Size and weight | 15.1 x 15.1 x 30.1 cm, 9.8 lb | 6.5 x 15.1 x 27.5 cm, 4.25 lb |

Do the arithmetic and the gaps are clear. The Series X has 3x the teraflops, 2.6x the compute units and 1.6x the memory. It's also about 2.3 times heavier.

## The GPU: 12 teraflops vs 4

A teraflop is a trillion floating-point calculations a second, and it's a rough measure of how much raw work a graphics chip can do. Both consoles use the same RDNA 2 architecture, so for this pair the comparison is fair. Between different brands or generations it isn't, and our guide to [teraflops explained for consoles](/blog/teraflops-explained-consoles/) covers why.

Microsoft rounds both numbers. Wikipedia lists 12.155 TFLOPS for the Series X and 4.006 for the Series S, which is the same thing with the decimals left in.

The Series S's chip also runs slower: 1.565 GHz against 1.825 GHz. Fewer units at a lower clock is how you get from 12 to 4. Microsoft's launch post for the Series S says it was designed for 1440p at 60 frames per second, with support for up to 120, and calls resolution the primary difference between the two consoles.

## Is the Series S 1440p?

That's what Microsoft says it's built for. The Series S spec page lists 1440p as its gaming resolution, while the Series X page says true 4K. Both pages give an "up to 120 FPS" performance target and list HDMI variable refresh rate.

Two caveats. A "gaming resolution" is a target, and each game decides for itself what it renders. And the Series S isn't locked to a 1440p screen. Wikipedia notes that it can upscale its output to 4K, so it works fine on a 4K TV. It just isn't aiming to draw as many pixels as the Series X.

If you're not sure what resolution your own display runs at, the [screen resolution tool](/screen-resolution/) shows what your browser reports when you open it on that screen.

## Memory: 16 GB vs 10 GB

This is the difference people overlook. The Series X has 16 GB of GDDR6. The Series S has 10 GB, and Microsoft's spec sheets show both consoles split their memory into a fast pool and a slower one. On the Series X, 10 GB runs at 560 GB/s and 6 GB at 336 GB/s. On the Series S, 8 GB runs at 224 GB/s and 2 GB at 56 GB/s.

Console memory is shared. The game, the system and the graphics data all live in the same pool, so a lower resolution target is a reasonable fit for a smaller one. I don't have a published figure for how much of the 10 GB a game can actually use, so I won't guess.

## What the two consoles share

They're closer than the spec table makes them look.

**The CPU.** Both have eight Zen 2 cores. Microsoft's Series S post says the CPU is similar to the Series X's and the I/O performance is identical. The clock speed is where sources disagree. Xbox.com currently lists 3.8 GHz (3.6 GHz with SMT) for both, while Wikipedia lists 3.6 GHz (3.4 GHz with SMT) for the Series S. Treat the gap as small either way.

**The feature list.** Microsoft's compare page lists the same Xbox Series X|S features for both, including DirectX Raytracing, Variable Rate Shading, Quick Resume and Smart Delivery.

**The storage type.** Both use a custom NVMe SSD. Wikipedia gives the Series X's base model 802 GB usable and the Series S's 512 GB model 364 GB usable, so the smaller console fills up quickly if you install large games.

You can browse the full numbers for each on our console pages for the [Xbox Series X](/consoles/xbox-series-x/) and the [Xbox Series S](/consoles/xbox-series-s/), or compare them with other machines on the [consoles index](/consoles/).

## Which PC graphics cards they resemble

Our console pages work out PC equivalents from the vendor's own teraflop figure. The rule is simple: same maker, same architecture family, and a published compute figure within 25% either way. Here that means AMD cards from the RX 6000 series, which are also RDNA 2.

| Console | Teraflops | Nearest RDNA 2 desktop cards in our database |
|---|---|---|
| Series X | 12 | Radeon RX 6700 XT (13.2), RX 6700 (11.3), RX 6600 XT (10.6) |
| Series S | 4 | Radeon RX 6400 (3.6) |

The desktop figures come from the [GPU database](/gpu/), which is built from Wikipedia's tables. The Series X lands on the same shelf as the cards named in our [PS5 GPU equivalent](/blog/ps5-gpu-pc-equivalent/) guide, and for the Series S the RX 6400 is the only RDNA 2 card in the database inside that band.

Treat this as a rough guide, not a promise. A desktop card has its own memory, while the consoles share theirs with the processor. And a console game is tuned for exactly one machine.

### Pros of the Series S
- Microsoft calls it the smallest Xbox ever, and at 4.25 lb it weighs less than half what the Series X does
- Same I/O performance as the Series X, according to Microsoft
- A 1440p target suits 1080p and 1440p screens, so you aren't paying for pixels you can't see
- Same eight-core Zen 2 CPU design as the Series X

### Cons of the Series S
- 10 GB of memory against 16 GB
- 4 teraflops against 12, with a lower resolution target
- No disc drive, so every game has to be a download
- Smaller default storage, with 364 GB usable on the 512 GB model according to Wikipedia

## Which one fits you

**You own a 4K TV and want the sharpest picture Xbox offers.** The Series X is built for that. It's also the only one that plays discs.

**You play on a 1080p or 1440p monitor, or a bedroom TV.** The Series S gives you the same library at the resolution that screen can show, in a body that fits next to a router.

**You have a stack of physical games.** Get a disc model of the Series X. The Series S can't read a disc at all.

**You're short on shelf space or you travel with a console.** The Series S measures 6.5 cm on its narrowest side against the Series X's 15.1 cm.

If you're deciding between a console and building a PC, [PS5 vs gaming PC](/blog/ps5-vs-gaming-pc/) walks through the longer-term cost.

## FAQ

### What is the difference between Xbox Series X and Series S?
The Series X has a stronger GPU (12 teraflops against 4), 16 GB of memory against 10 GB, a 4K resolution target, and a Blu-ray drive. The Series S is smaller, all digital and aimed at 1440p. Both use an eight-core Zen 2 CPU.

### Is the Xbox Series S 1440p?
Microsoft lists 1440p as its gaming resolution and designed it for 1440p at 60 frames per second, with support for up to 120. It can upscale its output to a 4K TV, but games aren't aiming at 4K on it.

### How many teraflops is the Series S?
Microsoft rates it at 4 teraflops, from 20 compute units at 1.565 GHz. Wikipedia lists 4.006. The Series X is 12 teraflops, or 12.155 on Wikipedia.

### How much RAM do the Series X and Series S have?
The Series X has 16 GB of GDDR6 and the Series S has 10 GB. Each splits its memory into a faster pool and a slower one, according to Microsoft's spec sheets.

### Does the Series S have a disc drive?
No. Microsoft describes all Series S models as all-digital consoles. The Series X has a 4K UHD Blu-ray drive on its disc models, and the Digital Edition has none.

## Sources

- [Xbox Series X tech specs (Xbox)](https://www.xbox.com/en-US/consoles/xbox-series-x)
- [Xbox Series S tech specs (Xbox)](https://www.xbox.com/en-US/consoles/xbox-series-s)
- [Compare Xbox consoles (Xbox)](https://www.xbox.com/en-us/consoles/compare)
- [Introducing Xbox Series S (Xbox Wire)](https://news.xbox.com/en-us/2020/09/09/introducing-xbox-series-s/)
- [Xbox Series X and Series S (Wikipedia)](https://en.wikipedia.org/wiki/Xbox_Series_X_and_Series_S)
