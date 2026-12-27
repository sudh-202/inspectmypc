---
title: "VALORANT System Requirements, TPM 2.0 and Secure Boot"
description: "VALORANT runs on very weak PCs, but Windows 11 also needs TPM 2.0 and Secure Boot. Riot's official specs, and how to check both settings in two minutes."
publishDate: "2027-01-08"
publishAt: "2027-01-08T05:30:00.000Z"
order: 91
category: "Gaming"
tools: ["/gpu-detector/", "/check-my-pc-specs/", "/refresh-rate-test/", "/windows-11-compatibility-check/"]
keywords: ["valorant system requirements", "valorant tpm 2.0", "valorant secure boot", "van9003 fix", "can my pc run valorant", "valorant windows 10"]
related: ["how-to-check-tpm-2-0", "is-integrated-graphics-good-for-gaming", "what-is-a-good-ping-for-gaming"]
---
VALORANT needs only 4 GB of RAM and graphics as old as Intel HD 4000, so almost any PC from the last ten years is fast enough. What stops people is Riot's anti-cheat, Vanguard: on Windows 11 the game also requires TPM 2.0 and Secure Boot to be switched on.

So check two things, in this order: the security settings first, then the speed. A fast new PC with Secure Boot off won't start the game. A ten-year-old laptop with the right settings may.

## Check the two security settings

You don't need to restart or install anything to look.

1. Press **Windows + R**, type `msinfo32` and press Enter.
2. Find **BIOS Mode**. It should say **UEFI**.
3. Find **Secure Boot State**. It should say **On**.
4. Press **Windows + R** again, type `tpm.msc` and press Enter.
5. Look for "The TPM is ready for use" and **Specification Version 2.0**.

What the answers mean:

| You see | What to do |
|---|---|
| UEFI, On, TPM 2.0 ready | Nothing. You meet the Windows 11 rule. |
| UEFI, Secure Boot Off | Turn on Secure Boot in the firmware menu. |
| Legacy, Off or Unsupported | Stop. Your Windows drive probably needs converting first, see below. |
| "Compatible TPM cannot be found" | Turn on Intel PTT or AMD fTPM. Our [TPM 2.0 guide](/blog/how-to-check-tpm-2-0/) lists the menu names by brand. |

No website can read these settings, ours included. You have to look in Windows.

### The mistake to avoid

If BIOS Mode says Legacy, do not switch the firmware to UEFI yet. [Riot's Secure Boot guide](https://support.riotgames.com/en-us/riot/client/secure-boot-guide) warns that Windows may fail to boot if you do that before converting the drive from MBR to GPT. Back up your files, then follow the guide's order: convert first, change the firmware second.

If you use BitLocker, find your recovery key before touching anything. Riot notes that resetting Secure Boot keys can trigger BitLocker recovery and lock you out.

## Does Windows 10 need them too?

Not for everyone. [Riot's specification page](https://support.riotgames.com/en-us/valorant/support-tools/minimum-recommended-pc-specs) says TPM 2.0 and Secure Boot are required on Windows 11. On Windows 10, it asks for them only from players who reach Ascendant rank or higher, and that rule does not apply in Korea.

Vanguard can also ask for more on a particular PC. Riot's [security requirements page](https://support.riotgames.com/en-us/riot/performance/vanguard-security-requirements) names Memory Integrity and IOMMU next to TPM and Secure Boot, and says you won't necessarily need all of them. To see what applies to you, open the Vanguard icon in the system tray. It links to the right steps.

## The official specs

Riot lists three levels, each tied to a frame rate.

| | 30 fps | 60 fps | 144 fps |
|---|---|---|---|
| Intel processor | Core i3-540 | Core i3-4150 | Core i5-9400F |
| AMD processor | Athlon 200GE | Ryzen 3 1200 | Ryzen 5 2600X |
| NVIDIA graphics | none listed | GeForce GT 730 | GTX 1050 Ti |
| AMD graphics | Radeon R5 220 | Radeon R7 240 | Radeon R7 370 |
| Intel graphics | HD 4000 | none listed | Arc A310 |

For all three levels:

- **Memory:** 4 GB
- **Video memory:** 1 GB, if you have a separate graphics card
- **Windows:** 10 (build 19041 or newer) or 11, 64-bit
- **Processor features:** SSE 4.2 or AVX
- **DirectX:** 11

ARM processors are not supported at any level, so a Snapdragon laptop is out. So are virtual machines and cloud gaming services.

The 4 GB line is what the game needs, not what a comfortable PC needs. Windows 11 itself [asks for 4 GB](https://www.microsoft.com/en-us/windows/windows-11-specifications). With voice chat and a browser open as well, 8 GB is a more sensible floor in our view.

## Which level is your PC?

Open the [GPU detector](/gpu-detector/) to see your graphics chip, then place it:

- **Intel UHD, Iris Xe or AMD Radeon Graphics in a laptop:** newer than the HD 4000 that Riot lists for 30 fps. How far above depends on the chip and on its memory. A second memory stick helps [integrated graphics](/blog/is-integrated-graphics-good-for-gaming/) more than most settings do.
- **GTX 1050 Ti:** exactly Riot's 144 fps card.
- **GTX 1650:** about 40% more raw compute than the GTX 1050 Ti in our [GPU data](/gpu/), with the same 4 GB. Above the top line.
- **Any RTX card, or an RX 5500 XT and up:** well above everything Riot lists. Your processor and monitor now set the limit.

On a laptop with two graphics chips, the detector may show the slower one, because browsers often run on it.

### Is 144 fps any use to you?

Only if your monitor shows it. Run the [refresh rate test](/refresh-rate-test/). If it says 60 Hz on a screen sold as 144 Hz, Windows is set to the wrong rate, and [this is a quick fix](/blog/monitor-stuck-at-60hz/).

## Reading the error message

- **VAN9001:** Vanguard [can't find an active TPM 2.0](https://support.riotgames.com/en-us/riot/client/error-van-9001). TPM 1.2 doesn't count.
- **VAN9003:** a Secure Boot problem. Check `msinfo32` again. If it already says On, Riot suggests restoring the factory Secure Boot keys, or updating an outdated BIOS.
- **VAN: RESTRICTION:** Vanguard wants a Windows update or a security setting before you can play. [Riot says](https://support.riotgames.com/en-us/riot/penalties/error-van-restriction) this is not an account ban. The message names what is missing. If there is a number after it, look up that exact number.

If your board has no TPM 2.0 or no UEFI at all, no setting will help on Windows 11. That is a limit of the hardware, and it affects other games as well.

## Sources

- [VALORANT minimum and recommended PC specs (Riot Games)](https://support.riotgames.com/en-us/valorant/support-tools/minimum-recommended-pc-specs), read on 27 December 2026
- [Vanguard security requirements (Riot Games)](https://support.riotgames.com/en-us/riot/performance/vanguard-security-requirements)
- [Secure Boot guide (Riot Games)](https://support.riotgames.com/en-us/riot/client/secure-boot-guide)
- [Error VAN: RESTRICTION (Riot Games)](https://support.riotgames.com/en-us/riot/penalties/error-van-restriction)
- [Windows 11 specifications (Microsoft)](https://www.microsoft.com/en-us/windows/windows-11-specifications)
