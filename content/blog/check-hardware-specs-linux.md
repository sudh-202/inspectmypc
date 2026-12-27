---
title: "How to Check Hardware Specs on Linux (CPU, RAM, GPU)"
description: "How to check hardware specs on Linux: lscpu for the CPU, free -h for RAM, lspci for the GPU, plus lshw, dmidecode and inxi, and a no-terminal option."
publishDate: "2026-12-26"
publishAt: "2026-12-26T17:00:00.000Z"
order: 54
category: "How-to"
tools: ["/check-my-pc-specs/", "/gpu-detector/", "/browser-checker/"]
keywords: ["how to check hardware specs linux", "lscpu", "inxi -Fxz", "check gpu linux command", "check ram linux"]
related: ["how-to-check-pc-specs", "what-cpu-do-i-have", "what-ram-do-i-have"]
---
Open a terminal and run `lscpu` for the processor, `free -h` for memory, and `lspci | grep -i -E "vga|3d|display"` for the graphics chip. Those three cover most questions, and none of them changes anything on your system.

If you want everything in one block you can paste into a forum post, install `inxi` and run `inxi -Fxz`. The rest of this guide explains what each command prints, which ones need `sudo`, and where the output can mislead you.

## A cheat sheet of the commands

All of these are standard Linux tools. I've noted what each one is documented to do, and whether the sources run it with `sudo`.

| Command | What it shows | Run with sudo? |
|---|---|---|
| `lscpu` | CPU model, cores, threads, sockets, cache | Not in Red Hat's examples |
| `free -h` | RAM and swap, in readable units | Not in Red Hat's examples |
| `lspci -k` | PCI devices (graphics, network) and their drivers | Not in Red Hat's examples |
| `lsblk` | Drives and partitions | Not in Red Hat's examples |
| `sudo lshw -short` | A tree of the hardware | Yes, for complete output |
| `sudo dmidecode -t memory` | Memory slots and modules from firmware data | Examples use sudo |
| `inxi -Fxz` | One combined report, with private data hidden | Optional, root adds a little |

Red Hat's [guide to Linux system info commands](https://www.redhat.com/en/blog/linux-system-info-commands) covers `lscpu`, `lsblk`, `free`, `lspci`, `lsusb` and `dmidecode`. For `lshw` and `inxi`, I used the Debian man page and the inxi project's own documentation.

## Check the CPU with lscpu

```
lscpu
```

The man page says it gathers CPU architecture information from sysfs, `/proc/cpuinfo` and architecture-specific libraries. It reports the number of CPUs, threads, cores and sockets, plus cache sizes, family, model, stepping and microcode version. Red Hat's article adds that it shows virtualization support and the security mitigations applied.

Two things to know. If you're running Linux inside a virtual machine, `lscpu` shows the guest's configuration, not the host's. And the man page warns that the default output may change between versions, so scripts should use explicit options such as `-p` or `--json`.

## Check the RAM with free

```
free -h
```

The `-h` flag prints readable units like `Gi` instead of raw numbers. The command reads from `/proc/meminfo` and shows physical memory and swap.

Look at the **available** column, and not at **free**. The man page describes it as an estimate of how much memory can be given to new applications without swapping. A Linux machine often shows little "free" memory because the kernel uses spare RAM for caching, and that isn't a problem.

`free` tells you how much memory the system sees. To see the physical modules, such as how many slots there are and what's in them, run:

```
sudo dmidecode -t memory
```

The `-t` option limits output to certain entries, and `memory` is one of its keywords. Red Hat's examples run it with `sudo`.

## Check the GPU with lspci

```
lspci | grep -i -E "vga|3d|display"
```

`lspci` lists PCI devices, and the `grep` keeps only the lines about graphics. A laptop with switchable graphics can print two entries, one integrated and one dedicated.

To see which driver is handling the card, add `-k`:

```
lspci -k
```

The man page says `-k` shows the kernel drivers handling each device and the kernel modules capable of handling it. If you want the numeric vendor and device IDs next to the names, use `-nn`. Red Hat notes that `lspci` and `lsusb` may not be installed by default. On Fedora and RHEL-family systems the packages are `pciutils` and `usbutils`, installed with `dnf`.

If you use NVIDIA's proprietary driver on Ubuntu, Ubuntu's documentation says you can check the running driver version with:

```
cat /proc/driver/nvidia/version
```

The same page lists `sudo ubuntu-drivers list` for the drivers available for your hardware. Graphics memory (VRAM) isn't something these commands report reliably, so use the card's published specs for that. Our [GPU database](/gpu/) holds desktop cards.

## Drives, motherboard and everything else

For storage:

```
lsblk
```

The man page says it lists information about all available block devices, in a tree, leaving out RAM disks by default.

For a broad inventory, use `lshw`. The Debian man page describes it as a tool for extracting detailed information on the hardware configuration. Add `-short` for a compact tree, or `-class` to show only one category.

```
sudo lshw -short
```

The page also says it must run as superuser or it reports only partial information, and that not all architectures are fully supported. The first thing to check if the output looks thin is whether you used `sudo`.

For the motherboard, BIOS and system details, `dmidecode` reads the firmware's DMI table. Valid type keywords include `bios`, `system`, `baseboard`, `chassis` and `processor`:

