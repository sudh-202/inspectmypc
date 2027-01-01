---
title: "Can My PC Run This Game? How to Compare System Requirements"
description: "How to check if your PC can run a game: get your specs without installing anything, compare them line by line, and read minimum vs recommended correctly."
publishDate: "2026-12-08"
order: 4
category: "Gaming"
tools: ["/can-my-gpu-run/", "/check-my-pc-specs/", "/gpu-detector/", "/ram-checker/"]
keywords: ["how to check if my pc can run a game", "can my pc run this game", "can my laptop run this game", "minimum vs recommended requirements", "can i run it", "how to compare pc specs to game requirements"]
related: ["is-my-pc-good-for-gaming", "how-much-vram-do-i-have", "how-much-ram-for-gaming", "steam-winter-sale-2026-games-your-pc-can-run"]
---
To check if your PC can run a game, find four lines in the game's system requirements (Graphics, Memory, Processor and Storage), get the same four facts about your PC, and compare them in that order. The graphics card is the line that says no most often, so start there.

You don't need to download a scanner to do it. A browser tab and two tools already built into Windows cover everything, and reading the list yourself catches the fine print that automated checkers miss.

## Find the requirements, then your own specs

On Steam, scroll to the bottom of the game's store page and look for **System Requirements**. On the Epic Games Store, they're part of the game's description.

Use the store or publisher page, not a number you remember from launch week. Requirements move. Rockstar's Steam listing for GTA V says so outright: "Over time downloadable content and programming changes will change the system requirements for this game."

Now for your side of the comparison. The quickest route is a browser. Open the [spec checker](/check-my-pc-specs/) in Chrome or Edge for your graphics card, CPU thread count and screen resolution, or the [GPU detector](/gpu-detector/) if the graphics card is all you need.

A browser has blind spots, and you should know them. It can't read your CPU model, and Chromium browsers round the RAM figure, and older versions stop at 8 GB. The [RAM checker](/ram-checker/) shows exactly what your browser reports, so read "8 GB or more" there as a minimum.

