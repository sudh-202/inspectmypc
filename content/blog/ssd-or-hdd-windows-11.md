---
title: "Do I Have an SSD or HDD? 4 Ways to Check on Windows 11"
description: "How to check if you have an SSD or HDD on Windows 11: four built-in methods, how to tell NVMe from SATA, and why the difference matters when you upgrade."
publishDate: "2026-12-15"
publishAt: "2026-12-15T13:30:00.000Z"
order: 20
category: "How-to"
tools: ["/check-my-pc/", "/check-my-pc-specs/", "/check-my-pc-performance/", "/storage-speed-test/"]
keywords: ["how to check if i have ssd or hdd", "ssd or hdd windows 11", "is my ssd nvme or sata", "media type defragment", "check drive type powershell"]
related: ["why-is-my-pc-so-slow", "how-to-check-pc-specs", "is-my-pc-good-for-gaming"]
---
Press **Ctrl + Shift + Esc** to open Task Manager, click **Performance**, then click your disk in the left column. The panel names the drive type, and for most PCs it says either SSD or HDD. That's the quickest check, and it takes about ten seconds.

Windows has three more ways to find out, and each one is useful for a different reason. Some also tell you whether an SSD is NVMe or SATA, which matters far more than people expect once you start shopping for an upgrade.

## Method 1: Task Manager

1. Press **Ctrl + Shift + Esc**. If Task Manager opens as a tiny window, click **More details**.
2. Open the **Performance** tab.
3. Select a **Disk** entry in the list. Each physical drive gets its own entry.
4. Read the drive type in the information shown for that disk.

[Winaero's guide](https://winaero.com/how-to-find-out-ssd-nvme-or-hdd-in-a-windows-11-computer) describes the type label as appearing in a note below the partition names. Windows 11 builds differ in what they show. Some name only the media, as in SSD or HDD. A newer label adds the interface, so you'd see something like SSD (NVMe) or SSD (SATA), but Winaero found that one hidden by default in a test build, so don't count on seeing it. If yours only says SSD, use the next method to find the interface.

The same Disk panel shows the drive's model name, which is handy if you want to look it up on the maker's site.

## Method 2: Settings, for NVMe or SATA

This is the one that answers "is my SSD NVMe or SATA?" without third-party software.

1. Open **Settings** and go to **System** > **Storage**.
2. Under **Advanced storage settings**, open **Disks & volumes**.
3. Click **Properties** next to the drive.
4. Look for **Bus type**. It reads **NVMe** or **SATA**.

Winaero lists this path and notes one catch. On some PCs an NVMe drive reports its bus as RAID, because the storage driver supplies that value. If you see RAID on a laptop and you're not running a RAID setup, take a look at the drive's model name instead. Searching the model on the maker's site settles it.

## Method 3: Optimize Drives

This one has an old name, and plenty of tutorials still call it Disk Defragmenter.

1. Click the search bar on the taskbar and type **defrag**.
2. Choose **Defragment and Optimize Drives**. You can also press **Win + R**, type `dfrgui` and press **Enter**.
3. Look at the **Media type** column in the drive list.

An SSD shows up as **Solid state drive**. Windows works this out from its own tests, so a new or unusually slow SSD can occasionally be labeled as a hard drive. If this disagrees with Task Manager, trust the model name.

There's a useful bonus here. [Microsoft's page on the tool](https://support.microsoft.com/en-us/windows/defragment-optimize-your-data-drives-in-windows-048aefac-7f1f-4632-d48a-9700c4ec702a) says hard drives are defragmented, while SSDs are "trimmed", meaning the drive is told where it can safely clean up when it isn't busy. Windows handles both on a weekly schedule by default.

## Method 4: PowerShell

This takes a little more typing, but it shows everything on one screen, including external drives.

1. Press **Win + X** and choose **Terminal (Admin)**. Make sure a PowerShell tab is open.
2. Run this command:

```
Get-PhysicalDisk | Select-Object FriendlyName, MediaType, BusType, Size
```

Here's how to read the columns. According to [Microsoft's reference for the storage class behind this command](https://learn.microsoft.com/en-us/windows-hardware/drivers/storage/msft-physicaldisk), **MediaType** is **HDD**, **SSD**, **SCM** or **Unspecified**. **BusType** names the connection, such as **SATA**, **NVMe**, **USB** or **RAID**. A drive plugged in over USB will say USB there.

If MediaType says Unspecified, Windows couldn't tell. Fall back on the model name.

## HDD, SATA SSD and NVMe SSD: what's actually different

All three do the same job, which is holding your files. They differ in how they're built and how they connect.

- A **hard disk drive (HDD)** has spinning platters and a moving read head.
- A **SATA SSD** uses flash memory and the same SATA connection that hard drives use.
- An **NVMe SSD** also uses flash memory, but talks to the PC over PCIe, which has much more bandwidth than SATA.

Here's a real example of each, using the figures from Seagate's and Samsung's own spec sheets (linked in the sources below). These are best-case ratings, and Samsung's pages add that performance varies with your system.

| Type | Connects over | Example drive | Maker's rated speed |
|---|---|---|---|
| HDD | SATA 6 Gb/s | Seagate BarraCuda 3.5-inch | Up to 190 MB/s sustained read |
| SATA SSD | SATA 6 Gb/s | Samsung 870 EVO | Up to 560 MB/s read, 530 MB/s write |
| NVMe SSD | PCIe 4.0 x4 | Samsung 990 PRO | Up to 7,450 MB/s read, 6,900 MB/s write |

On paper, the jump from the hard drive to the SATA SSD is about threefold, and the jump from SATA to NVMe is far bigger. How much of that you feel depends on what you're doing, since these are sequential speeds. [Corsair's explainer](https://www.corsair.com/explorer/diy-builder/storage/whats-the-difference-between-m2-pcie-sata-and-nvme-for-ssds/) says SATA tops out around 550 MB/s in theory, while NVMe over a PCIe 4.0 x4 link can reach 8,000 MB/s in theory.

## Does it matter for games and Windows?

If Windows boots from a hard drive, that's worth knowing before you spend money on anything else. Our guide to [why your PC is so slow](/blog/why-is-my-pc-so-slow/) puts the drive type on its checklist, next to memory and startup apps.

For games, the line is now drawn at SSD, not at NVMe. Starfield's [Steam page](https://store.steampowered.com/app/1716740/) lists 125 GB of space and the note "SSD Required" at both minimum and recommended levels. Marvel's Spider-Man 2 does the same with 140 GB on its Steam page. Neither one asks for NVMe in particular. So a game on a hard drive can fall below a publisher's stated requirements, while a SATA SSD meets them.

## Why SATA or NVMe matters when you upgrade

Buying a new SSD is where mixing them up costs money.

**M.2 is a shape, not a speed.** Corsair points out that an M.2 drive may be SATA or NVMe, and that the two aren't interchangeable. If a slot supports only M.2 SATA, an NVMe drive won't work in it.

**Slots on one board can differ.** Corsair notes that some M.2 slots support PCIe 5.0 while others are limited to PCIe 4.0. Check the manual before deciding which slot gets the fast drive.

**Laptops are the tricky case.** You can't see the slot without opening the case, so the maker's spec page or manual is the reliable source. If you don't know the model, [find your laptop's model number](/blog/find-laptop-model-number/) first.

