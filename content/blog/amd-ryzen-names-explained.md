---
title: "AMD Ryzen Names Explained: How to Tell the Generation"
description: "AMD Ryzen naming explained: how to read desktop and laptop model numbers, what X, G, F, X3D, U and HS mean, and why Ryzen 7000 laptops mix Zen versions."
publishDate: "2026-12-24"
publishAt: "2026-12-24T05:30:00.000Z"
order: 46
category: "Hardware explained"
tools: ["/check-my-pc-specs/", "/windows-11-compatibility-check/"]
keywords: ["amd ryzen naming explained", "what generation is ryzen 5 5600", "ryzen 7640u meaning", "ryzen x vs non x", "ryzen mobile naming"]
related: ["what-cpu-do-i-have", "intel-cpu-generation", "core-i5-vs-i7-for-gaming"]
---
On a desktop Ryzen, the first digit of the four-digit number is the series. A Ryzen 5 5600 is a 5000-series chip, and per Wikipedia's tables the 5000 series is built on Zen 3. A Ryzen 5 7600 is 7000-series and Zen 4. Laptops are messier, because a Ryzen 7000-series laptop chip can be built on Zen 2, Zen 3, Zen 3+ or Zen 4, and the number only tells you which if you know where to look.

This guide splits desktop and laptop naming apart, since most explainers only cover one. The specs we quote come from our own [CPU database](/cpu/), which is sourced from Wikipedia's tables for Ryzen, plus Microsoft for Windows 11 support. We couldn't open AMD's own explainer, so where the sources word things differently, we say so.

## Find your exact Ryzen name

You need the full name, such as "AMD Ryzen 5 5600" or "AMD Ryzen 7 7840U". On Windows 11, open **Settings** > **System** > **About** and read the **Processor** line. Our guide on [what CPU you have](/blog/what-cpu-do-i-have/) covers other methods. A website can't read your CPU model, so the [spec checker](/check-my-pc-specs/) is a summary, not a source for the name.

## Desktop Ryzen: series number and Zen version

Wikipedia's list of Ryzen processors groups desktop chips by series. The mapping looks like this:

| Series | Zen version | Example in our data |
|---|---|---|
| 1000 | Zen | [Ryzen 5 1600](/cpu/ryzen-5-1600/) |
| 2000 | Zen+ | [Ryzen 5 2600](/cpu/ryzen-5-2600/) |
| 3000 | Zen 2 | [Ryzen 5 3600](/cpu/ryzen-5-3600/) |
| 5000 | Zen 3 | [Ryzen 5 5600](/cpu/ryzen-5-5600/) |
| 7000 | Zen 4 | [Ryzen 5 7600](/cpu/ryzen-5-7600/) |
| 9000 | Zen 5 | [Ryzen 5 9600X](/cpu/ryzen-5-9600x/) |

The gaps are mostly filled by chips with built-in graphics. The Ryzen 5 8600G, for instance, is an 8000-series desktop chip on Zen 4. The series number and the Zen version don't always line up for those. The Ryzen 5 3400G is 3000-series, but Wikipedia lists it under Picasso, which is Zen+ rather than the Zen 2 of the regular 3000 series. Meanwhile the Ryzen 5 5600G is Zen 3, the same as the 5600X.

So the series is a good guide to age. For the architecture, check the Zen column in the [CPU database](/cpu/).

## Desktop suffixes: X, non-X, G, F and X3D

The letters change what the chip does, not what generation it is.

- **X** chips are the higher-clocked version of a model. Our data shows the gap: the [Ryzen 5 7600X](/cpu/ryzen-5-7600x/) has a 4.7 GHz base and a 105 W TDP, while the Ryzen 5 7600 has a 3.8 GHz base and 65 W. Boost clocks are close, at 5.3 and 5.1 GHz.
- **Non-X** chips have lower power limits and clocks. The [Ryzen 5 5600](/cpu/ryzen-5-5600/) and 5600X are both 65 W, with a 3.5 GHz base against 3.7 GHz and boost of 4.4 against 4.6 GHz.
- **G** chips have integrated Radeon graphics. In our data the 5600G has integrated graphics and the 5600X doesn't.
- **F** means no integrated graphics. Wikipedia says models with an F suffix on the Ryzen 7000 series are "without iGPUs", so you need a graphics card. The [Ryzen 5 7500F](/cpu/ryzen-5-7500f/) is one.
- **X3D** adds stacked 3D V-Cache. Wikipedia notes 64 MB of extra cache on those parts. In our data the [Ryzen 7 7800X3D](/cpu/ryzen-7-7800x3d/) has 96 MB of L3 cache against 32 MB on the 7600X.
- **XT** was a boost tier. Wikipedia says the 3000XT chips, released in June 2020, had higher boost clocks than the X versions.

Here's how much one step can matter. Two comparisons from our data: [Ryzen 5 5600X versus Ryzen 5 3600](/compare/cpu/ryzen-5-5600x-vs-ryzen-5-3600/) are both 6 cores and 12 threads, on Zen 3 and Zen 2. And [Ryzen 7 7800X3D versus Ryzen 7 5800X3D](/compare/cpu/ryzen-7-7800x3d-vs-ryzen-7-5800x3d/) are both 8 cores and 16 threads, on AM5 and AM4 sockets. Matching cores and threads doesn't mean matching chips.

For an AMD against Intel example, see [Ryzen 5 7600X versus Core i5-13600K](/compare/cpu/ryzen-5-7600x-vs-core-i5-13600k/).

