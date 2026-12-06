---
title: "Refresh Rate Test Explained: Why Your 144 Hz Monitor Shows 60 Hz"
description: "How to check your monitor's refresh rate, how an online Hz test works, and how to fix a 144 Hz or 165 Hz monitor stuck at 60 Hz in Windows or macOS."
date: "2026-12-05"
tools: ["/refresh-rate-test/", "/screen-resolution/", "/gpu-detector/"]
---
To check your monitor's refresh rate on Windows 11, open **Settings** > **System** > **Display** > **Advanced display** and look at **Choose a refresh rate**. On a Mac, open **System Settings** > **Displays** and check **Refresh Rate**. If the number is lower than what your monitor is sold as, select the higher value from the dropdown. That fixes it more often than you'd expect.

If the higher option isn't there, or an online test still says 60 Hz, something between your graphics card and your screen is holding it back. This guide explains how browser-based Hz tests work, the usual reasons for a low reading, and how to fix each one.

## How to check your refresh rate in the OS

### Windows 11

1. Right-click the desktop and choose **Display settings** (or go to **Settings** > **System** > **Display**).
2. If you have several monitors, click the one you want at the top.
3. Scroll down and click **Advanced display**.
4. Look at **Choose a refresh rate** and pick the highest value your monitor supports.

Some laptops show a **Dynamic** option here. That lets Windows switch between a lower rate for static content and a higher one for scrolling and animation, to save battery.

### Windows 10

Go to **Settings** > **System** > **Display** > **Advanced display settings**. The refresh rate is listed there and can be changed from the **Refresh rate** dropdown.

### macOS

Open the **Apple menu** > **System Settings** > **Displays**, select the display, and check **Refresh Rate**. MacBook Pros with ProMotion show **ProMotion** as the default, which adjusts automatically up to 120 Hz. External monitors list their supported rates in the same dropdown.

### NVIDIA and AMD software

- **NVIDIA Control Panel:** **Display** > **Change resolution**, then pick the monitor and the **Refresh rate**.
- **AMD Software: Adrenalin Edition:** the **Display** tab shows FreeSync status and custom resolution options. The refresh rate itself is normally set in Windows.

The GPU software is also where you enable G-Sync (NVIDIA) or FreeSync (AMD), which matters later.

## How an online refresh rate test works

A browser can't ask your monitor what refresh rate it's set to. Instead, a test like our [refresh rate test](/refresh-rate-test/) measures it.

Browsers have a function called `requestAnimationFrame`. A page uses it to say "run this code right before you draw the next frame". The browser schedules those callbacks to match the display's refresh, so on a 60 Hz screen they arrive roughly every 16.7 milliseconds, and on a 144 Hz screen roughly every 6.9 milliseconds.

The test records the timestamp of each callback, averages the gaps over many frames, and converts that to a frequency: 1000 divided by the average gap in milliseconds. A steady 6.94 ms gap works out to about 144 Hz.

This is a solid way to measure, with two catches:

- It measures **how fast the browser is drawing**, not strictly what the monitor is set to. Usually those are the same. When they aren't, the test is still telling you something real: the browser is not getting your full refresh rate.
- Small variations are normal. A result of 143.8 Hz or 59.9 Hz is fine. Monitor timings are rarely exact whole numbers.

Everything runs locally in your browser and nothing is uploaded.

## Why the test reads 60 Hz on a 144 Hz monitor

Work through these roughly in order. The first three account for most cases.

### 1. The wrong rate is selected in Windows

New monitors often start at 60 Hz. Check **Advanced display** as described above and choose the highest option. With multiple monitors, make sure you're changing the right one.

### 2. The cable or port can't carry it

High refresh rates need a lot of bandwidth, and the connection has to support it at your resolution.

- **DisplayPort** is usually the safest choice for high refresh rates on a PC monitor.
- **HDMI** depends on the version on both the GPU and the monitor. Many monitors only reach their maximum refresh over DisplayPort, or over their newest HDMI port. Check the monitor manual for which port supports what.
- **Old or cheap cables** can limit the mode even when both ends support it. Try the cable that came with the monitor.
- **Adapters and docks** (USB-C hubs, DisplayPort-to-HDMI adapters, laptop docks) often cap the refresh rate.

