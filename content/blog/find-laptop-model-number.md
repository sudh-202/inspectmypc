---
title: "How to Find Your Laptop Model Number on Windows"
description: "How to find your laptop model number on Windows 11: System Information, a PowerShell command that replaces WMIC, and where Dell, HP, Lenovo and ASUS keep it."
publishDate: "2026-12-19"
publishAt: "2026-12-19T13:30:00.000Z"
order: 32
category: "How-to"
tools: ["/check-my-pc-specs/", "/device-fingerprint/"]
keywords: ["how to find laptop model number", "laptop model windows 11", "find serial number cmd", "dell service tag", "hp product number"]
related: ["how-to-check-pc-specs", "how-to-check-motherboard-model", "what-cpu-do-i-have"]
---
Press **Windows + R**, type `msinfo32`, hit Enter, and read the **System Model** line. That's your laptop's model name. Dell, ASUS and Lenovo all point to that window in their own support pages, and it works the same on most other brands.

The catch is that support sites often ask for something slightly different: a Service Tag, a product number, a Machine Type Model or a serial number. Each brand uses its own word, and mixing them up sends you to the wrong driver page. The table further down sorts them out.

## Model name, serial number and product number

These are three different things, and a support site usually wants one specific kind.

- **Model name** identifies the product line, like the X513EA example in ASUS's own guide. Driver and BIOS downloads are found by model.
- **Serial number** is unique to your machine. Warranty lookups use it.
- **Product number** is HP's term. HP says the product number is shared across a product line and the serial number belongs to one computer. Support pages sometimes need the product number because some models can't be found by serial number alone.

Microsoft's documentation for the Win32_ComputerSystem class adds a fourth: the SKU number. It identifies a particular computer configuration for sale, and Microsoft says it's sometimes called a product ID or purchase order number. If a support form asks for a "SKU" or "part number", this is the kind of code it means.

## The fastest way on Windows 11

