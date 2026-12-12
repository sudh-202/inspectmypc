---
title: "What Is My Screen Resolution? Native vs Scaled Explained"
description: "What is my screen resolution? How to check it on Windows, Mac and phones, why browsers report a smaller scaled number, and native vs scaled resolution."
publishDate: "2026-12-28"
publishAt: "2026-12-28T17:00:00.000Z"
order: 60
category: "How-to"
tools: ["/screen-resolution/", "/ppi-calculator/", "/refresh-rate-test/", "/dead-pixel-test/"]
keywords: ["what is my screen resolution", "native resolution laptop", "display scaling 125% windows 11", "check monitor resolution", "device pixel ratio"]
related: ["monitor-stuck-at-60hz", "check-hdr-support-windows-11", "change-refresh-rate-mac"]
---
The quickest way to see your resolution is to open our [screen resolution checker](/screen-resolution/). The big number at the top is your screen's estimated physical resolution, which is what the panel is built with. Windows, macOS and phones all scale what's on screen, so the number a website reads from your browser is often smaller than the number on your monitor's box.

This guide explains why those two numbers differ, how to find the native resolution in your operating system's own settings, and what to do if the picture looks soft. The steps come from Microsoft, Apple and Google support pages, and the browser terms come from MDN.

## Two numbers for one screen

Your browser doesn't measure in physical pixels. It uses CSS pixels, and the operating system decides how many real pixels make up one of them. MDN defines `devicePixelRatio` as the ratio of physical pixels to CSS pixels for the current display, and says a value of 1 is a classic 96 DPI display, 2 is expected for HiDPI and Retina screens, and modern mobile screens often give more than 2.

So the tool does one multiplication: the screen size the browser reports in CSS pixels, times the pixel ratio, gives the estimated physical resolution. On a 1080p laptop with Windows scaling set to 125%, the browser sees 1536 x 864 CSS pixels and a ratio of 1.25. The page shows 1920 x 1080 as the headline and keeps the 1536 x 864 under "Screen (CSS px)".

Here is how the math plays out for common panels. These are my calculations, not published figures.

| Physical resolution | At 100% | At 125% | At 150% | At 200% |
|---|---|---|---|---|
| 1920 x 1080 | 1920 x 1080 | 1536 x 864 | 1280 x 720 | 960 x 540 |
| 2560 x 1440 | 2560 x 1440 | 2048 x 1152 | 1707 x 960 | 1280 x 720 |
| 3840 x 2160 | 3840 x 2160 | 3072 x 1728 | 2560 x 1440 | 1920 x 1080 |

If your browser says 1536 x 864 on a laptop you bought as Full HD, nothing is wrong. It's the 125% row.

## Check it on Windows

Microsoft's [resolution guide](https://support.microsoft.com/en-us/windows/hardware/display-graphics/change-your-screen-resolution-and-layout-in-windows) gives the same path on both versions.

1. Open **Start** > **Settings** > **System** > **Display**.
2. In Windows 11, find the **Display resolution** row. In Windows 10, scroll to **Scale and layout** and find **Display resolution** there.
3. Look at the list. Microsoft advises sticking with the option marked **(Recommended)**.

Scaling lives in the same place. In Windows 11, **Scale & layout** > **Scale** sets text and app size, and Microsoft again says to choose the option marked (Recommended). In Windows 10 it's under **Change the size of text, apps, and other items**.

The two controls do different jobs. Resolution changes how many pixels the panel is driven with. Scale changes how big things are drawn on those pixels.

## Check it on a Mac

Apple's [display resolution guide](https://support.apple.com/guide/mac-help/change-your-displays-resolution-mchl86d72b76/mac) says your Mac automatically uses the best resolution for the display, and that it's best to keep the default.

1. Open the Apple menu and choose **System Settings**.
2. Click **Displays** in the sidebar. You may need to scroll down.
3. Pick a resolution from the thumbnails or the list.
4. For an external display, connect it first, select it, then choose a resolution. Turn on **Show all resolutions** if you want more options.

Apple says lower resolutions make text and objects larger and higher ones give you more space, and warns that a scaled resolution may affect performance and that some app windows may not fit entirely on the screen.

## Check it on a phone

Open the checker in your phone's browser. It reports the same two numbers, the CSS size and the pixel ratio, and multiplies them. Phones commonly have a ratio above 2, per MDN, so the CSS size looks small next to the spec sheet.

Both big phone platforms let you change how large things look, which changes the CSS size without changing the panel.

- **Android.** Google's [text and display guide](https://support.google.com/accessibility/android/answer/11183305) says to open **Settings**, search for **Display size** and move the slider. Font size is a separate setting that only changes text. Menu names can differ on your device.
- **iPhone.** Apple's current guide says to tap **Appearance**, then **Display Zoom**, choose **Larger Text** and tap **Use Zoomed**. Its older iOS 15 guide uses **Settings** > **Display & Brightness** > **View** under Display Zoom. Which one you have depends on your iOS version.

