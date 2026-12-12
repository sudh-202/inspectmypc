---
title: "Does My Monitor Support HDR? How to Check on Windows 11"
description: "Does my monitor support HDR? Check Windows 11 Settings, confirm with dxdiag, learn what HDR10 and DisplayHDR 400 mean, and fix HDR that looks washed out."
publishDate: "2026-12-19"
publishAt: "2026-12-19T17:00:00.000Z"
order: 33
category: "How-to"
tools: ["/hdr-check/", "/screen-resolution/", "/gpu-detector/"]
keywords: ["how to check if monitor supports hdr", "hdr not available windows 11", "hdr washed out windows", "hdr10 vs hdr400", "use hdr greyed out"]
related: ["how-to-check-gpu-windows-11", "refresh-rate-test-explained", "monitor-stuck-at-60hz"]
---
Open **Settings** > **System** > **Display**, pick your screen at the top, and look for an **HDR** switch. If it's there and you can turn it on, Windows believes your monitor and graphics card can do HDR. If it's missing or greyed out, Microsoft lists a short set of causes, and most take a minute to check.

HDR also has a labeling problem. "HDR" on a spec sheet can mean a monitor accepts an HDR signal, or that it's bright and contrasty enough to show one properly. Those aren't the same thing, and the gap is why HDR sometimes looks worse than normal mode.

## Check HDR in Windows 11 Settings

1. Select **Start** > **Settings** > **System** > **Display**.
2. If you have several displays, select the HDR-capable one at the top.
3. Find the **HDR** toggle under the display capabilities and turn it on.

Microsoft's [HDR settings page](https://support.microsoft.com/en-us/windows/2d767185-38ec-7fdc-6f97-bbc6c5ef24e6) describes these labels for Windows 11. Some screens also show **HDR video streaming**, which is a separate switch for streamed video, and on a Dolby Vision monitor you'll see **Use Dolby Vision mode**.

Windows 10 is laid out differently. There you select the display and turn on **Use HDR** under **Windows HD Color**. Microsoft ended Windows 10 support on October 14, 2025, so the rest of this guide sticks to Windows 11.

To see whether your display is certified, go to **Settings** > **System** > **Display** > **Advanced display**. If **HDR certification** says **Not found**, the display may not be certified or the maker may not have published it. That doesn't prove the screen can't do HDR, and the next step settles it.

## Confirm it with dxdiag

1. Press **Windows + R**, type `dxdiag` and click **OK**. Click **Yes** if a prompt appears.
2. Click **Save All Information** and save the text file.
3. Open the file and search it for the entries below.

Microsoft explains what they mean:

- **AdvancedColorSupported** means your display driver and your display support HDR10.
- **AdvancedColorEnabled** means HDR is turned on for the display right now.
- **Monitor Capabilities** should say **HDR Supported**. For a display to count as HDR10-capable, Microsoft says one of the color spaces **BT2020RGB** or **BT2020YCC** has to appear, and **Eotf2084Supported** has to appear too. **HDR Not Supported** means the display is missing at least one HDR10 requirement.

If **AdvancedColorSupported** says no, Windows doesn't see HDR10 support in the driver or the display, so a settings change won't help. Check the driver, then the cable and port.

## What Windows needs for HDR

Microsoft's [What is HDR in Windows?](https://support.microsoft.com/en-us/help/4040547) lists the requirements. Here they are as a checklist.

| Requirement | What Microsoft says | How to check |
|---|---|---|
| External monitor or TV | Must support HDR10, with DisplayPort 1.4, HDMI 2.0 or higher, USB-C or Thunderbolt | Monitor spec sheet and the port you used |
| Laptop screen | 1080p or higher, with recommended maximum brightness of 300 nits or more | Our [screen resolution tool](/screen-resolution/) shows what resolution your screen reports |
| Graphics card | Needs PlayReady hardware DRM for protected HDR content, plus current WDDM drivers | The [GPU detector](/gpu-detector/) names your card |
| Streaming apps | HEVC for Netflix HDR, VP9 for YouTube HDR, and AV1 is also listed | Install the video extensions from the Microsoft Store |
| Drivers | Check optional updates | **Settings** > **Windows Update** > **Advanced options** > **Optional updates** |

Microsoft adds that HDR content works best on HDR-capable monitors or TVs, though many newer laptops can also play HDR video.

It also lists certifications it recommends: AMD FreeSync Premium Pro, Dolby Vision, NVIDIA G-SYNC Ultimate and VESA DisplayHDR. For DisplayHDR it prefers version 1.2 and DisplayHDR 500 or higher.

## HDR10, "HDR400" and DisplayHDR

HDR10 is a signal format. DisplayHDR is a VESA certification that adds measured performance on top. VESA's [DisplayHDR page](https://displayhdr.org/) says every tier requires support for HDR10, so a DisplayHDR monitor always accepts the signal. The tiers then set minimums for how the screen behaves:

