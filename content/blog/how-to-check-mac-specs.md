---
title: "How to Check Your Mac Specs: Chip, RAM, GPU and Model Year"
description: "How to check Mac specs in About This Mac, System Settings and System Report: find your chip, memory, graphics and model year on Apple silicon or Intel."
publishDate: "2026-12-08"
order: 3
category: "How-to"
tools: ["/check-my-pc-specs/", "/gpu-detector/", "/screen-resolution/", "/ram-checker/"]
keywords: ["how to check mac specs", "about this mac", "how to find mac model year", "how much ram does my mac have", "what graphics card does my mac have"]
related: ["how-to-check-pc-specs", "what-ram-do-i-have", "how-much-vram-do-i-have"]
---
Click the Apple menu in the top-left corner of the screen and choose **About This Mac**. That one window shows your Mac's model, its chip or processor, how much memory it has and which version of macOS it's running.

Where you go for more detail depends on how old your macOS is. Apple rearranged these screens in macOS Ventura, so the steps for a recent Mac and a ten-year-old one look different. Both are covered below, along with the one difference that matters most when you read the results: whether your Mac has Apple silicon or an Intel processor.

## About This Mac on macOS Ventura and later

1. Choose **Apple menu** > **About This Mac**.
2. Read the summary: model name, chip, memory, serial number and macOS version.
3. Click **More Info** for the fuller version.

You can also go straight to the detailed page: choose **Apple menu** > **System Settings**, click **General** in the sidebar, then click **About**.

Apple's user guide lists what the About page contains. The rows you'll use most are **Chip** (or **Processor** on an Intel Mac), **Memory**, **Serial number** and **macOS**. Below those are three buttons worth knowing:

- **Display Settings** opens the resolution and scaling options for your screens.
- **Storage Settings** shows how full your drive is and what's using it.
- **System Report** opens the full hardware list, covered further down.

Treat the serial number like an account number. It's fine to give it to Apple, and it's best cropped out of screenshots you post publicly.

## About This Mac on macOS Monterey and earlier

Older versions of macOS use a standalone About This Mac window instead of System Settings.

1. Choose **Apple menu** > **About This Mac**.
2. The first screen shows the model, processor, memory and graphics.
3. Use the tabs along the top for more. **Storage** shows how much disk space is left. On Macs with upgradable RAM, a **Memory** tab shows the installed RAM and whether you can add more.
4. Click **System Report** for the full hardware list.

On an Intel Mac this window has a **Graphics** line. Apple's support page on the subject says "the graphics cards currently in use appear next to Graphics", which matters on older 15-inch MacBook Pros that carry two graphics processors and switch between them.

## System Report and Terminal: the full detail

System Report is where you find things the summary leaves out, such as the model identifier, the number of cores, the memory type and the specifications of each connected display.

There are two ways to open it on current macOS:

- **System Settings** > **General** > **About**, then **System Report**.
- Hold the **Option** key and choose **Apple menu** > **System Information**.

Three sections in the sidebar answer most questions:

- **Hardware** (the top-level overview) lists **Model Name**, **Model Identifier**, **Chip**, **Total Number of Cores** and **Memory**.
- **Graphics/Displays** lists the graphics chip and, for each screen, its **Resolution**.
- **Memory** shows the amount and the type, such as LPDDR5.

If you'd like the same information as text you can paste, open **Terminal** and run:

```
system_profiler SPHardwareDataType
```

For graphics and displays:

```
system_profiler SPDisplaysDataType
```

Both commands were checked on macOS 27 for this guide, and the field names above are what they print. The hardware output includes your serial number and hardware UUID, so delete those lines before posting it on a forum.

## Apple silicon vs Intel: how to read the results