For the exact numbers, use the tool game publishers send their own customers to. [Rockstar's support page](https://support.rockstargames.com/articles/4DDn008vZaqNq7z08ddKFf/how-can-i-check-my-pc-is-compatible-with-a-rockstar-game) walks through the DirectX Diagnostic Tool, which is built into Windows:

1. Click **Start**, type `dxdiag` and press Enter.
2. If Windows asks about checking for WHQL signatures, choose **Yes**.
3. On the **System** tab, read **Operating System**, **Processor** and **Memory**.
4. On the **Display** tab, read **Name**. That's your graphics card.

For video memory, open Task Manager with **Ctrl + Shift + Esc**, go to **Performance**, click your **GPU** and read **Dedicated GPU memory**.

Epic's help page uses a different built-in tool to reach the same facts: click **Start**, type **System Information**, and read **System Summary** for the OS, processor and memory. Then expand **Components** and click **Display** for the graphics card.

Older guides point you to a detection app that scans your hardware and stores the result in a browser cookie. It works, but nothing it finds is hidden from the two tools above.

## Compare in this order, graphics card first

**Graphics.** Compare by model name. Lists usually name one card from each maker at about the same level. Cyberpunk 2077's recommended line reads "GeForce RTX 2060 SUPER or Radeon RX 5700 XT or Arc A770", which tells you the publisher treats those three as peers.

If your card isn't one of the names, look both up in the [GPU database](/gpu/) and compare their published specs side by side. For 27 popular Steam games we've already done the matching: pick the game on [Can my GPU run it](/can-my-gpu-run/) and it checks the card your browser reports against the minimum and recommended lines.

**Memory.** This one is simple. Your installed RAM, from dxdiag or Task Manager, needs to be at least the number listed.

**Processor.** Compare the full model name, not the family. Cyberpunk 2077's minimum is a Core i7-6700 and its recommended is a Core i7-12700. Both are "an i7", and they're six generations apart.

**Storage.** Check the free space, then check the notes for the letters SSD.

## Minimum vs recommended: what each one promises

There's no standard. Each publisher decides what "minimum" and "recommended" mean, and the better ones tell you in the **Additional Notes** line. These are the targets five current games state on Steam:

| Game | Minimum is tested for | Recommended is tested for |
|---|---|---|
| Hogwarts Legacy | 720p, 30 fps, Low | 1080p, 60 fps, High |
| Stalker 2 | 1080p, 30 fps, Low | 1440p, 60 fps, High |
| Monster Hunter Wilds | 1080p upscaled from 720p, 30 fps, Lowest | 1080p, 60 fps with frame generation, Medium |
| Doom: The Dark Ages | 1080p, 60 fps, Low | 1440p, 60 fps, High |
| Resident Evil 4 | 1080p, 45 fps | 1080p, 60 fps |

Look at how far apart those are. Meeting Hogwarts Legacy's minimum gets you 720p at 30 fps. Meeting Doom's minimum gets you 1080p at 60.

When a game gives no target, [Epic's guidance](https://www.epicgames.com/help/technical-support-c-36624475/pc-troubleshooting-c-31754564/how-to-verify-your-pc-meets-system-requirements-a23088312) is a fair default: if you only just meet the minimum, the game will run, "but probably not at the highest settings".

## The laptop and VRAM fine print

Requirement lists name desktop graphics cards unless they say otherwise, and a laptop chip with the same name is a different part. NVIDIA's own comparison pages show the gap in memory alone:

- RTX 4070: 12 GB on desktop, 8 GB in laptops
- RTX 4090: 24 GB on desktop, 16 GB in laptops
- RTX 5090: 32 GB on desktop, 24 GB in laptops

Laptop chips also run inside a power range that the laptop maker chooses. NVIDIA's [laptop comparison page](https://www.nvidia.com/en-us/geforce/laptops/compare/) lists 35 to 115 W for the RTX 4070 Laptop GPU. If your laptop's card matches the required name exactly, treat that as a near miss, not a pass.

Video memory hides in the model name too. Elden Ring's minimum is a "GTX 1060 3 GB" and Cyberpunk 2077's is a "GTX 1060 6GB". Same name on the box, and only one of those cards clears both lists.

Some games state VRAM on its own line. Path of Exile 2 says "A GPU with at least 3GB of VRAM is required", and Borderlands 4 says it "Requires 8 GB VRAM for graphics". If you're not sure what you have, here's [how to check your VRAM](/blog/how-much-vram-do-i-have/).

Integrated graphics need extra care. They borrow from system RAM instead of having their own memory, and GTA V's listing warns that "mobile chipsets, integrated, and AGP graphics cards may be incompatible".

One more laptop trap: browsers on dual-GPU laptops usually run on the integrated chip, so a web-based check may judge the wrong GPU. In Windows 11, go to **Settings** > **System** > **Display** > **Graphics**, set your browser to **High performance**, restart it and check again.

## The lines people skip

The top four lines get all the attention. These are the ones that catch people after they've paid:

- **SSD required.** It's in the minimum spec for Baldur's Gate 3, Cyberpunk 2077, Starfield and Stalker 2. Doom: The Dark Ages goes further and asks for NVMe storage.
- **Security features.** Battlefield 6 lists "TPM 2.0 Enabled" and "UEFI SECURE BOOT Enabled" under its minimum requirements.
- **Windows version.** Rust's minimum OS on Steam is now 64-bit Windows 11.
- **Ray tracing hardware.** Indiana Jones and the Great Circle states "GPU Hardware Ray Tracing Required". A fast older card without it doesn't qualify.
- **CPU cores.** Borderlands 4 notes "Requires 8 CPU Cores".
- **RAM layout.** Stalker 2 asks for "16 GB Dual Channel RAM", meaning two matched sticks, not one.
- **Upscaling assumed.** Black Myth: Wukong's specs "were tested with DLSS/FSR/XeSS enabled", so the listed cards are leaning on upscaling instead of rendering at native resolution.

## If you're close to the line

When your PC sits between minimum and recommended, the only real test is the game itself, and Steam gives you a way to run that test cheaply. Its [refund policy](https://store.steampowered.com/steam_refunds/) covers requests made within two weeks of purchase with less than two hours of playtime.

So buy it, drop to a low preset, turn on upscaling, and play the first hour with a frame counter showing. If it stutters badly in the opening area, it rarely gets better in the busier parts later, and you can ask for your money back.

If you're below minimum on RAM alone, that's usually the simplest thing to fix on a desktop. Below minimum on the graphics card is a bigger decision, and [is my PC good for gaming?](/blog/is-my-pc-good-for-gaming/) will help you see which tier you're really in before you spend anything.

## FAQ

### Can my laptop run this game?
Compare the same four lines, but remember that requirement lists name desktop graphics cards. A laptop chip with the same name usually has less memory and a lower power limit, so aim to beat the listed card instead of matching it. Also make sure you're checking the dedicated GPU and not the integrated one.

### What is the difference between minimum and recommended requirements?
Minimum is the least hardware the publisher says will run the game, typically at low settings and often at 30 fps. Recommended is the hardware for the experience the publisher intends, commonly 60 fps at high settings. The exact targets differ by game, so read the Additional Notes line when it's there.

### Do I need to download a tool to check if I can run a game?
No. The DirectX Diagnostic Tool and System Information are built into Windows and show your processor, memory and graphics card. A browser-based check can read your graphics card too, although it can't see your CPU model or your exact RAM.

### What if my graphics card isn't listed in the requirements?
Find a listed card from the same maker and compare model numbers and generation, or look up both cards' published specs. Requirement lists normally name one NVIDIA, one AMD and sometimes one Intel card at a similar level, which gives you three reference points.

### Will a game run if my PC is below the minimum requirements?
Sometimes it will start, but the publisher hasn't tested that setup and performance is usually poor. Some requirements are hard blocks, such as ray tracing hardware or a specific Windows version. If you want to try, buy on a store with a refund window and test within it.

## Sources

- [Rockstar Games Support: How can I check my PC is compatible with a Rockstar game?](https://support.rockstargames.com/articles/4DDn008vZaqNq7z08ddKFf/how-can-i-check-my-pc-is-compatible-with-a-rockstar-game)
- [Epic Games Help: How to verify your PC meets system requirements](https://www.epicgames.com/help/technical-support-c-36624475/pc-troubleshooting-c-31754564/how-to-verify-your-pc-meets-system-requirements-a23088312)
- [Microsoft Support: Open and run DxDiag.exe](https://support.microsoft.com/en-us/windows/open-and-run-dxdiag-exe-dad7792c-2ad5-f6cd-5a37-bf92228dfd85)
- [How-To Geek: How to determine if your computer meets the minimum specifications for a PC game](https://www.howtogeek.com/168915/how-to-determine-if-your-computer-meets-the-minimum-specifications-for-a-pc-game)
- [NVIDIA: Compare GeForce RTX laptops](https://www.nvidia.com/en-us/geforce/laptops/compare/)
- [NVIDIA: Compare GeForce graphics cards](https://www.nvidia.com/en-us/geforce/graphics-cards/compare/)
- [S.T.A.L.K.E.R. 2: Heart of Chornobyl system requirements on Steam](https://store.steampowered.com/app/1643320/STALKER_2_Heart_of_Chornobyl/)
- [DOOM: The Dark Ages system requirements on Steam](https://store.steampowered.com/app/3017860/DOOM_The_Dark_Ages/)
- [Steam Refunds](https://store.steampowered.com/steam_refunds/)
