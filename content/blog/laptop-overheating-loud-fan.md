---
title: "Laptop Overheating and Fan Loud? Causes and Fixes"
description: "Laptop overheating and the fan loud all the time? Work out whether it's normal, then fix it by symptom: idle noise, gaming heat, battery, dust and airflow."
publishDate: "2026-12-26"
publishAt: "2026-12-26T05:30:00.000Z"
order: 52
category: "Troubleshooting"
tools: ["/check-my-pc/", "/check-my-pc-performance/", "/battery-checker/"]
keywords: ["laptop overheating and fan loud", "laptop fan always on windows 11", "laptop hot when idle", "how to cool down laptop", "laptop fan noise fix"]
related: ["how-to-check-thermal-throttling", "check-cpu-temperature-windows-11", "why-is-my-pc-so-slow"]
---
A loud fan is a laptop doing its job, and a loud fan at idle is the thing to chase. Microsoft's Surface support page says fan speed follows the workload: heavy use makes the device warmer, so the fan runs more often or faster. A fan that stays loud while you're only reading email is worth chasing, and so is any grinding, whining or ticking.

Start by sorting your problem into one of three groups: loud and hot when idle, loud only during games or heavy work, or hot while charging or on battery. Each has different causes, and the fixes are quick to try in that order.

## Is it actually a problem?

Several things make a healthy laptop loud, and they're worth ruling out first.

