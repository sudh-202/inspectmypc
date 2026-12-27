---
title: "How to Check Your PC Specs on Windows, Mac, Linux and Chromebook"
description: "How to check your full PC specs (CPU, RAM, GPU, storage, motherboard) on Windows 11, macOS, Linux and ChromeOS, plus a quick browser method."
date: "2026-12-05"
tools: ["/check-my-pc-specs/", "/", "/check-my-pc/"]
---
The quickest way to check your PC specs on Windows 11 is **Settings** > **System** > **About**. It shows your processor, installed RAM and Windows version on one screen. For the graphics card, open Task Manager (**Ctrl + Shift + Esc**) > **Performance** > **GPU 0**. On a Mac, click the **Apple menu** > **About This Mac**.

Those cover the basics. If you need everything, like the motherboard model, drive details or BIOS version, the built-in tools below go much deeper. Here's how to get a full spec sheet on every major platform, without installing anything.

## Windows 11 and 10

### Settings > About (the basics)

1. Press **Win + I** to open Settings.
2. Go to **System** > **About** (scroll to the bottom of the System page).

Under **Device specifications** you'll see the **Processor**, **Installed RAM**, **System type** (64-bit or 32-bit) and device name. Under **Windows specifications** you'll find the **Edition**, **Version** and **OS build**. There's a **Copy** button next to each section, which is handy for pasting into a support request.

### System Information (msinfo32): the most complete built-in view

1. Press **Win + R**, type `msinfo32`, and press **Enter**.

The **System Summary** page lists the OS, system manufacturer and model, processor, **BIOS Version/Date**, **BIOS Mode** (UEFI or Legacy), **BaseBoard Manufacturer** and **BaseBoard Product** (your motherboard), **Secure Boot State**, and installed physical memory.

Expand **Components** for more: **Display** for graphics, **Storage** > **Disks** for drive models and sizes, and **Network** for adapters. Use **File** > **Export** to save it all as a text file.

### DirectX Diagnostic Tool (dxdiag): graphics and display

Press **Win + R**, type `dxdiag`, and press **Enter**. The **System** tab gives a summary, and the **Display** tab shows your GPU, its memory and driver. Laptops with two GPUs often show the second one on a **Render** tab. Our guide on [checking your GPU on Windows 11](/blog/how-to-check-gpu-windows-11/) covers this in more detail.

### Task Manager: live specs and usage

Press **Ctrl + Shift + Esc** and open **Performance**. Each item in the sidebar has its own page:

- **CPU:** model name, base speed, number of cores and logical processors, cache sizes, and whether virtualization is enabled.
- **Memory:** total, speed, slots used and form factor. See [what RAM you have](/blog/what-ram-do-i-have/) for help reading it.
- **Disk:** each drive with its model, capacity and type (SSD or HDD).
- **Wi-Fi / Ethernet:** adapter name and current connection speed.
- **GPU:** model, dedicated memory, driver version and DirectX version.

### Commands, if you prefer a terminal

Open **Terminal** or **Command Prompt** and run:

```
systeminfo
```

It prints the OS, BIOS version, processor, total memory and installed updates. In PowerShell, these give more targeted answers:

```powershell
Get-CimInstance Win32_Processor | Select-Object Name, NumberOfCores, NumberOfLogicalProcessors
Get-CimInstance Win32_BaseBoard | Select-Object Manufacturer, Product
Get-PhysicalDisk | Select-Object FriendlyName, MediaType, Size
```

## macOS

### About This Mac

Click the **Apple menu** > **About This Mac**. You'll see the model name and year, the **Chip** (Apple silicon) or **Processor** and **Graphics** (Intel Macs), **Memory**, **Serial number** and **macOS** version.

### System Information

For the full picture, click **More Info**, scroll down and click **System Report**. You can also hold **Option**, click the **Apple menu**, and choose **System Information**.

Useful sections under **Hardware**:

- **Hardware** (top level): model identifier, chip, total cores, memory
- **Graphics/Displays:** GPU and connected screens
- **Memory:** type and, on Intel Macs, each slot
- **Storage** and **NVMExpress:** drive capacity and model
- **Power:** battery cycle count and condition on MacBooks

