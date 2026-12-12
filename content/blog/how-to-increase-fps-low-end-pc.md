---
title: "How to Increase FPS on a Low-End PC (Windows 11)"
description: "How to increase FPS on a low-end PC: find your real limit first, then fix in-game settings, render scale, background load, drivers and Windows 11 options."
publishDate: "2026-12-27"
publishAt: "2026-12-27T13:30:00.000Z"
order: 56
category: "Gaming"
tools: ["/check-my-pc-performance/", "/gpu-detector/", "/ram-checker/", "/refresh-rate-test/"]
keywords: ["how to increase fps on low end pc", "windows 11 game mode fps", "fix low fps windows 11", "best settings for low end pc", "optimize windows 11 for gaming"]
related: ["is-integrated-graphics-good-for-gaming", "cpu-gpu-bottleneck-explained", "how-to-check-thermal-throttling"]
---
The biggest gains on a low-end PC come from the game's own graphics menu, not from Windows. Turn down a few expensive settings, lower the render scale, close what's running in the background, and update your graphics driver. Windows 11 options like Game Mode come last, because Microsoft says their benefit depends on how much else is running.

Before you change anything, find out what's actually holding the game back. A tweak that helps a PC with a weak graphics chip does nothing for one that's overheating. Every figure and menu path below comes from Microsoft, Intel, NVIDIA, AMD or Valve. We haven't benchmarked any of these fixes, so there are no promised frame rates.

## Find the limit before you tweak

Run the game and watch the numbers for a few minutes. You have three free ways to do it.

1. **Steam's overlay.** Go to **Settings** > **In Game** in Steam to set up the in-game performance monitor. At its lowest detail level it shows a plain FPS counter, and Valve says it can show more detail about CPU and GPU performance.
2. **Xbox Game Bar.** Press **Win + G**. Microsoft says the Game Bar lets you monitor performance metrics without leaving the game.
3. **Task Manager.** Press **Ctrl + Shift + Esc**, open **Performance**, and look at CPU, Memory and GPU while the game runs in the background.

Then read what you see. Intel defines a bottleneck as a component that limits the others. If the GPU is busy and the CPU isn't, the graphics chip is the limit. If memory is nearly full, you're short on RAM.

Our own tools fill in the rest. The [GPU detector](/gpu-detector/) shows which graphics chip your browser reports, and the [RAM checker](/ram-checker/) shows your memory size, capped at 8 GB because browsers can't see more. Run the [PC performance test](/check-my-pc-performance/) now and write the score down. You'll repeat it after each change.

If the graphics chip is integrated, read our guide on [whether integrated graphics is good enough](/blog/is-integrated-graphics-good-for-gaming/) first. It explains why the memory setup matters so much.

## Fix 1: Lower the expensive settings

This is where most of the gain is, and it costs nothing. Start from the game's **Low** preset, then raise settings one at a time until the frame rate drops again.

Intel's [low frame rate guide](https://www.intel.com/content/www/us/en/gaming/resources/how-to-fix-your-low-frame-rate.html) says to "try turning down the big three first: shadows, reflections, and lighting." After those, it lists anti-aliasing, ambient occlusion, volumetric lighting and motion blur.

Which setting costs the most differs by game. NVIDIA's [GTA V performance guide](https://www.nvidia.com/en-us/geforce/news/grand-theft-auto-v-pc-graphics-and-performance-guide/) says Extended Distance Scaling has the largest impact in that game, and that Grass Quality reduces performance considerably even on powerful systems. That's why a one-size list of settings never fits. Check for a guide for your game, or change one slider at a time and watch the counter.

Stutter is a different problem from a low average. NVIDIA's VRAM explainer says that when a card runs out of video memory, some games purge memory and you feel a hitch, and others load new assets more slowly. If your frame rate looks fine but the game hitches, our guide on [8 GB of VRAM](/blog/is-8gb-vram-enough/) covers it.

## Fix 2: Lower the render scale, not the desktop resolution

