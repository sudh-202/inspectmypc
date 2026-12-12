---
title: "Microphone Not Working on Windows 11? Step-by-Step Fix"
description: "Microphone not working on Windows 11? Use our mic test as a checkpoint, then fix privacy settings, the input device, drivers and Teams, one step at a time."
publishDate: "2026-12-20"
publishAt: "2026-12-20T17:00:00.000Z"
order: 36
category: "Troubleshooting"
tools: ["/mic-test/", "/webcam-test/", "/browser-checker/"]
keywords: ["microphone not working windows 11", "mic not detected windows 11", "mic works but not in teams", "microphone privacy settings", "headset mic not working pc"]
related: ["how-to-test-webcam-and-microphone", "test-used-laptop-before-buying"]
---
Start by splitting the problem in two. Open our [mic test](/mic-test/), press **Start microphone**, allow access and speak. If the level meter moves, Windows and the hardware are fine, and the problem is inside the app you're trying to use. If it doesn't, the steps below find the cause in order.

The mic test is the checkpoint after every fix. That way you stop as soon as it works, and you know which step did it. These are Windows 11 menus, and I note where Microsoft says Windows 10 differs.

## Start with the ten-second checks

Microsoft's [Fix microphone problems](https://support.microsoft.com/help/4034886) page lists the physical checks too, and they're worth doing before you touch any settings.

- If your headset has a **Mute** button or switch, make sure it isn't on.
- Check the mic or headset is firmly plugged in.
- For a Bluetooth mic, pair it and connect it first.

Then restart the PC if you haven't. Microsoft says a mic can stop being detected after a Windows 11 update, and in that case it points you to the app permissions in Step 1.

## Use the mic test as your checkpoint

1. Open the [mic test](/mic-test/) and press **Start microphone**.
2. Allow access when the browser asks.
3. Speak. The meter and waveform should move with your voice.
4. Press **Record 5 s & play back** to hear what others would hear.

For speech, the meter should mostly sit between about -40 and -12 dBFS, according to the tool's own guide. If it barely reaches -40, the input level is too low. Nothing is uploaded, so you can test as often as you like.

| What you see | What it likely means | Go to |
|---|---|---|
| Meter moves | Mic and Windows are fine, so the app is the problem | Step 4 |
| The browser blocks access or never asks | A permission is off | Step 1 |
| Access allowed but the meter stays flat | Wrong device, muted, or the level is at zero | Step 2 |
| No microphone appears in the list | Windows doesn't see the device | Step 3 |

If the browser blocks access, click the icon at the left of the address bar and allow the microphone for the site. If the blocked prompt keeps coming back, our [browser checker](/browser-checker/) tells you which browser and version you're on, which helps when you try a different one.

## Step 1: Turn on microphone access in Windows

Microsoft's page on [microphone permissions](https://support.microsoft.com/windows/turn-on-app-permissions-for-your-microphone-in-windows-94991183-f69d-b4cf-4679-c98ca45f577a) gives the Windows 11 path:

1. Go to **Start** > **Settings** > **Privacy & security** > **Microphone**.
2. Turn on **Microphone access**.
3. Turn on **Let apps access your microphone**.
4. Under **Choose which apps can access your microphone**, turn on each app you want to use.
5. Turn on **Let desktop apps access your microphone**.

Browsers like Chrome and Edge are desktop apps, so that last switch matters for the mic test. The same Microsoft page notes you can't block individual desktop apps from this screen.

If your microphone is built into a webcam, Microsoft says to go to **Privacy & security** > **Camera** and turn on **Camera** as well. Our [webcam test](/webcam-test/) is a quick way to see whether the camera side works too.

On Windows 10, the path is **Settings** > **Privacy** > **Microphone**, where you select **Change** and turn on **Allow apps to access your microphone**.

Run the mic test again.

## Step 2: Pick the right input device and set the level

Windows may be listening to a different input than the one you're speaking into.

1. Go to **Start** > **Settings** > **System** > **Sound**.
2. Under **Input**, pick your microphone under **Choose a device for speaking or recording**.
3. Select **>** next to the device.
4. Under **Microphone test**, select **Start test** and speak. Then select **Stop test** and choose **Play** under **Recorded sample**.
5. If it's too quiet, drag the **Input volume** slider under **Input settings**.

Microsoft's Teams guidance adds one more check: make sure the volume under **Input** isn't muted.

On Windows 10, the labels differ. Microsoft says to use **Choose your input device** and **Test your microphone**, and the **Levels** tab under **Device Properties** has the **Microphone** and **Microphone Boost** sliders.

Run the mic test again.

## Step 3: Windows doesn't list the mic

If no microphone shows up at all, work through these in order.

**Run the troubleshooter.** Go to **Settings** > **System** > **Sound**, scroll to **Advanced**, and under **Troubleshoot common sound problems** choose **Input devices**. On Windows 10 it's **Settings** > **Update & Security** > **Troubleshoot** > **Additional troubleshooters** > **Recording Audio**.

**Check it isn't disabled.** Microsoft's Teams guide says to go to **Advanced** > **More sound settings** on the Sound page, open the **Recording** tab, right-click your mic and select **Enable** if it's disabled.