**Settings first.** Go to **Settings** > **System** > **About**. [Dell's article on finding the Service Tag](https://www.dell.com/support/Article/SLN298441) says that on Windows 11 the model appears near the top of the Settings Home and System pages, and in About as **Model** or **Device Name**. It also says that listing isn't available in Windows 10 or earlier. Whether your PC shows it depends on the maker and the Windows build, so don't be alarmed if yours doesn't.

One warning. **Device name** on the About page is the name your PC goes by on a network. It's often something like DESKTOP followed by random characters, and you can change it. It isn't the model.

**System Information** is the reliable route:

1. Press **Windows + R**, type `msinfo32` and press Enter. You can also search the Start menu for **System Information**.
2. Stay on **System Summary**, the first item in the left pane.
3. Read **System Model** on the right.

ASUS's [model-name guide](https://www.asus.com/us/support/FAQ/1030673) gives one more route. Run **dxdiag** from the Start menu search, accept the prompt, and the model is in the **System Model** field.

## PowerShell, now that WMIC is gone

Older guides tell you to type `wmic csproduct get name` or `wmic bios get serialnumber`. Those commands no longer work on current Windows 11. Microsoft's [WMIC removal notice](https://support.microsoft.com/help/5067470), last updated in September 2026, says WMIC has been removed from all supported Windows 11 versions: 24H2 and 25H2 in the August 2026 preview update, and 26H1 in the September 2026 preview update. It's no longer available as a Feature on Demand either. WMI itself is unaffected. Only the old command-line tool is gone, and Microsoft points to PowerShell.

Open **Terminal** or **Windows PowerShell** and run:

```
Get-CimInstance Win32_ComputerSystem | Select-Object Manufacturer, Model, SystemFamily, SystemSKUNumber
```

**Manufacturer** and **Model** come from the system information in your firmware. Microsoft describes **Model** as the product name the manufacturer gives the computer. For the serial number:

```
Get-CimInstance Win32_BIOS | Select-Object SerialNumber
```

[Lenovo's serial number article](https://support.lenovo.com/us/en/solutions/ht510152) uses this command for the serial, and gives `Get-CimInstance Win32_ComputerSystemProduct | Select-Object Name` for the Machine Type Model.

All of these read the firmware, so they're only as good as what the maker stored. On a home-built desktop the values can be blank or generic. Compare the result with the sticker when you can. If you're stuck in Command Prompt, Microsoft says you can run PowerShell from there with `powershell -c "<command>"`.

## Where Dell, HP, Lenovo and ASUS put it

| Brand | What support asks for | Where to find it |
|---|---|---|
| Dell | Service Tag, and the model | Sticker on the bottom of a laptop, **Settings** > **System** > **About**, System Information, SupportAssist, or the BIOS Overview tab |
| HP | Product number and serial number | HP System Information window (**Fn + Esc** on a laptop), or the product label |
| Lenovo | Machine Type Model (MTM) and serial number | Label, where the MTM sits next to the serial number, or the BIOS **Main** page |
| ASUS | Model name | **System Information** or **dxdiag**, MyASUS, or the BIOS |

**Dell.** Besides the sticker and the shipping box label, SupportAssist shows the Service Tag in its upper-right corner, and clicking it reveals the model number. To read it from the BIOS, shut down, turn the laptop on and tap **F2** at the Dell logo. The **Overview** tab lists both.

**HP.** HP's support pages say to press **Fn + Esc** to open HP System Information, which lists the product name, product number and serial number. The shortcut only works on the laptop's built-in keyboard, and the window can open behind other windows. HP desktops use **Ctrl + Alt + S** instead. If neither works, the product label is usually on the underside or in the battery compartment.

**Lenovo.** Lenovo says the MTM is the number to use for warranty and parts lookups. The BIOS shows it under **Main**, next to the system-unit serial number.

**ASUS.** If Windows won't help, ASUS's guide says to hold **F2**, press the power button and keep holding F2 until the setup screen appears. In the newer interface, press **F7** for Advanced Mode, open **Advanced**, select **ASUS EZ Flash 3 Utility**, and read the **Model** field. Gaming handhelds use the volume down key instead of F2.

Acer, MSI, Samsung and other brands aren't in the table because we haven't checked their support pages. The System Information and PowerShell routes above read your firmware, whatever the brand, so try those first.

A quick rule for what to give whom: the model for driver downloads, the serial number or Service Tag for warranty and repair status, and the product number or MTM when a page asks for it by name. If you're unsure, give the support agent all of them.

## If Windows won't start

Nothing in Windows is available when the laptop is dead, but two things still work. The sticker on the bottom is the first. Dell, HP and Lenovo all list it as a place to look, and Dell adds the label on the outside of the original box. The BIOS is the second, using the key combinations above. Both read from the machine, not from a login.

Photograph the sticker while the laptop still works. Stickers rub off, and a photo is easier to find than a box in a cupboard.

## What a browser can't tell you

A website can't read your laptop model for you. Our [spec checker](/check-my-pc-specs/) reads what a browser exposes: operating system, thread count, graphics card name, display, battery level and a few network figures. The maker's model name isn't on that list, and it doesn't see the CPU model either.

If you're curious what a site can read about your device without asking, the [device fingerprint page](/device-fingerprint/) lists it. For the model number itself, use Windows as above. If you're after your processor instead, [how to check what CPU you have](/blog/what-cpu-do-i-have/) covers that.

## Before you contact support

Copy three things into a note: the manufacturer, the model from **System Model**, and the serial number or Service Tag. Add the product number or MTM if your brand uses one. Support staff will ask for them in that order.

Treat the serial number like an account number. It's fine to give to the maker's support, and best cropped out of screenshots you post on a forum. For a wider look at your hardware, our [PC specs guide](/blog/how-to-check-pc-specs/) lists the other places Windows keeps it.

## FAQ

### Where is the model number on a laptop?
Look at the sticker on the bottom of the laptop, or in Windows open System Information with Windows + R and msinfo32 and read System Model. Some Windows 11 PCs also show the model at the top of Settings > System > About.

### What's the difference between a model number and a serial number?
The model identifies a product line and is the same on many laptops. The serial number, which Dell calls the Service Tag on its machines, belongs to one laptop. Use the model for drivers and the serial or tag for warranty.

### How do I find my Dell Service Tag in Windows?
Dell lists several routes: the sticker on the bottom of the laptop, the SupportAssist app, which shows it in the upper-right corner, and the BIOS Overview screen after tapping F2 at the Dell logo. Dell's article points to System Information for the model.

### Does the wmic command still work on Windows 11?
No. Microsoft says WMIC has been removed from all supported Windows 11 versions and isn't offered as a Feature on Demand any more. Use PowerShell with Get-CimInstance instead.

### How do I find my HP product number?
On an HP laptop, press Fn + Esc on the built-in keyboard to open HP System Information, which lists the product number and serial number. Failing that, check the product label on the underside or in the battery compartment.

## Sources

- [Dell: How to find the Service Tag or model number](https://www.dell.com/support/Article/SLN298441)
- [ASUS: How to check the model name and BIOS version](https://www.asus.com/us/support/FAQ/1030673)
- [Microsoft: WMIC removal from Windows](https://support.microsoft.com/help/5067470)
- [Microsoft Learn: Win32_ComputerSystem class](https://learn.microsoft.com/en-us/windows/win32/cimwin32prov/win32-computersystem)
- [Microsoft Learn: Win32_BIOS class](https://learn.microsoft.com/en-us/windows/win32/cimwin32prov/win32-bios)
- [Lenovo: How to find PC serial numbers](https://support.lenovo.com/us/en/solutions/ht510152)
- [HP Support: HP PCs, HP System Information FAQ](https://support.hp.com/us-en/document/ish_6679471-6415184-16)
- [HP Support: Finding your product name and number](https://support.hp.com/si-en/document/ish_1997721-1549168-16)
