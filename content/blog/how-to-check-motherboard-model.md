---
title: "How to Check Your Motherboard Model Without Opening the PC"
description: "How to check your motherboard model in Windows 11 without opening the case: msinfo32, a PowerShell command, and what to do when a prebuilt PC hides the answer."
publishDate: "2026-12-13"
publishAt: "2026-12-13T05:30:00.000Z"
order: 13
category: "How-to"
tools: ["/check-my-pc-specs/", "/check-my-pc/"]
keywords: ["how to check motherboard model", "what motherboard do i have", "check motherboard without opening pc", "msinfo32 baseboard product", "motherboard model cmd"]
related: ["find-laptop-model-number", "what-cpu-do-i-have", "how-to-check-pc-specs"]
---
Press **Windows + R**, type `msinfo32` and hit Enter. On the first screen, find **BaseBoard Manufacturer** and **BaseBoard Product**. Together they're your motherboard's brand and model, and you don't need to open the case.

That works on most homebuilt PCs. On a prebuilt or a laptop it often gives you a code instead of a name, and a different line on the same screen is the one people mistake for the answer. This guide covers both, plus a PowerShell command for when you'd rather copy text than read a window.

## Check it with System Information

Microsoft calls the motherboard the "baseboard", which is why the label isn't "Motherboard".

1. Press **Windows + R** to open the Run box.
2. Type `msinfo32` and click **OK**.
3. Stay on **System Summary**, the first page that opens.
4. Scroll down about halfway and read **BaseBoard Manufacturer**, **BaseBoard Product** and **BaseBoard Version**.

Corsair's [motherboard guide](https://www.corsair.com/ca/ru/explorer/diy-builder/how-tos/what-motherboard-is-in-your-pc/) walks through the same steps. It adds that the version line can hold a revision such as "Rev 1.xx". That's worth writing down, because some boards need the right revision to match a BIOS download or a support page.

On a PC you built or had built from retail parts, this is usually the whole job. You'll see something like a brand name and a model with a chipset letter in it. Copy it exactly and search it.

## System Model is not the motherboard

Just above the BaseBoard lines you'll see **System Manufacturer** and **System Model**. This is where people go wrong.

**System Model** names the whole computer as the manufacturer sells it. Microsoft's documentation for [Win32_ComputerSystem](https://learn.microsoft.com/en-us/windows/win32/cimwin32prov/win32-computersystem) describes the underlying Model value as the product name a manufacturer gives to a computer. On a Dell, HP or Lenovo desktop, that's the line you want for support pages, drivers and spec sheets.

**BaseBoard Product** is the board inside. Microsoft's [Win32_BaseBoard](https://learn.microsoft.com/en-us/windows/win32/cimwin32prov/win32-baseboard) page calls it the baseboard part number defined by the manufacturer. On a retail board that part number is the name you'd shop for. On a prebuilt it can be an internal code that means nothing outside the factory.

| Line in msinfo32 | What it identifies | Use it for |
|---|---|---|
| System Model | The whole PC or laptop | Manufacturer support pages, drivers, warranty |
| BaseBoard Product | The board inside | BIOS updates, CPU and RAM compatibility on a custom build |
| BaseBoard Version | Board revision | Picking the right BIOS file or manual |

The rule I give friends: if you built it, trust the BaseBoard lines. If you bought it from a big brand, start with System Model and let the manufacturer's site tell you what's inside.

## The PowerShell version

You'll see old guides tell you to run `wmic baseboard get product,manufacturer`. Don't bother. Microsoft's [WMIC removal notice](https://support.microsoft.com/en-us/topic/windows-management-instrumentation-command-line-wmic-removal-from-windows-e9e83c7f-4992-477f-ba1d-96f694b8665d) says the tool has been removed from currently supported versions of Windows 11, with the change landing through preview updates in August 2026 for versions 24H2 and 25H2. Other coverage ties it to the September security update, so the exact month depends on what your PC has installed. Either way, the old command may simply say "not recognized".

WMI itself isn't going anywhere. Only the `wmic` command-line wrapper is. PowerShell asks the same database, and Microsoft's recommended replacement pattern is `Get-CimInstance`.

Right-click **Start**, open **Terminal** or **Windows PowerShell**, and paste:

```
Get-CimInstance Win32_BaseBoard | Select-Object Manufacturer, Product, Version
```

For the whole-system name:

```
Get-CimInstance Win32_ComputerSystem | Select-Object Manufacturer, Model
```

Those are the same values msinfo32 reads, so you'll get the same answers in plain text. That's handy for pasting into a forum post. Leave out the serial number property when you do, since it's tied to your hardware.

## When the fields are empty or useless