Intel's [Fortnite guide](https://www.intel.com/content/www/us/en/gaming/resources/how-to-improve-fps-in-fortnite.html) suggests setting the game's resolution to your monitor's native one and lowering the 3D Resolution slider below 100%, which keeps HUD elements crisp. Intel's general low frame rate guide describes what happens below 100%: the game renders at a lower resolution and stretches the picture back out, which costs clarity and gains performance.

Don't lower Windows' own resolution to get the same effect. Microsoft says a monitor running below its native resolution won't look as sharp, and the picture may look small, centered, edged with black or stretched. Our guide on [native versus scaled resolution](/blog/what-is-my-screen-resolution/) explains why.

Upscaling does the same job more cleverly. AMD describes FSR as cross-platform and says it works across [AMD and select competitors' products](https://gpuopen.com/fidelityfx-super-resolution-3/). NVIDIA's DLSS needs a GeForce RTX card. On NVIDIA's DLSS page, every supported series is RTX, so a GTX card can't use it. Some publishers already count on upscaling. Monster Hunter Wilds' minimum is 1080p upscaled from 720p at 30 FPS on its lowest setting.

## Fix 3: Free up the PC itself

Intel's first step in that guide is to close background processes. In Task Manager's **Processes** tab, right-click anything you don't need and end it.

Microsoft's [performance tips](https://support.microsoft.com/en-us/help/4002019) add three more for Windows 11:

- **Startup apps.** Press **Ctrl + Shift + Esc**, open **Startup apps**, right-click the apps you don't need and choose **Disable**.
- **Background apps.** Go to **Settings** > **Apps** > **Installed apps**, open the **More options** menu for an app, choose **Advanced options**, and under **Background app permissions** set **Let this app run in the background** to **Never**.
- **Free disk space.** Go to **Settings** > **System** > **Storage** and open **Temporary files**.

Heat comes next. Intel's support article on gaming performance warns that performance may drop under thermal throttling. If your frame rate is fine for ten minutes and then sags, read our guide on [thermal throttling](/blog/how-to-check-thermal-throttling/), and run the [CPU stress test](/cpu-stress-test/) to see whether speed falls as the minutes pass.

## Fix 4: Update the drivers and the game

Intel's guide says updates to your GPU drivers can give your FPS a real boost, and that developers often release patches with major performance impacts. Update the driver from your GPU maker's software.

In Windows, go to **Settings** > **Windows Update** > **Advanced options** > **Optional updates** for driver updates. Install them, restart, and check the game's own updater too.

## Fix 5: The Windows 11 settings

These are quick, and the gains are small.

**Game Mode.** Microsoft says to check **Settings** > **Gaming** > **Game Mode**, and that it should be on by default. Microsoft's developer documentation explains the limit: Game Mode gives a game priority access to hardware, and the performance increase is directly related to the number and impact of other activities running on the device. A clean PC gains little.

**Power mode.** On a laptop that's plugged in, go to **Settings** > **System** > **Power & battery** > **Power mode** and choose **Best performance**. Microsoft warns that it drains the battery faster, so switch back when you unplug.

**Optimizations for windowed games.** Go to **Settings** > **System** > **Display** > **Graphics** and turn on **Optimizations for windowed games**. Microsoft says it helps DirectX 10 and 11 games running windowed or borderless, so it won't affect fullscreen play.

Microsoft's own tips page admits that older PCs with outdated hardware may not see significant improvements from these steps. That matches the order here.

One more check costs nothing. If a 144 Hz monitor is running at 60 Hz, you're capped before the PC matters, so open the [refresh rate test](/refresh-rate-test/) and compare it with what you paid for. Our guide on [monitors stuck at 60 Hz](/blog/monitor-stuck-at-60hz/) shows how to fix it.

## What to skip

Skip "FPS booster" apps and registry packs. None of the vendor guides above recommend them. Intel, NVIDIA and Microsoft all point to settings, drivers and background load instead.

## When it's the hardware

If every step helps a little and the game still struggles, the limit is the hardware. Memory that's constantly full needs more RAM. A game installed on a hard drive loads slowly. Intel's guide suggests a faster GPU and CPU once settings alone aren't enough. For a laptop with integrated graphics, Intel also lists dual-channel memory as a fix, and our guide on [checking dual-channel RAM](/blog/check-ram-dual-channel/) shows how to tell.

Run the performance test again after each change. If the score didn't move and the game still feels the same, put the setting back and try the next one.

## FAQ

### How do I increase FPS on a low-end PC?
Lower shadows, reflections and lighting in the game's settings first, then drop the render scale below 100%. After that, close background apps, update your graphics driver and check Windows 11's Game Mode and power mode. The in-game changes give the biggest gain.

### Does Game Mode increase FPS in Windows 11?
Sometimes, by a small amount. Microsoft says the benefit is directly related to how many other things are running. It's on by default, so check that it's still on under Settings > Gaming > Game Mode, but don't expect a big change on a clean PC.

### Is it better to lower resolution or settings?
Lower the in-game render scale rather than the Windows desktop resolution. Intel says rendering below 100% costs clarity but gains performance, and its Fortnite guide notes the HUD stays crisp. Microsoft says running a monitor below its native resolution makes text look less sharp.

### Why is my FPS low even on Low settings?
The cause may not be the graphics settings. Check Task Manager for full memory or a maxed-out processor, and watch for thermal throttling if the frame rate drops after several minutes. An integrated GPU with single-channel RAM is another common limit.

### Can a driver update increase FPS?
It can. Intel's guide says optimizations added through GPU drivers can give a real boost, and game patches can also change performance. Update from your GPU maker's software or from Optional updates in Windows Update.

## Sources

- [Tips to improve PC performance in Windows (Microsoft Support)](https://support.microsoft.com/en-us/help/4002019)
- [Optimizations for windowed games in Windows 11 (Microsoft Support)](https://support.microsoft.com/en-us/topic/3f006843-2c7e-4ed0-9a5e-f9389e535952)
- [Gaming on Windows 11 (Microsoft)](https://www.microsoft.com/windows/windows-11-pc-gaming)
- [Game Mode (Microsoft Learn)](https://learn.microsoft.com/en-us/previous-versions/windows/desktop/gamemode/game-mode-portal)
- [Change your screen resolution and layout in Windows (Microsoft Support)](https://support.microsoft.com/en-us/windows/hardware/display-graphics/change-your-screen-resolution-and-layout-in-windows)
- [How to Fix Your Low Frame Rate (Intel)](https://www.intel.com/content/www/us/en/gaming/resources/how-to-fix-your-low-frame-rate.html)
- [How to Improve FPS in Fortnite (Intel)](https://www.intel.com/content/www/us/en/gaming/resources/how-to-improve-fps-in-fortnite.html)
- [What is bottlenecking my PC? (Intel)](https://www.intel.com/content/www/us/en/gaming/resources/what-is-bottlenecking-my-pc.html)
- [Performance Issues Encountered While Gaming with Intel Graphics (Intel Support)](https://www.intel.com/content/www/us/en/support/articles/000036462/graphics.html)
- [Grand Theft Auto V PC Graphics & Performance Guide (NVIDIA)](https://www.nvidia.com/en-us/geforce/news/grand-theft-auto-v-pc-graphics-and-performance-guide/)
- [A Deeper Look At VRAM On GeForce RTX 40 Series Graphics Cards (NVIDIA)](https://www.nvidia.com/en-us/geforce/news/rtx-40-series-vram-video-memory-explained/)
- [NVIDIA DLSS](https://www.nvidia.com/en-us/geforce/technologies/dlss/)
- [AMD FidelityFX Super Resolution 3 (AMD GPUOpen)](https://gpuopen.com/fidelityfx-super-resolution-3/)
- [Steam Client Beta, June 17th (Steam News)](https://store.steampowered.com/news/group/4397053/view/545612548924243971)
- [Monster Hunter Wilds on Steam](https://store.steampowered.com/app/2246340/)