**Reinstall the audio driver.** Microsoft's steps are:

1. Right-click **Start** and select **Device Manager**.
2. Expand **Sound, video and game controllers**.
3. Right-click your audio device and select **Uninstall device**. Tick **Attempt to remove the driver for this device** if you see it. Windows 10 words that box **Delete the driver software for this device**.
4. Restart the PC.
5. If the device doesn't come back, right-click **Sound, video and game controllers** and select **Scan for hardware changes**.
6. Right-click the audio driver and select **Update driver**.

A Microsoft moderator on the Q&A site also suggests installing optional driver updates under **Settings** > **Windows Update** > **Advanced options** > **Optional updates**. Another helper there recommends getting the audio driver from your PC maker's website.

Run the mic test again after each of these. If nothing appears after all of them, suspect the hardware and contact the maker.

## Step 4: It works in the browser but not in Teams or another app

Once the mic test works, a call can still fail. Each calling app picks its own microphone and has its own permission, so passing the test here doesn't guarantee Teams is listening.

Microsoft's page [My microphone isn't working in Microsoft Teams](https://support.microsoft.com/en-us/office/my-microphone-isn-t-working-in-microsoft-teams-666d1123-9dd0-4a31-ad2e-a758b204f33a) gives the steps:

- **Before a meeting:** select **Settings and more**, then **Settings**, then **Devices**. Under **Audio settings**, choose your mic from the **Microphone** dropdown.
- **Test it:** select **Make a test call** in the same place, follow the Test Call Bot and listen to the playback. The feature is English-only and isn't available in Teams for the web.
- **During a meeting:** select the dropdown arrow next to **Mic**, then **More audio settings**, and confirm the right microphone.
- **Windows permission:** in **Privacy & security** > **Microphone**, make sure **Microsoft Teams (work or school)** is on, along with the other switches from Step 1. If they're already on, turn them off and on again, close all apps and restart.
- **Remote Desktop:** open **Remote Desktop Connection**, go to the **Local Resources** tab, select **Settings** under **Remote audio**, and choose **Record from this computer**.

Other calling apps have a similar microphone setting in their audio options. Pick the same mic that passed the test here.

Microsoft's Teams page doesn't say anything about other apps grabbing the microphone at the same time, so we've left that out.

## Step 5: Headsets and Bluetooth

If the mic still isn't right, look at the device itself.

- **Bluetooth:** Microsoft's Teams page says to make sure the mic is charged and not connected to another device, then reconnect it.
- **Wired headset:** unplug it, plug it back in and try another port. If the headset isn't listed in the dropdown, Microsoft says to unplug and replug it.
- **Another device:** try the same headset on a phone or another PC. If it fails there too, the headset is the fault.
- **Built-in laptop mic:** there's nothing to unplug. If it's missing after the driver steps, contact the laptop's maker, or use the [used laptop checklist](/blog/test-used-laptop-before-buying/) if you're checking a laptop before you buy it.

Our guide to [testing your webcam and microphone](/blog/how-to-test-webcam-and-microphone/) covers the macOS side and a general checklist. When the mic works, rerun the test once more with a recording, so you know what other people will hear.

## FAQ

### Why is my microphone not working on Windows 11?
The usual causes are microphone access switched off in Privacy & security, the wrong input device selected in Settings > System > Sound, a muted headset, or a missing audio driver. Open our mic test first to see whether Windows or only one app is the problem.

### How do I test my microphone on Windows 11?
Go to Settings > System > Sound, pick your mic under Input, select the arrow next to it and press Start test. Speak, press Stop test and play the recorded sample. You can also use our mic test in the browser.

### Why does my mic work but not in Teams?
Teams has its own microphone setting and its own permission. Choose your mic in Settings and more > Settings > Devices, check Microsoft Teams (work or school) is on under Privacy & security > Microphone, and try Make a test call.

### How do I allow microphone access in Windows 11?
Go to Settings > Privacy & security > Microphone. Turn on Microphone access, Let apps access your microphone and Let desktop apps access your microphone, and make sure the app you use is on in the list.

### Why isn't my headset mic detected?
Check the headset's mute button and connection, then look for the mic in Settings > System > Sound. If it isn't listed, run the Input devices troubleshooter, enable it in More sound settings, or reinstall the audio driver in Device Manager.

## Sources

- [Fix microphone problems (Microsoft Support)](https://support.microsoft.com/help/4034886)
- [Turn on app permissions for your microphone in Windows (Microsoft Support)](https://support.microsoft.com/windows/turn-on-app-permissions-for-your-microphone-in-windows-94991183-f69d-b4cf-4679-c98ca45f577a)
- [My microphone isn't working in Microsoft Teams (Microsoft Support)](https://support.microsoft.com/en-us/office/my-microphone-isn-t-working-in-microsoft-teams-666d1123-9dd0-4a31-ad2e-a758b204f33a)
- [Microphone not working on Windows 11, answers (Microsoft Q&A)](https://learn.microsoft.com/en-us/answers/a/12664241)