```
sudo dmidecode -t baseboard
sudo dmidecode -t bios
```

## Use inxi for a single report

`inxi` is a system information tool that is available in most distributions' repositories, according to the project's page. Tecmint's cheat sheet shows installing it on Debian-based systems with `sudo apt install inxi`.

```
inxi -Fxz
```

The flags, from the [inxi options page](https://smxi.org/docs/inxi-options.htm):

- **-x** adds extra data. Repeating it, as in `-xx`, adds more.
- **-z** is a security filter. It hides IP and MAC addresses, serial numbers, location, your home directory name and the host name.
- **-F** was the old "full" report, and that page now lists it as deprecated in favor of `-e` for the expanded report. It still shows up in most tutorials, and it may work on your version, so run `inxi --help` if it complains.

Because of `-z`, the output is safe to paste into a support thread, but read it anyway before you post. You don't need root for the basic report. The options page says a few extras, such as `--slots`, require it, and the project says root gathers a bit more data, for example from `dmidecode`.

Individual sections are available too. The same options page lists `-C` for the CPU report, `-G` for graphics and `-m` for memory, including the number of slots and modules.

## What these commands can get wrong

Firmware data is the weakest link. The `dmidecode` man page says the information in DMI tables is often inaccurate, incomplete or simply wrong, so treat a memory speed or a motherboard name as a lead and not proof. Check against the label on the part if it matters.

Virtual machines are a second trap. Red Hat's sample outputs came from a QEMU/KVM guest, which is a reminder that inside a VM you see virtual hardware.

Last, the `lshw` man page lists gaps. Some CPU detection isn't fully supported on every architecture, and it doesn't detect FireWire devices.

## No terminal: check specs from your browser

If you're new to Linux, or helping someone over the phone, you can skip the commands. The [Check my PC specs](/check-my-pc-specs/) page shows the operating system, CPU thread count, graphics, display and battery level from inside your browser, with a copy button for the results.

Browsers see less than the terminal does. They don't report the CPU model, and Chromium-based browsers round the memory figure; versions before 147 stop at 8 GB, so a 16 GB machine may show 8. The [GPU detector](/gpu-detector/) reads your graphics through the browser, and the [browser checker](/browser-checker/) shows which browser and version you're on and which features it supports.

Use the browser for a quick look and the commands for the real numbers. If you moved from Windows, our guide to [checking PC specs](/blog/how-to-check-pc-specs/) shows the equivalent steps there, and [what CPU do I have](/blog/what-cpu-do-i-have/) explains how to read the processor name.

When you ask for help online, post the output of `inxi -Fxz`, say which distribution and version you run, and add the exact model name of the laptop if you know it.

## FAQ

### How do I check my hardware specs on Linux?
Open a terminal and run lscpu for the CPU, free -h for memory, and lspci for the graphics card. For a combined report, install inxi and run inxi -Fxz. Commands like lshw and dmidecode need sudo for complete output.

### How do I check how much RAM I have on Linux?
Run free -h and read the total column for the memory the system sees. Use the available column to judge how much is free for new programs. For the physical modules and slots, run sudo dmidecode -t memory.

### What command shows my graphics card on Linux?
Run lspci and look for the lines mentioning VGA, 3D or Display. Add -k to see the driver in use. Laptops with two GPUs list both.

### What does inxi -Fxz do?
It prints a full system report with extra detail, and the z flag hides things like IP addresses, MAC addresses, serial numbers and your home directory name. The inxi options page now marks -F as deprecated in favor of -e, so check your version.

### Do I need root to check hardware on Linux?
Not for the basic ones. lshw needs superuser rights for complete output, and Red Hat's dmidecode examples use sudo. inxi runs as a regular user, though a few extras need root.

## Sources

- [Red Hat: Linux system info commands](https://www.redhat.com/en/blog/linux-system-info-commands)
- [Tecmint: Commands to collect system and hardware information in Linux](https://www.tecmint.com/commands-to-collect-system-and-hardware-information-in-linux)
- [Thomas-Krenn: Collecting hardware information with lshw and inxi](https://www.thomas-krenn.com/en/wiki/Collecting_hardware_information_with_lshw_and_inxi_under_Linux)
- [man7: lscpu](https://man7.org/linux/man-pages/man1/lscpu.1.html)
- [man7: free](https://man7.org/linux/man-pages/man1/free.1.html)
- [man7: lspci](https://man7.org/linux/man-pages/man8/lspci.8.html)
- [Debian manpages: lsblk](https://manpages.debian.org/trixie/util-linux/lsblk.8.en.html)
- [Debian manpages: lshw](https://manpages.debian.org/trixie/lshw/lshw.1.en.html)
- [Debian manpages: dmidecode](https://manpages.debian.org/trixie/dmidecode/dmidecode.8.en.html)
- [inxi options documentation](https://smxi.org/docs/inxi-options.htm)
- [inxi project on GitHub](https://github.com/smxi/inxi)
- [Ubuntu Server docs: Install NVIDIA drivers](https://ubuntu.com/server/docs/how-to/graphics/install-nvidia-drivers/)
