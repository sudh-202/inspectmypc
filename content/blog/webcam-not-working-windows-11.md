---
title: "Webcam Not Working on Windows 11: Find the Cause and Fix It"
description: "Webcam not working on Windows 11? Read the message our webcam test shows, then fix the shutter, privacy setting, busy app or driver that is blocking it."
publishDate: "2027-01-06"
publishAt: "2027-01-06T13:30:00.000Z"
order: 87
category: "Troubleshooting"
tools: ["/webcam-test/", "/browser-checker/"]
keywords: ["webcam not working windows 11", "camera not detected windows 11", "0xa00f4244", "laptop camera black screen", "camera used by another app"]
related: ["how-to-test-webcam-and-microphone", "microphone-not-working-windows-11", "find-laptop-model-number"]
---
A webcam that stops working on Windows 11 is usually covered, switched off in privacy settings, held by another app, or missing its driver. Open our [webcam test](/webcam-test/), press **Start camera**, and the message you get tells you which of those to look at first.

That saves you from reinstalling a driver when the real problem is a plastic slider.

## Match the message to the cause

The webcam test passes on what the browser reports. The Windows Camera app shows an error code instead. Find yours here and go straight to that section. The codes are from Microsoft's [camera troubleshooting page](https://support.microsoft.com/en-us/windows/hardware/camera/camera-doesn-t-work-in-windows).

| Webcam test says | Camera app code | Likely cause | Go to |
|---|---|---|---|
| A picture appears | None | The camera is fine and one app is set wrong | Works here, fails there |
| The picture is black | None | Shutter or lens cover | Shutter and camera key |
| Access to the camera was blocked | 0x80070005 or 0xA00F4292 | A permission is off, or a work policy blocks it | Privacy settings |
| The camera exists but couldn't be started | 0xA00F4243 | Another app has the camera | Another app is using it |
| No camera was found | 0xA00F4244 | Unplugged, disabled or no working driver | Windows can't see the camera |

## Shutter and camera key

Look before you click. Microsoft lists four kinds of physical camera control on laptops:

- a slider built into the top of the screen, next to the lens
- a switch on the side of the laptop
- a dedicated camera key
- a function key that you press together with **Fn**

A closed shutter gives you a black picture, because the camera itself still runs. A key or side switch can cut the camera off completely, so Windows acts as if there isn't one. Press the key once, wait a few seconds, and start the test again. If you can't tell which key it is, [find your exact model number](/blog/find-laptop-model-number/) and check the manual.

For a USB webcam, look for a cover on the lens, then plug the cable straight into the PC and not into a hub.

## Privacy settings

Windows has a master switch, a switch for apps, and a separate one for desktop programs. All three have to be on for a browser to see the camera.

1. Go to **Start** > **Settings** > **Privacy & security** > **Camera**.
2. Turn on **Camera access**. If it's greyed out, an administrator has to change it.
3. Turn on **Let apps access your camera**.
4. Turn on **Let desktop apps access your camera**.

The list of individual apps only covers those from the Microsoft Store. Browsers and most meeting programs come under the desktop switch, and Microsoft says you can't turn that off for one program at a time. So if the Camera app works but Chrome doesn't, step 4 is the one to check.

If Windows is set correctly and only one website fails, the block sits in the browser. The [webcam and microphone guide](/blog/how-to-test-webcam-and-microphone/) shows where each browser keeps it.

## Another app is using it

By default, one app can hold the camera while the others get an error. Close Teams, Zoom, OBS and any browser tab that had a call in it. Closing the window isn't always enough:

1. Right-click the taskbar and select **Task Manager**.
2. Right-click the app that uses the camera and select **End task**.
3. Go back to the webcam test and press **Start camera**.

Security software can also lock the camera. Microsoft ties code 0xA00F4246 to this, and suggests pausing the camera protection in the antivirus program for a short test. Turn it back on afterwards.

### If you need two apps at once

Windows 11 version 24H2 and later can share one camera between apps. Microsoft describes the option on its [camera settings page](https://support.microsoft.com/en-us/windows/hardware/camera/manage-cameras-with-camera-settings-in-windows-11):

1. Go to **Settings** > **Bluetooth & devices** > **Cameras** and select your camera.
2. Under **Advanced camera options**, select **Edit**.
3. Turn on **Multi-app camera**.

There's a cost. While another app has the camera, Windows Hello can't use it for face sign-in and falls back to your PIN.

## Windows can't see the camera

Start in **Settings** > **Bluetooth & devices** > **Cameras**. If there's a **Disabled cameras** section, your camera may be in it. Select **Enable** next to it. You need administrator rights for this.

If the camera isn't on that page at all, open Device Manager:

1. Right-click **Start** and select **Device Manager**.
2. Look under **Cameras**, **Imaging devices** and **Sound, video and game controllers**.
3. If the camera is there but disabled, right-click it and select **Enable device**.
4. If it's missing, select **Action** > **Scan for hardware changes**.

Still nothing? A USB webcam is easy to judge: plug it into another computer. If it fails there too, it's broken. For a built-in camera, install everything under **Settings** > **Windows Update** > **Advanced options** > **Optional updates**, then get the camera driver from the laptop maker.

## It stopped after an update

When the camera worked last week and Windows has updated since, go back to the older driver.

1. In **Device Manager**, right-click the camera and select **Properties**.
2. On the **Driver** tab, select **Roll Back Driver**, then **Yes**.
3. Restart. Sleep doesn't count, so use **Start** > **Power** > **Restart**.

If that button isn't available, choose **Uninstall Device** on the same tab, tick **Attempt to remove the driver for this device**, and then use **Action** > **Scan for hardware changes**.

Two options are worth trying after that:

- **Basic camera.** On version 24H2 and later, it sits next to Multi-app camera under **Advanced camera options**. It turns off hardware acceleration and, where it can, the maker's add-ons. If the picture comes back, one of those was the fault. Windows Studio Effects don't work while it's on.
- **The generic USB driver.** For an external webcam, choose **Update driver** > **Browse my computer for drivers** > **Let me pick from a list of available drivers on my computer** > **USB Video Device**. Microsoft warns that extras such as face sign-in may stop working.

## Works here, fails there

If the webcam test shows a picture, leave Windows alone. The camera, the driver and the desktop permission are all working. Open the video settings of the app that fails and pick the camera by name. On the test page, the **Camera** row under **Camera details** shows the name to look for, and **Cameras found** tells you whether there is a second one, such as a virtual camera from streaming software, that the app may have picked instead.

## What the test can't tell you

A browser sees the camera through Windows. It can't tell a dead camera module from a missing driver: both give you "No camera was found". If the camera stays out of Device Manager after a scan, the updates and the maker's driver, a loose cable inside the lid or a failed camera is the likely reason, and that needs a repair shop or the warranty. A USB webcam plugged in for the next meeting gets you through until then.
