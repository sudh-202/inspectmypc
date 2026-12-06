---
title: "Is My PC Windows 11 Compatible? How to Check Every Requirement"
description: "Check if your PC can run Windows 11: the official requirements, how to verify TPM 2.0, Secure Boot and your CPU, and what to do if it fails the check."
date: "2026-12-05"
tools: ["/windows-11-compatibility-check/", "/check-my-pc-specs/", "/gpu-detector/"]
---
The easiest way to find out if your PC is Windows 11 compatible is Microsoft's free **PC Health Check** app. Install it on your Windows 10 PC, click **Check now**, and it tells you whether you pass, and if not, which requirement failed. The most common blockers are TPM 2.0, Secure Boot and an older processor that isn't on Microsoft's supported list.

If PC Health Check says no, don't assume you need a new computer. TPM and Secure Boot are often just switched off in the firmware settings. This guide walks through each requirement, how to check it yourself, and what you can fix.

## The official Windows 11 requirements

| Component | Minimum requirement |
|---|---|
| Processor | 1 GHz or faster, 2 or more cores, 64-bit, and on Microsoft's list of supported processors |
| RAM | 4 GB |
| Storage | 64 GB or larger |
| System firmware | UEFI, Secure Boot capable |
| TPM | Trusted Platform Module version 2.0 |
| Graphics | Compatible with DirectX 12 or later, with a WDDM 2.0 driver |
| Display | HD (720p), larger than 9 inches diagonally, 8 bits per color channel |

Windows 11 Home also needs an internet connection and a Microsoft account to complete setup.

The processor line is the one that catches people out. Clock speed and core count are easy to meet. Being on the supported list is not. Broadly, the list starts around Intel 8th-generation Core and AMD Ryzen 2000-series chips, with some exceptions in both directions. A fast older CPU like an Intel Core i7-7700K doesn't make the cut, even though it easily exceeds the speed requirement.

## How to check each requirement yourself

### Use PC Health Check first

1. Download **PC Health Check** from Microsoft's Windows 11 page.
2. Open it and click **Check now** in the "Introducing Windows 11" box.
3. If it fails, click **See all results** to see every requirement and which ones you passed.

This is the only tool that checks against Microsoft's current CPU list and reads your TPM and Secure Boot status all at once. The steps below are for confirming the details or troubleshooting.

### Check TPM 2.0

1. Press **Win + R**, type `tpm.msc`, and press **Enter**.
2. Look at the **Status** box and the **Specification Version** under **TPM Manufacturer Information**.

If the specification version says **2.0**, you're fine. If you see "Compatible TPM cannot be found", the TPM is either missing or, far more often on PCs from the last several years, disabled in the firmware.

You can also check in **Windows Security** > **Device security** > **Security processor details**.

### Check UEFI and Secure Boot

1. Press **Win + R**, type `msinfo32`, and press **Enter**.
2. In **System Summary**, find **BIOS Mode** and **Secure Boot State**.

**BIOS Mode** should say **UEFI**. If it says **Legacy**, your PC is booting in the old compatibility mode.

**Secure Boot State** can be On, Off or Unsupported. The requirement is that the PC is Secure Boot *capable*, so "Off" on a UEFI system usually means the feature exists and just needs turning on. "Unsupported" typically means the PC is booting in Legacy mode.

### Check your processor

Open **Settings** > **System** > **About** and read the **Processor** line, then compare the exact model against Microsoft's supported processor lists for Intel, AMD and Qualcomm (search for "Windows 11 supported processors"). Our guide on [what CPU you have](/blog/what-cpu-do-i-have/) shows a few other ways to find the exact model.

### Check RAM, storage and graphics

- **RAM:** **Settings** > **System** > **About** > **Installed RAM**. See [what RAM you have](/blog/what-ram-do-i-have/) for more detail.
- **Storage:** open **File Explorer** > **This PC** and check the size of your system drive.
- **Graphics:** press **Win + R**, run `dxdiag`, open the **Display** tab and look at the **Driver Model**. It should say WDDM 2.0 or higher. Almost any GPU from the last decade qualifies. For more, see [how to check your GPU](/blog/how-to-check-gpu-windows-11/).

## What a browser-based check can and can't tell you

Our [Windows 11 compatibility check](/windows-11-compatibility-check/) runs in your browser with nothing to install, and it's a useful first pass, especially for checking a PC you're thinking of buying or a family member's laptop. But you should know its limits, because a website can only see what the browser exposes.

A browser **can** read:

