---
title: "What RAM Do I Have? How to Check Size, Type (DDR4/DDR5) and Speed"
description: "Find out how much RAM you have, whether it's DDR4 or DDR5, and its speed on Windows, Mac and Linux, plus why browser RAM checks are rounded."
date: "2026-12-05"
tools: ["/ram-checker/", "/check-my-pc-specs/", "/check-my-pc-performance/"]
---
On Windows, the quickest way to see your RAM is Task Manager: press **Ctrl + Shift + Esc**, click **Performance**, then **Memory**. The total is in the top-right, and the panel below shows the speed, how many slots are used and the form factor. On a Mac, click the **Apple menu** > **About This Mac** and look at the **Memory** line.

That gets you the size. If you also need the exact type, speed and part number, say for an upgrade, keep reading. This guide covers Windows, macOS and Linux, explains why online RAM checkers only show a rounded figure, and gives honest guidance on how much memory is enough.

## Windows: Task Manager

1. Press **Ctrl + Shift + Esc** (or right-click Start and choose **Task Manager**).
2. Click **Performance**, then **Memory**.

Here's what the fields mean:

| Field | What it tells you |
|---|---|
| Total (top-right) | Installed capacity, e.g. 16.0 GB. On many systems the type (DDR4, DDR5) is shown next to it |
| Speed | The speed the memory is currently running at, shown in MHz or MT/s depending on your Windows build |
| Slots used | How many of the motherboard's slots are filled, e.g. "2 of 4" |
| Form factor | DIMM (desktop sticks), SODIMM (laptop sticks), or sometimes "Row of chips" for soldered memory |
| Hardware reserved | Memory set aside for firmware or integrated graphics |

**Slots used** is the key number for upgrades. "2 of 4" means you can add sticks. "2 of 2" means you'd have to replace what's there. If it shows soldered memory, there may be nothing you can upgrade at all.

You can also see the total under **Settings** > **System** > **About** next to **Installed RAM**, but that page doesn't show type or speed.

## Windows: PowerShell for type, speed and part number

You may have seen guides recommending `wmic memorychip get ...`. WMIC is deprecated and isn't installed by default on newer versions of Windows 11, so use PowerShell instead. Open **Terminal** or **PowerShell** and run:

```powershell
Get-CimInstance Win32_PhysicalMemory | Select-Object Manufacturer, PartNumber, Speed, ConfiguredClockSpeed, Capacity, SMBIOSMemoryType
```

You'll get one row per stick. A few notes on reading it:

- **Capacity** is in bytes. 17179869184 is 16 GB, 8589934592 is 8 GB.
- **Speed** is the rated speed of the module. **ConfiguredClockSpeed** is what it's actually running at. If the configured number is lower, your BIOS may not have XMP (Intel) or EXPO (AMD) enabled, or the platform simply doesn't support the higher rating.
- **SMBIOSMemoryType** is a code. The common ones are 24 = DDR3, 26 = DDR4, 34 = DDR5, 30 = LPDDR4 and 35 = LPDDR5.
- **PartNumber** is the most useful field for buying a matching stick. Paste it into a search engine to find the exact kit.

For a friendlier capacity column, this version converts bytes to gigabytes:

```powershell
Get-CimInstance Win32_PhysicalMemory | Select-Object Manufacturer, PartNumber, ConfiguredClockSpeed, @{Name='GB';Expression={$_.Capacity / 1GB}}
```

Some laptops with soldered memory report blank or generic manufacturer and part number fields. That's a firmware quirk, not a fault.

## macOS

1. Click the **Apple menu** > **About This Mac**. The **Memory** line shows the total, e.g. 16 GB.
2. For more detail, click **More Info**, scroll down and click **System Report**, then select **Memory** under **Hardware**.

On Apple silicon Macs, memory is part of the chip package, so System Report shows the total and type (such as LPDDR5) and there's nothing to upgrade. On older Intel Macs, System Report lists each slot with its size, type and speed, and some models (certain iMacs and the Mac Pro, for example) have user-upgradable slots.

## Linux

For the total and current usage:

```bash
free -h
```

