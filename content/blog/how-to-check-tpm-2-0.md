---
title: "How to Check if TPM 2.0 Is Enabled (and Turn It On)"
description: "How to check if TPM 2.0 is enabled with tpm.msc, Windows Security or PowerShell, plus the BIOS menu names for Intel PTT and AMD fTPM on common motherboards."
publishDate: "2026-12-15"
publishAt: "2026-12-15T17:00:00.000Z"
order: 21
category: "How-to"
tools: ["/windows-11-compatibility-check/", "/check-my-pc-specs/", "/check-my-pc/"]
keywords: ["how to check if tpm 2.0 is enabled", "tpm.msc compatible tpm cannot be found", "enable tpm in bios", "ftpm vs ptt", "tpm 2.0 for valorant"]
related: ["is-my-pc-windows-11-compatible", "windows-10-end-of-support-old-pc", "how-to-check-pc-specs"]
---
Press **Win + R**, type `tpm.msc` and press **Enter**. If the window says "The TPM is ready for use" and the **Specification Version** under **TPM Manufacturer Information** reads 2.0, TPM 2.0 is on and working.

If you get "Compatible TPM cannot be found" instead, the TPM is either switched off in your firmware or your PC doesn't have one. On a lot of machines it's just a setting. Intel calls the built-in version PTT, AMD calls it fTPM, and turning it on takes a restart and a visit to the BIOS. The steps and the menu names for the big motherboard brands are below.

## Check with tpm.msc

1. Press **Win + R**, type `tpm.msc` and click **OK**.
2. Look at the **Status** box. You want a message saying the TPM is ready for use.
3. Under **TPM Manufacturer Information**, read **Specification Version**. It should be **2.0**.

