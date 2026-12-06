---
title: "What CPU Do I Have? How to Find Your Exact Processor Model"
description: "Find your exact CPU model on Windows, macOS, or Linux in seconds, learn to read Intel and AMD model numbers, and see why browsers only show core counts."
date: "2026-12-05"
tools: ["/check-my-pc-specs/", "/check-my-pc-performance/"]
---
On Windows 11, the fastest way to see your CPU is **Settings > System > About**, where the **Processor** line shows the exact model. On a Mac, click the Apple menu and choose **About This Mac**. On Linux, run `lscpu` in a terminal and look at **Model name**.

That's usually all you need. The rest of this guide covers a few other methods that show more detail (like cores, threads, and clock speed), how to make sense of model names like **Core i5-12400F** or **Ryzen 5 5600X**, and why a website can't simply read your processor model for you.

## How to check your CPU on Windows

### Settings

1. Open **Settings** (press **Windows + I**).
2. Go to **System > About**.
3. Under **Device specifications**, read the **Processor** line.

This shows the full model name and the base clock speed.

### Task Manager

Task Manager shows more detail and live usage.

1. Press **Ctrl + Shift + Esc** to open Task Manager.
2. Go to the **Performance** tab and select **CPU**.
3. The model name is in the top-right corner. Below the graph you'll find **Base speed**, **Sockets**, **Cores**, **Logical processors**, cache sizes, and whether **Virtualization** is enabled.

### System Information (msinfo32)

1. Press **Windows + R**, type `msinfo32`, and press Enter.
2. In **System Summary**, find the **Processor** line. It shows the model, speed, and number of cores and logical processors.

This is a good one to screenshot if you're asking for help on a forum, because it also shows your motherboard, BIOS version, and installed RAM.

### PowerShell

If you prefer the command line, open PowerShell or Windows Terminal and run:

```
Get-CimInstance Win32_Processor | Select Name,NumberOfCores,NumberOfLogicalProcessors,MaxClockSpeed
```

You'll get the model name, physical core count, logical processor (thread) count, and the maximum clock speed in MHz as Windows reports it. On some systems that last figure matches the base clock rather than the boost clock.

## How to check your CPU on a Mac

### About This Mac

1. Click the **Apple menu** in the top-left corner.
2. Choose **About This Mac**.

On a Mac with Apple silicon, you'll see a **Chip** line, such as Apple M2 or M3 Pro. On an Intel Mac, you'll see a **Processor** line with the speed and Intel model family, like 2.3 GHz 8-Core Intel Core i9.

For core counts, click **More Info**, then scroll down and click **System Report**. The **Hardware Overview** shows the total number of cores, and on Apple silicon it splits them into performance and efficiency cores.

### Terminal

On Intel Macs, this command gives you the full processor string:

```
sysctl -n machdep.cpu.brand_string
```

The result looks something like `Intel(R) Core(TM) i7-9750H CPU @ 2.60GHz`. On Apple silicon, the same command just returns the chip name, such as `Apple M1`.

For core and thread counts on either type of Mac:

```
sysctl -n hw.physicalcpu hw.logicalcpu
```

## How to check your CPU on Linux

### lscpu

Run:

```
lscpu
```

The most useful lines are:

- **Model name**: the full processor name
- **CPU(s)**: total logical processors (threads)
- **Thread(s) per core**: 2 if simultaneous multithreading is on, 1 if not
- **Core(s) per socket** and **Socket(s)**: physical cores and how many CPUs are installed

### /proc/cpuinfo

For just the model name:

```
grep -m1 "model name" /proc/cpuinfo
```

On ARM-based systems, `/proc/cpuinfo` often doesn't include a "model name" line. Use `lscpu` there instead, which reports the vendor and core type.

## How to read CPU model numbers

Model names look cryptic, but they follow a pattern. Here's how to read the two most common styles. These schemes have changed over the years and differ between desktop and laptop chips, so when in doubt, look your exact model up on the manufacturer's site.

### Intel: Core i5-12400F

| Part | Meaning |
|---|---|
| **Core** | The brand |
| **i5** | Tier within the brand. i3 is entry level, i5 is mid-range, i7 and i9 are higher end |
| **12** | Generation. 12 means 12th gen |
| **400** | The model number within that generation. Higher usually means faster within the same tier |
| **F** | Suffix. F means no integrated graphics, so you need a separate graphics card |