The `total` column under `Mem:` is your installed RAM, minus a little the kernel reserves.

For type, speed, manufacturer and part number per slot:

```bash
sudo dmidecode -t memory
```

Look for the **Memory Device** blocks. Each one shows **Size**, **Type** (DDR4, DDR5), **Speed**, **Configured Memory Speed**, **Manufacturer** and **Part Number**. Empty slots say "No Module Installed". `dmidecode` needs root because it reads the firmware's SMBIOS tables.

## Why browser RAM checkers show 8 GB (or 4, or 2)

If a web-based RAM check says 8 GB on a 32 GB machine, the tool isn't broken. The browser gave it a rounded answer.

Websites can only read memory through a property called `navigator.deviceMemory`. To limit how useful it is for fingerprinting, the value is deliberately coarse:

- It's rounded to a power of two. On computers, Chrome and Edge [from version 147](https://developer.chrome.com/release-notes/147) answer **2, 4, 8, 16 or 32 GB**.
- Older versions, and Chrome on Android, stop at **8**. There a 16 GB, 32 GB or 64 GB device all report 8.
- **Firefox and Safari don't expose it at all**, so a web tool simply can't see your RAM in those browsers.

So a browser can tell you "this device has at least 8 GB" or "this device has about 4 GB", which is useful for spotting low-memory phones and laptops, but it can't give you the real figure on a well-equipped PC. Our [RAM checker](/ram-checker/) shows you exactly what your browser reports, so treat an "8 GB or more" reading there as a minimum. Everything runs locally in your browser; nothing is sent anywhere. For the true number, use one of the OS methods above.

## How much RAM is enough?

There's no single right answer, but these are widely accepted rough ranges for Windows PCs in 2026:

- **8 GB:** workable for web browsing, email, documents and streaming video. You'll feel it with lots of browser tabs or anything heavier. On Windows 11 it's the practical floor.
- **16 GB:** the comfortable sweet spot for most people, including gaming, light photo editing and heavy multitasking.
- **32 GB:** worth it for video editing, large photo libraries, music production, running virtual machines, or gaming while streaming.
- **64 GB and up:** specialist work like big 3D scenes, large datasets, many VMs or local AI models.

Macs manage memory differently and Apple silicon shares it between CPU and GPU, so a Mac's needs don't map one-to-one onto a Windows PC, but the same general tiers are a reasonable guide.

The best test is your own usage. Open Task Manager's Memory page while doing your normal work. If **In use** regularly sits near the total and the PC slows down, more RAM will help. If there's plenty free, more RAM won't make it faster, and your bottleneck is likely elsewhere. You can check the rest of your hardware with the [full spec checker](/check-my-pc-specs/), see [what CPU you have](/blog/what-cpu-do-i-have/), or run a quick [in-browser performance test](/check-my-pc-performance/).

## FAQ

### How do I check if my RAM is DDR4 or DDR5?

On Windows, open Task Manager > Performance > Memory; many systems show the type next to the total. If not, run `Get-CimInstance Win32_PhysicalMemory | Select-Object SMBIOSMemoryType` in PowerShell: 26 means DDR4 and 34 means DDR5. On Linux, `sudo dmidecode -t memory` shows the type directly.

### Why does my RAM speed show lower than what I bought?

Memory sold as 3600 or 6000 MT/s usually runs at a lower default speed until you enable its XMP (Intel) or EXPO (AMD) profile in the BIOS or UEFI settings. Compare Speed and ConfiguredClockSpeed in PowerShell to see the rated and actual values.

### Why does an online RAM test say I only have 8 GB?

Browsers report memory through `navigator.deviceMemory`, which is rounded. Chrome and Edge from version 147 report up to 32 GB on computers; older versions and Android stop at 8 GB. Firefox and Safari don't report it at all. Use Task Manager, About This Mac or `free -h` to see your real total.

### Can I add more RAM to my laptop?

Check Task Manager > Performance > Memory. If Form factor says SODIMM and Slots used shows a free slot, you can usually add a stick. If all slots are full you'd need to replace modules, and if the memory is soldered (common on thin laptops and all Apple silicon Macs), it can't be upgraded.
