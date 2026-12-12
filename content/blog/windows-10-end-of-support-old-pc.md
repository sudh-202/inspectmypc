---
title: "Windows 10 Support Ended: What to Do If Your PC Can't Upgrade"
description: "Your PC can't upgrade to Windows 11? Find out if the blocker is fixable, what Windows 10 ESU covers until October 2027, and the options for an unsupported CPU."
publishDate: "2026-12-16"
publishAt: "2026-12-16T05:30:00.000Z"
order: 22
category: "Troubleshooting"
tools: ["/windows-11-compatibility-check/", "/check-my-pc-specs/", "/check-my-pc/"]
keywords: ["pc can't upgrade to windows 11 what to do", "windows 10 end of support options", "windows 10 esu", "is it safe to keep using windows 10", "unsupported cpu windows 11"]
related: ["is-my-pc-windows-11-compatible", "how-to-check-tpm-2-0", "what-cpu-do-i-have"]
---
Microsoft ended regular support for Windows 10 on October 14, 2025, and if your PC says it can't upgrade to Windows 11, you have a few real choices. First work out why it's blocked. A switched-off TPM or Secure Boot is often just a firmware setting. An unsupported processor is not, and that's the case where you're choosing between extra time on Windows 10, new parts, a new PC or a different operating system.