[Microsoft's Surface fan guide](https://support.microsoft.com/en-gb/surface/performance/fan-behavior-and-fan-noise-in-a-surface-device) lists the usual triggers: many tasks at once or one heavy one, a room above 25°C (77°F), charging until the battery is full, and the first 24 hours after setup while updates install and files sync. Apps with high CPU use are another, and you can find them in Task Manager's CPU view. It's written for Surface, but the logic holds for other Windows laptops.

[ASUS's fan FAQ](https://www.asus.com/support/faq/1015064) adds that fans may not spin at idle or light load by design, and that some models are passively cooled and have no fan at all. It also says the fan can keep running in sleep mode while the system is hot, and that hibernation stops the CPU and GPU working.

What's not normal, per Microsoft, is grinding, whining or ticking. Notebookcheck's noisy-fan guide describes a worn or defective fan as making grinding, clicking or rattling noises. If you hear those, skip ahead to the hardware section.

## Loud and hot when the laptop is idle

An idle laptop with a busy fan means something is using the processor, or the vents are blocked.

1. Press **Ctrl** + **Shift** + **Esc** to open Task Manager.
2. On the **Processes** tab, look for anything using unusual CPU or memory, and close what you aren't using. ASUS tells you to end programs that look irregular.
3. Open the **Startup apps** tab and turn off things you don't need. Microsoft's performance tips page points to those tabs for finding what's using resources.
4. Run a full scan with Windows Security. Notebookcheck lists malware as a possible cause of constant fan noise.
5. Install pending Windows updates, then restart. If the laptop is new, Microsoft says the fan can be busy for the first day while things sync.

Notebookcheck and ASUS both recommend updating the BIOS and drivers. Notebookcheck says BIOS updates often include optimizations for fan speed curves. Use the update tool or download page from your laptop's manufacturer for the exact model, and don't install a BIOS meant for a different one.

Our [slow PC checklist](/blog/why-is-my-pc-so-slow/) covers what to look for when a laptop is both hot and sluggish.

## Loud only in games or heavy work

This is the common case and is mostly expected. Heavy loads generate heat, and the fan removes it. The question is whether the laptop keeps its speed while doing it.

First, check the power mode. Microsoft's page on [changing the power mode](https://support.microsoft.com/en-us/windows/change-the-power-mode-for-your-windows-pc-c2aff038-22c9-f46d-5ca0-78696fdf2de8) says to go to **Settings** > **System** > **Power & battery** and pick a **Power mode** for **Plugged in** and **On battery**. The choices are **Best power efficiency**, **Balanced** and **Best performance**. If **Best performance** is selected, Microsoft's Surface page says it lets the device run faster but makes it warmer and the fan louder, so drop to **Balanced** if you care more about noise.

Vendors add their own fan controls. ASUS points to **MyASUS** > **Device Settings** > **ASUS Intelligent Performance Technology**, where some models show **Fan Mode** instead, and says gaming laptops use Armoury Crate. Notebookcheck warns that some performance profiles run the fan at or near 100 percent all the time. Look for a "quiet" or "balanced" profile in your laptop maker's app.

Second, find out whether it's throttling. Intel's support page says that when a core goes over its throttle temperature, the chip reduces power until it cools. That's the protection working, but it also means slower games. [Check my PC performance](/check-my-pc-performance/) runs in about 20 seconds in your browser. Run it several times in a row while the laptop is hot and compare the scores. A steady slide points to heat or a power limit, and our [guide to thermal throttling](/blog/how-to-check-thermal-throttling/) explains how to read the results and what a normal spread looks like.

A browser can't read your temperatures or fan speed, so this test shows the effect and not the cause. For actual temperature readings you'd need a desktop tool, which [how to check CPU temperature on Windows 11](/blog/check-cpu-temperature-windows-11/) covers.

ASUS says third-party temperature tools don't measure chassis temperature, and it advises against using them to diagnose hardware faults. A hot reading from a monitoring tool is a clue and not a verdict.

## Hot while charging or on battery

Microsoft lists charging until the battery is full as one of the things that raises fan speed, so a warm laptop on the charger isn't automatically a fault.

Check whether the two power-mode settings differ. Windows lets you set **Plugged in** and **On battery** separately, and a high-performance mode on the charger can run warmer than the same laptop on battery.

If the underside is hot and the battery is old, look at the battery too. The [battery checker](/battery-checker/) reads charge level and charging state in Chrome-based browsers, and our guide on [checking battery health](/blog/how-to-check-battery-health/) shows how to see wear on Windows.

A swollen battery is a safety issue. Dell's guidance says to stop using the laptop, unplug the AC adapter so the battery can drain, not try to free a battery that's stuck in the case, and contact the manufacturer's support about a replacement. Dell says plainly that swollen batteries shouldn't be used. Don't keep charging a laptop you suspect has a swollen battery.

## Clean the vents and fix the airflow

Dust is the cause people skip. Notebookcheck says cleaning the fan and exhaust vents should be the first thing you try on a loud fan that has never been cleaned, and suggests doing it every few months.

ASUS gives the safe method:

1. Power the laptop off and unplug it.
2. Find the vents. They're usually on the sides, and on some models at the screen hinge.
3. If you clean it yourself, use compressed air cans from a distance and don't turn the can upside down.
4. Don't use an air compressor. ASUS says excessive air pressure damaged fan blades.
5. Notebookcheck adds that you should gently hold the fan blades still while you blow air through, because spinning them can damage the motor.

Where the laptop sits matters just as much. ASUS says to use a firm, flat surface and not a bed or sofa, keep the vents clear, and consider a stand or cooling pad. Notebookcheck gives the same advice about a hard flat surface and a stand. Notebookcheck says to pick a pad with adjustable fan speeds, as cheaper ones can be noisy themselves.

ASUS lists an operating ambient range of 5°C to 35°C (41°F to 95°F) for its laptops. Other makers' figures differ, so check your manual.

Notebookcheck mentions replacing the thermal paste, but calls it a quite involved procedure, and I'd leave that to a repair shop unless you're comfortable opening your laptop.

## When it's a hardware fault

If the fan is loud and rattling, clicking or grinding after cleaning, it may be failing. Some manufacturers include a fan test. ASUS's **MyASUS** has one under **System Diagnosis** > **Diagnostic Tool**, where you choose **Fan** and click **Checkup**, and if it reports a problem ASUS recommends a service center visit. Check your brand's support app for something similar.

Notebookcheck says replacing the fan is an option if everything else fails, but to confirm the part is compatible with your exact model before ordering. Under warranty, contact the maker first.

For the general picture of how your laptop looks to a browser, [Check my PC](/check-my-pc/) gives a quick overview. It can't read temperatures, drive health or fan speeds.

Pick one change and test it before trying the next, so you know what helped. Cleaning the vents and checking Task Manager cost nothing and fix most cases.

## FAQ

### Why is my laptop fan so loud all of a sudden?
Usually a background process is using the CPU, the vents are clogged with dust, or the laptop is on a soft surface. Open Task Manager to look for a busy process, clean the vents, and move the laptop to a hard flat surface. A sudden grinding or rattle suggests a failing fan.

### Is it normal for a laptop fan to run all the time?
Some models run the fan constantly and others stop it at idle, so it depends on the laptop. Heavy use, a warm room and charging all raise fan speed. If it's loud while idle, check Task Manager and your power mode.

### How do I cool down my laptop?
Use it on a hard flat surface, keep the vents clear, close heavy apps, and set the power mode to Balanced. Cleaning dust out of the vents helps most. A stand or cooling pad can add airflow.

### Why is my laptop hot when idle?
Something is probably running in the background, such as a stuck process, a Windows update or a sync, or the cooling is blocked. Check Task Manager, scan for malware, update Windows and the BIOS, and clean the vents.

### Can I use compressed air to clean my laptop?
ASUS says yes with care: power off and unplug, hold the can at a distance, keep it upright, and don't use an air compressor. Hold the fan blades still while you blow so they don't spin.

## Sources

- [ASUS: How to troubleshoot an overheating or noisy fan](https://www.asus.com/support/faq/1015064)
- [Notebookcheck: How to fix a noisy laptop fan](https://www.notebookcheck.net/How-to-fix-a-noisy-laptop-fan.965383.0.html)
- [Microsoft Support: Fan behavior and fan noise in a Surface device](https://support.microsoft.com/en-gb/surface/performance/fan-behavior-and-fan-noise-in-a-surface-device)
- [Microsoft Support: Change the power mode for your Windows PC](https://support.microsoft.com/en-us/windows/change-the-power-mode-for-your-windows-pc-c2aff038-22c9-f46d-5ca0-78696fdf2de8)
- [Microsoft Support: Tips to improve PC performance in Windows](https://support.microsoft.com/en-us/windows/tips-to-improve-pc-performance-in-windows-b3b3ef5b-5953-fb6a-2528-4bbed82fba96)
- [Intel: Processor throttling](https://www.intel.com/content/www/us/en/support/articles/000039154/processors.html)
- [Dell: Handling swollen lithium-ion batteries](https://www.dell.com/support/manuals/en-us/dell/swollenbattery)
