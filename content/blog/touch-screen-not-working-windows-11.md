---
title: "Touch Screen Not Working on Windows 11: What to Try"
description: "Touch screen not working on Windows 11? See if Windows detects it at all, then switch it back on, reinstall the driver or rule out a hardware fault."
publishDate: "2027-01-20"
publishAt: "2027-01-20T13:30:00.000Z"
order: 114
category: "Troubleshooting"
tools: ["/touch-screen-test/", "/dead-pixel-test/"]
keywords: ["touch screen not working windows 11", "hid-compliant touch screen missing", "touch screen dead zone", "ghost touches laptop", "enable touch screen windows 11"]
related: ["find-laptop-model-number", "lines-on-laptop-screen", "how-to-check-pc-specs"]
---
Restart the PC first, then check that **HID-compliant touch screen** is enabled in Device Manager. Those two steps fix a touch screen that has simply been switched off or got stuck. If touch still fails, you need to know whether Windows sees the screen at all, and a browser page can tell you that.

You'll need a mouse or the touchpad for most of this.

## Ask the browser what Windows sees

Open our [touch screen test](/touch-screen-test/) and touch the glass. There are four possible results, and each one leads somewhere else.

| What the page shows | What it means | Go to |
|---|---|---|
| "Your browser reports no touch screen" | Windows doesn't see a touch device | Switch it back on |
| A number of touch points, but nothing happens when you touch | Windows knows the screen, but gets no input | Reinstall the driver |
| Touch works, with gaps or jumps | Part of the glass has a fault, or something disturbs it | Dead zones and ghost touches |
| Everything works here | The app or a setting is the cause | Touch works here but not in an app |

Not every laptop has a touch screen, and many models were sold both with and without one. If you've never used touch on this laptop, look up your exact version. [Finding the model number](/blog/find-laptop-model-number/) takes a minute.

## Switch it back on

Microsoft's [page on enabling a touchscreen](https://support.microsoft.com/en-us/windows/hardware/input-devices/enable-and-disable-a-touchscreen-in-windows) has the steps:

1. Right-click the **Start** button and select **Device Manager**.
2. Open **Human Interface Devices**.
3. Right-click **HID-compliant touch screen** and select **Enable device**.
4. If there are two entries with that name, do the same for both.

If the menu offers **Disable device** instead, it's already on. Disable it, wait a few seconds, and enable it again. That restarts the device without a reboot.

**The entry is missing?** In Device Manager, select **View** > **Show hidden devices**, then **Action** > **Scan for hardware changes**. If it's still not there, go on to the updates.

## Install the updates, optional ones too

Touch drivers often arrive as optional updates, which Windows doesn't install by itself. Microsoft's [touchscreen help page](https://support.microsoft.com/en-us/windows/hardware/input-devices/what-to-try-if-a-touchscreen-doesn-t-work-in-windows) gives this order:

1. Go to **Settings** > **Windows Update** > **Advanced options**.
2. Turn on **Receive updates for other Microsoft products**.
3. Under **Additional options**, select **Optional updates**. Select them all, then **Download and install**.
4. Go back to **Windows Update** and select **Check for updates**.
5. Restart, even if no update asks for it.

Then look at the laptop maker's support page for your model. Look for touch, chipset and firmware (BIOS) packages.

## Reinstall the driver

Do this when Windows lists the touch screen but doesn't react to your finger. The steps are from Microsoft's [Surface touch guide](https://support.microsoft.com/en-us/surface/screen/how-to-fix-touch-issues-on-your-surface-touchscreen), and the touch entry has the same name on other laptops.

1. In **Device Manager**, open **Human Interface Devices**.
2. Right-click **HID-compliant touch screen** and select **Uninstall device**. If there are two, remove both.
3. If you see **Intel(R) Precise Touch Device**, uninstall that too.
4. Select **Action** > **Scan for hardware changes**. Stay online, so that Windows can fetch the driver.
5. Restart and open the touch test again.

There's one exception. Microsoft warns not to do this on a Surface Pro X, because only a full reset brings the driver back.

## Is it Windows or the hardware?

The clearest answer comes from outside Windows. Many laptops with a touch screen let you tap in the firmware setup menu, which runs before Windows starts.

On a Surface, shut down, hold **Volume up**, and press the power button until the logo appears. Tap a few menu items. On other laptops the key is different (often F2, F10 or Delete), and some setup menus don't support touch at all, so a "no" there proves less.

- **Touch works in the setup menu:** the glass is fine. The fault is in Windows or the driver.
- **Touch fails there on a Surface:** Microsoft says this is probably a hardware failure, and points you to a service order.

## Dead zones and ghost touches

When touch works in some places only, map it. In the touch test, choose **Dead-zone grid**, press **Full screen**, and drag one finger slowly across the screen in rows. Cells turn green when a touch is registered. Go over any empty cell three times before you call it dead, and check the edges with care.

| Result | Likely cause |
|---|---|
| A strip or corner that never turns green | Failed part of the touch layer |
| Random empty cells that fill on the second pass | You moved too fast, or the glass is dirty |
| Points appear with no finger on the glass | Moisture, dirt, a charger or damage |
| Lines jump in **Draw and trace** | Electrical noise or damage |

For the last two, change one thing at a time and test again:

1. Shut down, then clean and dry the glass with a soft cloth.
2. Take off the screen protector.
3. Unplug the charger and run on battery. A poor charger can disturb the touch layer.
4. Move away from other electronics. Microsoft names nearby equipment as a cause of phantom touches on Surface.

If a dead strip stays in the same place, no driver will bring it back. Microsoft's table for Surface sends you to service for touch that fails on part of the screen, and the same logic holds for other brands. Take a screenshot of the grid for the repair shop. It shows the fault better than any description.

A cracked screen can still show a perfect picture while touch fails, because the two are separate parts. The [dead pixel test](/dead-pixel-test/) checks the picture side. If you see stripes as well, read [how to find the cause of lines](/blog/lines-on-laptop-screen/).

## An external touch monitor

HDMI carries the picture and not the touch. As [monitor maker KTC explains](https://us.ktcplay.com/blogs/support-tips/usb-cable-portable-monitor-touch-input), the monitor also needs a USB data connection to the computer. One USB-C cable can do both, but only if the laptop's port has video output and the cable carries data. A charge-only cable gives you power and nothing else.

So if the picture is fine and the touch test reports no touch screen, check the USB cable before anything else.

## Touch works here but not in an app

If the page follows your fingers, Windows, the driver and the glass are all fine. Some older desktop programs treat a finger as a mouse, so they only understand taps. Check these:

- **Pinch and swipe fail, single taps work:** press two or more fingers down in the test and look at **Most at once**. If it goes above one, multi-touch works and the app doesn't use it.
- **It fails in one browser:** try another one, and turn off extensions.
- **It stops after sleep:** restart, then look for a newer firmware and touch driver from the laptop maker.

## If you'd rather do without it

A screen that taps by itself can make a laptop unusable. Until it's repaired, use the steps under "Switch it back on" and choose **Disable device**. The display, keyboard and touchpad keep working. On a Surface, this also switches off the pen.