If the higher rate doesn't appear in Windows at all, the connection is the first suspect.

### 3. The monitor is plugged into the motherboard

On a desktop with a graphics card, the monitor must be connected to the ports on the card, not the ones on the motherboard's rear panel. Motherboard ports run off integrated graphics and may not support high refresh rates. Our [GPU detector](/gpu-detector/) will show integrated graphics if that's what the browser is using.

### 4. Battery saving is lowering it

Laptops often drop to 60 Hz on battery. Check the **Dynamic** refresh option, your laptop maker's control app, and whether your power mode is set to save energy.

Browsers have their own power savers too. Chrome's **Energy Saver** mode (in **Settings** > **Performance**) can limit frame rates, which can make a test read around 30 Hz. Turn it off or plug in, then retest.

### 5. The browser is throttling the page

Browsers slow down `requestAnimationFrame` in background tabs and minimized windows, and sometimes when the window is mostly covered. Keep the test tab in the foreground and don't switch away while it runs.

Safari on Macs has historically limited web pages to about 60 frames per second even on ProMotion displays. If you see 60 Hz in Safari but 120 Hz in Chrome on the same Mac, that's the reason.

### 6. Variable refresh rate is active

With G-Sync or FreeSync, the monitor's refresh follows whatever the GPU is sending. On the desktop this usually stays at the maximum, but in some setups it can make browser readings jumpy or lower than expected. If the result fluctuates, try the test with VRR temporarily disabled to confirm your base refresh rate.

### 7. Multiple monitors with different refresh rates

Mixing a 60 Hz and a 144 Hz monitor can cause the browser to sync to the wrong one, especially if the window was opened on one screen and dragged to the other. Move the browser window fully onto the high-refresh monitor, then reload the test page.

## What is frame skipping?

Sometimes Windows says 144 Hz, the browser test says 144 Hz, but motion still doesn't look smooth. That can be **frame skipping**: the monitor accepts a high-refresh signal but quietly drops some frames. It's most common when a monitor is overclocked beyond its rated refresh, or with some budget panels at their top rate.

A software test running on the PC can't detect this, because the PC really is sending every frame. To catch it, you need a camera. Dedicated frame-skipping tests show a row of boxes that light up one per frame; you photograph the screen with a long exposure, and any gaps or doubled boxes reveal dropped frames. If you find skipping, lower the refresh rate one step and test again, or remove any overclock.

## Quick fix checklist

1. Select the highest refresh rate in **Settings** > **System** > **Display** > **Advanced display**.
2. Use DisplayPort, or the HDMI port your monitor manual says supports the full rate.
3. Plug into the graphics card, not the motherboard.
4. Swap the cable and remove adapters or docks.
5. Plug in the laptop and turn off battery or energy saver modes.
6. Update your graphics driver.
7. Retest with the tab in the foreground on the correct monitor.

While you're checking your display, it's worth confirming your [screen resolution](/screen-resolution/) is set to the panel's native value and running a [dead pixel test](/dead-pixel-test/) on a new monitor. If you find one, [dead vs stuck pixels](/blog/dead-pixel-vs-stuck-pixel/) explains what you can do about it.

## FAQ

### How do I check my monitor's refresh rate on Windows 11?

Go to Settings > System > Display > Advanced display. The current rate is shown under Choose a refresh rate, and you can pick a higher value from the dropdown if your monitor and connection support it.

### Why is my 144 Hz monitor only running at 60 Hz?

The most common causes are that 60 Hz is still selected in Windows display settings, the cable or port doesn't have enough bandwidth (DisplayPort is usually the safest choice), or the monitor is plugged into the motherboard instead of the graphics card. Battery saving modes and adapters can also limit it.

### Are online refresh rate tests accurate?

They're accurate for what they measure: how often the browser draws a frame, using requestAnimationFrame timing. That normally matches your monitor's refresh rate. A low result can also come from browser throttling, power-saving modes, or Safari's 60 fps limit, so keep the tab in the foreground and plugged in when testing.

### What is a good refresh rate for gaming?

60 Hz is the baseline. Many players notice a clear improvement in smoothness at 120 Hz or 144 Hz, and competitive players often use 240 Hz or higher. To benefit, your graphics card needs to render enough frames per second to keep up.