## Linux

Most of these commands are available on common distributions out of the box. Open a terminal:

```bash
lscpu                     # CPU model, cores, threads, caches, flags
free -h                   # total and used RAM
lsblk                     # drives and partitions with sizes
lspci | grep -iE 'vga|3d' # graphics card(s)
cat /etc/os-release       # distribution and version
```

For details that live in firmware, such as the motherboard, BIOS version and RAM type per slot, use `dmidecode` with root:

```bash
sudo dmidecode -t baseboard
sudo dmidecode -t bios
sudo dmidecode -t memory
```

If you want everything in one readable summary, `inxi` is excellent:

```bash
inxi -F
```

It isn't always preinstalled, but it's in the standard repositories of most distributions (for example `sudo apt install inxi` on Debian and Ubuntu, or `sudo dnf install inxi` on Fedora). `sudo lshw -short` is another good one-screen overview if it's available.

## Chromebook (ChromeOS)

1. Open Chrome and type `chrome://system` into the address bar.
2. Use **Expand all**, or expand individual entries like `cpuinfo`, `meminfo` and `storage_info`.

It's dense, but everything is there. For a friendlier view, go to **Settings** > **About ChromeOS** to see your ChromeOS version, and open **Diagnostics** from the same page to see CPU, memory and battery information with live usage.

To find the exact Chromebook model, look at the sticker on the bottom of the device. To see how long it will keep getting updates, go to **Settings** > **About ChromeOS** > **Additional details** and check the update schedule.

## The one-click browser method

If you just want a quick overview, or you're checking a computer you don't control (a library PC, a used laptop before buying it, a relative's machine over the phone), you can open our [PC spec checker](/check-my-pc-specs/) and get a spec sheet in a second, with no install. The [instant device scan](/) on our homepage gives an even shorter summary, and the [health report](/check-my-pc/) adds scores on top.

These tools work on any OS and in any modern browser. Everything runs locally; the page reads what your browser exposes and shows it back to you, and nothing is uploaded.

It's important to know what that means in practice, because browsers deliberately hide some details:

| Spec | What a browser can see |
|---|---|
| CPU | Number of threads and often the architecture, but **not the exact model name** |
| RAM | A rounded value, up to 32 GB in Chrome and Edge 147 or later and 8 GB in older versions; Firefox and Safari don't report it |
| GPU | Usually the model name via WebGL or WebGPU, though some browsers simplify it, and hybrid laptops often show the integrated GPU |
| Screen | Resolution, pixel ratio, color depth and measured refresh rate |
| OS and browser | Operating system, browser name and version |
| Battery | Charge level and charging state in some browsers |
| Storage, motherboard, BIOS | **Not available** |

So the browser method is great for a fast check, for comparing devices, or for confirming your GPU and display. For an exact CPU model, real RAM total, drive details or motherboard, use the OS tools above. Our guide on [what CPU you have](/blog/what-cpu-do-i-have/) explains why browsers can't name your processor and how to find it instead.

## FAQ

### How do I check my full PC specs on Windows 11?

Press Win + R, type msinfo32 and press Enter. System Information shows your processor, RAM, motherboard, BIOS version and Windows version, and the Components section lists graphics, storage and network hardware. For a quick summary, use Settings > System > About.

### How do I find my motherboard model?

On Windows, open msinfo32 and read BaseBoard Manufacturer and BaseBoard Product in the System Summary. On Linux, run sudo dmidecode -t baseboard. Browsers cannot see motherboard information.

### How do I check specs on a Chromebook?

Type chrome://system into the Chrome address bar for full hardware details, or go to Settings > About ChromeOS and open Diagnostics for a simpler view of CPU, memory and battery.

### Why can't a website tell me my exact CPU model?

Browsers don't expose the processor name to web pages, partly to reduce fingerprinting. A website can see how many threads your CPU has and sometimes its architecture, but not the model. Use Settings > System > About on Windows or About This Mac on macOS to see the exact processor.