| Tier | Minimum peak brightness (cd/m²) | DCI-P3 coverage | Static contrast |
|---|---|---|---|
| DisplayHDR 400 | 400 | 90% | 1,300:1 |
| DisplayHDR 500 | 500 | 95% | 7,000:1 |
| DisplayHDR 600 | 600 | 95% | 8,000:1 |
| DisplayHDR 1000 | 1000 | 95% | 30,000:1 |
| DisplayHDR 1400 | 1400 | 95% | 50,000:1 |

Those are the LCD tiers. VESA also lists separate True Black tiers for emissive screens such as OLED. cd/m² is the unit people call nits.

Two things follow. A monitor that merely accepts HDR10 isn't required to hit any of these numbers, so it can switch HDR on and still look dim and flat. And the name matters: VESA warns that a label like "HDR-400" instead of "DisplayHDR 400" likely means the product doesn't meet the certification requirements. Look for the exact tier name and its logo.

## Check it in your browser

Our [HDR check](/hdr-check/) reports whether your browser says it has HDR, along with color gamut (sRGB, P3, Rec. 2020) and color depth. It's a fast way to see what a browser gets from your display, and it takes no downloads. Run it once with HDR off and once with HDR on in Settings, reloading the page in between, and note whether anything changes.

Treat the result as a hint. The web feature behind this kind of check is the `dynamic-range` media query, and MDN's [documentation](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/dynamic-range) says it tests whether the device is capable of HDR visuals, not whether HDR is active, and leaves the line between standard and high to each browser. Whatever the page says, Settings and dxdiag have the final word, so check them before drawing a conclusion from a No.

## HDR not available, greyed out or washed out

These come from the troubleshooting section of Microsoft's HDR settings page.

- **No HDR toggle on an external monitor.** When you connect an external display to a laptop, Windows mirrors your desktop by default, and HDR doesn't work in that mode. Go to **Settings** > **System** > **Display** and select **Extend these displays**.
- **Toggle greyed out on a laptop.** On HDR-capable laptops, default power settings turn HDR off on battery. Plug in, or allow HDR on battery, which shortens battery life. Look for **Turn off HDR when my PC is running on battery** in the HDR section.
- **Nothing happens at all.** Turn HDR on in the monitor's own menu too, and confirm it with dxdiag.
- **Desktop looks washed out, too bright or too dark.** Use the **SDR content brightness** slider for an external display, or **HDR content brightness** for a built-in one. On built-in displays, the normal brightness setting also affects HDR content.
- **Some desktop apps look too dark.** Move the app to an SDR display, lower the slider, or restart the app.
- **Color fringing.** Update your graphics drivers, use DisplayPort instead of HDMI if you can, or lower the refresh rate to 30 Hz or the resolution to 1920 x 1080 at 60 Hz.
- **Colors look oversaturated with Night light.** Reduce the Night light strength or turn it off.
- **Brightness seems capped on a Dolby Vision monitor.** Turn off **Use Dolby Vision mode**. Microsoft says some monitors cap near 450 nits in that mode and offer more in a plain HDR10 mode, at some cost to color accuracy.

A screen near the bottom of the tiers has less brightness to work with, so HDR will look closer to normal mode on it than on a 1000-class panel. That's a limit of the monitor and not a setting you can fix.

If your refresh rate is also stuck low, our guide to [a monitor stuck at 60 Hz](/blog/monitor-stuck-at-60hz/) covers that cable and driver side.

Before you buy a monitor for HDR, look for the exact DisplayHDR tier name and logo, then run dxdiag once it's plugged in. Those two checks tell you more than the box does.

## FAQ

### How do I know if my monitor supports HDR?
Open Settings > System > Display and look for an HDR toggle for your monitor. For a firm answer, run dxdiag, save the information and look for HDR Supported under Monitor Capabilities. The DisplayHDR logo on the box is the other good sign.

### Why is HDR not available on my Windows 11 PC?
The usual causes are a display in duplicate mode, a laptop running on battery, an old graphics driver, HDR switched off in the monitor's own menu, or a cable and port that can't carry HDR. Microsoft says to use Extend these displays and to plug a laptop in.

### What's the difference between HDR10 and HDR400?
HDR10 is a signal format a monitor can accept. DisplayHDR 400 is a certification that also requires 400 cd/m² of peak brightness and 90% DCI-P3 coverage, according to VESA. A plain "HDR400" label with no DisplayHDR name likely isn't certified.

### Why does HDR look washed out in Windows?
Adjust the SDR content brightness slider in Display settings, or HDR content brightness on a built-in screen. Night light and Dolby Vision mode can also change how colors and brightness look. Some monitors simply don't get bright enough for HDR to look striking.

### Does "HDR certification: Not found" mean my monitor has no HDR?
No. Microsoft says it can mean the display isn't certified or the manufacturer hasn't published it. Run dxdiag to see whether Windows treats the display as HDR10-capable.

## Sources

- [What is HDR in Windows? (Microsoft Support)](https://support.microsoft.com/en-us/help/4040547)
- [HDR settings in Windows (Microsoft Support)](https://support.microsoft.com/en-us/windows/2d767185-38ec-7fdc-6f97-bbc6c5ef24e6)
- [DisplayHDR certification tiers (VESA)](https://displayhdr.org/)
- [dynamic-range media feature (MDN Web Docs)](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/dynamic-range)
