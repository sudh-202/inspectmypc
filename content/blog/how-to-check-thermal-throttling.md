---
title: "Is My Laptop Thermal Throttling? How to Check and Fix It"
description: "How to tell if your laptop is thermal throttling: a repeat-run benchmark test, the HWiNFO flags, how thermal differs from power limits, and the fixes that help."
publishDate: "2026-12-14"
publishAt: "2026-12-14T13:30:00.000Z"
order: 17
category: "Troubleshooting"
tools: ["/check-my-pc-performance/", "/check-my-pc/", "/cpu-stress-test/"]
keywords: ["how to tell if laptop is thermal throttling", "thermal throttling check windows 11", "cpu throttling test", "laptop slows down when hot", "power limit vs thermal throttling"]
related: ["laptop-overheating-loud-fan", "check-cpu-temperature-windows-11", "why-is-my-pc-so-slow"]
---
A throttling laptop has a recognizable pattern: it's quick for the first minute of a heavy task, then slows down while the fans get loud. The processor does that on purpose. Intel's support page explains that once a core goes over its throttle temperature, the chip cuts its power until the temperature drops back under that point.

The tricky part is that heat isn't the only reason a CPU slows down. Power limits cause the same symptom with perfectly good temperatures, and the fix is different. This guide gives you a quick browser test to spot the pattern, then shows how to tell the causes apart.

## Three kinds of throttling

Intel's [throttling article](https://www.intel.com/content/www/us/en/support/articles/000039154/processors.html) separates them, and the split is useful whatever brand your chip is.

- **Thermal throttling.** A core hits its temperature limit and the chip cuts power to cool down. If that fails, for example after a cooling failure, the processor shuts itself down to avoid permanent damage.
- **Power limit throttling.** The chip is held to a power budget. Intel lists causes such as the PL1 and PL2 limits being set too low, and a system that doesn't have sufficient cooling and power delivery.
- **Current limit throttling.** The motherboard's voltage regulator can't supply enough current for the processor.

Only the first one is about temperature. A laptop that slows down at a modest temperature is probably in one of the other two groups, and cleaning the fans won't change it.

The limit itself varies by chip. Intel's [temperature page](https://www.intel.com/content/www/us/en/support/articles/000005597/processors.html) says the maximum junction temperature varies per product and is usually between 100°C and 110°C, and to check the spec page for your model. It also says that sitting at maximum temperature during a workload isn't necessarily a worry, because processors adjust constantly and Turbo Boost can push temperatures up quickly in short bursts. Hot isn't the same as broken.

## A repeat-run test in your browser

A website can't read your temperatures, fan speed or throttling flags. Browsers don't expose them. What a browser can do is run the same workload twice and show whether the second run is slower.

1. Plug the laptop in and set **Settings** > **System** > **Power & battery** > **Power mode** to the performance-oriented option. Microsoft's [power settings page](https://support.microsoft.com/en-au/windows/power-settings-in-windows-11-0d6a2b6b-2e87-4611-9980-ac9ea2175734) shows where that setting lives.
2. Close games, video calls and extra tabs.
3. Open [Check my PC performance](/check-my-pc-performance/) and keep the tab in front. A run takes about 20 seconds and covers single-thread and multi-thread CPU speed, memory and a GPU shader test.
4. When it finishes, start it again straight away. Do that several times in a row over a few minutes.
5. Compare the history table. It keeps your last ten runs in that browser.

The tool's own guidance says a spread of around 5 percent between runs is normal. A steady slide from run to run, or a cold first run followed by clearly lower ones, points to heat or a power limit. A big gap between plugged in and on battery is also normal for laptops.

Be realistic about what this proves. One 20-second run barely warms a laptop, so a chain of runs is the point. It can show that performance falls, but not why. For a longer load, use the [CPU stress test](/cpu-stress-test/), which is meant for seeing whether speed drops as the processor warms up. The [Check my PC](/check-my-pc/) page gives a broader overview of the machine once you've seen the pattern.

If the numbers hold steady, throttling probably isn't your problem. Look at storage, startup apps and background load next. Our [slow PC checklist](/blog/why-is-my-pc-so-slow/) goes through those.

## Watch the clock speed in Task Manager

Task Manager gives you a live view for free. Start a heavy task, open **Performance** > **CPU**, and watch **Utilization** and **Speed**. If usage stays high while the speed falls over a minute or two, something is holding the processor back.

That tells you it's happening. It doesn't tell you which kind it is, and for that you need flags from the chip itself.

## Read the throttling flags in HWiNFO

HWiNFO is a free, widely used monitoring tool for Windows. I couldn't open its developer's site for this guide, so the steps below come from a published how-to and from forum threads where its developer and users explain the rows. The row names differ by processor and version.

1. Download HWiNFO from the official site and run it as administrator.
2. At the startup window, choose **Sensors-only** and start it. If the Sensors window doesn't open, click **Sensors** on the main screen.
3. Scroll to the section named for your processor, such as Intel Core or AMD Ryzen.
4. Find rows with "throttling" or "limit" in the name and watch them while a heavy task runs. Watch **CPU Package** temperature alongside them.

