---
title: "How to Check CPU Temperature on Windows 11"
description: "How to check CPU temperature on Windows 11: Task Manager can't, so use UEFI, Intel XTU, HWiNFO or Core Temp, then judge the reading against your chip's limit."
publishDate: "2026-12-26"
publishAt: "2026-12-26T13:30:00.000Z"
order: 53
category: "How-to"
tools: ["/check-my-pc-performance/", "/check-my-pc/", "/cpu-stress-test/"]
keywords: ["how to check cpu temperature windows 11", "cpu temp without software", "normal cpu temp", "is 90c safe for cpu", "task manager cpu temperature"]
related: ["how-to-check-thermal-throttling", "laptop-overheating-loud-fan", "safe-gpu-temperature-gaming"]
---
Windows 11 doesn't show your CPU temperature in Task Manager. I couldn't find a Microsoft page that documents one. Task Manager can show a temperature for some dedicated graphics cards, but not for the processor, so you need either your PC's UEFI screen or a monitoring tool.

A website can't do it either. Browsers don't expose temperature sensors, so a website can't read yours. This guide lists the ways that work, and then explains how to judge the number you get, because "normal" depends on the chip.

## Ways to read CPU temperature on Windows 11

| Method | Made by | Works on | Catch |
|---|---|---|---|
| UEFI (BIOS) setup | Your PC or motherboard maker | Any PC whose firmware has a monitor page | Reads at idle, and not every firmware shows it |
| Intel XTU | Intel | Unlocked K and X series Intel chips | Most laptops aren't supported |
| AMD Ryzen Master | AMD | Ryzen processors | Check AMD's page for your chip |
| HWiNFO | Third party | Most Intel and AMD PCs | Not made by Microsoft or the chip maker |
| Core Temp | Third party | Intel, AMD and VIA processors | Third party |
| Task Manager | Microsoft | Some dedicated GPUs only | No CPU temperature |

The two third-party tools are the ones most people end up using, so I've covered them in the most detail. Treat them as software from outside the PC and CPU makers, and download them only from each developer's own site.

## Check CPU temperature with no software: UEFI

The firmware setup screen runs before Windows loads. Some versions include a hardware monitor page with the CPU temperature. Not all do, and the page name varies by maker, so check your motherboard or laptop manual.

Dell's guide to [reaching UEFI from Windows](https://www.dell.com/support/kbdoc/000126121/access-uefi-bios-system-setup-from-windows) gives the Windows 11 path:

1. Open **Settings** > **System** and scroll down to **Recovery**.
2. Next to **Advanced startup**, click **Restart now**, then confirm.
3. On the **Choose an option** screen, select **Troubleshoot** > **Advanced options** > **UEFI Firmware Settings**, then **Restart**.

Don't pick **Startup Settings** by mistake. It opens Safe Mode options and not the firmware. If **UEFI Firmware Settings** is missing, Dell says the PC may be in legacy boot mode, and you'd use the F2 key at startup instead.

Look and don't change anything. Dell warns that if BitLocker is on, changing Secure Boot, TPM or boot settings can make Windows ask for your 48-digit recovery key next time.

The limitation is that the PC is idle. A reading with nothing running tells you little about what happens in a game or a render.

## Intel XTU for supported Intel chips

Intel's Extreme Tuning Utility is Intel's own tool. Intel's [XTU feature page](http://www.intel.com/content/www/us/en/support/articles/000006636/processors/processor-utilities-and-programs.html) says it has hardware monitors for temperature, voltage and frequency, and can graph them over time. It runs on Windows 10 and 11.

The support list is the catch. Intel says XTU is for unlocked processors with a K or X suffix, plus some HX and HK parts, and that it may or may not work on unsupported ones. Intel's [download page](https://www.intel.com/content/www/us/en/download/17881/intel-extreme-tuning-utility-intel-xtu.html) lists version 10.0.1.248, released November 16, 2026, for Core Ultra Series 2 and newer, and version 7.14.2.135 for 14th gen and older. If your laptop has a plain Core i5 or i7 without a K, HX or HK suffix, use a third-party tool.

Intel's how-to for reading parameters goes like this:

1. Install and launch XTU.
2. In **System Information**, open the menu (three horizontal lines) at the top right of the **System Monitor** window.
3. Choose **Configure System Monitors** and select the parameters you want, including temperature.

XTU is mainly a tuning tool, and it can change voltages and frequencies. Use it to look.

## AMD Ryzen Master

Ryzen Master is AMD's equivalent for Ryzen chips. I couldn't load AMD's pages while writing this guide, so I haven't confirmed which processors, Windows versions or on-screen labels it uses now. Check AMD's Ryzen Master page before you install it, and use HWiNFO or Core Temp if your chip isn't covered.

## HWiNFO and Core Temp