The PC doesn't stop working. As [Microsoft's end-of-support page](https://www.microsoft.com/en-us/windows/end-of-support) puts it, it no longer gets software updates, security fixes or technical assistance, and without security updates it's more exposed to viruses and malware. This guide starts with the checks that cost nothing and ends with the options for a PC that truly can't make the jump.

## Where Windows 10 stands in December 2026

There are three dates worth knowing.

- **October 14, 2025:** Windows 10 support ended.
- **October 12, 2027:** Microsoft's current page for consumer Extended Security Updates (ESU) says you can enroll any time until the program ends on this date. Older articles still list October 13, 2026, which was the original one-year cutoff. Microsoft's own pages now say 2027, so go with those.
- **October 10, 2028:** Microsoft says it will keep providing security updates for Microsoft 365 apps on Windows 10 until this date, three years after end of support.

That last one is easy to misread. It covers the Office apps, not Windows itself.

## Step 1: find out why your PC is blocked

Don't guess. Microsoft's PC Health Check app tells you.

1. Search for **PC Health Check** in the taskbar. If it isn't installed, Microsoft's page links the download.
2. On your Windows 10 PC, select **Check now**.
3. Read the results. Microsoft says they explain whether the device is eligible and why not, and suggest what you can do about it.

You can also use our [Windows 11 compatibility check](/windows-11-compatibility-check/) for a first look at things a browser can see, such as thread count, memory and graphics. It can't read your TPM, Secure Boot state or exact processor model, so treat PC Health Check as the authority.

## Step 2: fix the blockers you can fix

Compare what failed against this list.

| Check failed | Fixable? | Where to go |
|---|---|---|
| TPM 2.0 | Often yes, if it's switched off in firmware | [How to check TPM 2.0 and turn it on](/blog/how-to-check-tpm-2-0/) |
| Secure Boot | Often yes, if the PC boots in UEFI | [Windows 11 compatibility guide](/blog/is-my-pc-windows-11-compatible/) |
| RAM or storage | Yes, if the machine allows upgrades | Add memory or a bigger drive |
| Processor not supported | No | Step 3 |

Microsoft's Windows 11 specifications set the floor at 4 GB of RAM, 64 GB of storage, UEFI with Secure Boot capability and TPM 2.0.

After you change hardware or firmware settings, don't expect Windows Update to notice straight away. Microsoft says it can take up to 24 hours for eligibility to refresh, and that meeting the requirements doesn't guarantee an immediate upgrade offer, since offers roll out gradually. Running PC Health Check again is the quickest way to see the new status.

## Step 3: check the processor list

If the CPU is the problem, you need to know exactly which one you have. Our guide to [finding your CPU model](/blog/what-cpu-do-i-have/) covers it, and the [PC spec checker](/check-my-pc-specs/) shows your core and thread counts as a cross-check.

Then compare the model with Microsoft's [supported Intel processors](https://learn.microsoft.com/en-us/windows-hardware/design/minimum/supported/windows-11-supported-intel-processors) list. For Core chips, it starts at the 8th generation and runs up through the 14th and the newer Core Series 1 names. A few older families do appear, including the Core X 7000X series and some Xeon W parts. A 7th-generation chip like the Core i7-7700K doesn't, however fast it is.

On the AMD side, Microsoft's [supported AMD processors](https://learn.microsoft.com/en-us/windows-hardware/design/minimum/supported/windows-11-supported-amd-processors) list includes Ryzen 2000-series desktop chips, such as the Ryzen 5 2600 and Ryzen 7 2700, and newer families after them. First-generation Ryzen 1000-series parts weren't on it.

Microsoft says the lists are only updated at each Windows release, and that newer chips meeting the same standards count as supported even if they aren't listed yet. That helps if you have a brand-new processor and the list looks short.

## Your options compared

Once you know the processor is the blocker, here's how the options line up. Costs vary by region and change, so there are no prices here.

| Option | What you get | The catch |
|---|---|---|
| Enroll in Windows 10 ESU | Critical and important security updates until October 12, 2027 | No new features, no tech support, and the clock is running |
| Replace the CPU and motherboard | A supported PC, if the case and power supply carry over | Mostly a desktop option; the new board may need different memory |
| Buy a new PC | Windows 11 with full support | The old one needs a second life or recycling |
| Install ChromeOS Flex | A supported, lightweight OS on older Windows PCs and Macs | Different software; check Google's list first |
| Install Windows 11 anyway | Windows 11 on unsupported hardware | Microsoft says it isn't recommended |

## Staying on Windows 10 with ESU

This is the cheapest way to buy time. Microsoft's [ESU page](https://www.microsoft.com/en-us/windows/extended-security-updates) says you can enroll for free by syncing your PC settings with Windows Backup, by redeeming 1,000 Microsoft Rewards points, or with a one-time purchase. The device has to be running Windows 10 version 22H2 with the latest updates installed. The page also says one ESU license can cover up to 10 devices.

### Pros of staying on Windows 10 with ESU
- Keeps the machine you have, with nothing to buy if you use a free enrollment option
- Delivers critical and important security updates through October 12, 2027
- Gives you time to save for a replacement or move off the PC gradually
- Existing enrollments carry on automatically to the end date

### Cons of staying on Windows 10 with ESU
- Covers security updates only, with no new features and no technical support
- Ends on a fixed date, so it delays the decision and doesn't remove it
- Requires being signed in with an administrator Microsoft account, and excludes managed work and school devices
- Doesn't help if you need Windows 11-only software

## Installing Windows 11 anyway, or switching systems

Microsoft addresses the unsupported-hardware install directly. Its [support page](https://support.microsoft.com/en-us/windows/installing-windows-11-on-devices-that-don-t-meet-minimum-system-requirements-0b2dc4a2-5933-4ad4-9c09-ef0a331518f1) says it isn't recommended, that such devices might malfunction, that they aren't guaranteed to receive updates including security updates, and that damage from incompatibility isn't covered by the manufacturer warranty. For a PC you rely on, that's a poor trade when ESU exists, so this guide doesn't walk through it.

ChromeOS Flex is a different kind of answer. Google says it works on most Windows, Mac and Linux devices manufactured over the last 10 or more years, but a device is only certified if its exact model name and number is on Google's certified list. Check that list before you wipe anything. Flex is a browser-centered system, so it suits a PC that mostly runs web apps and doesn't suit one that runs Windows-only software. Linux is another route. We haven't verified requirements for any distribution here, so check the one you pick.

## What to do this week

1. Run PC Health Check and write down which requirement failed.
2. If it's TPM or Secure Boot, fix that first, using the [TPM guide](/blog/how-to-check-tpm-2-0/).
3. If it's the processor, enroll in ESU now so the PC keeps getting security updates while you decide. A [PC health report](/check-my-pc/) shows the hardware you'd be replacing or working around.
4. Back up your files before you change anything else.

## FAQ

### What can I do if my PC can't upgrade to Windows 11?
First find out why with PC Health Check. A disabled TPM or Secure Boot can be fixed in the firmware. If the processor isn't supported, your options are Extended Security Updates for Windows 10, replacing the CPU and motherboard, buying a new PC, or switching to another system such as ChromeOS Flex.

### Is Windows 10 still safe to use?
Windows 10 stopped receiving regular security updates on October 14, 2025, and Microsoft says that leaves the PC more exposed to viruses and malware. Consumer ESU adds critical and important security updates until October 12, 2027, but nothing else.

### How does Windows 10 ESU work?
You enroll through Microsoft, which offers free enrollment with Windows Backup settings sync, a Microsoft Rewards points option and a one-time purchase. The PC must run Windows 10 version 22H2 with the latest updates. It provides security updates only, with no new features or technical support.

### Does Windows 10 ESU still end in October 2026?
No. Microsoft's current ESU page says consumer coverage runs through October 12, 2027. Articles that still say October 13, 2026 describe the original one-year plan.

### Which processors does Windows 11 support?
Microsoft's lists start at Intel's 8th-generation Core chips and AMD's Ryzen 2000 series, with a few older exceptions. A Core i7-7700K isn't on the list. Newer chips that meet the same standards count as supported even before the list is updated.

## Sources

- [Windows 10 end of support (Microsoft)](https://www.microsoft.com/en-us/windows/end-of-support)
- [Windows 10 Consumer Extended Security Updates (Microsoft)](https://www.microsoft.com/en-us/windows/extended-security-updates)
- [How to use the PC Health Check app (Microsoft Support)](https://support.microsoft.com/en-us/windows/experience/compatibility/how-to-use-the-pc-health-check-app)
- [Check if a device meets Windows 11 system requirements after changing device hardware (Microsoft Support)](https://support.microsoft.com/en-us/windows/checking-device-eligibility-for-windows-11-after-changing-hardware-f3bc0aeb-6884-41a1-ab57-88258df6812b)
- [Windows 11 specifications (Microsoft)](https://www.microsoft.com/en-us/windows/windows-11-specifications)
- [Windows 11 supported Intel processors (Microsoft Learn)](https://learn.microsoft.com/en-us/windows-hardware/design/minimum/supported/windows-11-supported-intel-processors)
- [Windows 11 supported AMD processors (Microsoft Learn)](https://learn.microsoft.com/en-us/windows-hardware/design/minimum/supported/windows-11-supported-amd-processors)
- [Installing Windows 11 on devices that don't meet minimum system requirements (Microsoft Support)](https://support.microsoft.com/en-us/windows/installing-windows-11-on-devices-that-don-t-meet-minimum-system-requirements-0b2dc4a2-5933-4ad4-9c09-ef0a331518f1)
- [About ChromeOS Flex certified models (Google)](https://support.google.com/chromeosflex/answer/11513815)
- [Microsoft extends free Windows 10 security updates for a second year (Tom's Hardware)](https://www.tomshardware.com/software/windows/microsoft-extends-free-windows-10-security-updates-for-a-second-year)