- The number of CPU threads
- A rough, capped RAM figure (Chromium browsers report at most 8 GB, and Firefox and Safari report nothing)
- The GPU name through WebGL, which is a good hint about DirectX 12 support
- Your screen resolution
- In Chromium browsers, whether you're on a 64-bit system, and whether you're already on Windows 11 (both Windows 10 and 11 identify themselves as "Windows NT 10.0" in the basic user agent, so this relies on newer client hints)

A browser **cannot** read:

- Whether a TPM exists or what version it is
- Whether Secure Boot is on, or whether the PC boots in UEFI mode
- The exact CPU model name, which is what Microsoft's list is based on
- Your actual disk size

So a browser check can flag obvious problems like too little memory or a 32-bit system, but it cannot give you a definitive pass. For that, use PC Health Check or the manual checks above.

## What to do if your PC isn't compatible

### Turn on TPM and Secure Boot in the firmware

Most PCs with an Intel 8th-gen or Ryzen 2000-series CPU or newer have a firmware TPM built into the processor. It's called **PTT** (Platform Trust Technology) on Intel and **fTPM** on AMD, and it's often disabled by default on desktop motherboards.

1. On Windows 10, go to **Settings** > **Update & Security** > **Recovery**. Under **Advanced startup**, click **Restart now**.
2. Choose **Troubleshoot** > **Advanced options** > **UEFI Firmware Settings** > **Restart**.
3. In the firmware setup, look for **PTT**, **fTPM**, **Security Device Support** or **TPM**, usually under a Security, Advanced or Trusted Computing menu, and enable it.
4. Find **Secure Boot**, usually under a Boot or Security menu, and enable it.
5. Save and exit, then run PC Health Check again.

Menu names vary a lot between manufacturers, so check your motherboard or laptop manual if you can't find them.

### If BIOS Mode says Legacy

Secure Boot needs UEFI mode, and UEFI needs your system disk to use the GPT partition style rather than the older MBR. Windows includes a tool called `mbr2gpt` that can convert the system disk without wiping it. Run `mbr2gpt /validate /allowFullOS` from an administrator Command Prompt to see if your disk can be converted. **Back up your files first**, and after converting you must switch the firmware from Legacy/CSM to UEFI, or the PC won't boot.

### If your CPU isn't supported

This is the one you can't fix in settings. Your options:

- **Stay on Windows 10 for now, knowing the risks.** Windows 10 reached end of support on **October 14, 2025**. It still works, but it no longer gets regular security updates. Microsoft offered an **Extended Security Updates (ESU)** program to keep security patches coming for a limited time; the consumer version covered updates through October 13, 2026, while businesses and schools can buy up to three years. Check Microsoft's ESU page for what's currently available to you.
- **Upgrade the hardware.** On a desktop, a newer CPU and motherboard may cost less than a whole new PC.
- **Install Windows 11 anyway.** Microsoft allows installing Windows 11 on unsupported hardware in some cases, but warns that such PCs aren't guaranteed to receive updates and may have compatibility problems. It's not something we'd recommend for a main machine.
- **Switch to a different OS.** A Linux distribution or ChromeOS Flex can keep older hardware useful and secure.

Before deciding, grab a full picture of your hardware with the [PC spec checker](/check-my-pc-specs/) so you know exactly what you're working with.

## FAQ

### How do I know if my PC can run Windows 11?

Download Microsoft's free PC Health Check app on your Windows 10 PC and click Check now. It compares your processor, RAM, storage, TPM and Secure Boot status against the official requirements and tells you which ones pass or fail.

### How do I check if I have TPM 2.0?

Press Win + R, type tpm.msc and press Enter. Under TPM Manufacturer Information, the Specification Version should read 2.0. If it says a compatible TPM cannot be found, the TPM may be disabled in your UEFI settings, where it's called PTT on Intel systems and fTPM on AMD systems.

### Can a website check if my PC is Windows 11 compatible?

Only partly. A website can read your approximate RAM, CPU thread count, GPU and screen resolution, but browsers cannot access TPM status, Secure Boot, UEFI mode or the exact CPU model. Use a browser check as a quick first look and PC Health Check for the definitive answer.

### Is Windows 10 still safe to use?

Windows 10 support ended on October 14, 2025, so it no longer receives regular security updates. Microsoft offered an Extended Security Updates program for a limited period. Without security updates, the risk of using a Windows 10 PC online grows over time, so upgrading to Windows 11, enrolling in any available ESU coverage, or switching to another supported OS is the safer path.
