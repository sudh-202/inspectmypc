---
title: "Is My RAM Running in Dual Channel? How to Check"
description: "How to check if RAM is dual channel on Windows 11: count your sticks in Task Manager, read CPU-Z's Channel # field, and fix the slots if it says single."
publishDate: "2026-12-19"
publishAt: "2026-12-19T05:30:00.000Z"
order: 31
category: "How-to"
tools: ["/ram-checker/", "/check-my-pc-performance/"]
keywords: ["how to check if ram is dual channel", "single vs dual channel ram gaming", "cpu-z channel #", "which slots for dual channel", "one stick vs two sticks ram"]
related: ["how-to-check-free-ram-slots", "how-to-check-ram-speed-windows-11", "what-ram-do-i-have"]
---
Task Manager can tell you how many RAM sticks you have, but it can't tell you whether they're running in dual channel. For that you need CPU-Z, a free third-party tool with a **Channel #** field on its Memory tab. No website can check this for you, because a browser sees neither your memory slots nor your real memory size.

Dual channel only happens when your memory controller has two channels in use. In practice that means two matching sticks in the right slots. A PC with one stick, or with two sticks in the wrong pair of slots, can run in single channel for years without anyone noticing.

## What dual channel actually means

Your processor talks to RAM over memory channels. Wikipedia's [explainer on multi-channel memory](https://en.wikipedia.org/wiki/Multi-channel_memory_architecture) describes dual channel as two 64-bit data channels working side by side. One stick uses one channel. Two sticks in the right slots use both.

DDR5 adds a wrinkle in the labels. Each DDR5 stick has two independent 32-bit sub-channels inside it, where a DDR4 stick has one 64-bit channel. That's why a DDR5 pair can show up as "4 x 32-bit" and a DDR4 pair as "2 x 64-bit" even though both are dual channel.

Don't mix this up with the "DDR" in the name, which is about transferring data on both edges of the clock. Wikipedia points out that the two ideas are independent, and they're usually found together.

## Step 1: count your sticks in Task Manager

1. Press **Ctrl + Shift + Esc** to open Task Manager. Click **More details** if you only see a small window.
2. Open the **Performance** tab and select **Memory**.
3. Look under the graph at **Slots used**, **Form factor** and **Speed**.

If **Slots used** says 1 of 2 or 1 of 4, you have one stick, and you aren't in dual channel. Our guide to [reading Slots used](/blog/how-to-check-free-ram-slots/) explains why the second number can be wrong on some laptops. The first number is the one to trust here.

If it says 2 of 2 or 2 of 4, you have two sticks. That's necessary for dual channel but not enough, because two sticks in the wrong slots can still share one channel. On to step 2.