The first thing to check is whether About This Mac says **Chip** or **Processor**. [Apple's own guidance](https://support.apple.com/en-us/116943) is that a Mac with Apple silicon shows "an item labeled Chip", and an Intel-based Mac shows "an item labeled Processor". That one word changes how you read everything else.

| | Apple silicon Mac | Intel Mac |
|---|---|---|
| Label in About This Mac | Chip, such as Apple M1 | Processor, with an Intel name |
| Graphics | Built into the chip, no separate Graphics line | Graphics line names the GPU or GPUs |
| Memory | One shared pool for the whole chip | Separate system RAM |
| Upgrading memory | Not possible after purchase | Possible on some older models |

**Memory on Apple silicon** is what Apple calls unified memory. When it [announced the M1](https://www.apple.com/newsroom/2020/11/apple-unleashes-m1/), Apple described it as bringing memory "into a single pool" so that every part of the chip can "access the same data without copying it between multiple pools of memory".

In practice, the Memory figure you see is all the memory there is. The processor and the graphics share it, and there's no separate video memory number to look for.

If you came here asking what graphics card your Mac has, on Apple silicon the answer is the chip itself. System Report lists it under **Graphics/Displays** with its own core count.

**Upgrades** are the other big difference. Apple's [Mac mini memory page](https://support.apple.com/en-us/102328) states that on Apple silicon models "memory is integrated into the Apple M-series chip package". You choose the amount when you buy and that's it.

Intel Macs vary by model. The same Apple page says the 2018 Mac mini "does not have user-installable RAM" and needs a service visit, while much older models had slots you could reach yourself. Look up your exact model before buying memory for any Intel Mac.

To see whether the memory you have is enough, open **Activity Monitor**, click the **Memory** tab and watch the **Memory Pressure** graph at the bottom while you work. Apple describes it as showing how efficiently memory is serving your needs, and it's a better guide than the raw total.

## How to find your Mac's model year

About This Mac shows the model name, and Apple's naming usually includes the year, as in "MacBook Air (M1, 2020)". For most purposes that's enough.

When you need to be exact, for a trade-in, a parts order or a macOS compatibility list, [Apple's model lookup page](https://support.apple.com/en-ug/102767) gives several routes:

1. Hold **Option** and choose **Apple menu** > **System Information**, then select **Hardware**. Note the **Model Identifier** and **Model Number**, and match them against Apple's "Identify your Mac" articles.
2. Enter the serial number at Apple's Check Coverage site, which returns the model name.
3. If the Mac won't start, look on the underside. The serial number is printed near the regulatory markings.

One caution from Apple about that printed number: if the logic board was replaced during a repair, the number on the case may no longer be the active one. Trust About This Mac over the label when they disagree.

## What a browser can see on a Mac

Sometimes you want specs without touching system menus, for example when you're helping a relative over a video call. Open the [spec checker](/check-my-pc-specs/) and you get the macOS version, CPU thread count, graphics, display and battery level on one page, with a button to copy it all.

A browser sees less on a Mac than you might expect, and Safari sees the least:

- Safari reports the graphics chip only as "Apple GPU" and doesn't report memory at all.
- Chrome usually names the actual chip in the [GPU detector](/gpu-detector/), but rounds and caps the memory figure: at 32 GB from version 147, at 8 GB before that. The [RAM checker](/ram-checker/) shows that rounded figure.
- No browser can read the chip model, the model year or the serial number.

Where the browser is useful is the display. A Retina screen has two resolutions, the physical pixel count and the smaller "looks like" size that macOS uses to draw the interface.

System Report lists the pixel resolution of each screen. Our [screen resolution tool](/screen-resolution/) shows both figures and the pixel ratio between them, which is quicker when someone asks what resolution you're running.

Before you sell a Mac or ask for help online, copy three things from About This Mac: the model name with its year, the Chip line and the Memory line. Those three facts answer nearly every question a buyer or a support forum will ask. If you also look after Windows machines, [how to check your PC specs](/blog/how-to-check-pc-specs/) covers those.

## FAQ

### How do I find out what year my Mac is?
Choose Apple menu > About This Mac. The model name usually includes the year, for example MacBook Air (M1, 2020). For an exact match, open System Information, note the Model Identifier and look it up in Apple's Identify your Mac articles.

### How much RAM does my Mac have?
Choose Apple menu > About This Mac and read the Memory line. On Apple silicon Macs this is unified memory shared by the processor and graphics. Websites can't show the real figure because Safari doesn't report memory and Chrome rounds and caps it.

### What graphics card does my Mac have?
On an Apple silicon Mac the graphics processor is part of the chip, so the answer is the chip name shown in About This Mac. On an Intel Mac, About This Mac has a Graphics line that names the GPU. System Report lists more detail under Graphics/Displays.

### Can I upgrade the RAM in my Mac?
Not on any Mac with Apple silicon, because the memory is built into the chip package. Some older Intel Macs have memory slots, and others need an Apple service visit. Check Apple's memory page for your exact model before buying anything.

### Where is System Report on a Mac?
On macOS Ventura and later, go to System Settings > General > About and click System Report. On any version you can hold the Option key and choose Apple menu > System Information. On older macOS there's a System Report button in the About This Mac window.

## Sources

- [Apple Support: Find your Mac model name and serial number](https://support.apple.com/en-ug/102767)
- [Apple Support: Find out which graphics processor is in use on your MacBook Pro](https://support.apple.com/en-us/HT202053)
- [Apple Support: Mac computers with Apple silicon](https://support.apple.com/en-us/116943)
- [Apple Mac User Guide: Get system information about your Mac](https://support.apple.com/guide/mac-help/get-system-information-about-your-mac-syspr35536/mac)
- [Apple Mac User Guide: View About settings](https://support.apple.com/guide/mac-help/view-about-settings-mchlea7173f3/mac)
- [Apple Mac User Guide: What's in the Apple menu](https://support.apple.com/guide/mac-help/mchlp1130/mac)
- [Apple Support: Upgrade or install memory in your Mac mini](https://support.apple.com/en-us/102328)
- [Apple Newsroom: Apple unleashes M1](https://www.apple.com/newsroom/2020/11/apple-unleashes-m1/)
- [Apple Activity Monitor User Guide: View memory usage](https://support.apple.com/guide/activity-monitor/view-memory-usage-actmntr1004/mac)
- [Macworld: How to check the specs of your Mac](https://www.macworld.com/article/671418/how-to-check-the-specs-of-your-mac-find-out-processor-and-ram.html)
