---
title: "How to Check Secure Boot, and When to Turn It On"
description: "Check Secure Boot in Windows with msinfo32, see which games require it, and learn why switching it on with an old MBR drive can stop Windows from starting."
publishDate: "2027-01-17"
publishAt: "2027-01-17T13:30:00.000Z"
order: 109
category: "How-to"
tools: ["/windows-11-compatibility-check/", "/check-my-pc-specs/"]
keywords: ["how to check secure boot", "secure boot state off", "enable secure boot windows 11", "games that require secure boot", "mbr to gpt secure boot", "bios mode legacy"]
related: ["how-to-check-tpm-2-0", "is-my-pc-windows-11-compatible", "how-to-check-motherboard-model"]
games: ["battlefield-6", "call-of-duty-modern-warfare-4", "call-of-duty-warzone"]
---
Press **Windows + R**, type `msinfo32` and press Enter. In the window that opens, **Secure Boot State** says On, Off or Unsupported. Read the line **BIOS Mode** as well, because it decides whether turning Secure Boot on is a two-minute job or a risky one.

## What your result means

| BIOS Mode | Secure Boot State | What it means |
|---|---|---|
| UEFI | On | Done. Nothing to change. |
| UEFI | Off | Your PC can do it. Switch it on in the firmware menu. |
| Legacy | Off or Unsupported | Don't touch the firmware yet. Check the drive first. |

A website can't read this setting, so any page that claims to detect it is guessing. That includes our own [Windows 11 check](/windows-11-compatibility-check/), which tells you to look in Windows for this one.

## What Secure Boot does

When a PC starts, a small program loads Windows. Secure Boot lets only software trusted by the PC's maker run at that moment, so harmful software can't load before Windows and hide from it. [Microsoft describes it](https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/disabling-secure-boot) as making sure your PC boots using only firmware the manufacturer trusts.

It doesn't scan files, slow down games or replace an antivirus program.

