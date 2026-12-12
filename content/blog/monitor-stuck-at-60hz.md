---
title: "144Hz Monitor Stuck at 60Hz? How to Fix It on Windows"
description: "144Hz monitor only showing 60Hz? Check the Windows setting, monitor menu, cable and port limits and driver, then confirm the fix with a refresh rate test."
publishDate: "2026-12-13"
publishAt: "2026-12-13T17:00:00.000Z"
order: 15
category: "Troubleshooting"
tools: ["/refresh-rate-test/", "/screen-resolution/", "/gpu-detector/"]
keywords: ["144hz monitor only showing 60hz", "monitor stuck at 60hz", "can't select 144hz windows 11", "hdmi 144hz not working", "165hz option missing"]
related: ["refresh-rate-test-explained", "how-to-check-gpu-windows-11", "what-is-my-screen-resolution"]
---
Open **Settings** > **System** > **Display** > **Advanced display** and look at **Choose a refresh rate**. If 144 Hz is in the list, pick it and you're done. If it isn't, Windows is telling you something between your graphics card and your screen can't carry it, and the culprit is almost always the cable, the port or the driver.

It's a common enough complaint that Microsoft, Intel and BenQ all have pages on it. A new monitor often ends up running at 60 Hz because the setting was never changed, or because the connection can't carry more. Work through the steps below in order, because the cheap checks come first.

## Set the refresh rate in Windows

Start with the obvious one. Microsoft's [refresh rate page](https://support.microsoft.com/en-us/windows/change-your-screen-refresh-rate-c8ea729e-0678-015c-c415-f806f04aae5a) gives the Windows 11 path:

1. Go to **Settings** > **System** > **Display** > **Advanced display**.
2. If you have more than one screen, pick the right one at the top.
3. Next to **Choose a refresh rate**, select the highest value.

Two notes from the same page. First, the list only shows what Windows believes your display supports, so a missing 144 Hz is a signal and not a bug in the menu. Second, a rate with an asterisk next to it doesn't work at your current resolution. Selecting it will change your resolution to make it fit, which is a hint that a cable limit is involved.

On Windows 11, laptops and some monitors also show a **Dynamic refresh rate** toggle on the same page. Microsoft says it needs a display with variable refresh rate and 120 Hz or higher, and that it can limit the top refresh rate in some games. If a game seems capped, turn it off.

BenQ's [144Hz setup guide](https://www.benq.eu/en-cee/knowledge-center/knowledge/144hz-gaming-monitor-for-gameplay-setting.html) covers Windows 10 too. There it's **Display adapter properties** on the Advanced display page, then the **Monitor** tab and **Screen refresh rate**. Windows 10 stopped getting regular support in October 2025, so if you're still on it, that's another reason to move.

## Check the monitor's own menu

BenQ's first step is on the monitor itself. Open its on-screen menu with the buttons or joystick and find the refresh rate setting. Some monitors let you choose a high rate there, and Windows can only offer what the monitor advertises.

## Cable and port limits

This is the cause I'd bet on if the 144 Hz option is missing. Every video connection has a bandwidth ceiling, and the resolution and refresh rate you want have to fit under it.

Wikipedia's version tables give the numbers. The figures below assume 8-bit color and standard timings, and the DisplayPort entries are the page's own estimates, so treat them as ballpark limits and not guarantees.

| Connection | Max data rate | What the tables list | Watch out for |
|---|---|---|---|
| HDMI 1.4 | 8.16 Gbit/s | 1080p at 120 Hz listed; 1080p at 144 Hz fits the same bandwidth as HDMI 1.3 | Some monitors cap their HDMI input below 144 Hz |
| HDMI 2.0 | 14.4 Gbit/s | 4K at 60 Hz | 1440p at 144 Hz isn't listed; check the monitor's manual |
| HDMI 2.1 | 42.0 Gbit/s | 4K at 120 Hz | Port and cable both need to support 2.1 |
| DisplayPort 1.2 | 17.28 Gbit/s | 1440p up to roughly 174 Hz; 4K up to roughly 81 Hz | Covers 1440p at 144 Hz on those assumptions |
| DisplayPort 1.4 | 25.92 Gbit/s | 4K up to roughly 120 Hz; 1440p roughly 251 Hz | 4K at 144 Hz needs compression |

Wikipedia states that the bandwidth of the older HDMI 1.3 standard is enough for 1920 x 1080 at 144 Hz, and HDMI 1.4 keeps that bandwidth. So the HDMI version of the cable isn't always the whole story. The monitor's own HDMI port matters too.