If you've turned either on, expect the CSS size to differ from the phone's defaults.

## Native vs scaled resolution

Native resolution is the number of pixels the panel physically has. A panel looks sharpest when it's driven at that number. Microsoft's guide warns that when you run a monitor below its native resolution, text won't look as sharp, and the display may look small, centered with black edges, or stretched.

That's why you change scaling, not resolution, to make things bigger. Scaling still uses every pixel and draws the interface larger. A lower resolution stretches a smaller picture across the same panel. Our guide on [raising FPS on a low-end PC](/blog/how-to-increase-fps-low-end-pc/) covers the one case where a lower render resolution inside a game makes sense.

Some blur comes from apps instead of the display. Microsoft's developer documentation says Windows treats a desktop app that doesn't declare DPI support as DPI unaware, renders it as if the display were 96 DPI (100%), and stretches the bitmap, which looks blurry. If one old program looks soft while everything else is sharp, that may be the reason.

## Why the number on the page might look wrong

- **Browser zoom.** MDN says page zoom changes `devicePixelRatio`, because the CSS pixel gets larger. Our tool says the same: if you've zoomed the tab, the ratio includes the zoom. Press **Ctrl + 0** (**Cmd + 0** on a Mac) and reload.
- **Several monitors.** The tool shows the screen the browser window is on. Drag the window to the other monitor and reload.
- **Rounding.** Fractional scaling can leave the physical figure one pixel off the panel's true size.
- **Moving between displays.** Microsoft lists docking, undocking, Remote Desktop and changing the scale while apps run as cases where the scale factor changes mid-session. Reload the page after any of them.

If the estimate and your settings disagree after you've checked all four, trust the settings page. The tool is an estimate built from what the browser reports.

## Turn resolution into sharpness

Resolution alone doesn't tell you how crisp a screen looks. The same resolution is sharper on a smaller panel. Pixel density is the diagonal of the resolution in pixels divided by the diagonal of the screen in inches. A 27 inch 2560 x 1440 monitor works out to about 109 PPI. Enter your own screen size in our [PPI calculator](/ppi-calculator/), which also gives pixel pitch and aspect ratio. A browser can't read your screen's physical size, so you have to type the diagonal in.

## Check the rest of the display

Resolution is one line on the spec sheet. A 144 Hz monitor can quietly run at 60 Hz, so open the [refresh rate test](/refresh-rate-test/) and compare it with what you paid for. Our guide to [monitors stuck at 60 Hz](/blog/monitor-stuck-at-60hz/) covers the fix. If you suspect the panel itself, the [dead pixel test](/dead-pixel-test/) fills the screen with solid colors so stuck pixels stand out. For HDR, see how to [check HDR support in Windows 11](/blog/check-hdr-support-windows-11/).

## FAQ

### What is my screen resolution?
Open our screen resolution checker and read the large number at the top. That is the estimated physical resolution, worked out from the CSS size and the pixel ratio. To confirm it, look at **Display resolution** under **Settings** > **System** > **Display** on Windows, or **System Settings** > **Displays** on a Mac.

### Why does my browser say 1536 x 864 on a 1080p laptop?
Windows is scaling the display to 125%. The browser reports CSS pixels, and 1920 divided by 1.25 is 1536. Multiplying back by the pixel ratio gives the panel's real 1920 x 1080.

### What is native resolution?
It's the number of pixels the panel physically has. Microsoft says text won't look as sharp below native resolution, and the picture may look small, centered with black edges, or stretched. On Windows the native option is the one marked Recommended.

### Should I lower the resolution to make text bigger?
No, change the scale instead. Scaling draws the interface larger using all the panel's pixels. Lowering the resolution below native makes the picture less sharp, per Microsoft.

### Does display scaling reduce quality?
It can in some cases. Microsoft says blur appears when a desktop app doesn't handle scaling and Windows stretches it. Apple says a scaled resolution on a Mac may affect performance. We haven't measured either effect.

## Sources

- [Change your screen resolution and layout in Windows (Microsoft Support)](https://support.microsoft.com/en-us/windows/hardware/display-graphics/change-your-screen-resolution-and-layout-in-windows)
- [High DPI Desktop Application Development on Windows (Microsoft Learn)](https://learn.microsoft.com/en-us/windows/win32/hidpi/high-dpi-desktop-application-development-on-windows)
- [Change your Mac display's resolution (Apple Support)](https://support.apple.com/guide/mac-help/change-your-displays-resolution-mchl86d72b76/mac)
- [Adjust iPhone display and text settings (Apple Support)](https://support.apple.com/guide/iphone/adjust-iphone-display-and-text-settings-iphd6804774e/ios)
- [Magnify the iPhone screen with Display Zoom, iOS 15 (Apple Support)](https://support.apple.com/en-ca/guide/iphone/iphd6804774e/15.0/ios/15.0)
- [Change text & display settings (Google Accessibility Help)](https://support.google.com/accessibility/android/answer/11183305)
- [Window: devicePixelRatio property (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/Window/devicePixelRatio)
