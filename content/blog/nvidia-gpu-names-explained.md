---
title: "NVIDIA GPU Names Explained: RTX, 60 vs 70, Ti and Super"
description: "NVIDIA GPU naming explained: what RTX and GTX mean, how the generation and tier digits work, what Ti and Super add, and why an RTX 4070 isn't an RTX 3080."
publishDate: "2026-12-18"
publishAt: "2026-12-18T17:00:00.000Z"
order: 30
category: "Hardware explained"
tools: ["/gpu/", "/gpu-detector/", "/compare/"]
keywords: ["nvidia gpu naming explained", "what do rtx numbers mean", "ti vs super", "rtx vs gtx", "is rtx 4070 better than rtx 3080"]
related: ["gpu-tier-list-by-generation", "laptop-gpu-vs-desktop-gpu", "how-to-check-gpu-windows-11"]
---
In an NVIDIA name like GeForce RTX 4070 Ti SUPER, the first two digits are the generation (40), the last two are the tier within it (70), and the letters at the end mark a stronger variant of that tier. RTX means the card has dedicated ray tracing hardware, and GTX is the older name for cards without it.

That's the decoder. The catch is that it only works inside one generation. A bigger number is better when you're comparing two cards from the same series, and it tells you very little across generations, or even across cards that share a name. This guide shows how the names work, then shows where they stop working, using NVIDIA's own spec tables.

## How to read an NVIDIA GPU name

Take **GeForce RTX 4070 Ti SUPER** apart.

- **GeForce** is NVIDIA's gaming graphics brand.
- **RTX** says the card has dedicated hardware for ray tracing and AI features. The older prefix is **GTX**.
- **40** is the generation. The RTX 40 series.
- **70** is the tier inside that generation.
- **Ti SUPER** is the variant of the 70-tier card, which lands further up the lineup than the plain RTX 4070.

Not every name has all five parts. Plain "RTX 4070" has no suffix, and some cards have only one.

## The generation: the first two digits

NVIDIA moves up a generation roughly every two years, and each one has an architecture name. These dates come from our [GPU database](/gpu/), which is built from Wikipedia's tables.

| Series | Architecture | First card in our database |
|---|---|---|
| GTX 10 | Pascal | GTX 1080, May 2016 |
| GTX 16 | Turing, without RT or Tensor cores | GTX 1660 Ti, February 2019 |
| RTX 20 | Turing | RTX 2080, September 2018 |
| RTX 30 | Ampere | RTX 3080, September 2020 |
| RTX 40 | Ada Lovelace | RTX 4090, October 2022 |
| RTX 50 | Blackwell | RTX 5090 and 5080, January 2025 |