Intel's XTU tool uses names that match the earlier list: **Power Limit Throttling** and **Current/EDP Limit Throttling**. Intel says a Yes on either one comes down to the causes covered above. In a [Tom's Hardware forum thread](https://forums.tomshardware.com/threads/core-power-limit-exceeded.3791420), a user whose HWiNFO showed Power Limit Exceeded on every core was told it means the CPU is hitting its built-in power cap. One reply pointed out the flag alone means little without temperature context. Another noted that the chip in question, with a 65 W limit, slows down under full load by design.

Here's how to read the combinations:

| What you see | Likely meaning | Where to look |
|---|---|---|
| Thermal flag Yes, temperature near the limit | Heat is the limit | Cooling, dust, airflow |
| Power flag Yes, temperature well below the limit | Power budget is the limit | Power mode, plugged in, BIOS or XTU limits |
| Current flag Yes | Power delivery is the limit | Maker's BIOS and board limits |
| All No, speed still low | Not throttling | Software, background load, a different bottleneck |

Flags can flicker for a moment during a spike. A flag that stays "Yes" through a whole task is what matters.

## Check the graphics card too

If games are the problem, the GPU can throttle on its own. On a system with an NVIDIA card, the `nvidia-smi` tool can print what NVIDIA calls **Clocks Event Reasons**, which older drivers label throttle reasons:

```
nvidia-smi -q -d PERFORMANCE
```

NVIDIA's [manual page](https://man.archlinux.org/man/nvidia-smi.1.txt) says that if every reason shows "Not Active", the clocks are running as high as they can. The reasons include **SW Power Cap**, **SW Thermal Slowdown** and **HW Thermal Slowdown**. NVIDIA's developer documentation describes the hardware thermal one as reducing core clocks by a factor of 2 or more, which is the one to take seriously.

If the command isn't recognized on your laptop, skip it. Our post on [safe GPU temperature while gaming](/blog/safe-gpu-temperature-gaming/) covers what to watch instead.

## Fixes, in order

Start with the free ones.

1. **Check the power mode and plug in.** On battery, laptops often hold the chip to a lower power budget, which is a common reason for "slow when unplugged" complaints. It costs nothing to rule out.
2. **Give the air a way in and out.** A soft surface can block intake vents. A hard, flat surface or a stand lets the fans do their job.
3. **Clean the vents.** Dust packs into heatsink fins. Compressed air through the vents, with the laptop off and unplugged, clears surface build-up. For deeper cleaning, check the maker's service guide first, because opening a laptop can affect the warranty.
4. **Update the BIOS and drivers.** Makers sometimes adjust fan and power behavior in firmware updates. Use the support page for your exact model.
5. **Check any tuning you've done.** If you've ever changed limits in Intel XTU or a maker's utility, remember that Intel lists PL1 and PL2 settings being too low as a common cause of power throttling.
6. **Repaste or service the cooler.** If the machine is old and steadily gets hot even when clean, a technician can replace worn thermal paste. This is the last resort and not the first.

Our [overheating guide](/blog/laptop-overheating-loud-fan/) goes through the loud-fan side of this. [How to check CPU temperature on Windows 11](/blog/check-cpu-temperature-windows-11/) shows where to read the temperature itself.

If your flags say power-limited with a normal temperature, it may simply be how the laptop is built. Compact machines trade peak speed for quiet and battery life, and no setting turns a thin, low-wattage design into a workstation.

## FAQ

### How do I know if my laptop is thermal throttling?
Look for a pattern: speed that's good at first and then falls during a long task while temperatures climb. Confirm it with HWiNFO's sensors window, where a throttling or limit flag shows Yes. A repeat-run benchmark can show the slowdown, but not the cause.

### What is the difference between thermal and power throttling?
Thermal throttling happens when the chip reaches its temperature limit and reduces power to cool down. Power throttling happens when the chip hits its power budget, even at low temperatures. Intel lists different causes for each, so the fixes differ.

### Is it bad if my CPU hits its maximum temperature?
Not necessarily. Intel says being at maximum temperature while running a workload isn't necessarily a cause for concern, because processors monitor temperature and adjust quickly. It becomes a problem if performance drops sharply or the machine shuts down.

### Can a website test for thermal throttling?
Not directly. Browsers can't read temperatures or throttling flags. A website can run a benchmark repeatedly so you can see whether performance falls as the laptop warms up, and then you use HWiNFO to find out why.

### Why is my laptop slower on battery?
Laptops often limit power when unplugged to extend battery life. Plug in and set Windows' power mode to the performance option, then run your test again to see how much the battery limit was costing you.

## Sources

- [Intel: Processor throttling (thermal, power limit and current limit)](https://www.intel.com/content/www/us/en/support/articles/000039154/processors.html)
- [Intel: Information about temperature for Intel processors](https://www.intel.com/content/www/us/en/support/articles/000005597/processors.html)
- [Microsoft Support: Power settings in Windows 11](https://support.microsoft.com/en-au/windows/power-settings-in-windows-11-0d6a2b6b-2e87-4611-9980-ac9ea2175734)
- [Tom's Hardware forum: Core power limit exceeded](https://forums.tomshardware.com/threads/core-power-limit-exceeded.3791420)
- [PositionIsEverything: How to check CPU temperature with HWiNFO](https://www.positioniseverything.net/how-to-check-cpu-temp-hwinfo/)
- [NVIDIA nvidia-smi manual page](https://man.archlinux.org/man/nvidia-smi.1.txt)
- [NVIDIA NVML documentation: Clocks event reasons](https://docs.nvidia.com/deploy/nvml-api/api/group__nvmlClocksEventReasons.html)
