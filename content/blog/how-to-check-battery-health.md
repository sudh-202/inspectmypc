---
title: "How to Check Your Laptop Battery Health on Windows, Mac, and Linux"
description: "Check laptop battery health with powercfg /batteryreport on Windows, Battery Health on macOS, or upower on Linux, and learn to calculate battery wear."
date: "2026-12-05"
tools: ["/battery-checker/", "/check-my-pc/"]
---
To check battery health on a Windows laptop, open Command Prompt and run `powercfg /batteryreport`, then open the HTML file it creates and compare **Design Capacity** with **Full Charge Capacity**. On a Mac, go to **System Settings > Battery** and click the info button next to **Battery Health**. On Linux, `upower` gives you the same numbers.

The gap between what your battery was built to hold and what it holds today is the real measure of wear. Below are the exact steps for each system, how to work out a wear percentage, and what a browser can and can't tell you.

## Windows: powercfg /batteryreport

Windows has a built-in battery report that most people never find. It doesn't need any extra software.

1. Open the Start menu, type **cmd** or **terminal**, and open Command Prompt or Windows Terminal.
2. Run this command:

```
powercfg /batteryreport
```

3. Windows prints the location of the report, for example `C:\Users\YourName\battery-report.html`. It's saved in whatever folder the terminal is currently in, which is usually your user folder.
4. Open that file in any browser.

If you want the report somewhere specific, add an output path:

```
powercfg /batteryreport /output "C:\battery-report.html"
```

If you get an access error, close the terminal and reopen it with **Run as administrator**.

### Reading the report

Scroll to the **Installed batteries** section. The two numbers that matter are:

- **Design Capacity**: how much energy the battery could hold when new, in mWh.
- **Full Charge Capacity**: how much it holds now when charged to 100%.

Some laptops also report a **Cycle Count** here. Further down, **Battery capacity history** shows how full charge capacity has changed over time, and **Battery life estimates** shows how long the battery has lasted on recent charges compared with what it managed at design capacity.

### How to calculate battery wear

Use this formula:

```
Health % = Full Charge Capacity ÷ Design Capacity × 100
Wear %   = 100 − Health %
```

As an example, if the design capacity is 50,000 mWh and the full charge capacity is 42,000 mWh, health is 84% and wear is 16%. The battery now holds about 84% of the energy it did when it was new.

A couple of caveats. The numbers come from the battery's own controller, which estimates capacity, so they can drift and sometimes jump after a full charge and discharge. And on a brand new laptop, full charge capacity can occasionally read slightly above design capacity. That's normal and not a sign of a "super battery".

## macOS: Battery Health and cycle count

### The quick way

1. Open **System Settings > Battery**.
2. Click the info button (the small **i**) next to **Battery Health**.
3. You'll see a condition of **Normal** or **Service Recommended**. On many recent Macs this panel also shows **Maximum Capacity** as a percentage.

**Normal** means the battery is working as expected. **Service Recommended** means its capacity or behavior has dropped enough that Apple suggests a replacement. The Mac still works, it just won't last as long on a charge.

The same panel has the **Optimized Battery Charging** setting, which is worth leaving on (more on that below).

### Cycle count in Terminal

macOS doesn't show cycle count in System Settings, but you can get it from Terminal:

```
system_profiler SPPowerDataType
```

Look for **Cycle Count**, **Condition**, and, on many models, **Maximum Capacity**. To show just those lines:

```
system_profiler SPPowerDataType | grep -E "Cycle Count|Condition|Maximum Capacity"
```

You can also find the same details without Terminal: hold the **Option** key, click the Apple menu, choose **System Information**, then go to **Hardware > Power**.

One cycle means using 100% of the battery's capacity in total, not necessarily in one go. Draining from 100% to 50% twice counts as one cycle. Apple publishes the rated cycle count for each Mac laptop model on its support site, so you can compare your number against what your model was designed for.

## Linux: upower

Most desktop Linux distributions include `upower`. First, find your battery's device path:

```
upower -e
```

Then query it. On most laptops the battery is `battery_BAT0`, but some use `BAT1`:

```
upower -i /org/freedesktop/UPower/devices/battery_BAT0
```

The useful fields are:

- **energy-full**: current full charge capacity
- **energy-full-design**: original design capacity
- **capacity**: health as a percentage (energy-full divided by energy-full-design)
- **charge-cycles**: cycle count, if the battery reports it (many show `N/A`)

