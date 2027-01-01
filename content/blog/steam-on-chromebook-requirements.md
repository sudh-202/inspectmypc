---
title: "Can My Chromebook Run Steam? Requirements Explained"
description: "Can a Chromebook run Steam? Google's Steam beta was set to end January 1, 2026. See the requirements it listed, why articles disagree, and what to use now."
publishDate: "2026-12-23"
publishAt: "2026-12-23T13:30:00.000Z"
order: 44
category: "Gaming"
tools: ["/check-my-pc-specs/", "/ram-checker/", "/gpu-detector/"]
keywords: ["steam on chromebook requirements", "can chromebook run steam", "steam chromebook supported models", "chromebook gaming", "steam installer chromebook missing"]
related: ["how-to-check-specs-on-chromebook", "can-my-pc-run-this-game", "is-integrated-graphics-good-for-gaming"]
---
Not officially, and not any more. Google's Steam for Chromebook Beta was set to end on January 1, 2026, and [9to5Google reported](https://9to5google.com/2025/08/07/steam-chromebook-2026/) that games installed through it would stop being playable. If an older article tells you to search the Launcher for the Steam installer, it's describing a program that has finished.

The requirements are still worth knowing. Google's help page still lists them, and it still carries the title "Play Steam for Chromebook (Beta)" when we opened it on December 6, 2026. Articles also quote different numbers depending on which stage they were written in. We haven't tested a Chromebook ourselves, so we can't say whether the installer still shows up on any particular device.

## What Google's help page lists