The RTX 20 series was the first generation of RTX cards. [Wikipedia describes it](https://en.wikipedia.org/wiki/GeForce_20_series) as the first line designed for real-time ray tracing, using dedicated RT and Tensor cores. The GTX 16 series is the odd one. It uses the same Turing architecture but, per [Wikipedia](https://en.wikipedia.org/wiki/GeForce_16_series), omits those RT and Tensor cores, which is why it kept the GTX name.

## The tier: the last two digits

The last two digits place a card in its generation's lineup, and a higher number means a bigger, more capable card. [BGR's explainer](https://www.bgr.com/2251032/what-nvidia-gpu-graphics-cards-numbers-means/) describes them as roughly: 50 for entry level, 60 for mainstream, 70 for high end, 80 for the extra power that 4K wants, and 90 for the top of the range.

Treat those as a loose guide. I couldn't find a rule from NVIDIA for what each tier means, and the tiers move around. The RTX 3060 has 3,584 CUDA cores, while the older RTX 2070 has 2,304.

## Ti and SUPER: the letters at the end

Both suffixes mean "better than the plain card." They're not interchangeable, and they don't mean a fixed amount more.

[Corsair's guide](https://www.corsair.com/explorer/gamer/gaming-pcs/whats-the-difference-between-ti-super-and-founders-edition-for-nvidia-gpus/) describes **Ti** as a more powerful version of a GPU with the same model number. Its example is the RTX 5070 Ti, which sits between the 5070 and the 5080. It describes **SUPER** as a later refresh with more performance than its predecessor. NVIDIA launched SUPER cards in the RTX 20 series in July 2019 and again in the RTX 40 series in January 2024.

Here's the RTX 4070 ladder, from NVIDIA's [comparison page](https://www.nvidia.com/en-us/geforce/graphics-cards/compare/).

| Card | CUDA cores | Memory | Bus width | Power |
|---|---|---|---|---|
| RTX 4070 | 5,888 | 12 GB | 192-bit | 200 W |
| RTX 4070 SUPER | 7,168 | 12 GB GDDR6X | 192-bit | 220 W |
| RTX 4070 Ti | 7,680 | 12 GB GDDR6X | 192-bit | 285 W |
| RTX 4070 Ti SUPER | 8,448 | 16 GB GDDR6X | 256-bit | 285 W |

So each step adds cores. Only the top one also adds memory and a wider bus. A Ti or SUPER is not always a small bump, and the label alone doesn't tell you which kind of step it is.

Don't confuse these with **Founders Edition**. That's NVIDIA's own design of a card, as opposed to one built by a partner like ASUS or MSI. Corsair says the GPU inside is the same, and what differs is the cooler, size, clock speeds and power limits.

## Why a higher number doesn't always mean faster

Compare cards from different generations and the digits stop helping. Take a question people search for: is an RTX 4070 better than an RTX 3080?

| Spec | RTX 4070 | RTX 3080 (10 GB) |
|---|---|---|
| Architecture | Ada Lovelace | Ampere |
| CUDA cores | 5,888 | 8,704 |
| Memory | 12 GB | 10 GB GDDR6X |
| Bus width | 192-bit | 320-bit |
| Power | 200 W | 320 W |

The 3080 has more cores and a wider bus, but it's the older design and draws more power. The newer 4070 has more memory and uses far less power. Our database lists both at close to the same peak FP32 figure, 29.1 TFLOPS for the 4070 and 29.8 for the 3080. That shows how close they are on paper, but a teraflop comparison between two architectures is only a rough guide.

I haven't benchmarked either card, and I won't claim which wins in a given game. The point is that the name can't tell you. If you want the specs side by side for two cards, the [GPU comparison pages](/compare/) put them in one table.

## When the same name covers different cards

Even inside one generation, a name can cover more than one card. NVIDIA's comparison page lists several examples.

- **RTX 3060:** 12 GB on a 192-bit bus, or 8 GB on a 128-bit bus. Both are sold as RTX 3060.
- **RTX 3050:** the 8 GB card has 2,560 cores and a 130 W rating. The 6 GB card has 2,304 cores, a 96-bit bus and a 70 W rating.
- **RTX 4060 Ti and RTX 5060 Ti:** each comes with 8 GB or 16 GB. The core counts match, only the memory size differs.

The most famous case never shipped under its first name. NVIDIA planned a 12 GB card called the RTX 4080, and it was criticized because it used a different chip and memory configuration from the 16 GB RTX 4080. [Wikipedia reports](https://en.wikipedia.org/wiki/GeForce_40_series) that NVIDIA "unlaunched" it in October 2022, and it came back in January 2023 as the RTX 4070 Ti.

The lesson is to look at the memory size and the bus width, not just the name. The [VRAM guide](/blog/is-8gb-vram-enough/) explains why the memory number matters.

## AMD Radeon names, for comparison

AMD's scheme looks similar. [BGR's AMD explainer](https://www.bgr.com/2286576/what-amd-gpu-name-means-explained/) says the RX prefix marks the Radeon gaming line, the first digit is the generation, and the XT suffix marks a tuned model that's faster than the same-named card without it.

The RX 9000 series shows the XT step in numbers. Wikipedia's table lists the RX 9070 with 56 compute units and the RX 9070 XT with 64, both with 16 GB. The RX 9060 XT has 32 compute units and comes in 8 GB and 16 GB versions, so AMD has the same memory-size trap as NVIDIA. Our database also holds older cards such as the RX 7800 XT (60 compute units, 16 GB) and RX 7900 XTX (96 compute units, 24 GB).

I don't have a source that explains what AMD's XTX suffix means beyond its place at the top of the 7000 series, so I won't guess.

## Find out what card you have

1. Open the [GPU detector](/gpu-detector/) to see which graphics card your browser reports, or use Task Manager as described in [how to check your GPU on Windows 11](/blog/how-to-check-gpu-windows-11/).
2. Look it up in the [GPU database](/gpu/) for its memory, bus width, power and architecture.
3. If the name has a suffix, or your card has two memory sizes, check that you're reading the right row.

If you want a ranking of cards from different generations, our [GPU tier list by generation](/blog/gpu-tier-list-by-generation/) is the place to go next. And on a laptop, the name means something different again, as [laptop GPU vs desktop GPU](/blog/laptop-gpu-vs-desktop-gpu/) shows.

## FAQ

### What do the numbers in NVIDIA GPU names mean?
The first two digits are the generation, so 40 is the RTX 40 series. The last two are the tier inside it, so a 70 sits above a 60 in the same series. Across generations the numbers don't compare directly.

### What is the difference between Ti and SUPER?
Ti is a more powerful version of a card with the same model number. SUPER is a later refresh that's stronger than the card it follows. On the RTX 4070 line, both add CUDA cores, and only the 4070 Ti SUPER also adds memory and a wider bus.

### What is the difference between RTX and GTX?
RTX cards have dedicated ray tracing and AI hardware. GTX is the older prefix for cards without it. The GTX 16 series used the Turing architecture but left out the RT and Tensor cores.

### Is an RTX 4070 better than an RTX 3080?
Not by name alone. The 3080 has 8,704 cores and a 320-bit bus, and the 4070 has 5,888 cores, more memory and a 200 W rating against 320 W. Our database puts their peak FP32 numbers close together, but I can't tell you how they compare in your games.

### Does the same GPU name always mean the same card?
No. The RTX 3060 and RTX 3050 each exist in two memory configurations, and the RTX 4060 Ti and RTX 5060 Ti each come in 8 GB and 16 GB versions. Check the memory size and bus width, not only the name.

## Sources

- [GeForce graphics card comparison (NVIDIA)](https://www.nvidia.com/en-us/geforce/graphics-cards/compare/)
- [GeForce 20 series (Wikipedia)](https://en.wikipedia.org/wiki/GeForce_20_series)
- [GeForce 16 series (Wikipedia)](https://en.wikipedia.org/wiki/GeForce_16_series)
- [GeForce 40 series (Wikipedia)](https://en.wikipedia.org/wiki/GeForce_40_series)
- [Radeon RX 9000 series (Wikipedia)](https://en.wikipedia.org/wiki/Radeon_RX_9000_series)
- [What Do Nvidia GPU Numbers Mean? (BGR)](https://www.bgr.com/2251032/what-nvidia-gpu-graphics-cards-numbers-means/)
- [Ti, Super and Founders Edition (Corsair)](https://www.corsair.com/explorer/gamer/gaming-pcs/whats-the-difference-between-ti-super-and-founders-edition-for-nvidia-gpus/)
- [What Do AMD GPU Names Mean? (BGR)](https://www.bgr.com/2286576/what-amd-gpu-name-means-explained/)
