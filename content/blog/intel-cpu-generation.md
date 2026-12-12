---
title: "What Generation Is My Intel CPU? How to Read the Model Number"
description: "How to check your Intel processor generation: read the digits after i3, i5, i7 or i9, decode Core Ultra series and suffixes, and see which gens run Windows 11."
publishDate: "2026-12-23"
publishAt: "2026-12-23T17:00:00.000Z"
order: 45
category: "How-to"
tools: ["/check-my-pc-specs/", "/windows-11-compatibility-check/"]
keywords: ["how to check intel processor generation", "what generation is my i5", "intel core ultra naming", "is my cpu 8th gen or newer", "intel processor number explained"]
related: ["what-cpu-do-i-have", "amd-ryzen-names-explained", "is-my-pc-windows-11-compatible"]
---
Look at the digits right after the i3, i5, i7 or i9. Intel's rule is that the generation is the number, or the two numbers, after the tier. A Core i7-8700K is 8th generation, and a Core i5-13600K is 13th. Core Ultra chips work differently: the first digit of the model number is the series, so a Core Ultra 7 265K is Series 2.

The tricky part is that Intel changed its naming twice, and number length stopped being a reliable clue. This guide covers all three styles, the letters at the end, and which generations Windows 11 accepts. For the CPU data we quote, we use our own [CPU database](/cpu/), which is sourced from Wikipedia, and Intel's support pages for the rules.

## Get the exact model name first

You need the full name, such as "Intel Core i5-1135G7", before any of this works. On Windows 11, open **Settings** > **System** > **About** and read the **Processor** line. Our guide on [what CPU you have](/blog/what-cpu-do-i-have/) covers Task Manager, msinfo32 and PowerShell as well.

A browser can't read this for you. The [spec checker](/check-my-pc-specs/) shows your logical processor count, but no website can see the CPU model itself, so use it as a quick summary and take the name from Windows.

## Core i3, i5, i7 and i9: read the digits after the tier

