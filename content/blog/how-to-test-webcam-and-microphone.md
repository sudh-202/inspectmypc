---
title: "How to Test Your Webcam and Microphone (and Fix Them When They Don't Work)"
description: "Test your webcam and mic in a browser, Windows, or macOS in under a minute, plus a checklist for when your camera or microphone isn't working."
date: "2026-12-05"
tools: ["/webcam-test/", "/mic-test/", "/browser-checker/"]
---
The fastest way to test a webcam or microphone is to open a browser-based test, allow access when the browser asks, and see whether you get a picture or a moving level meter. Our [webcam test](/webcam-test/) and [mic test](/mic-test/) do exactly that, and the video and audio stay on your device the whole time. Nothing is uploaded or recorded to a server.

If the browser test works, your hardware is fine and any problem is inside a specific app. If it fails, the rest of this guide walks through the built-in Windows and macOS checks and a troubleshooting checklist that covers almost every "my camera isn't working" situation.

## Test in your browser first

A browser test skips app-specific settings. Zoom, Teams, Discord and Meet all have their own device pickers, and it's easy to blame the hardware when the app is just pointed at the wrong device.

1. Open the [webcam test](/webcam-test/) or [mic test](/mic-test/).
2. When the permission prompt appears, choose **Allow**.
3. For the camera, you should see a live preview. For the mic, speak normally and watch the level bar move.
4. If you have more than one camera or microphone, use the device selector to try each one.

If the prompt never appears, or you see an error like "permission denied" or "device not found", jump to the troubleshooting checklist below. Browsers only allow camera and mic access on secure (HTTPS) pages, so a test on a plain HTTP page will fail even when your hardware is fine.

## How to test your webcam and mic on Windows 11

### Camera

1. Open the Start menu and launch the **Camera** app.
2. You should see a live preview within a few seconds. If you have multiple cameras, use the switch-camera button to cycle through them.
3. For extra options, go to **Settings > Bluetooth & devices > Cameras**. This lists connected cameras and lets you adjust settings like brightness for each one.

### Microphone

1. Go to **Settings > System > Sound**.
2. Under **Input**, select the microphone you want to use.
3. Speak and watch the volume bar under the device. If it moves, Windows is receiving audio.
4. Click the microphone to open its properties. Here you can adjust the **Input volume** and use **Test your microphone** to check the level.

## How to test your webcam and mic on a Mac

### Camera

Open **Photo Booth** or **FaceTime**. Either one shows a live preview from the built-in camera or any connected camera. In FaceTime, use the **Video** menu to pick a different camera.

### Microphone

1. Open **System Settings > Sound**.
2. Select the **Input** tab.
3. Choose your microphone from the list and speak. The **Input level** meter should light up.
4. Adjust **Input volume** if the level is barely moving.

## Troubleshooting checklist: why is my camera or mic not working?

Work through these in order. The first three solve most problems.

### 1. Browser site permissions

Every browser remembers whether you allowed or blocked camera and mic access for each site. If you clicked **Block** once, it will keep blocking quietly.

- **Chrome and Edge:** click the icon to the left of the address (a lock or a settings-style icon), then set **Camera** and **Microphone** to **Allow**. Reload the page.
- **Firefox:** click the permissions icon in the address bar and clear the blocked camera or microphone entry, then reload.
- **Safari:** go to **Safari > Settings > Websites**, choose **Camera** or **Microphone** in the sidebar, and set the site to **Allow**.

### 2. Operating system privacy toggles

Both Windows and macOS can block apps from the camera and mic entirely, and the browser can't override that.

**Windows 11:**

1. Go to **Settings > Privacy & security > Camera**.
2. Turn on **Camera access**, **Let apps access your camera**, and **Let desktop apps access your camera**. Most browsers count as desktop apps.
3. Repeat the same steps under **Settings > Privacy & security > Microphone**.

**macOS:**

1. Go to **System Settings > Privacy & Security > Camera**.
2. Turn on the switch for your browser or video app.
3. Do the same under **Privacy & Security > Microphone**.
4. Quit and reopen the app. macOS often won't apply the change until the app restarts.