Windows 11 has a softer rule than many people think. [Microsoft says](https://support.microsoft.com/en-us/windows/windows-11-and-secure-boot-a8ff1202-c0d9-42f5-940f-843abef64fad) the upgrade needs a PC that is *capable* of Secure Boot. Having it on is recommended, not required. Games are stricter.

## Games that ask for it

Checked in December 2026. Rules like these change, so follow the link for your game.

| Game | Secure Boot on PC |
|---|---|
| Battlefield 6 | [Required](https://www.ea.com/en/games/battlefield/battlefield-6/news/secure-boot-information). The game doesn't launch without it. |
| Call of Duty: Modern Warfare 4 and Warzone | [Required with TPM 2.0](https://support.activision.com/articles/trusted-platform-module-and-secure-boot) for every online mode |
| Call of Duty: Black Ops 7 | Required with TPM 2.0. Without them you can lose modes such as Ranked Play |
| VALORANT | [Required on Windows 11](https://support.riotgames.com/en-us/valorant/support-tools/minimum-recommended-pc-specs), and on Windows 10 from Ascendant rank up, except in Korea |
| Fortnite | [Required for tournaments](https://www.fortnite.com/competitive/rules-guidelines/rules-library/new-fortnite-anti-cheat-pc-requirements-and-latest-legal-action), with TPM and IOMMU |

If you play none of these and Windows works, there is no hurry.

## Before you change anything

Do these three things, whatever your result was.

1. **Find your BitLocker key.** Changing Secure Boot keys can make Windows ask for it at the next start. [Microsoft lists](https://support.microsoft.com/en-us/windows/find-your-bitlocker-recovery-key-6b71ad27-0b89-ea08-f143-056f5ab347d6) where it may be. For most home PCs that is your Microsoft account, at aka.ms/myrecoverykey. Microsoft can't recreate a lost key.
2. **Back up your files** to another drive.
3. **Photograph each firmware screen** before you change it, so you can put it back.

## If BIOS Mode is UEFI: turn it on

1. Open **Settings > System > Recovery**.
2. Next to **Advanced startup**, select **Restart now**.
3. Choose **Troubleshoot > Advanced options > UEFI Firmware Settings**, then restart.
4. Find **Secure Boot**. Microsoft says it is usually on the Security, Boot or Authentication tab.
5. Set it to **Enabled**, save and exit.
6. Run `msinfo32` again. It should say On.

If the option is grey or won't stay on, look for "Restore Factory Keys" or "Install Default Secure Boot Keys" in the same menu, then try again. [Riot's guide](https://support.riotgames.com/en-us/riot/client/secure-boot-guide) gives that fix too.

**If the PC doesn't start afterwards,** go back into the firmware menu and turn Secure Boot off. That is Microsoft's advice, and it normally brings Windows back. Some older graphics cards and other hardware don't work with Secure Boot at all.

## If BIOS Mode is Legacy: the MBR trap

Secure Boot needs UEFI, and UEFI starts Windows from a drive with the newer GPT layout. An older Windows installation usually sits on a drive with the MBR layout. Switch the firmware to UEFI first and it finds nothing to start. Your files are still there, but Windows won't load until you switch back.

So check the drive first:

1. Right-click the **Start** button and select **Disk Management**.
2. In the lower half, right-click the disk that holds Windows (the label on the left, such as Disk 0) and select **Properties**.
3. On the **Volumes** tab, read **Partition style**.

**GPT:** the drive is ready, and you can change the firmware to UEFI.

**MBR:** convert the drive first. Windows has a tool for it, and [Microsoft says](https://learn.microsoft.com/en-us/windows/deployment/mbr-to-gpt) it works without deleting data.

### Converting with MBR2GPT

It won't work on every drive. Microsoft's conditions include:

- at most three primary partitions
- no extended or logical partitions
- a PC that supports UEFI. Check the maker's page for your [motherboard model](/blog/how-to-check-motherboard-model/) before you begin
- BitLocker protection suspended. Riot and Activision tell players to turn encryption off fully. If you only suspend it, Microsoft says the BitLocker protectors must be deleted and created again after the conversion

Both game makers also say not to do it on a PC that starts two operating systems.

Open **Command Prompt** as administrator and run the check. It changes nothing:

```
mbr2gpt /validate /allowFullOS
```

Continue only if it says the validation completed successfully:

```
mbr2gpt /convert /allowFullOS
```

Then restart straight into the firmware menu. Set the boot mode to **UEFI**, turn off **CSM** if you see it, and start Windows once. When that works, go back and enable Secure Boot. Doing it in two steps tells you which change caused a problem.

**This can't be undone.** The tool itself prints that warning. After converting, the drive starts only in UEFI mode. That is why the backup comes first, and why this isn't worth doing for a game you might try once.

If the check fails, don't delete partitions to force it. A clean installation of Windows in UEFI mode is the safer way.

## On, but the game still says no

- **Secure Boot is set to Custom.** Epic says that Custom fails its tournament check. Choose Standard, or restore the factory keys.
- **The BIOS is old.** Riot notes that an outdated BIOS can say "enabled" and still fail. Update it with the tool from your board's maker, and never cut the power while it runs.
- **It's the other setting.** Most of these games want TPM 2.0 as well. [Check that next](/blog/how-to-check-tpm-2-0/).

## Sources

- [Windows 11 and Secure Boot (Microsoft)](https://support.microsoft.com/en-us/windows/windows-11-and-secure-boot-a8ff1202-c0d9-42f5-940f-843abef64fad)
- [Disabling and re-enabling Secure Boot (Microsoft)](https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/disabling-secure-boot)
- [MBR2GPT (Microsoft)](https://learn.microsoft.com/en-us/windows/deployment/mbr-to-gpt)
- [Secure Boot guide (Riot Games)](https://support.riotgames.com/en-us/riot/client/secure-boot-guide)
- [TPM 2.0 and Secure Boot for Call of Duty (Activision)](https://support.activision.com/articles/trusted-platform-module-and-secure-boot)
- [Secure Boot information for Battlefield 6 (EA)](https://www.ea.com/en/games/battlefield/battlefield-6/news/secure-boot-information)
- [Fortnite "System requirements failed" (Epic Games)](https://www.epicgames.com/help/en-US/fortnite-battle-royale-c-202300000001636/competitive-c-202300000001722/why-can-t-i-join-fortnite-competitive-events-due-to-system-requirements-failed-a202300000013473)