That's the method on [Microsoft's TPM page](https://support.microsoft.com/en-gb/windows/enable-tpm-2-0-on-your-pc-1fd5a332-360d-4f46-a1e7-ae6b0c90645c), which also says what to do if the window shows "Compatible TPM cannot be found": TPM may be disabled, so go and enable it.

Microsoft's own documentation says Windows takes ownership of the TPM automatically these days, and recommends against fiddling with settings in this console. Use it to look, not to change things.

## Other ways to check: Windows Security and PowerShell

**Windows Security.** Open the **Windows Security** app from the Start menu and select **Device security**. Microsoft's guide to the app describes a **Security processor** section with a **Security processor details** link that shows the manufacturer, version numbers and status. If there's no Security processor entry at all, the device probably lacks TPM hardware or TPM isn't enabled in the firmware.

**PowerShell.** Open PowerShell and run:

```
Get-Tpm
```

The output lists **TpmPresent** and **TpmReady**, both of which should say True, plus **ManufacturerIdTxt**. That last field is useful for working out which kind of TPM you have. Riot's guide says a manufacturer name of AMD or INTC means a firmware TPM, which is Intel PTT or AMD fTPM, while NTC, IFX or STM means a separate chip on the motherboard.

## Why games now ask for TPM 2.0

TPM 2.0 started as a Windows 11 requirement. Microsoft's [Windows 11 specifications](https://www.microsoft.com/en-us/windows/windows-11-specifications) list "Trusted Platform Module (TPM) version 2.0" in the same table as 4 GB of RAM and 64 GB of storage.

Then anti-cheat software started checking for it too. Riot's Vanguard, which protects VALORANT, shows an error that reads "VAN9001. This build of Vanguard requires TPM 2.0 to be enabled in order to play." Riot's [Vanguard requirements page](https://support.riotgames.com/en-us/riot/performance/vanguard-security-requirements) lists TPM 2.0 and Secure Boot among the Windows security features Vanguard may need switched on. It adds that which ones it needs depends on your system.

Riot's [TPM 2.0 guide](https://support.riotgames.com/en-us/riot/client/enable-tpm-20) is blunt about older TPMs: TPM 1.2 doesn't meet Vanguard's requirement or Windows 11's. A related error, VAN: RESTRICTION, requires a firmware TPM, meaning Intel PTT or AMD fTPM. A separate TPM chip is enough for VAN 9001 but not for that one.

## Turn TPM on in the BIOS

The setting lives in your motherboard or laptop firmware, so you need to get in there. On Windows 11:

1. Go to **Settings** > **System** > **Recovery**.
2. Next to **Advanced startup**, select **Restart now**.
3. After the restart, choose **Troubleshoot** > **Advanced options** > **UEFI Firmware Settings**, then select **Restart**.

That path is in Microsoft's Secure Boot guidance and in Riot's guide. On Windows 10, Microsoft's TPM page starts the same route at **Settings** > **Update & Security** > **Recovery** instead. You can also press **Del**, **F2** or **F10** as the PC starts, though the key depends on the brand.

Once you're in the firmware, Microsoft says to look for a submenu labeled **Advanced**, **Security** or **Trusted Computing**. The option itself goes by many names. Microsoft's list includes Security Device, Security Device Support, TPM State, AMD fTPM switch, AMD PSP fTPM, Intel PTT and Intel Platform Trust Technology. Enable it, save and exit, then run `tpm.msc` again.

## BIOS menu names by motherboard brand

The names vary, so use your motherboard's manual if these don't match. Riot's guide gives these paths.

| TPM type | ASUS | MSI | Gigabyte | ASRock |
|---|---|---|---|---|
| Intel PTT | Advanced > PCH-FW Configuration > PTT > Enabled | Settings > Security > Trusted Computing > TPM Device Selection > PTT | Settings > Miscellaneous > Intel Platform Trust Technology > Enabled | Security > Intel Platform Trust Technology > Enabled |
| AMD fTPM | Advanced > AMD fTPM Configuration > AMD fTPM switch > Enabled | Settings > Security > Trusted Computing > TPM Device Selection > AMD CPU fTPM | Settings > Miscellaneous > AMD CPU fTPM > Enabled | Advanced > CPU Configuration > AMD fTPM Switch > AMD CPU fTPM |

For a Dell, HP or Lenovo prebuilt or laptop, use the maker's own guide instead. Microsoft's page links ones for ASUS, Dell, HP, Lenovo and Surface, and Riot's guide links pages for Dell, Lenovo and others.

## Before you flip the switch: BitLocker and Secure Boot

Two warnings are worth taking seriously.

**BitLocker.** Riot says switching TPM versions clears your TPM keys. If BitLocker drive encryption is on, suspend it first or have your recovery key ready, because otherwise you can be locked out of Windows. Microsoft's Windows Security page makes a similar point about its Clear TPM button, telling you to back up your data before you use it. Riot's warning is about switching TPM versions, but finding your recovery key before you touch any TPM setting costs nothing.

**Secure Boot.** Windows 11 needs "UEFI, Secure Boot capable" firmware, and Vanguard can ask for Secure Boot as well. It's in the same firmware, often under a Boot or Security menu. Microsoft's TPM documentation also says TPM 2.0 requires UEFI firmware, and that a legacy BIOS paired with TPM 2.0 won't work as expected. If your PC boots in legacy mode, the steps in our [Windows 11 compatibility guide](/blog/is-my-pc-windows-11-compatible/) cover how to check and what to do.

## When TPM 2.0 still won't show up

- **The setting isn't there.** Some boards simply have no TPM option. Riot's guide says that if there's no 2.0 option on your board, the hardware may be too old for Vanguard, and Windows 11 asks for TPM 2.0 as well.
- **It says TPM 1.2.** Some motherboards can switch a 1.2 TPM to 2.0 mode in the BIOS, usually through a TPM Mode or Firmware TPM option. If yours can't, that's a hardware limit.
- **The PC is still on Windows 10.** TPM 2.0 is a requirement for the upgrade as well. If it's missing and your processor isn't supported either, see [what to do when your PC can't upgrade](/blog/windows-10-end-of-support-old-pc/).

## What a browser can and can't check

A website can't read your TPM. Browsers don't expose it, and they don't expose Secure Boot either. The [Windows 11 compatibility check](/windows-11-compatibility-check/) works with what a browser can see, such as CPU thread count, a capped RAM figure and the graphics adapter, then explains how to verify the TPM and Secure Boot yourself. The [PC spec checker](/check-my-pc-specs/) gives the supporting detail, and the [PC health report](/check-my-pc/) puts the basics on one page to have in front of you before you start poking around in the BIOS.

Take a photo of each BIOS screen before you change anything. If something goes wrong, you'll know exactly what to put back.

## FAQ

### How do I check if TPM 2.0 is enabled?
Press Win + R, type tpm.msc and press Enter. If the status says the TPM is ready for use and the Specification Version is 2.0, it's enabled. You can also open Windows Security, select Device security and look for Security processor details, or run Get-Tpm in PowerShell.

### What does "Compatible TPM cannot be found" mean?
Windows can't find an active TPM. Either the PC has none, or it has one that's switched off in the firmware. Restart into UEFI Firmware Settings and look for a setting called Intel PTT, AMD fTPM, Security Device Support or TPM State.

### What's the difference between fTPM and PTT?
They're the same idea from different companies. Both are TPMs built into the processor's firmware instead of a separate chip. Intel calls its version Platform Trust Technology, or PTT, and AMD calls its version fTPM.

### Does Valorant need TPM 2.0?
On Windows 11, Riot's Vanguard anti-cheat needs it. If it can't find an enabled TPM 2.0, it shows error VAN9001. Riot's guide says TPM 1.2 doesn't meet the requirement, and some errors specifically need a firmware TPM.

### Is it safe to enable TPM in the BIOS?
Microsoft's own steps for enabling it are just to switch the option on in UEFI. The risk comes with changing TPM versions, which Riot says clears the TPM keys, or clearing the TPM, where Microsoft says to back up your data first. If BitLocker is on, suspend it or locate your recovery key before changing anything.

## Sources

- [Enable TPM 2.0 on your PC (Microsoft Support)](https://support.microsoft.com/en-gb/windows/enable-tpm-2-0-on-your-pc-1fd5a332-360d-4f46-a1e7-ae6b0c90645c)
- [Windows 11 specifications (Microsoft)](https://www.microsoft.com/en-us/windows/windows-11-specifications)
- [Trusted Platform Module (TPM) overview (Microsoft Learn)](https://learn.microsoft.com/en-us/windows/security/hardware-security/tpm/trusted-platform-module-overview)
- [Get-Tpm (Microsoft Learn)](https://learn.microsoft.com/en-us/powershell/module/trustedplatformmodule/get-tpm)
- [Device security in the Windows Security app (Microsoft Support)](https://support.microsoft.com/en-us/windows/device-security-in-the-windows-security-app-afa11526-de57-b1c5-599f-3a4c6a61c5e2)
- [Windows 11 and Secure Boot (Microsoft Support)](https://support.microsoft.com/en-us/windows/windows-11-and-secure-boot-a8ff1202-c0d9-42f5-940f-843abef64fad)
- [Enable TPM 2.0 (Riot Games Support)](https://support.riotgames.com/en-us/riot/client/enable-tpm-20)
- [Vanguard security requirements (Riot Games Support)](https://support.riotgames.com/en-us/riot/performance/vanguard-security-requirements)
- [Error VAN 9001 (Riot Games Support)](https://support.riotgames.com/en-us/riot/client/error-van-9001)
