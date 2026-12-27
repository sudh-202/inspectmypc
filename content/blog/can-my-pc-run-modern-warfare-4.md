---
title: "Can My PC Run Modern Warfare 4? Secure Boot Explained"
description: "Modern Warfare 4 runs on cards as old as a GTX 970, but your PC also needs TPM 2.0 and Secure Boot. Check both in two minutes, then compare your specs."
publishDate: "2026-12-30"
publishAt: "2026-12-30T13:30:00.000Z"
order: 63
category: "Gaming"
tools: ["/can-my-gpu-run/", "/gpu-detector/", "/check-my-pc-specs/", "/ram-checker/"]
keywords: ["can my pc run modern warfare 4", "modern warfare 4 system requirements", "modern warfare 4 secure boot", "mw4 tpm 2.0", "modern warfare 4 gtx 1650", "modern warfare 4 steam deck"]
searchNames: ["Call of Duty Modern Warfare 4", "Modern Warfare 4", "MW4", "COD MW4", "COD Modern Warfare 4", "MWIV"]
games: ["call-of-duty-modern-warfare-4"]
related: ["how-to-check-tpm-2-0", "how-to-check-motherboard-model", "can-my-pc-run-this-game"]
---
Your PC can run Modern Warfare 4 if it has a GTX 970, GTX 1060, RX 470 or better, 8 GB of RAM, 115 GB free on an SSD, and both TPM 2.0 and Secure Boot switched on. For an older PC, those two security settings are often the harder part. A PC with plenty of graphics power still gets turned away without them.

So check security first. It takes two minutes, costs nothing, and tells you whether the rest of the list matters.

## The two-minute security check

TPM 2.0 is a security chip, or a feature inside your processor that does the same job. Secure Boot is a setting that lets your PC start only with trusted software. Activision uses them with its RICOCHET anti-cheat to confirm that nothing tampered with the PC before the game started.

**Check TPM.** Press **Windows + R**, type `tpm.msc` and press Enter. You want the status to say the TPM is ready for use, and the specification version to be 2.0.

**Check Secure Boot.** Press **Windows + R**, type `msinfo32` and press Enter. Look for two lines in the System Summary: **BIOS Mode** should be **UEFI**, and **Secure Boot State** should be **On**.