Some machines return nothing useful in the BaseBoard lines. In a [Microsoft Q&A thread](https://learn.microsoft.com/en-us/answers/a/6042690) on exactly this, the person asking found the BaseBoard fields blank, and the advice that came back was to use CPU-Z or look the machine up by brand and model. Here are the options, roughly in the order I'd try them.

**Use CPU-Z.** It's a free utility from CPUID. Open it and go to the **Mainboard** tab, where **Manufacturer** and **Model** appear, along with the chipset and BIOS version. It's a separate download, so get it from cpuid.com and not from a mirror site.

**Look in the BIOS or UEFI screen.** Restart and press the setup key, which is typically **Del**, **F2** or **F12**. Corsair says the board model is often on the default front page, or tucked onto the BIOS update page. Some boards boot too fast to catch the key, so you may need a few restarts.

**Search by the whole PC.** Take the System Model, or the service tag or serial number printed on the case, to the manufacturer's support site. Their spec sheet or service manual will name the board. For a laptop this is the better route anyway, because the board was built for that one model. Our guide on [finding your laptop model number](/blog/find-laptop-model-number/) shows where Windows keeps it.

Corsair also notes that looking inside the case rarely reveals the model, so the software routes above are the practical ones.

## What a browser can and can't tell you

You might have landed here hoping a website could just show it. It can't. No browser exposes the motherboard, the BIOS or the chipset to a web page.

What a browser can report is the stuff around it. The [spec checker](/check-my-pc-specs/) shows your operating system, CPU thread count, graphics, display and battery level on one page, with a copy button. The [Check my PC](/check-my-pc/) page scores the same information. Use either to fill in the other half of a forum question, then use msinfo32 for the motherboard line. If you're asking for help, paste the spec checker's copy-all text with your BaseBoard Product underneath it.

Browsers also can't read your exact CPU model. If you need that too, [what CPU do I have](/blog/what-cpu-do-i-have/) covers Windows, Mac and Linux.

## What to do with the model name

Once you have it, three things are worth doing.

- **Check for a BIOS update.** Corsair points out that a newer BIOS from the manufacturer's site may improve compatibility. Read the release notes first and follow the maker's update method exactly.
- **Check CPU support before buying a processor.** The board's support page lists which CPUs it accepts, and sometimes which BIOS version each one needs.
- **Check the memory list.** The same support page usually has a qualified-memory list and a maximum capacity. Our post on [RAM slots](/blog/how-to-check-free-ram-slots/) covers how many sockets you can actually use.

If you've done all that and msinfo32 still says nothing useful, copy the System Model, paste it into the manufacturer's support search and read the specs from there. For a prebuilt, that's the answer the manufacturer expects you to use anyway.

## FAQ

### How do I check my motherboard model in Windows 11?
Press Windows + R, type msinfo32 and press Enter. On System Summary, read BaseBoard Manufacturer and BaseBoard Product. You can also run a Get-CimInstance Win32_BaseBoard command in PowerShell for the same information as text.

### Why does msinfo32 show the wrong motherboard?
It usually isn't wrong. System Model names the whole PC, while BaseBoard Product is the board inside. On prebuilt computers the board name can be an internal manufacturer code, so search the System Model on the maker's support site instead.

### Does the wmic baseboard command still work?
Microsoft has removed WMIC from currently supported versions of Windows 11, so the command may report that it isn't recognized. Use Get-CimInstance Win32_BaseBoard in PowerShell instead. It reads the same data.

### Can I find my motherboard model without software?
Yes, through the BIOS or UEFI setup screen, which often shows the board model on its first page. You can also search the manufacturer's site using the service tag or serial number on the case. Looking inside the case is the slowest option.

### Can a website tell me my motherboard model?
No. Browsers don't expose the motherboard, chipset or BIOS to web pages. Use msinfo32, PowerShell or CPU-Z on the PC itself.

## Sources

- [Microsoft: WMIC removal from Windows](https://support.microsoft.com/en-us/topic/windows-management-instrumentation-command-line-wmic-removal-from-windows-e9e83c7f-4992-477f-ba1d-96f694b8665d)
- [Microsoft Learn: Win32_BaseBoard class](https://learn.microsoft.com/en-us/windows/win32/cimwin32prov/win32-baseboard)
- [Microsoft Learn: Win32_ComputerSystem class](https://learn.microsoft.com/en-us/windows/win32/cimwin32prov/win32-computersystem)
- [Microsoft Learn: Get-CimInstance](https://learn.microsoft.com/en-us/powershell/module/cimcmdlets/get-ciminstance)
- [Microsoft Q&A: finding motherboard model when BaseBoard fields are empty](https://learn.microsoft.com/en-us/answers/a/6042690)
- [Corsair: What motherboard is in your PC](https://www.corsair.com/ca/ru/explorer/diy-builder/how-tos/what-motherboard-is-in-your-pc/)
