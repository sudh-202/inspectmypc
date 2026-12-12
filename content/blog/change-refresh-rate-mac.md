---
title: "How to Change Refresh Rate on a Mac (ProMotion and 120Hz)"
description: "How to change refresh rate on a Mac: the System Settings steps, ProMotion on MacBook Pro, external 144Hz monitors, and what to try when the option is missing."
publishDate: "2026-12-25"
publishAt: "2026-12-25T17:00:00.000Z"
order: 51
category: "How-to"
tools: ["/refresh-rate-test/", "/screen-resolution/", "/check-my-pc-specs/"]
keywords: ["how to change refresh rate on mac", "macbook pro 120hz setting", "promotion not working", "mac external monitor 144hz", "mac refresh rate option missing"]
related: ["refresh-rate-test-explained", "monitor-stuck-at-60hz", "how-to-check-mac-specs"]
---
On a current Mac, choose **Apple menu** > **System Settings** > **Displays**, then use the **Refresh Rate** pop-up menu. That's the whole path. On a 14-inch or 16-inch MacBook Pro with Apple silicon, the menu offers **ProMotion**, which adjusts the rate on its own up to 120 Hz.

If you don't see a Refresh Rate menu, or your external monitor won't go past 60 Hz, the cause is usually the display, the cable or the Mac model, and not a hidden setting. This guide covers the steps first, then what limits each case.

## The steps on macOS Ventura and later