Task Manager shows the speed and the slots, but [CG Director's dual-channel guide](https://www.cgdirector.com/check-ram-dual-channel) notes it doesn't show a channel count.

## Step 2: see which slot each stick is in

PowerShell can list every stick Windows found and the label of the socket holding it. Open **Terminal** or **Windows PowerShell** and run:

```
Get-CimInstance Win32_PhysicalMemory | Select-Object DeviceLocator, BankLabel, @{n='GB';e={$_.Capacity/1GB}}, ConfiguredClockSpeed
```

Each line is one stick. Microsoft's documentation for the Win32_PhysicalMemory class says **DeviceLocator** is the label of the socket or circuit board that holds the module and **BankLabel** is the physically labeled bank, with examples like "Bank 0" and "Bank A". Both come from your firmware, so the wording depends on the maker. **ConfiguredClockSpeed** is the speed the stick is actually running at, in MHz.

What you're looking for is two sticks of the same size, running at the same speed, in slots your board manual names as a pair. If the two labels look like they're in the same bank or channel, the next section covers moving one.

## Step 3: read Channel # in CPU-Z

CPU-Z is made by CPUID, not by Microsoft, and it isn't built into Windows. CPUID's [CPU-Z page](https://www.cpuid.com/softwares/cpu-z.html) describes it as freeware and says it's fully supported on Windows 11. Download it from CPUID's own site and nowhere else.

1. Open CPU-Z and click the **Memory** tab.
2. Find the **Channel #** field. Some versions label it **Channels #**.
3. Compare what it says with your stick count from step 1.

Here's how to read it, based on the CG Director guide:

| What CPU-Z shows | Memory type | Meaning |
|---|---|---|
| Single | Any (older versions) | One channel in use |
| Dual | Any (older versions) | Dual channel |
| 2 x 64-bit | DDR4 | Dual channel |
| 4 x 32-bit | DDR5 | Dual channel |
| 4 x 64-bit | DDR4 | Quad channel, which needs four sticks on a board that supports it |

The wording changes between CPU-Z versions and platforms. One commenter on that guide says a recent version prints a different format for DDR5 on AMD's AM5 boards, and the guide doesn't confirm it. So don't lean on the label alone. If the readout looks odd, check it against your stick count and your board manual.

If you have two sticks and CPU-Z reports one channel, Tom's Hardware's memory FAQ says to check that the sticks are in the slots your manual specifies.

## Why a website can't tell you

Our [RAM checker](/ram-checker/) shows the browser's view of your memory, and that view is deliberately blurry. Chromium browsers round the figure, and versions before 147 stop at 8 GB, so a 16 GB or 32 GB machine may read as 8 GB. Firefox and Safari don't report memory at all. Slots, channels and speed aren't exposed to any website.

The [PC performance test](/check-my-pc-performance/) can help in one narrow way. It includes a memory copy test, and our own FAQ says results are only comparable between runs on the same machine, with a spread of around 5% between runs being normal. So you can run it before and after you move a stick, but treat it as a rough before-and-after, not proof. CPU-Z's channel readout is the proof.

## Fixing it: a matched pair in the right slots

Dual channel needs the right sticks and the right slots.

**The sticks.** Wikipedia advises identical pairs, which is why memory is sold in two-stick kits. The memory speed and timings have to work together, and if the two sticks differ, the slower speed wins.

**The slots.** Your motherboard's manual decides, and it's the only source that's right for your exact board. Search the PDF for "recommended memory configuration". As one example, [ASUS's support page](https://www.asus.com/support/faq/1047257/) for installing memory uses a Z690 board where a single stick goes in DIMM_A2, two sticks go in DIMM_A2 and DIMM_B2, and four fill all four slots. ASUS tells readers to confirm the layout in their own manual. On a four-slot board, two sticks usually go in every other slot, and many boards color-code the pair. Tom's Hardware's FAQ makes the same point: slots 1 and 3, or 2 and 4.

Don't assume that putting the sticks side by side is right. On many four-slot boards it's wrong.

**To move a stick:** shut down, unplug the PC, touch the metal case to discharge static, and move the stick to the slot your manual names. Then boot and check CPU-Z again.

**If the sticks are different sizes:** Intel's Flex Memory, which dates to 2004 according to Wikipedia, lets two unequal sticks run part of the memory in dual channel and the rest in single. You get a partial benefit. Matched sticks give you all of it.

**If CPU-Z still says single:** reseat each stick, then try each stick alone in each slot to rule out a dead slot. CG Director also points to the BIOS memory settings. XMP and similar profiles change speed, not channel count, so turning one on won't fix this.

## Laptops with one stick, and integrated graphics

Laptops are where this gets tricky, because some have soldered memory and no slots at all. Our [slots guide](/blog/how-to-check-free-ram-slots/) covers how to tell which kind you have before you buy a stick.

Integrated graphics use system RAM as their video memory, so they notice a narrow memory path before anything else does. Intel puts this in its own spec sheets. The footnote on its [Core Ultra 7 155H page](https://www.intel.com/content/www/us/en/products/sku/236847/intel-core-ultra-7-processor-155h-24m-cache-up-to-4-80-ghz/specifications.html) says Intel Arc graphics is only available on select V-series systems with qualifying thermal design, or on H-series systems with at least 16 GB of memory in a dual-channel configuration. The laptop maker has to enable it, and other configurations show as Intel Graphics.

AMD has said something similar about its Ryzen 8000G chips. Tom's Hardware's headline reads "AMD says dual-channel DDR5-6000 is the sweet spot for Ryzen 8000G APUs".

We haven't measured the gap ourselves, so there's no frame-rate figure here. If you game on integrated graphics with one stick, a matching second stick is worth looking into, provided the laptop has a slot for it.

Run CPU-Z once, write down what the **Channel #** says, and keep that note in your files. If you ever buy memory or change slots, you'll know what it was before.

## FAQ

### How do I check if my RAM is dual channel?
Install CPU-Z, open the Memory tab and read the Channel # field. A DDR4 pair in dual channel shows 2 x 64-bit and a DDR5 pair shows 4 x 32-bit, though the wording varies by version. Task Manager can only tell you how many sticks you have.

### Which RAM slots should I use for dual channel?
Use the pair your motherboard manual names, which is usually every other slot on a four-slot board. ASUS's example is DIMM_A2 and DIMM_B2 for two sticks. Check the manual for your exact model before moving anything.

### Is one stick of RAM bad for gaming?
One stick runs in single channel, which is half the memory width of a matched pair. Integrated graphics use system memory as video memory, which is why Intel and AMD both push dual channel for those chips. We haven't benchmarked it, so we won't quote a number.

### Can I mix different RAM sizes and still get dual channel?
Sometimes partly. Intel's Flex Memory runs the matching part of two unequal sticks in dual channel and the rest in single channel. Matched sticks are simpler and give you full dual channel.

### Does turning on XMP enable dual channel?
No. XMP sets memory speed, not channel mode. Channel mode depends on how many sticks you have and which slots they're in.

## Sources

- [How To Check If Your RAM is Running in Dual-Channel (CG Director)](https://www.cgdirector.com/check-ram-dual-channel)
- [DDR DRAM FAQs And Troubleshooting Guide (Tom's Hardware)](https://www.tomshardware.com/reviews/ddr-dram-faq,4154-11.html)
- [Multi-channel memory architecture (Wikipedia)](https://en.wikipedia.org/wiki/Multi-channel_memory_architecture)
- [Win32_PhysicalMemory class (Microsoft Learn)](https://learn.microsoft.com/en-us/windows/win32/cimwin32prov/win32-physicalmemory)
- [CPU-Z (CPUID)](https://www.cpuid.com/softwares/cpu-z.html)
- [How to install DRAM (memory) on a motherboard (ASUS Support)](https://www.asus.com/support/faq/1047257/)
- [Intel Core Ultra 7 Processor 155H specifications (Intel)](https://www.intel.com/content/www/us/en/products/sku/236847/intel-core-ultra-7-processor-155h-24m-cache-up-to-4-80-ghz/specifications.html)
- [AMD says dual-channel DDR5-6000 is the sweet spot for Ryzen 8000G APUs (Tom's Hardware)](https://www.tomshardware.com/pc-components/cpus/amd-says-dual-channel-ddr5-6000-is-the-sweet-spot-for-ryzen-8000g-apus)
- [Dual channel RAM thread on Dell Community (Latitude)](https://www.dell.com/community/en/conversations/latitude/dual-channel-ram/647fa19ff4ccf8a8de6e6c31)