A [Tom's Hardware forum thread](https://forums.tomshardware.com/threads/144hz-monitor-stuck-with-60hz.3791800) shows how that plays out. An AOC monitor on HDMI offered only 60 Hz in Windows and in AMD's driver software, and the model reportedly tops out at HDMI 1.4. The thread never reached a confirmed 144 Hz fix over HDMI. Another thread on the same forum ended with a likelier cause: the "DisplayPort" cable was actually DisplayPort on one end and HDMI on the other, which limits it to 60 Hz. The accepted fix was a straight DisplayPort-to-DisplayPort cable.

Practical advice:

- **Use DisplayPort if your monitor has it.** BenQ recommends it for high refresh rates.
- **If you must use HDMI, use a "Premium High Speed" cable.** BenQ says low-quality cables can cause flickering and refresh rate drops, and that some monitors are capped at a lower rate over HDMI than over DisplayPort.
- **Check both ends of a cable and any adapter.** A DisplayPort-to-HDMI adapter or cable is a common 60 Hz trap.
- **Read the spec sheet for your resolution.** A monitor that does 144 Hz at 1080p may only do 120 Hz at a higher resolution over the port you're using.

Intel's support page for a related problem, a 144 Hz monitor stuck at 120 Hz, gives the same checklist: an older HDMI cable may not have enough bandwidth, and both the monitor and the port you're using have to support 144 Hz.

## Plug into the graphics card, not the motherboard

On a desktop, look at the back of the PC. The graphics card's ports usually sit lower down, on an expansion slot. The ports in the block above belong to the motherboard and run off the processor's integrated graphics.

BGR's [advice](https://bgr.com/2182396/should-you-plug-monitor-into-gpu-or-motherboard/) is to always plug the monitor into the graphics card, since motherboard ports are for systems that rely on integrated graphics. Integrated graphics can be less capable of high refresh rates, and BenQ lists integrated or older discrete graphics as a reason a high rate may not be offered.

Our [GPU detector](/gpu-detector/) is a quick way to see which chip your browser is drawing with. If you have a dedicated card and it names an Intel chip, the cable is probably in the wrong place. The [integrated vs dedicated guide](/blog/integrated-vs-dedicated-graphics-laptop/) explains the difference.

## Update the graphics driver and the game's settings

BenQ recommends installing the latest driver from NVIDIA or AMD, and Intel's page suggests a clean install of the Intel graphics driver for the stuck-at-120 case. If the refresh rate list changed right after an update, drivers can also cause it. In an [Intel community thread](https://community.intel.com/t5/Intel-ARC-Graphics/144Hz-Monitor-stuck-at-120Hz-that-was-previously-working-at/m-p/1582359), a 144 Hz monitor that used to work dropped to 120 Hz after a driver update. An Intel support engineer's response was to ask the user to try three different driver versions to see which one caused it.

Your graphics control panel (NVIDIA, AMD or Intel) has its own refresh rate setting per display. BenQ advises selecting the same rate there as well.

If Windows shows 144 Hz but a game feels like 60, open the game's graphics options too. BenQ notes that some games default to a lower refresh rate, so set the native resolution and the high refresh rate inside each game.

## Prove it with a refresh rate test

Don't trust the feel of the cursor alone. Open the [refresh rate test](/refresh-rate-test/) and keep the tab in front for a couple of seconds. It times the gaps between frames and shows the rate your display is actually refreshing at. At 144 Hz a frame lasts about 6.94 ms, and at 60 Hz about 16.67 ms.

If the test reads 60 while Windows says 144, check which monitor Windows applied the setting to. Make sure the browser window is on the monitor you changed. With adaptive sync turned on, the number can sit below the maximum when little is moving on screen, so move the mouse or scroll for a moment first.

The [screen resolution tool](/screen-resolution/) helps with the asterisk problem. It shows your real pixel count, which tells you whether Windows has quietly dropped you to a lower resolution to make a refresh rate work. For what the test measures and how to read it, see [refresh rate test explained](/blog/refresh-rate-test-explained/).

If you've gone through every step and 144 Hz is still missing, read the monitor's manual for the exact resolution and refresh rate it supports on each input, then try a different cable and a different port.

## FAQ

### Why is my 144Hz monitor only showing 60Hz?
Usually the refresh rate was never changed from the 60 Hz default, or the cable or port can't carry 144 Hz at your resolution. Check Settings > System > Display > Advanced display first, then try a DisplayPort cable plugged into the graphics card.

### Can HDMI do 144Hz?
It depends on the monitor's HDMI port and the cable. Wikipedia says the bandwidth of older HDMI 1.3 and 1.4 is enough for 1080p at 144 Hz, but some monitors limit their HDMI input below that. DisplayPort is the safer choice for high refresh rates.

### Why can't I select 144Hz in Windows 11?
Windows only lists rates the monitor and connection report as supported. A weak cable, an adapter, the wrong port, an outdated driver or an unsuitable resolution can all hide the option. A rate with an asterisk will change your resolution when selected.

### Why does Windows change my resolution when I pick 144Hz?
An asterisk beside a rate means it doesn't support your current resolution. Choosing it makes Windows switch to a resolution that works at that rate. That points to a bandwidth limit somewhere in the connection.

### My 165Hz option is missing. Is the monitor broken?
Probably not. The same causes apply as for 144 Hz: the cable, the port, the driver, or the monitor's own settings. Try DisplayPort, update the graphics driver and check the monitor menu before assuming a fault.

## Sources

- [Microsoft Support: Change the refresh rate on your monitor in Windows](https://support.microsoft.com/en-us/windows/change-your-screen-refresh-rate-c8ea729e-0678-015c-c415-f806f04aae5a)
- [BenQ: How to set up a 144Hz gaming monitor](https://www.benq.eu/en-cee/knowledge-center/knowledge/144hz-gaming-monitor-for-gameplay-setting.html)
- [Intel: Change a 144Hz monitor stuck at 120Hz](https://www.intel.com/content/www/us/en/support/articles/000098297/graphics.html)
- [Intel Community: 144Hz monitor stuck at 120Hz after a driver update](https://community.intel.com/t5/Intel-ARC-Graphics/144Hz-Monitor-stuck-at-120Hz-that-was-previously-working-at/m-p/1582359)
- [Wikipedia: HDMI](https://en.wikipedia.org/wiki/HDMI)
- [Wikipedia: DisplayPort](https://en.wikipedia.org/wiki/DisplayPort)
- [Tom's Hardware forum: 144Hz monitor only showing up to 60Hz](https://forums.tomshardware.com/threads/144hz-monitor-only-showing-up-to-60hz.3754437)
- [Tom's Hardware forum: 144Hz monitor stuck with 60Hz](https://forums.tomshardware.com/threads/144hz-monitor-stuck-with-60hz.3791800)
- [BGR: Should you plug your monitor into the GPU or the motherboard?](https://bgr.com/2182396/should-you-plug-monitor-into-gpu-or-motherboard/)