[Apple's refresh rate page](https://support.apple.com/HT210742) gives these steps:

1. Open the **Apple menu** and choose **System Settings**.
2. Click **Displays** in the sidebar.
3. If you have more than one screen, select the one you want at the top of the window.
4. Click the **Refresh Rate** pop-up menu and choose a rate.

Which rates you see depends on the display. Apple lists 120, 60, 59.94, 50, 48 and 47.95 Hertz as possible fixed rates, and says the choice depends on your device.

You don't need to change anything for normal use. The odd rates are for video work. Apple suggests picking a rate that divides evenly into your footage's frame rate, such as 48 Hertz for 24 fps content, and switching back to the display's default when you're done.

## Older versions of macOS

The path differs on older macOS. Apple documents two cases:

- **macOS Monterey 12:** open **System Preferences** > **Displays**, click **Display Settings**, select your external display in the sidebar, then use the **Refresh Rate** pop-up menu. That's from Apple's Adaptive Sync page.
- **macOS Catalina and Big Sur:** hold the **Option** key and click the **Scaled** button to reveal the refresh rate menu.

If the menu is missing on an older release and you aren't holding Option, try that before assuming the display can't change rate.

## What ProMotion is and which Macs have it

ProMotion is Apple's name for a display that adapts its refresh rate to what's on screen. Apple's page says you can use an adaptive rate up to 120 Hz on certain devices, and names the 14-inch and 16-inch MacBook Pro models with Apple silicon, which show **ProMotion** in the menu. For the Studio Display XDR, the menu reads **Adaptive (47-120 Hertz)**.

Apple's technical specifications for the current MacBook Pro list ProMotion with adaptive refresh rates up to 120Hz, plus fixed rates of 47.95, 48, 50, 59.94 and 60Hz. The pages I read don't say which other Macs have a built-in adaptive display, so check the tech specs for your exact model. Our guide to [checking your Mac's specs](/blog/how-to-check-mac-specs/) shows how to find the model name.

Adaptive means the rate varies, so it doesn't stay at 120. Our refresh rate test notes that variable refresh can make the reading sit below the maximum when there's little on screen to update.

## External monitors and Adaptive Sync

A monitor that supports variable refresh (Adaptive Sync) can be set to match what the Mac is drawing. [Apple's Adaptive Sync page](https://support.apple.com/102144) says it needs macOS Monterey 12 or later, plus any Mac with Apple silicon or one of a short list of Intel models from 2019 and 2020.

On Ventura or later:

1. Open **System Settings** > **Displays**.
2. Select your external display at the top of the window.
3. Choose **Variable** or **Adaptive** from the **Refresh Rate** pop-up menu.

To turn it off, pick one of the fixed rates instead. Apple warns that in some apps variable refresh can cause flicker or stutter, so switch it off if you see that. It suits gaming and video playback best.

Apple's page also says to connect an Adaptive Sync display to the Thunderbolt port using a Thunderbolt, USB-C or other DisplayPort-enabled cable, and not to use an HDMI cable or adapter.

## Getting 144 Hz or more on an external monitor

High refresh rates depend on three things: the Mac model, the port and the cable.

Apple's page on [8K and high refresh rate displays](https://support.apple.com/en-us/102236) lists the Macs that support 4K at higher refresh rates and variable refresh over HDMI: MacBook Pro models with M2 Pro, M3 Pro, M2 Max or M3 Max from 2023 onward, the 2023 Mac mini with M2 Pro, and Mac Studio and Mac Pro models from 2023 onward. For those, Apple says to use an Ultra High Speed 48 Gbps HDMI cable straight from the Mac's HDMI port to the display, with no adapter in between if you want the highest resolution and refresh rate. Refresh rates up to 240 Hz apply at 4K resolution.

Some monitors and TVs need a setting turned on in their own menu first. On a TV the variable refresh option may be labeled something else, such as "game mode".

Model specs differ, so read your Mac's own page. For instance, Apple's tech specs for the 14-inch MacBook Pro with M4 Pro list one external display at up to 4K and 144Hz over HDMI, or 4K at 240Hz over HDMI.

Apple's two pages point in different directions. The Adaptive Sync page says not to use HDMI, and the high refresh page says to use HDMI on the listed Macs. I can't reconcile them from the pages alone, so check the port details in your Mac's own tech specs before buying a cable.

## If the refresh rate option is missing or stuck at 60 Hz

Apple's [page on dark or low-resolution external displays](https://support.apple.com/en-us/102501) covers the usual causes. It applies to low refresh rates as well. Work through it in this order:

1. Make sure the cable or adapter supports your display's resolution and refresh rate. Thunderbolt or USB-C adapters need to be DisplayPort Alt Mode, Thunderbolt 3 or Thunderbolt 4 compliant.
2. If you use a hub or dock, plug the display directly into the Mac to rule it out.
3. Check your Mac's tech specs for the maximum resolution and refresh rate it supports on an external display, and for how many displays it can run.
4. Disconnect and reconnect the display, or put the Mac to sleep and wake it.
5. Open **System Settings** > **Displays**, hold **Option**, and click **Detect Displays**.
6. Restart the Mac, and install the latest macOS update. For a non-Apple display, check the maker's website for firmware.

Apple also says Apple silicon laptops may ask you to allow a display to connect, and the screen stays dark if you don't. And the Mac's limit depends on the whole setup, including how many displays are connected and their resolution.

Apple's pages I read don't document a battery-saving mode that caps a MacBook Pro at 60 Hz. If ProMotion seems stuck, test it with the steps below before blaming the setting.

## Check that the new rate is working

The Refresh Rate menu shows what macOS asks for. The [refresh rate test](/refresh-rate-test/) shows what your browser is drawing at. Open it, leave the tab in front for a couple of seconds, and read the big number.

With ProMotion or an adaptive display the reading can sit below the maximum when little is changing. Scroll or move the mouse for a moment, as the tool's own guidance suggests, and read it again. If a fixed 120 or 144 Hz setting shows 60, the display or connection isn't doing what the menu says.

The [screen resolution tool](/screen-resolution/) shows the resolution your browser sees, which is handy when you're checking an external display at the same time. For the Windows version of this problem, see [144Hz monitor stuck at 60Hz](/blog/monitor-stuck-at-60hz/). To understand what the test measures, read [refresh rate test explained](/blog/refresh-rate-test-explained/).

## FAQ

### How do I change the refresh rate on my Mac?
Open the Apple menu, choose System Settings, click Displays, then pick a rate from the Refresh Rate pop-up menu. On a 14-inch or 16-inch MacBook Pro with Apple silicon, choose ProMotion for adaptive refresh up to 120 Hz.

### Why is there no refresh rate option on my Mac?
The menu only lists rates your display and connection can handle. Check the cable, adapter and port, try Detect Displays by holding Option in Displays settings, and read your Mac's tech specs for its external display limits.

### How do I get 120Hz on a MacBook Pro?
Select ProMotion in the Refresh Rate menu, which Apple says is available on 14-inch and 16-inch MacBook Pro models with Apple silicon. It adapts up to 120 Hz, so it won't hold 120 when the screen is still.

### Can my Mac run an external monitor at 144Hz?
Some can. Apple lists 4K at 144Hz over HDMI for certain MacBook Pro models, and higher on others. You also need a compatible cable, and some displays need a setting enabled in their own menu. Check your Mac's tech specs.

### Should I use HDMI or Thunderbolt for a high refresh rate display?
It depends on the Mac and the feature. Apple says to use a Thunderbolt or DisplayPort connection for an Adaptive Sync display, and a direct 48 Gbps HDMI cable on the Macs listed on its high refresh rate page.

## Sources

- [Apple Support: Change the refresh rate on your Mac](https://support.apple.com/HT210742)
- [Apple Support: Change the refresh rate on your MacBook Pro or Apple display](https://support.apple.com/en-us/102297)
- [Apple Support: Use an Adaptive Sync external display with your Mac](https://support.apple.com/102144)
- [Apple Support: Use an 8K display with your Mac](https://support.apple.com/en-us/102236)
- [Apple Support: If your external display is dark or low resolution](https://support.apple.com/en-us/102501)
- [Apple Support: MacBook Pro (14-inch, M4 Pro or M4 Max, 2024) tech specs](https://support.apple.com/en-us/121553)
- [Apple: MacBook Pro technical specifications](https://www.apple.com/macbook-pro/specs/)
