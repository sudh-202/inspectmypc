---
title: "How to Check RAM Speed on Windows 11 (MHz vs MT/s)"
description: "How to check RAM speed on Windows 11 with Task Manager or PowerShell, why some tools show half the number, and how to tell if XMP or EXPO is switched on."
publishDate: "2099-01-01"
order: 6
category: "How-to"
tools: ["/ram-checker/", "/check-my-pc-performance/", "/check-my-pc-specs/"]
keywords: ["how to check ram speed windows 11", "ram speed task manager", "why does my ram show half speed", "is xmp enabled", "ram running at 2133 instead of 3200", "mhz vs mt/s"]
related: ["what-ram-do-i-have", "how-much-ram-for-gaming", "how-to-check-pc-specs"]
---
To check RAM speed on Windows 11, press **Ctrl + Shift + Esc**, click **Performance**, then **Memory**, and read the **Speed** line. That number is the speed your memory is running at right now, which isn't always the speed printed on the box.

Two things confuse nearly everyone who looks this up. Some tools show exactly half the number you expected, and a lot of PCs run their memory slower than it was sold as because one setting was never switched on. Both are easy to sort out once you know which number you're looking at.

## Check RAM speed in Task Manager

1. Press **Ctrl + Shift + Esc**, or right-click an empty part of the taskbar and choose **Task Manager**.
2. Click **Performance** in the left sidebar.
3. Click **Memory**.
4. Find **Speed** toward the bottom right of the panel.

You'll see something like 3200 or 5600, followed by either MHz or MT/s. The unit depends on your Windows build.