## What the website tools can and can't show

A browser can't see what kind of drive you have, because that information isn't exposed to web pages. So none of our tools will name your drive type, and it's worth knowing that up front.

What they do cover is the rest of the machine. The [PC spec checker](/check-my-pc-specs/) shows CPU threads, graphics and screen details, and the [PC health report](/check-my-pc/) scores performance in general. If Windows says your drive is already an SSD and the PC still feels slow, the [performance test](/check-my-pc-performance/) checks the processor, memory bandwidth and graphics, which points you away from storage. Once you know the type, the [storage speed test](/storage-speed-test/) is the place to see how fast your drive actually reads and writes.

Write down the drive's model name and bus type before you buy anything. Those two lines tell a shop assistant or a forum everything they need.

## FAQ

### How do I check if I have an SSD or HDD in Windows 11?
Open Task Manager with Ctrl + Shift + Esc, go to the Performance tab and select your disk. The type is shown for each drive. You can confirm it in Optimize Drives, where the Media type column says Solid state drive for an SSD, or in PowerShell with Get-PhysicalDisk.

### How can I tell if my SSD is NVMe or SATA?
Go to Settings, System, Storage, Advanced storage settings, Disks & volumes, then open Properties for the drive and read the Bus type. It says NVMe or SATA. If it says RAID, look up the drive's model name, since some PCs report NVMe drives that way.

### Why does Optimize Drives show my SSD as a hard drive?
Windows works out the media type from its own tests, so a new or slow SSD can be misidentified. Check Task Manager or the drive's model name to be sure. The Get-PhysicalDisk command also shows what Windows has recorded for the drive.

### Is an M.2 drive the same as NVMe?
No. M.2 describes the connector and shape. An M.2 drive can use SATA or NVMe, and some M.2 slots support only SATA. Check your motherboard or laptop manual before buying an NVMe drive.

### Do I need an NVMe SSD for gaming?
Not according to the publisher pages we checked. Starfield and Marvel's Spider-Man 2 both list an SSD as required on Steam, and neither names NVMe. A SATA SSD meets that line, while a hard drive doesn't.

## Sources

- [How to find out if you have an SSD, NVMe or HDD in Windows 11 (Winaero)](https://winaero.com/how-to-find-out-ssd-nvme-or-hdd-in-a-windows-11-computer)
- [Windows 11 Task Manager can now show the SSD type, SATA or NVMe (Winaero)](https://winaero.com/windows-11-task-manager-can-now-show-the-ssd-type-sata-or-nvme)
- [Defragment / optimize your data drives in Windows (Microsoft Support)](https://support.microsoft.com/en-us/windows/defragment-optimize-your-data-drives-in-windows-048aefac-7f1f-4632-d48a-9700c4ec702a)
- [MSFT_PhysicalDisk class (Microsoft Learn)](https://learn.microsoft.com/en-us/windows-hardware/drivers/storage/msft-physicaldisk)
- [Get-PhysicalDisk (Microsoft Learn)](https://learn.microsoft.com/en-us/powershell/module/storage/get-physicaldisk)
- [What's the difference between M.2, PCIe, SATA and NVMe for SSDs (Corsair)](https://www.corsair.com/explorer/diy-builder/storage/whats-the-difference-between-m2-pcie-sata-and-nvme-for-ssds/)
- [Samsung 990 PRO PCIe 4.0 NVMe M.2 SSD](https://www.samsung.com/ca/memory-storage/nvme-ssd/990-pro-1tb-nvme-pcie-gen-4-mz-v9p1t0b-am)
- [Samsung 870 EVO SATA 2.5-inch SSD](https://www.samsung.com/uk/memory-storage/sata-ssd/870-evo-1tb-sata-3-2-5-ssd-mz-77e1t0b-eu)
- [Seagate BarraCuda 3.5-inch HDD data sheet](https://www.seagate.com/content/dam/seagate/en/content-fragments/products/datasheets/barracuda-3-5-hdd/barracuda-3-5-hdd-DS17-2-2603US-en_US.pdf)
- [Starfield on Steam](https://store.steampowered.com/app/1716740/)
- [Marvel's Spider-Man 2 on Steam](https://store.steampowered.com/app/2651280/)