[Google's help article](https://support.google.com/chromebook/answer/14220699) says Steam is available on select Chromebooks that have:

- At least an Intel i3 or Ryzen 3 CPU
- 8 GB of RAM or more
- 128 GB of storage or more

The page doesn't list a graphics requirement or a minimum ChromeOS version. Below those minimums sits a table of supported models, roughly 34 rows from Acer, Asus, Dell, Framework, HP and Lenovo, each with a code name. Examples include the Acer Chromebook 514 (code name volta), the Asus Chromebook CX34 Flip (mithrax) and the Lenovo ThinkPad C14 Gen 1 (primus). Google says the list "is subject to change".

Meeting the minimums wasn't enough on its own. Your exact model had to be on that list. Google's page says to press **Ctrl + Search + Esc** to find your device's code name, then search the Launcher for the **Steam installer**. If it didn't appear, the page says your device doesn't meet the beta requirements. The page also advises against installing Steam or Steam Link from the Play Store.

## Why older articles quote different requirements

Steam on Chromebook went through stages, and each article reflects the one it was written in.

| Stage | Date | Hardware stated | Source |
|---|---|---|---|
| Alpha | March 22, 2022 | 11th-gen Core i5 or i7, Intel Iris Xe graphics, 8 GB RAM (16 GB recommended), Dev channel | 9to5Google |
| Beta | Entered November 2022 | Intel i3 or Ryzen 3, 8 GB RAM, 128 GB storage, select models | Google help page |
| Ended | January 1, 2026 | None | 9to5Google |

The alpha was narrow. [9to5Google's launch report](https://9to5google.com/2022/03/22/steam-on-chrome-os-launch/) says only seven Chromebook models were supported, and that Google called it an "early, alpha-quality version" on the Dev channel, which Google warned was inherently less stable. Some of the listed models also came in configurations that didn't qualify, such as an i3 chip or 4 GB of RAM.

Sources don't agree on one number. Before the alpha shipped, [Chrome Unboxed](https://chromeunboxed.com/steam-for-chrome-os-gets-minimum-hardware-specs/) cited a Chromium commit that called for 11th-gen Intel and at least 7 GB of RAM. The launch report and Google's later page say 8 GB. If you see 7 GB somewhere, that's where it came from.

That's why a 2022 article saying "11th-gen Core i5 or i7 only" and a 2024 article saying "an i3 is fine" can both be right. They're describing different stages.

## What happened on January 1, 2026

9to5Google reported on August 7, 2025 that launching Steam from the ChromeOS Launcher showed a message: "The Steam for Chromebook Beta program will conclude on January 1st, 2026." It also reported that games already installed through the beta would no longer be playable and would be removed. Steam for Chromebook launched in alpha in March 2022, reached beta in November 2022 and never moved to the Stable channel.

[Chrome Unboxed](https://chromeunboxed.com/google-officially-ends-support-for-steam-on-chromebooks/) gave its own explanation: few Chromebooks had the graphics power for local gaming, so the user base stayed small. That's the author's view, not Google's statement.

One loose end. Google's help page hasn't changed to say the program is over, so the two sources disagree on the surface. The launcher notice is the more specific one, and it's what we'd trust. If you find the installer on a Chromebook today, treat it as unsupported.

## Check your Chromebook against the old requirements

This is useful if you're curious or buying a used model that came with Steam listed on the box.

1. Press **Ctrl + Search + Esc** and note the CPU model and memory. Our guide on [checking specs on a Chromebook](/blog/how-to-check-specs-on-chromebook/) covers storage and `chrome://system` too.
2. Open the [spec checker](/check-my-pc-specs/) for a quick summary page you can copy. A browser can't read your exact CPU model, so use it as a second opinion rather than the answer.
3. Use the [RAM checker](/ram-checker/), but know its limit. Chromium rounds the memory figure, and versions before 147 stop at 8 GB, so on those a 16 GB Chromebook shows 8. Newer versions report up to 32 GB.
4. Open the [GPU detector](/gpu-detector/) to see which graphics chip the browser reports. Google's page didn't set a graphics requirement, but it's useful to know what's in there.

Even a perfect match to the old minimums no longer gets you the official Steam client.

## What to use instead

**Cloud gaming.** Chrome Unboxed's author recommends NVIDIA's GeForce NOW as the better experience for most people on affordable Chromebooks. NVIDIA's [requirements page](https://www.nvidia.com/en-us/geforce-now/system-reqs/) lists Chrome 77 or later on Windows, macOS or Chromebook. It asks for 15 Mbps for 720p at up to 60 fps, 25 Mbps for 1080p at 60 fps, and under 80 ms of latency to a data center, with Ethernet or a 5 GHz router recommended. Some features need a paid tier, and prices change.

**Android games.** 9to5Google notes that Android games from the Play Store stay available for local play, since Chromebooks support Android apps by default. Whether a particular game works well on your model is something to try, not something we can promise.

A practical note before you commit to streaming: test your connection at the time of day you'd actually play, over the Wi-Fi you'd actually use. A speed that clears NVIDIA's numbers at noon can wobble in the evening, and the latency figure matters as much as the download speed. Keep a wired adapter in mind if your Chromebook has a USB port and your router is nearby.

If you want to play your Steam library, a Chromebook is now a screen for streaming, not a place to install it. If you want local PC gaming, you're looking at a Windows PC. Our guide on [can my PC run this game](/blog/can-my-pc-run-this-game/) covers how to check one.

## FAQ

### Can a Chromebook run Steam?
Not officially. Google's Steam for Chromebook Beta was set to end on January 1, 2026, and games installed through it were reported to stop being playable. Google's help page still lists the old requirements.

### What were the Steam on Chromebook requirements?
Google's page lists select Chromebooks with at least an Intel i3 or Ryzen 3 CPU, 8 GB of RAM and 128 GB of storage. The alpha in 2022 was stricter, asking for an 11th-gen Core i5 or i7 with Iris Xe graphics.

### Why is the Steam installer missing on my Chromebook?
Google's page says the installer doesn't appear if your device doesn't meet the beta requirements or isn't on the supported list. Since the beta was scheduled to end January 1, 2026, it may be missing even on a listed model.

### Which Chromebooks supported Steam?
Google's table listed about 34 models from Acer, Asus, Dell, Framework, HP and Lenovo. It said the list was subject to change. Press Ctrl + Search + Esc to find your device's code name and compare.

### Can I play Steam games on a Chromebook now?
Through cloud streaming, yes. NVIDIA's GeForce NOW lists Chrome 77 or later on Chromebook and asks for 25 Mbps for 1080p at 60 fps. Android games from the Play Store also work locally.

## Sources

- [Play Steam for Chromebook (Beta) (Chromebook Help, Google)](https://support.google.com/chromebook/answer/14220699)
- [Steam for Chromebook ending, report by Abner Li (9to5Google, August 7, 2025)](https://9to5google.com/2025/08/07/steam-chromebook-2026/)
- [Steam on Chrome OS launch (9to5Google, March 22, 2022)](https://9to5google.com/2022/03/22/steam-on-chrome-os-launch/)
- [Google officially ends support for Steam on Chromebooks (Chrome Unboxed)](https://chromeunboxed.com/google-officially-ends-support-for-steam-on-chromebooks/)
- [Steam for Chrome OS gets minimum hardware specs (Chrome Unboxed, February 21, 2022)](https://chromeunboxed.com/steam-for-chrome-os-gets-minimum-hardware-specs/)
- [GeForce NOW system requirements (NVIDIA)](https://www.nvidia.com/en-us/geforce-now/system-reqs/)