Here's how to read what you find, based on [Activision's TPM and Secure Boot page](https://support.activision.com/articles/trusted-platform-module-and-secure-boot):

| What you see | What it means | What to do |
|---|---|---|
| TPM ready, UEFI, Secure Boot On | You pass | Move on to the specs |
| No compatible TPM found | It's off in the BIOS, or your PC doesn't have one | Look for Intel PTT or AMD fTPM in the BIOS |
| Secure Boot State: Off | Supported, but switched off | Turn it on in the BIOS |
| Secure Boot State: Unsupported | The board may not support it | Check your motherboard's manual |
| BIOS Mode: Legacy | Windows was installed the old way | The drive needs converting first, see below |

Our [TPM 2.0 guide](/blog/how-to-check-tpm-2-0/) has more ways to check, and [finding your motherboard model](/blog/how-to-check-motherboard-model/) helps you land on the right manual. Activision also offers a small scanner, the Secure Attestation Wizard, on that same support page.

### Take care if it says Legacy

Don't simply flip the BIOS from Legacy to UEFI. If your Windows drive uses the older MBR layout, Windows can stop starting. Activision's order is to convert the drive to GPT first, then change the boot mode, then enable Secure Boot. Windows has a built-in tool for the conversion, `mbr2gpt`, and it can check the drive without changing it.

Back up your files before you start, and turn off BitLocker if you use it. If any of this sounds unfamiliar, it's a fair job to hand to a repair shop.

## The minimum processor has a catch

The official minimum lists a Core i5-6600 or a Ryzen 5 1400. But Activision's security page gives its own processor list for TPM 2.0: Intel 8th generation or newer, or Ryzen 2000 series or newer. An i5-6600 is 6th generation, and the Ryzen 5 1400 is from the 1000 series.

In other words, a PC built exactly to the minimum spec may be fast enough and still fail the security check. Activision does say that systems with a separate TPM chip count, so some older boards have a way in. If your processor is a 6th or 7th generation Intel, or a first-generation Ryzen, run the check above before you pay.

## What the specs ask for

These are from [Activision's requirements page](https://support.activision.com/modern-warfare-4/articles/pc-system-requirements-for-modern-warfare-4), which covers desktop PCs.

| | Minimum | Recommended | Ray tracing, 4K upscaled |
|---|---|---|---|
| Aimed at | No target given | 90 fps multiplayer, High | Ultra settings, High ray tracing |
| Graphics | GTX 970, GTX 1060, RX 470 or Arc A580 | RTX 3060 Ti, RX 6600 XT or Arc B580 | RTX 5070 Ti or RX 9070 XT |
| Video memory | 3 GB | 8 GB | 16 GB |
| Processor | i5-6600 or Ryzen 5 1400 | i7-8700K or Ryzen 5 3600 | i7-10700K or Ryzen 7 3700X |
| RAM | 8 GB | 16 GB | 32 GB |
| Windows | 10 | 11 | 11 |
| Storage | 115 GB SSD | 115 GB SSD | 115 GB SSD |

One mismatch to know about: the [Steam page](https://store.steampowered.com/app/4435490/) names the plain RTX 3060 as recommended, not the 3060 Ti. The Ti is the faster card, so treat Activision's list as the one tied to that 90 fps goal.

## Where common graphics cards land

We compared cards using the compute figures in our [GPU database](/gpu/). That's a rough guide across brands and generations, not a frame rate prediction.

- **GTX 1650:** a near miss. It isn't named, and its raw figure (about 3.0 teraflops) sits below the GTX 970's 3.9. Its 4 GB does clear the 3 GB memory line. Expect the lowest settings, and buy only where you can get a refund.
- **RX 6600:** well past minimum and a little below the recommended RX 6600 XT. A comfortable 1080p card on paper.
- **RTX 3060:** recommended on Steam, one step short on Activision's page.
- **RTX 4060:** its figure is close to the RTX 3060 Ti's, and it has the 8 GB the recommended tier wants.
- **Any Intel Arc card:** turn on Resizable BAR in the BIOS. Activision says Arc cards need it.

For a real measurement, PC Gamer [tested an RTX 3060 Ti](https://pcgamer.com/games/call-of-duty/call-of-duty-modern-warfare-4-actually-runs-pretty-smoothly-with-activisions-recommended-rtx-3060-ti-graphics-card-and-here-are-the-settings-i-use-to-get-the-best-performance-from-it) on the Balanced preset with a much faster processor than the recommended one. It averaged 92 fps at 1080p, and 64 fps at 1440p. Turning on DLSS Quality lifted 1440p to between 89 and 97 fps, depending on the DLSS version. That's a campaign test and a different preset from Activision's High target, but it suggests 90 fps is realistic at 1080p, and that 1440p needs upscaling.

Not sure what's in your PC? The [GPU detector](/gpu-detector/) reads it from your browser, and the [Modern Warfare 4 checker](/can-my-gpu-run/call-of-duty-modern-warfare-4/) compares it with the official cards.

## Laptops and the Steam Deck

A 16 GB gaming laptop meets the recommended memory line. Laptops from recent years usually ship with Secure Boot on, but still check. Activision warns that laptop graphics cards can differ from the desktop models it lists and may not be supported, so aim a step above the minimum.

Don't buy this for a Steam Deck. Valve [hasn't rated the game](https://store.steampowered.com/app/4435490/) as of 27 December 2026, Activision lists only Windows, and the security check is built around Windows and a PC's BIOS.

## What to fix first

1. **Security settings.** Free, and nothing else matters until they pass.
2. **SSD space.** 115 GB is the launch figure, and Activision says updates may need more.
3. **RAM.** 8 GB is allowed, but 16 GB is what the recommended tier asks for. The [RAM checker](/ram-checker/) is a quick first look.
4. **Graphics card.** Upgrade this last, and only if you want 90 fps or 1440p.

If your processor is too old for TPM 2.0 and your board has no slot for a TPM chip, a new graphics card won't help. That money belongs in a new processor and motherboard.

## FAQ

### Will turning on Secure Boot delete my files?
The setting itself doesn't erase anything. The risk comes from changing the boot mode on a drive that still uses the old MBR layout, because Windows may not start. Back up first, and convert the drive before you change the mode.

### Do I need Windows 11 for Modern Warfare 4?
No. Windows 10 is on the minimum list, and Activision's security page asks for version 22H2 or later. Windows 11 is listed for the recommended and ray tracing tiers.

### Do I need a phone number to play on Steam?
Yes. The Steam page says a mobile number must be linked to your Steam account to play Modern Warfare 4.

## Sources

- [Activision Support: PC system requirements for Modern Warfare 4](https://support.activision.com/modern-warfare-4/articles/pc-system-requirements-for-modern-warfare-4)
- [Activision Support: TPM 2.0 and Secure Boot for Call of Duty](https://support.activision.com/articles/trusted-platform-module-and-secure-boot)
- [Call of Duty: Modern Warfare 4 on Steam](https://store.steampowered.com/app/4435490/)
- [PC Gamer: Modern Warfare 4 on an RTX 3060 Ti](https://pcgamer.com/games/call-of-duty/call-of-duty-modern-warfare-4-actually-runs-pretty-smoothly-with-activisions-recommended-rtx-3060-ti-graphics-card-and-here-are-the-settings-i-use-to-get-the-best-performance-from-it)