HWiNFO is a widely used third-party monitor. I couldn't open its developer's site, so these steps come from a published how-to, [PositionIsEverything's HWiNFO guide](https://www.positioniseverything.net/how-to-check-cpu-temp-hwinfo/). Menus may differ by version.

1. Download HWiNFO from its official site and run it as administrator.
2. On the start-up window, choose **Sensors-only**.
3. If the **Sensors** window doesn't open, click **Sensors** on the main screen.
4. Scroll to the CPU section. Look for **CPU Package**, or **CPU (Tctl/Tdie)** on most AMD systems.
5. Read the **Current**, **Minimum** and **Maximum** columns. Per-core rows sit below.

Core Temp is a smaller third-party tool. Its site says it shows the temperature of each core and supports Intel, AMD and VIA processors.

Whichever tool you pick, read it under load. Open it, start something demanding, and watch the maximum column. A [CPU stress test](/cpu-stress-test/) in your browser is one way to apply sustained load, and it's meant for seeing whether speed drops as the processor warms up.

## What temperature is normal?

Neither Intel nor Microsoft gives a single normal number, and Intel says so directly. Its [temperature page](https://www.intel.com/content/www/us/en/support/articles/000005597/processors.html) states that Intel does not provide typical operating temperature ranges for each processor or core.

What it does publish is the ceiling, Tjunction max. Intel says it varies per product and is usually between 100°C and 110°C, and that exact limits are on the processor's specification page. For example, Intel's page for the Core Ultra 7 155U lists a Max Operating Temperature of 110 °C. Above the threshold, the processor uses internal thermal controls to cut power.

For AMD, the limit is also set per chip. I couldn't load AMD's product pages, so look up your processor's own maximum there.

## Is 90°C safe for a CPU?

It depends on how close 90°C is to your chip's limit, so the number alone doesn't answer it. On an Intel processor with a limit in the range Intel quotes, 90°C is below the ceiling. On a chip with a lower limit, it could be right at it. This is why the useful test is distance from your own chip's maximum, and not a universal threshold.

Intel adds two points that calm most worry. Turbo Boost can push temperatures up quickly, and sustained heavy workloads can hold a processor near its maximum. Intel says being at maximum temperature while running a workload isn't necessarily cause for concern.

Intel also says high temperatures can be normal, so temperature alone doesn't show whether cooling is inadequate.

So pair the reading with how the PC behaves. Worry when you see these together:

- The temperature sits at the chip's limit for long periods.
- Speed drops. Intel says a core that exceeds the throttle temperature starts to reduce power.
- The PC stutters, or shuts down. Intel says if throttling can't control the temperature, the chip shuts itself off to avoid damage.

Our [guide to thermal throttling](/blog/how-to-check-thermal-throttling/) shows how to tell heat from a power limit. For graphics cards, see [safe GPU temperature for gaming](/blog/safe-gpu-temperature-gaming/).

## Check performance without temperature software

If you only want to know whether heat is slowing the machine, [Check my PC performance](/check-my-pc-performance/) runs a CPU and GPU benchmark in about 20 seconds. Run it several times in a row. A score that falls from run to run points to heat or a power limit. [Check my PC](/check-my-pc/) gives a general overview, though it can't read temperatures, drive health or fan speeds.

For a laptop that's loud and hot, [laptop overheating and fan loud](/blog/laptop-overheating-loud-fan/) walks through fixes in order. Start with the UEFI check or HWiNFO, note the temperature under load, and look up your chip's limit on its maker's page.

## FAQ

### How do I check CPU temperature on Windows 11?
Windows 11 has no built-in CPU temperature display. Use a monitoring tool such as HWiNFO or Core Temp, Intel XTU on supported Intel chips, or the hardware monitor page in your UEFI setup if it has one.

### Does Task Manager show CPU temperature?
No. Task Manager can show a GPU temperature for some dedicated graphics cards, but I couldn't find any Microsoft documentation of a CPU temperature in it.

### What is a normal CPU temperature?
There isn't one number. Intel says it doesn't provide typical operating ranges and only publishes the maximum junction temperature, usually 100°C to 110°C. Judge your reading against your chip's own limit and how the PC performs.

### Is 90°C safe for a CPU?
It depends on the chip. On processors with limits of 100°C to 110°C, 90°C is below the ceiling, and Intel says sitting at the maximum under load isn't necessarily a worry. Watch for throttling, stutter or shutdowns.

### Can I check CPU temperature without software?
Only through your UEFI or BIOS setup, and only if its firmware includes a hardware monitor page. Websites can't read temperatures because browsers don't expose them.

## Sources

- [Intel: Information about temperature for Intel processors](https://www.intel.com/content/www/us/en/support/articles/000005597/processors.html)
- [Intel: Processor throttling](https://www.intel.com/content/www/us/en/support/articles/000039154/processors.html)
- [Intel: Features and requirements for Intel Extreme Tuning Utility](http://www.intel.com/content/www/us/en/support/articles/000006636/processors/processor-utilities-and-programs.html)
- [Intel: Download Intel Extreme Tuning Utility](https://www.intel.com/content/www/us/en/download/17881/intel-extreme-tuning-utility-intel-xtu.html)
- [Intel: How to view processor frequency and other parameters in Intel XTU](https://www.intel.com/content/www/us/en/support/articles/000028519/processors/intel-core-processors.html)
- [Intel: Core Ultra 7 processor 155U specifications](https://www.intel.com/content/www/us/en/products/sku/237327/intel-core-ultra-7-processor-155u-12m-cache-up-to-4-80-ghz.html)
- [Dell: Access UEFI and BIOS setup from Windows](https://www.dell.com/support/kbdoc/000126121/access-uefi-bios-system-setup-from-windows)
- [Microsoft Tech Community: Task Manager doesn't show my dGPU temperature](https://techcommunity.microsoft.com/discussions/windows11/task-manager-doesnt-show-my-dgpu-temperature/4456724)
- [PositionIsEverything: How to check CPU temp with HWiNFO](https://www.positioniseverything.net/how-to-check-cpu-temp-hwinfo/)
- [Core Temp](https://www.alcpu.com/CoreTemp/)