## Laptop Ryzen: the 2023 scheme

AMD announced a new laptop numbering system in September 2022, and [The Register's report](https://www.theregister.com/2022/09/07/amd_ryzen_mobile_name) says it adds two digits that show the underlying core architecture. Desktop numbering wasn't changed. Wikipedia describes the scheme as four digits, which we'll call x, a, b and c:

| Digit | What it means | Values |
|---|---|---|
| x | Series or model year | 7 for the 7000 series, 8 for 8000 |
| a | Performance segment | 1 is low end, 7 is high end, 9 is enthusiast |
| b | Architecture | 1 is Zen or Zen+, 3 is Zen 3 or 3+, 4 is Zen 4, 5 is Zen 5 |
| c | Feature or sub-tier | 0 is lower, 5 is higher |

The first digit is where sources differ. AMD tied the scheme to 2023 launches, and The Register's example calls the Ryzen 5 7640U "a seventh-gen Ryzen 5". Wikipedia's table pairs 7 with 2022 instead. Our data dates the Ryzen 5 7520U to September 2022, which may explain why. Treat the first digit as the series number.

The third digit is the one worth learning, and our data confirms it:

| Model | Third digit | Architecture | Codename |
|---|---|---|---|
| Ryzen 5 7520U | 2 | Zen 2 | Mendocino |
| Ryzen 5 7530U | 3 | Zen 3 | Barcelo-R |
| Ryzen 7 7735HS | 3 | Zen 3+ | Rembrandt-R |
| Ryzen 5 7640HS | 4 | Zen 4 | Phoenix |
| Ryzen 7 8840U | 4 | Zen 4 | Hawk Point |

Look at the last row. The [Ryzen 7 8840U](/cpu/ryzen-7-8840u/) is 8000 series, yet it's Zen 4 like the [Ryzen 7 7840U](/cpu/ryzen-7-7840u/). A higher first digit doesn't guarantee a new architecture. And the Wikipedia table doesn't show a 2 in the b column, though the 7520U's data does, so read AMD's own spec page when it matters.

## Laptop suffixes: U, HS, H and HX

The letters are a power class. Using the TDP figures in our data:

- **U** is the low-power group. The Ryzen 7 7840U is listed at 15 to 30 W. The Register's 7640U example gives 15 to 28 W.
- **HS and H** are the performance laptop chips. The Ryzen 5 7640HS is listed at 35 to 54 W.
- **HX** is the highest class. The [Ryzen 9 7945HX](/cpu/ryzen-9-7945hx/) is listed at 55 to 75 W, and Wikipedia says HX models have an unlocked multiplier.

More power usually means higher sustained speed in a laptop with the cooling for it, but the cooling is the laptop maker's choice. Two laptops with the same chip can behave differently.

The newest laptop names ditch four digits. Wikipedia says the Ryzen AI 300 series uses three-digit numbers, similar to Intel's, and our data lists the Ryzen AI 9 HX 370 and Ryzen AI 7 350 as Zen 5. We haven't seen AMD's decoder for those digits, so we don't decode them here.

## Does your Ryzen run Windows 11?

Microsoft's [supported AMD processors list](https://learn.microsoft.com/en-us/windows-hardware/design/minimum/supported/windows-11-supported-amd-processors) starts with the Ryzen 2000 series, with entries such as the Ryzen 5 2600 and Ryzen 7 2700. We found no Ryzen 1000 desktop chips on it, such as the Ryzen 5 1600. The list runs up through the 7000 series, and Microsoft says later chips that meet the same principles count as supported.

Use the [Windows 11 compatibility check](/windows-11-compatibility-check/) to test the other requirements too.

## FAQ

### What generation is a Ryzen 5 5600?
It's a 5000-series desktop chip on Zen 3, with 6 cores and 12 threads and a 65 W TDP in our data. It launched in April 2022. The non-X name means lower clocks than the 5600X.

### What does the number in Ryzen 7640U mean?
Per Wikipedia's scheme, 7 is the series, 6 the performance segment, 4 the Zen 4 architecture and 0 the lower sub-tier. U marks the low-power class. Our data lists a Ryzen 7 7840U at 15 to 30 W.

### What's the difference between Ryzen X and non-X?
X chips have higher clocks and a higher power limit. The Ryzen 5 7600X has a 4.7 GHz base and 105 W TDP against 3.8 GHz and 65 W for the 7600, but their boost clocks are close.

### Why are Ryzen 7000 laptop chips different generations?
AMD's 7000-series laptop line includes Zen 2, Zen 3, Zen 3+ and Zen 4 chips. The third digit shows which one. A 7520U is Zen 2 and a 7640HS is Zen 4.

### What do U, HS and HX mean on Ryzen laptops?
They're power classes. U chips are low power, HS and H chips are performance laptop parts, and HX is the highest class with an unlocked multiplier. Check the maker's TDP rating.

## Sources

- [AMD updates Ryzen mobile naming scheme (The Register, September 7, 2022)](https://www.theregister.com/2022/09/07/amd_ryzen_mobile_name)
- [Ryzen (Wikipedia)](https://en.wikipedia.org/wiki/Ryzen)
- [List of AMD Ryzen processors (Wikipedia), source of the CPU database](https://en.wikipedia.org/wiki/List_of_AMD_Ryzen_processors)
- [Windows 11 supported AMD processors (Microsoft Learn)](https://learn.microsoft.com/en-us/windows-hardware/design/minimum/supported/windows-11-supported-amd-processors)