If `upower` isn't installed, the raw values are usually readable from `/sys/class/power_supply/BAT0/`, in files such as `energy_full` and `energy_full_design` (or `charge_full` and `charge_full_design` on some hardware).

## Phones, briefly

- **iPhone:** go to **Settings > Battery > Battery Health & Charging** (the menu name varies slightly between iOS versions) to see **Maximum Capacity**. Newer iPhone models also show cycle count, in **Settings > General > About** or in the Battery section.
- **Android:** it depends on the manufacturer. Some recent phones, including newer Pixels, show battery health under **Settings > Battery**. Samsung phones offer battery diagnostics through the **Samsung Members** app. Many Android phones don't expose battery health to users at all.

## What a browser can see (and what it can't)

Our [battery checker](/battery-checker/) runs in your browser using the **Battery Status API**. Here's what that API provides:

- Current charge **level**
- Whether the device is **charging**
- Estimated **time until full** while charging
- Estimated **time until empty** while discharging

That's useful for a quick look, but it has real limits. The API only works in Chromium-based browsers such as Chrome, Edge, Opera and Brave. Firefox removed it and Safari doesn't support it, mainly because battery details could be used to help fingerprint users. On those browsers, no website can read your battery at all.

More importantly, **no browser API exposes battery health, wear, design capacity or cycle count**. If any website claims to measure your battery's health from the browser alone, be skeptical. For wear, use the operating system tools above. The [PC health check](/check-my-pc/) can still give you a broader picture of your device alongside the live battery status.

## How to slow down battery wear

Lithium-ion batteries wear out no matter what. These habits are well established and can help slow it down:

- **Avoid heat.** Heat is one of the biggest factors in battery aging. Don't leave a laptop in a hot car, don't run heavy workloads on a soft surface that blocks the vents, and keep it out of direct sun.
- **Don't keep it at 100% all the time.** Sitting at full charge, especially while warm, speeds up wear. If your laptop is plugged in most of the day, a charge limit helps.
- **Use your manufacturer's charge-limit setting.** Many laptops can stop charging at around 80% or a similar threshold. Look in your maker's app, such as Lenovo Vantage, MyASUS, Dell's power management software, or HP's battery settings, or in the BIOS/UEFI setup. On a Mac, leave **Optimized Battery Charging** on, which delays charging past 80% when macOS expects you to stay plugged in.
- **Partial charges are fine.** You don't need to drain to 0% before charging. Topping up from 30% to 80% is perfectly healthy.
- **Avoid running it flat often.** Regularly hitting 0% is harder on the battery than shallow cycles.
- **Store it half charged.** If a laptop will sit unused for weeks or months, leave it around 50% rather than full or empty, and power it off.

## When to replace your battery

There's no single cutoff that applies to every laptop. Replace it when the runtime no longer fits how you use the machine, when macOS shows **Service Recommended**, or when you see warning signs like swelling, a trackpad that's being pushed up, or a case that no longer closes flat. A swollen battery is a safety issue, so stop using the laptop and get it serviced.

If you're weighing a battery replacement against a new machine, check what else is in your laptop first with the [full spec sheet](/check-my-pc-specs/).

## FAQ

### How do I check battery health on Windows 11?

Open Command Prompt or Windows Terminal and run `powercfg /batteryreport`. Open the HTML file it creates and compare Design Capacity with Full Charge Capacity in the Installed batteries section. Divide full charge capacity by design capacity and multiply by 100 to get the health percentage.

### Can a website check my battery health?

No. Browsers can only expose the current charge level, charging state, and time estimates through the Battery Status API, and only in Chromium-based browsers like Chrome and Edge. Battery wear, design capacity and cycle count aren't available to any website.

### What does "Service Recommended" mean on a Mac?

It means macOS has detected that the battery's capacity or performance has dropped enough that Apple recommends replacing it. The Mac will keep working, but you'll get shorter battery life. You can see this under System Settings > Battery > Battery Health.

### Is it bad to keep my laptop plugged in all the time?

Keeping a battery at 100% for long periods, especially when it's warm, speeds up wear. If your laptop is usually plugged in, turn on your manufacturer's charge-limit or battery-care setting, or Optimized Battery Charging on a Mac.