If your browser isn't in the list at all, open the test page again so the browser asks for access. That request is what adds it to the list.

### 3. Another app is holding the camera

On many systems, only one app can use a camera at a time. If Teams, Zoom, OBS, a game streaming tool or a background app has the camera open, other apps get a black screen or an "in use" error.

- Close video apps completely, including any running in the system tray or menu bar.
- On a Mac, a green dot next to the camera means it's active. On Windows, a camera icon appears in the taskbar notification area when an app is using it.
- If you can't find the culprit, restart the computer.

### 4. Physical shutter or keyboard switch

Many laptops now have a physical privacy shutter that slides over the lens, which gives you a black or gray image rather than an error. Some also have a keyboard key (often an F-key with a camera icon) or a side switch that electrically disconnects the camera. Look for a small slider above the screen and check your laptop's function keys. A few models show an on-screen message when you toggle it.

The same goes for microphones. Some laptops and headsets have a dedicated mute key or switch, and many USB mics have a mute button with a status light.

### 5. Wrong device selected

If you have a headset, a webcam with a built-in mic, and a laptop mic, your app might be listening to the wrong one. Check the device dropdown in the app you're using, and in Windows check **Settings > System > Sound > Input**. On a Mac, check **System Settings > Sound > Input**.

### 6. Drivers (Windows)

If the camera doesn't show up anywhere:

1. Right-click the Start button and open **Device Manager**.
2. Expand **Cameras** (some older devices appear under **Imaging devices**). For microphones, expand **Audio inputs and outputs**.
3. If the device has a warning icon or is missing, right-click it and choose **Update driver**, or **Uninstall device** and then restart so Windows reinstalls it.
4. Check your laptop or webcam manufacturer's support page for a specific driver.

For USB webcams, try a different USB port, ideally one directly on the computer rather than through a hub.

### 7. Bluetooth headset profile switching

This one confuses a lot of people. Most Bluetooth headphones use a high-quality audio profile for listening, but that profile is one-way. When an app turns on the headset's microphone, the headset switches to a "hands-free" profile that carries audio in both directions at noticeably lower quality.

What you'll notice:

- Music or call audio suddenly sounds muffled or tinny when the mic turns on.
- Windows may list the same headset twice, once as headphones and once as a headset or hands-free device.
- If an app is set to the stereo "headphones" entry, there's no mic on that entry to use.

The fix is to pick the hands-free or headset entry as your microphone, or use a separate mic (like the laptop's built-in one) and keep the headset for listening only.

### 8. Check the browser itself

If one browser works and another doesn't, the problem is that browser's settings or an extension. Try a private window with extensions turned off. Our [browser checker](/browser-checker/) shows which browser and version you're running, which helps if you need to update it.

## Still stuck?

If the camera works in the Camera app or Photo Booth but not in your browser, it's a permissions problem. If it fails everywhere, even after a restart, and Device Manager shows no camera, the hardware or its connection may have failed. For a broader look at your system, run the [PC health check](/check-my-pc/).

## FAQ

### Is it safe to test my webcam online?

It depends on the site. On inspectmypc.com, the webcam and mic tests run entirely in your browser, and the video and audio streams never leave your device. Your browser also shows an indicator while the camera or mic is active, and you can revoke access at any time from the site permissions menu.

### Why does my camera show a black screen?

A black screen usually means the privacy shutter is closed, a keyboard camera switch is turned off, or another app is already using the camera. Check for a physical slider above the screen, close other video apps, and restart the computer if needed.

### Why is my microphone not picking up any sound?

The most common causes are a blocked browser permission, the OS privacy setting turned off, the wrong input device selected, or input volume set too low. On Windows check Settings > Privacy & security > Microphone and Settings > System > Sound. On a Mac check System Settings > Privacy & Security > Microphone and Sound > Input.

### Why does my Bluetooth headset sound bad when I use the mic?

When the microphone turns on, most Bluetooth headsets switch to a hands-free profile that supports two-way audio but at lower quality. To keep good sound, use a different microphone and leave the headset in its stereo listening mode.