Microsoft began switching Task Manager from MHz to MT/s in a Windows 11 beta build in May 2024, as [Tom's Hardware reported](https://www.tomshardware.com/software/windows/microsoft-is-switching-ram-speed-units-in-task-manager-finally-moving-to-the-more-technically-correct-mts) at the time. The number itself didn't change, only the label.

While you're there, **Slots used** and **Form factor** sit next to it. You'll want both if you're planning an upgrade.

## Get the details per stick with PowerShell

Task Manager gives one speed for the whole system. PowerShell shows each stick separately, along with the part number.

Skip the `wmic memorychip` command you'll find in older guides. Microsoft's [deprecated features list](https://learn.microsoft.com/en-us/windows/whats-new/deprecated-features) says WMIC is removed from Windows 11 version 24H2 and later. Open **Terminal** and run this instead:

```powershell
Get-CimInstance Win32_PhysicalMemory | Select-Object DeviceLocator, Manufacturer, PartNumber, Speed, ConfiguredClockSpeed
```

You get one row per stick. Here's how to read it:

- **DeviceLocator** is the slot the stick sits in.
- **ConfiguredClockSpeed** is the speed the firmware has set for that stick. Microsoft's documentation notes it reads 0 when the speed is unknown.
- **Speed** is the speed the firmware records for the module itself. If **ConfiguredClockSpeed** is lower than **Speed**, the stick is running below what it can do.
- **PartNumber** is the fallback when the speed fields come back blank, which happens with some firmware. Search the part number and the maker's page will list the rated speed.

That last tip comes from a real case. In a Microsoft Q&A thread titled "Neither Task Manager nor CMD display RAM speed", the commands returned nothing useful on an older DDR3 system. The answer that worked was reading the label on the stick, which said 1333 MHz.

## MHz vs MT/s: why some tools show half

If Task Manager says 3600 and CPU-Z says about 1800, nothing is wrong. They're measuring two different things.

DDR stands for double data rate. The memory sends data twice per clock cycle, once as the signal rises and once as it falls.

The clock frequency is measured in MHz. The number of transfers per second is measured in MT/s, and it's always double the clock.

Memory has been advertised by the doubled number for years, often mislabeled as MHz. Task Manager shows the doubled number. CPU-Z shows the real clock in its **DRAM Frequency** field, on the **Memory** tab.

| Kit sold as | Task Manager shows | Actual clock (CPU-Z DRAM Frequency) |
|---|---|---|
| DDR4-2133 | 2133 | 1066.7 MHz |
| DDR4-3000 | 3000 | 1498.5 MHz |
| DDR4-3600 | 3600 | 1799.6 MHz |
| DDR5-6000 | 6000 | 3000 MHz |

The CPU-Z figures in the first three rows are real readings published by Corsair and by [How-To Geek](https://www.howtogeek.com/801842/why-is-my-ram-reporting-half-its-speed/). The DDR5 row is the example Tom's Hardware used when explaining the change.

So the rule for CPU-Z is to double the **DRAM Frequency**. If the doubled figure matches your kit's rating, your RAM is running at full speed.

## Running at 2133 instead of 3200? Turn on XMP or EXPO

This is the other half-speed complaint, and this one is real. You bought DDR4-3200, and Task Manager says 2133 or 2400.

Memory doesn't run at its advertised speed out of the box. It starts at a conservative industry-standard speed so that any motherboard can boot with it. [Intel puts it plainly](https://www.intel.com/content/www/us/en/gaming/extreme-memory-profile-xmp.html): XMP modules "will first boot with the default JEDEC settings".

For DDR4, Corsair gives that standard speed as 2133 or 2400. For DDR5, Kingston notes the standard starts at 4800 MT/s.

The advertised speed is stored on the stick as a profile, and you have to switch it on. Intel's version is called XMP, and AMD's version for DDR5 on AM5 boards is called EXPO. ASUS motherboards also use the name DOCP for the same kind of setting.

To tell whether a profile is active, compare Task Manager's **Speed** with the rating on the box or the maker's page for your part number. If they match, it's on. If Task Manager shows a lower standard speed, it's off.

Here's how to turn it on:

1. Open **Settings** and go to **System** > **Recovery**.
2. Next to **Advanced startup**, select **Restart now**.
3. Choose **Troubleshoot** > **Advanced options** > **UEFI Firmware Settings**, then **Restart**.
4. In the firmware menus, find the memory profile setting. It's named **XMP**, **EXPO** or **DOCP** depending on the board, and Intel's advice is to check your motherboard maker's site for the exact menu.
5. Select the profile, save and exit.
6. Back in Windows, check **Speed** in Task Manager again.

A few honest warnings. Intel describes XMP as "a type of memory overclocking" and says that altering frequency or voltage outside its specifications may void the processor warranty. AMD also calls EXPO an overclocking technology.

These profiles are widely used, but if your PC won't boot or starts crashing afterward, go back into the firmware and turn the profile off.

Change only the memory profile while you're in there. Microsoft's own guidance on firmware settings warns that changing them incorrectly can prevent the PC from starting properly.

Not every board has the option. If you can't find any XMP or EXPO setting, your motherboard doesn't support memory profiles and the RAM will stay at its standard speed. That's often the case on laptops and prebuilt office PCs, and it isn't a fault.

## Is faster RAM worth chasing?

Switching on a profile you already paid for is free, so do it. Buying faster memory to fix a slow PC is a different question, and usually the wrong first move.

How-To Geek's guide makes the point that speed matters less than how much RAM you have, and that the gains show diminishing returns. PC Gamer's 2026 memory testing came to a similar view for games, saying "DDR5 speed doesn't really matter all that much".

You can measure the effect on your own machine instead of taking anyone's word for it. Run our [performance test](/check-my-pc-performance/) before you change the setting and again after. It includes a memory test, and since everything else stays the same, the difference between the two runs is what the profile bought you.

A spread of about 5% between runs is normal, so look for more than that.

One limit to know about: no website can read your RAM speed. Browsers only expose a rounded memory total, capped at 8 GB in Chrome and Edge, which is what our [RAM checker](/ram-checker/) shows.

Speed, type and slot count always come from Windows itself. The [spec checker](/check-my-pc-specs/) covers the rest of what a browser can see, like your graphics card and display.

If your speed checks out and you're wondering whether you have enough memory to begin with, [what RAM do I have?](/blog/what-ram-do-i-have/) covers size, type and part numbers, and [how much RAM you need for gaming](/blog/how-much-ram-for-gaming/) covers the 16 GB versus 32 GB question.

## FAQ

### How do I check RAM speed on Windows 11 without installing anything?
Open Task Manager with Ctrl + Shift + Esc, click Performance, then Memory, and read the Speed line. For per-stick detail, run Get-CimInstance Win32_PhysicalMemory in PowerShell and look at the Speed and ConfiguredClockSpeed columns.

### Why does CPU-Z show half my RAM speed?
CPU-Z's DRAM Frequency field shows the real clock frequency, and DDR memory transfers data twice per clock cycle. That's why a DDR4-3600 kit reads about 1800 MHz in CPU-Z. Double the figure to compare it with the speed on the box.

### How do I know if XMP is enabled?
Compare the Speed shown in Task Manager with your kit's rated speed. If they match, the XMP or EXPO profile is active. If Task Manager shows a lower standard speed, such as 2133 or 2400 for DDR4, the profile is off.

### Why is my RAM running at 2133 instead of 3200?
Memory boots at a standard default speed until its XMP or EXPO profile is enabled in the motherboard's firmware settings. For DDR4 that default is commonly 2133 or 2400. Turn the profile on and the speed in Task Manager should match the box.

### Is MHz the same as MT/s for RAM?
Not strictly. MHz is the clock frequency and MT/s is the number of data transfers per second, which for DDR memory is double the clock. The speeds printed on memory kits are really MT/s figures, which is why Windows 11 now labels them that way.

### Is it safe to turn on XMP or EXPO?
It's widely used, but both Intel and AMD class it as overclocking, and Intel notes that running outside its specifications may void the processor warranty. If the PC becomes unstable after enabling a profile, turn it off again in the firmware settings.

## Sources

- [How-To Geek: How to Check Your RAM Speed](https://www.howtogeek.com/891537/how-to-check-your-ram-speed/)
- [How-To Geek: Why Is My RAM Reporting Half Its Speed?](https://www.howtogeek.com/801842/why-is-my-ram-reporting-half-its-speed/)
- [Tom's Hardware: Microsoft is switching RAM speed units in Task Manager](https://www.tomshardware.com/software/windows/microsoft-is-switching-ram-speed-units-in-task-manager-finally-moving-to-the-more-technically-correct-mts)
- [Microsoft Q&A: Neither Task Manager nor CMD display RAM speed](https://learn.microsoft.com/en-us/answers/questions/473883/neither-task-manager-nor-cmd-display-ram-speed)
- [Microsoft Learn: Win32_PhysicalMemory class](https://learn.microsoft.com/en-us/windows/win32/cimwin32prov/win32-physicalmemory)
- [Microsoft Learn: Deprecated features in the Windows client](https://learn.microsoft.com/en-us/windows/whats-new/deprecated-features)
- [Windows Central: How to check basic memory info on Windows 11](https://www.windowscentral.com/how-check-basic-memory-info-windows-11)
- [Intel: Extreme Memory Profile (XMP)](https://www.intel.com/content/www/us/en/gaming/extreme-memory-profile-xmp.html)
- [AMD: EXPO Technology](https://www.amd.com/en/products/processors/technologies/expo.html)
- [Corsair: How to run DRAM at its rated speed with XMP](https://www.corsair.com/us/en/explorer/diy-builder/memory/how-to-run-dram-at-its-rated-speed-with-xmp/)
- [Kingston: DDR5 memory standard overview](https://www.kingston.com/en/blog/pc-performance/ddr5-overview)
- [Microsoft Support: Enable Secure Boot on your PC or motherboard](https://support.microsoft.com/en-us/windows/security/secure-boot-enablement-guide)
