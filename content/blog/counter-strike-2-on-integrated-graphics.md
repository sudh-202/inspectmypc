---
title: "Can Counter-Strike 2 Run on Integrated Graphics?"
description: "Counter-Strike 2 starts on most integrated graphics, but speed varies fourfold. Steam's minimum, published frame rates by chip, and what to change."
publishDate: "2027-01-10"
publishAt: "2027-01-10T05:30:00.000Z"
order: 94
category: "Gaming"
tools: ["/gpu-detector/", "/ram-checker/", "/refresh-rate-test/", "/fps-calculator/"]
keywords: ["counter strike 2 integrated graphics", "cs2 intel uhd graphics", "cs2 iris xe fps", "cs2 radeon 780m", "cs2 without graphics card"]
related: ["is-integrated-graphics-good-for-gaming", "check-ram-dual-channel", "how-to-increase-fps-low-end-pc"]
---
Yes, Counter-Strike 2 runs on integrated graphics, and on a strong chip such as the Radeon 780M it runs well at 1080p on Low. On older Intel UHD graphics it starts, but published tests put it near 30 frames per second, which is hard to play competitively.

The Steam page won't tell you which case is yours, because its graphics line fits both.

## What Steam asks for

The [Steam page](https://store.steampowered.com/app/730/) lists only a minimum:

- **Processor:** four hardware threads, Intel Core i5-750 or better
- **Memory:** 8 GB
- **Graphics:** a card with 1 GB or more, DirectX 11 and Shader Model 5.0
- **Storage:** 85 GB
- **Windows:** 10

There is no recommended list, no resolution and no frame rate. "DirectX 11" is a question of whether the game opens at all. It says nothing about speed.

## Does your chip pass the DirectX line?

[Intel's own table](https://www.intel.com/content/www/us/en/support/articles/000005524/graphics.html) settles this for Intel graphics.

| Intel graphics | DirectX in hardware | CS2 minimum |
|---|---|---|
| HD 2000 and HD 3000 | 10.1 | Fails |
| HD 2500 and HD 4000 | 11 | Passes on paper |
| HD 4200 to HD 5000 | 11.1 | Passes on paper |
| HD 5500 and newer, UHD, Iris Xe, Arc | 12 | Passes |

HD 2000 and 3000 are the graphics in Intel's second Core generation, so a laptop from 2011 with one of those can't be rescued with settings.

Every AMD Ryzen processor with built-in graphics uses Radeon Vega or something newer, and passes.

## What published tests found

We haven't benchmarked these chips. Notebookcheck has, over several years and many laptops. These are the median results in [its Counter-Strike 2 database](https://www.notebookcheck.net/Counter-Strike-2-in-review-laptop-and-desktop-benchmarks.767018.0.html), at 1920 x 1080.

| Integrated graphics | Low | Medium | High |
|---|---|---|---|
| Radeon 780M | 118.6 fps | 81.8 fps | 48.2 fps |
| Radeon Vega 8 (Ryzen 4000 and 5000) | 62.8 fps | 43.4 fps | 21.9 fps |
| Intel UHD 770 (desktop) | 51.7 fps | 34 fps | 17.6 fps |
| Intel Iris Xe, 80 units | 31.1 fps | 23.7 fps | 14.8 fps |
| Intel UHD 630 | 27.3 fps | 19.3 fps | 8.6 fps |

Treat these as a ranking first and as numbers second. The PCs behind each row differ in processor, memory and power limit, and the game has been updated since the first tests in November 2023.

One result looks odd: the desktop UHD 770 beats the bigger Iris Xe. The table doesn't say why. A likely reason is that a desktop chip has more power and a faster processor beside it, while a thin laptop with one memory stick can hold Iris Xe back. That is our reading, not Notebookcheck's.

### Put your chip in a group

- **Radeon 780M:** playable at 1080p. Stay on Low if you have a 120 Hz screen, and Medium is fine at 60 Hz.
- **Radeon Vega 8 and UHD 770:** around 50 to 60 fps on Low. Lower the resolution to get clear of 60.
- **Iris Xe and UHD 630:** about 30 fps at 1080p Low. You need a lower resolution, and smoke grenades and full servers will still hurt.
- **HD 4000 to HD 5000:** we found no published figures good enough to quote. They are far older than the slowest chip above, so expect less.

Not sure what you have? The [GPU detector](/gpu-detector/) shows the name. If it says only "AMD Radeon Graphics", look up your processor model, because AMD uses that name for several different chips.

## What to change, in order of effect

**1. Resolution.** Integrated graphics are short of memory speed, so fewer pixels help directly. Going from 1920 x 1080 to 1280 x 720 cuts the pixels by 56%. The [FPS calculator](/fps-calculator/) can turn a frame rate you measured into a likely range at another resolution.

**2. The second memory stick.** Built-in graphics have no memory of their own and borrow yours. With one stick, the path to that memory is half as wide. Check it with our [dual-channel guide](/blog/check-ram-dual-channel/) before you buy anything. It is the cheapest real upgrade here.

**3. Total memory.** Steam's 8 GB has to cover Windows, the game and the graphics at once. A PC with exactly 8 GB and no graphics card is at the limit before you open a browser.

**4. Shadows and effects.** Turn these down before textures. Then use the game's upscaling setting (FSR) only if you still need speed, since it makes distant players blurrier.

**5. Power.** Plug the laptop in. Then open **Settings > System > Power & battery** and set **Power mode** to **Best performance**. [Microsoft warns](https://support.microsoft.com/en-us/windows/experience/performance-optimization/tips-to-improve-pc-performance-in-windows) that this makes a laptop warmer and drains the battery faster.

Change one thing at a time and play the same map after each. Otherwise you won't know which change helped.

## Check that the screen isn't the limit

A 60 Hz laptop screen can't show 118 fps. More frames can still make the mouse feel quicker, but you won't see each one. The [refresh rate test](/refresh-rate-test/) tells you what your screen does now.

## When a graphics card makes sense

On a desktop with UHD 630 or older, even a small card changes the game completely. On most laptops you can't add one, so the honest options are a lower resolution or a different laptop. If you're shopping, look for the exact graphics name, not the word "integrated". The table shows a gap of more than four times between two chips that both fit that word.

Thinking about a Mac? Steam's store no longer marks Counter-Strike 2 as available for macOS. Windows and Linux only.

## Sources

- [Counter-Strike 2 on Steam](https://store.steampowered.com/app/730/), requirements read on 27 December 2026
- [Counter-Strike 2 benchmarks (Notebookcheck)](https://www.notebookcheck.net/Counter-Strike-2-in-review-laptop-and-desktop-benchmarks.767018.0.html)
- [Supported APIs for Intel Graphics (Intel)](https://www.intel.com/content/www/us/en/support/articles/000005524/graphics.html)