Common Intel suffixes:

- **K**: unlocked for overclocking
- **F**: no integrated graphics
- **KF**: unlocked and no integrated graphics
- **H** / **HX**: higher-performance laptop chips
- **U**: low-power laptop chips focused on battery life
- **T**: power-optimized desktop chips

Since late 2023, Intel has also been moving to new names such as **Core Ultra 5**, **Core Ultra 7**, and **Core Ultra 9**, along with plain **Core 5** and **Core 7** without the "i". The tier idea is similar, but the numbering after it follows a different scheme, so it's not directly comparable to the older i5/i7 numbers.

### AMD: Ryzen 5 5600X

| Part | Meaning |
|---|---|
| **Ryzen** | The brand |
| **5** | Tier. Ryzen 3, 5, 7, and 9 go from entry level to high end |
| **5** (first digit of 5600) | Series. 5 means the 5000 series |
| **6** | Performance level within the series |
| **00** | Model number |
| **X** | Suffix. X models run at higher clock speeds |

Other AMD suffixes you'll see include **G** (desktop chip with integrated graphics) and **X3D** (extra cache, popular for gaming). AMD's laptop chips from the 7000 series onward use a different scheme where the digits also encode the year and architecture, and newer chips use names like **Ryzen AI**. For laptops especially, looking up the exact model is the safest way to know what you have.

## Cores vs threads

You'll see two numbers almost everywhere: cores and threads (or "logical processors").

- A **core** is a physical processing unit inside the CPU.
- A **thread** is a stream of work the CPU can run at the same time. With Intel Hyper-Threading or AMD's SMT, one core can run two threads.

So a **Ryzen 5 5600X** has 6 cores and 12 threads, and a **Core i5-12400F** also has 6 cores and 12 threads.

It gets more complicated with newer designs. Many Intel chips since the 12th gen mix **performance cores** (P-cores) with **efficiency cores** (E-cores), and E-cores run one thread each. Apple silicon also mixes performance and efficiency cores, with one thread per core. That's why the thread count isn't always exactly double the core count.

## Why a browser can't show your CPU model

If you run our [spec sheet tool](/check-my-pc-specs/), you'll see a number for logical processors, but not the exact model name. That's a browser limitation, not something we're hiding.

Browsers expose a property called `navigator.hardwareConcurrency`, which reports the number of logical processors available to the browser. That's the thread count, not the physical core count, and some privacy-focused browsers deliberately round or cap it to make users harder to fingerprint.

There's no web API that reveals the CPU model, vendor, or clock speed. Browsers keep that private for the same anti-fingerprinting reasons. Even the browser's user agent is unreliable here. Safari and Chrome on Apple silicon Macs still report "Intel Mac OS X" in the user agent for compatibility.

What a browser can do is measure how fast your device actually runs code. The [performance benchmark](/check-my-pc-performance/) runs CPU and GPU tests locally in your browser, which is useful for comparing devices even without the model name. For the exact model, use one of the OS methods above.

If you're checking your CPU because of Windows 11 requirements, see our guide on whether [your PC is Windows 11 compatible](/blog/is-my-pc-windows-11-compatible/). And for a complete walkthrough of everything else inside your machine, there's the full guide to [checking your PC specs](/blog/how-to-check-pc-specs/).

## FAQ

### How do I find out what CPU I have on Windows 11?

Open Settings, go to System > About, and read the Processor line under Device specifications. For cores, threads, and live usage, open Task Manager with Ctrl + Shift + Esc and go to Performance > CPU.

### How do I check my processor on a Mac?

Click the Apple menu and choose About This Mac. Apple silicon Macs show a Chip line, such as Apple M2, and Intel Macs show a Processor line. On Intel Macs, you can also run `sysctl -n machdep.cpu.brand_string` in Terminal for the full model name.

### Why does a website show my thread count but not my CPU model?

Browsers only expose the number of logical processors through `navigator.hardwareConcurrency`. They don't share the CPU model name, vendor, or clock speed, because that information could help track users across sites. Use your operating system's settings to see the exact model.

### What's the difference between cores and threads?

Cores are physical processing units in the CPU. Threads are the streams of work the CPU can handle at once. With Hyper-Threading or SMT, a single core can run two threads, so a 6-core CPU might show 12 threads.