[Intel's article on finding your generation](https://www.intel.com/content/www/us/en/support/articles/000032203/processors.html) says the method applies to Intel Core processors only, not Pentium, Celeron or Xeon. Its examples show the pattern: i9-14900K is 14th generation, i5-11400F is 11th, i5-10210U is 10th, i7-8650U is 8th, and i5-7200U is 7th.

| Model | Generation | How to read it |
|---|---|---|
| Core i7-7700K | 7th | One digit after the tier |
| Core i7-8700K | 8th | One digit after the tier |
| Core i5-10210U | 10th | First two digits (Intel's example) |
| Core i5-1135G7 | 11th | Four digits, but the first two are the generation |
| Core i7-1255U | 12th | Four digits, first two are the generation |
| Core i5-13600K | 13th | First two digits |
| Core i5-14600K | 14th | First two digits |

The i5-1135G7 and i7-1255U rows are the trap. Four digits used to mean 4th through 9th generation, but laptop chips in the 10th to 13th generations also use four digits when the model is a U, G or P series part. Our CPU data, which comes from Wikipedia, lists the [i5-1135G7](/cpu/core-i5-1135g7/) as 11th generation and the [i7-1255U](/cpu/core-i7-1255u/) as 12th. When in doubt, count the digits that come before the last three.

A lookup helps if the pattern feels shaky. Intel recommends its Product Specification (ARK) pages for exact specs: enter the processor number in the search box.

## Core Ultra and the newer Core 5 and Core 7 names

Intel dropped the "i" in 2023 and moved to two brands. Wikipedia's page on Intel Core describes it this way: Core 3, Core 5 and Core 7 for mid-range to high-end, and Core Ultra 5, 7 and 9 for the premium tier. Intel also stopped saying "nth generation" and uses "Series" instead.

[Intel's Core Ultra naming article](https://www.intel.com/content/www/us/en/support/articles/000097596/processors/intel-core-ultra-processors.html) says the first digit of the SKU number gives the series: 1 for Series 1, 2 for Series 2, and so on. Its examples are the Core Ultra 7 165H (Series 1), the Core Ultra 5 228V and the Core Ultra 9 285K (both Series 2).

| Name | Series | Notes |
|---|---|---|
| Core Ultra 7 155H | Series 1 | Meteor Lake laptop chip |
| Core 5 120U | Core Series 1 | Raptor Lake-U Refresh, no "Ultra" |
| Core Ultra 9 285K | Series 2 | Arrow Lake desktop |
| Core Ultra 7 258V | Series 2 | Lunar Lake laptop |
| Core Ultra X7 358H | Series 3 | Panther Lake laptop |

You can open the [Core Ultra 7 155H](/cpu/core-ultra-7-155h/), [Core 5 120U](/cpu/core-5-120u/) and [Core Ultra 9 285K](/cpu/core-ultra-9-285k/) pages to see their specs.

Watch for the comparison trap. Names don't line up by age across the two schemes. The Ultra sounds like the newer family, yet in our data the Core Ultra 7 155H launched on December 14, 2023, a few weeks before the [Core i7-14700HX](/cpu/core-i7-14700hx/) on January 9, 2024, which is a 14th-gen part. They're also built for different jobs, so compare specs, not names.

## What the letters at the end mean

Intel's [suffix guide](https://www.intel.com/content/www/us/en/support/articles/000058567/processors/intel-core-processors.html) lists these. They tell you the chip's job more than its age.

| Suffix | Meaning (Intel) | Where you'll see it |
|---|---|---|
| K | Unlocked for overclocking | Desktop |
| F | Needs a separate graphics card | Desktop |
| KF | Both of the above (it's K and F together) | Desktop |
| T | Power-optimized | Desktop |
| S | Special edition | Desktop |
| H | High-performance, mobile-optimized | Laptop |
| U | Energy-efficient mobile | Laptop |
| P | Performance-tuned for thin-and-light laptops | Laptop |
| Y | Extremely low-power mobile | Laptop |
| G1 to G7 | Integrated graphics tier | Laptop |
| V | Lunar Lake | Laptop |

Intel says Core Ultra mobile chips use H, U or V, and Core Ultra desktop chips use K, F, KF or T. The suffix guide doesn't define HX, so we're not defining it here. Our data lists chips such as the i7-14700HX as laptop parts.

The F suffix is the one that causes real trouble. A Core i5-13400F has no integrated graphics, so a PC built around it with no graphics card shows nothing on screen. Our data marks the [i5-13400F](/cpu/core-i5-13400f/) as having no integrated graphics.

## Does your generation run Windows 11?

Microsoft's [supported Intel processors list](https://learn.microsoft.com/en-us/windows-hardware/design/minimum/supported/windows-11-supported-intel-processors) starts at 8th generation for Core i3, i5, i7 and i9, and includes 9th through 14th generation, Core Series 1 and a few Core X-series parts. Microsoft also says later generations that meet the same principles count as supported even if the page doesn't list them yet. We found no 7th-generation mainstream Core chips on the list.

Generation is only one requirement. TPM 2.0 and Secure Boot matter too, and a supported CPU in a PC with TPM turned off still fails. Run the [Windows 11 compatibility check](/windows-11-compatibility-check/) for the browser-visible parts, and read [how to check if your PC is Windows 11 compatible](/blog/is-my-pc-windows-11-compatible/) for the rest. Windows 10 support ended on October 14, 2025, so a PC with a 7th-gen chip has no Windows 11 upgrade path.

## Is a new generation worth chasing?

Generation numbers tell you age, not how much faster a chip is. Our CPU data shows how modest one step can be. The [Core i5-14600K](/compare/cpu/core-i5-14600k-vs-core-i5-13600k/) and [Core i5-13600K](/cpu/core-i5-13600k/) both have 14 cores and 20 threads with a 3.5 GHz base clock, and the 14th-gen part boosts to 5.3 GHz against 5.1 GHz. Meanwhile the [i7-14700K versus i7-13700K](/compare/cpu/core-i7-14700k-vs-core-i7-13700k/) comparison shows 20 cores against 16, because the newer i7 has 12 efficiency cores instead of 8.

So the rule is simple. Use the generation to decide if a PC is too old for Windows 11. Use the specs to decide if one chip is faster than another.

## FAQ

### How do I check my Intel processor generation?
Find your CPU's full name in Settings > System > About, then read the digits after i3, i5, i7 or i9. Intel says the generation is the number, or the two numbers, after the tier. For example, i7-8700K is 8th generation and i5-13600K is 13th.

### What generation is my i5?
Look at the number that follows the i5. In an i5-10210U the generation is 10, and in an i5-1135G7 it's 11. In an i5-8400 it's 8. Four-digit laptop models from 10th generation up use the first two digits.

### How do I read Intel Core Ultra names?
The first digit of the SKU is the series. Ultra 7 155H is Series 1, and Ultra 9 285K is Series 2. The tier (5, 7 or 9) is a performance level, and suffixes such as H, U, K and V show the chip's type.

### Is my CPU 8th gen or newer?
For i3, i5, i7 and i9 chips, check that the generation digits are 8 or higher. A 7th-gen chip such as an i5-7200U is below Microsoft's Windows 11 list. Core Ultra and Core Series 1 chips are on the supported side.

### What does the F in Intel processor names mean?
It means the chip has no integrated graphics. You need a separate graphics card to get a display. K means unlocked for overclocking, and KF means both.

## Sources

- [How to identify your Intel Processor generation (Intel Support)](https://www.intel.com/content/www/us/en/support/articles/000032203/processors.html)
- [Intel Core Ultra Processors Names and Numbers (Intel Support)](https://www.intel.com/content/www/us/en/support/articles/000097596/processors/intel-core-ultra-processors.html)
- [What Do the Letters Mean in Intel Processor Names? (Intel Support)](https://www.intel.com/content/www/us/en/support/articles/000058567/processors/intel-core-processors.html)
- [Windows 11 supported Intel processors (Microsoft Learn)](https://learn.microsoft.com/en-us/windows-hardware/design/minimum/supported/windows-11-supported-intel-processors)
- [Intel Core (Wikipedia)](https://en.wikipedia.org/wiki/Intel_Core)
- [List of Intel processors (Wikipedia), source of the CPU database](https://en.wikipedia.org/wiki/List_of_Intel_processors)
