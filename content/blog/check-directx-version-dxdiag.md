---
title: "How to Check Your DirectX Version (dxdiag Explained)"
description: "How to check your DirectX version with dxdiag: open it, read the System and Display tabs, tell DirectX 12 from feature level 12_1, and save a report to share."
publishDate: "2026-12-24"
publishAt: "2026-12-24T13:30:00.000Z"
order: 47
category: "How-to"
tools: ["/gpu-detector/", "/webgpu-check/", "/check-my-pc-specs/"]
keywords: ["how to check directx version", "dxdiag", "does my gpu support directx 12", "directx 12 ultimate check", "feature level 12_1"]
related: ["how-to-check-gpu-windows-11", "check-webgpu-support", "can-my-pc-run-this-game"]
---
Press **Windows + R**, type `dxdiag`, press Enter, and look at the **System** tab. The **DirectX Version** line under System Information is your answer. On Windows 11 it will say DirectX 12.

That answer is less useful than it sounds. Microsoft says that on Windows 10 and 11 you already have the latest version of DirectX, so almost everyone sees the same line. What actually decides whether a game runs is your graphics card's feature level, and that lives on a different tab. Both are covered below, along with how to save a report you can send to someone.

## Open dxdiag and read the System tab

1. Press **Windows + R**, type `dxdiag` and press **Enter**. You can also type dxdiag in the search box on the taskbar and pick it from the results.
2. If a window asks whether to check that your drivers are digitally signed, click **Yes**. [Microsoft recommends it](https://support.microsoft.com/en-au/help/4028644/windows-open-and-run-dxdiagexe) because it helps confirm the drivers come from a verified publisher.
3. Stay on the **System** tab. **DirectX Version** appears under **System Information**.

Wikipedia's page on the tool adds that the System tab also shows the computer's name, the operating system version and the BIOS details. Remember that if you share it.

Microsoft's own wording is that if you have Windows 10 or 11, you already have the latest DirectX installed, and on older Windows versions you update through Windows Update. So there's no separate download to chase. If a game complains about DirectX, start with your graphics driver and your card's feature level.

## Version versus feature level

These two things get confused constantly, and the difference is why this guide exists.

The **DirectX version** is the software that ships with Windows. The **feature level** describes what your graphics card can actually do. Microsoft's [feature level documentation](https://learn.microsoft.com/en-us/windows/win32/direct3d12/hardware-feature-levels) defines a feature level as a well-defined set of GPU functionality, and lists a few properties worth knowing:

- All Direct3D 12 drivers are feature level 11_0 or better.
- A feature level always includes everything in the lower levels.
- A feature level doesn't imply performance, only functionality.

So a very old card can run on Windows 11, which says DirectX 12, while only supporting an older feature level. Microsoft's Windows 11 requirement for graphics is a card that's compatible with DirectX 12 or later with a WDDM 2.0 driver.

Microsoft also separates three numbering systems. Direct3D versions use a period (Direct3D 12.0). Shader models use a period (shader model 5.1). Feature levels use an underscore (12_0). The name "12_1" is a feature level, not a version.

| Feature level | What it targets (Microsoft) |
|---|---|
| 11_0 | The functionality of Direct3D 11 |
| 11_1 | Direct3D 11.1, and a driver at least at WDDM 1.2 |
| 12_0 | Direct3D 12.0 |
| 12_1 | Direct3D 12.1 |
| 12_2 | Direct3D 12.2, with shader model 6.5 |

Feature level 12_2 is the newest. [Microsoft's spec for it](https://microsoft.github.io/DirectX-Specs/d3d/D3D12_FeatureLevel12_2.html) requires a WDDM 2.0 driver, shader model 6.5, ray tracing tier 1.1, variable rate shading tier 2, mesh shaders and sampler feedback. Those last four features are the ones Microsoft bundles as [DirectX 12 Ultimate](https://devblogs.microsoft.com/directx/announcing-directx-12-ultimate/), announced on March 19, 2020. So a "does my GPU support DirectX 12 Ultimate" check is really a check for 12_2.

## Read the Display tab

1. In dxdiag, click the **Display** tab.
2. Find **Feature Levels**. It lists the levels your graphics hardware supports, from 11_0 up to 12_1 and beyond.
3. Find **Driver Model**. This is the WDDM version your graphics driver uses, such as WDDM 2.x. It isn't the feature level.
4. **Direct3D DDI** is the device driver interface that lets vendors provide hardware acceleration for Direct3D. You rarely need it.

Puget Systems' guide describes these fields the same way, and a dxdiag guide from NinjaOne says the Driver Model field shows the WDDM version supported by the installed graphics driver.

The highest level in the list is the one to compare against requirements. If it reaches 12_1, your card supports everything below that. A card with 12_2 meets the DirectX 12 Ultimate feature set. Puget's guide describes the field as covering 11_0 through 12_1, and we couldn't confirm how every version of dxdiag displays 12_2, so treat a missing 12_2 as "check the card maker's spec page" rather than "unsupported".

## What games ask for

Most game requirements still say DirectX 11 or 12, which is the API version. Our [Can my GPU run it?](/can-my-gpu-run/) tool holds the Steam requirements for 27 popular games, copied from their store pages on December 5, 2026. A few examples:

- Apex Legends lists "DirectX: Version 12", with a GeForce GTX 950 as the minimum graphics card.
- Baldur's Gate 3 lists "DirectX: Version 11".
- Cyberpunk 2077 lists "DirectX: Version 12".

Few publishers print a feature level. If a game does, or if it requires ray tracing, look at the Feature Levels line, and check that the card name in the [GPU detector](/gpu-detector/) matches what you expect. For the wider picture, our guides on [checking your GPU in Windows 11](/blog/how-to-check-gpu-windows-11/) and [whether your PC can run a game](/blog/can-my-pc-run-this-game/) cover memory and drivers too.

## Save a dxdiag report to share

If someone is helping you with a crash or a game that won't start, a saved report saves a lot of back and forth.

1. Open dxdiag as above.
2. Click **Save All Information...** at the bottom.
3. Pick a folder you'll find again, such as the Desktop, and confirm.
4. You'll get a text file, usually named DxDiag.txt, that you can attach or paste.

Microsoft describes this button as the way to save the results in an easily shared format, and [Intel's support page](https://www.intel.com/content/www/us/en/support/articles/000022556/graphics.html) uses the same steps when it asks for a report. Read through the file before posting it publicly. It includes your computer's name, and you may not want that on a forum.

## What a browser can and can't tell you

A website can't run dxdiag or read your feature levels. The [GPU detector](/gpu-detector/) reports the graphics card name, vendor and WebGL support your browser exposes. The [WebGPU check](/webgpu-check/) tells you whether your browser has WebGPU, which is a web graphics API, and shows a coarse adapter vendor and architecture. WebGPU is a separate thing from DirectX, so a "yes" there doesn't prove a particular feature level. Our guide to [checking WebGPU support](/blog/check-webgpu-support/) explains the browser side in more detail.

The [spec checker](/check-my-pc-specs/) pulls the browser-visible details into one page, but dxdiag remains the tool for the DirectX specifics.

## FAQ

### How do I check my DirectX version?
Press Windows + R, type dxdiag and press Enter. On the System tab, read the DirectX Version line under System Information. On Windows 11 it shows DirectX 12.

### Does my GPU support DirectX 12?
Open dxdiag and click the Display tab. Look at the Feature Levels line for 12_0 or higher. Windows 11 itself requires a card compatible with DirectX 12 and a WDDM 2.0 driver, so any PC running it already meets the basic bar.

### What is a DirectX feature level?
It's a set of GPU functionality that Microsoft defines, such as 11_0, 12_0 or 12_1. A feature level describes what the hardware supports, not how fast it is. It's separate from the DirectX version that Windows ships.

### How do I check for DirectX 12 Ultimate?
Look for feature level 12_2 in the Feature Levels line on the Display tab. Microsoft's spec for 12_2 requires ray tracing tier 1.1, variable rate shading tier 2, mesh shaders and sampler feedback, the features it calls DirectX 12 Ultimate.

### How do I update DirectX on Windows 11?
You don't download it separately. Microsoft says Windows 10 and 11 already include the latest version, and Windows Update delivers changes. For graphics problems, update your graphics driver instead.

## Sources

- [Open and Run DxDiag.exe (Microsoft Support)](https://support.microsoft.com/en-au/help/4028644/windows-open-and-run-dxdiagexe)
- [How to save DxDiag information (Intel Support)](https://www.intel.com/content/www/us/en/support/articles/000022556/graphics.html)
- [Hardware Feature Levels (Microsoft Learn)](https://learn.microsoft.com/en-us/windows/win32/direct3d12/hardware-feature-levels)
- [D3D_FEATURE_LEVEL enumeration (Microsoft Learn)](https://learn.microsoft.com/en-us/windows/win32/api/d3dcommon/ne-d3dcommon-d3d_feature_level)
- [Feature Level 12_2 (DirectX Specs, Microsoft)](https://microsoft.github.io/DirectX-Specs/d3d/D3D12_FeatureLevel12_2.html)
- [Announcing DirectX 12 Ultimate (Microsoft DirectX Developer Blog)](https://devblogs.microsoft.com/directx/announcing-directx-12-ultimate/)
- [DirectX Diagnostic Tool (Wikipedia)](https://en.wikipedia.org/wiki/DirectX_Diagnostic_Tool)
- [Windows 11 specifications (Microsoft)](https://www.microsoft.com/en-us/windows/windows-11-specifications)
