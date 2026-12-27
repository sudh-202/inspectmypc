---
title: "Sound Only From One Side? How to Find the Fault"
description: "Sound only from one side of your headphones or speakers? Swap sides, run a left and right test, then check balance, mono audio and the plug before you buy."
publishDate: "2027-01-12"
publishAt: "2027-01-12T13:30:00.000Z"
order: 99
category: "Troubleshooting"
tools: ["/speaker-test/"]
keywords: ["sound only from one side", "one earbud not working on pc", "headphones only work in one ear", "left speaker not working windows 11", "mono audio windows 11"]
related: ["headset-mic-not-detected", "microphone-not-working-windows-11", "test-used-laptop-before-buying"]
---
Sound from only one side is usually a plug that isn't fully in, a balance slider that has moved, an earbud that didn't connect, or a broken cable. Try the same headphones on another device first: if the same side is silent there, they're faulty, and no computer setting will help.

If they work on the other device, the problem is in your computer, and the checks below find it.

## Test each side by itself

Music is a poor test, because some songs put an instrument on one side on purpose. Use our [speaker test](/speaker-test/) instead. Set your volume low, then:

1. Press **Left only**. You should hear a two-second tone on the left and nothing on the right.
2. Press **Right only** and compare the loudness.
3. Run the **panning sweep**, a tone that glides from left to right and back. Listen for a point where it drops out.

What you hear tells you where to look:

| What you hear | Likely cause |
|---|---|
| One tone is silent | Plug, cable, driver unit or balance |
| One tone is there but weaker | Balance, or dirt in the earpiece |
| Both tones play in both ears | Mono audio is on |
| Left plays on the right side | Cable or speakers swapped, or headphones on backwards |
| Both sides are fine here | The song, video or app is the cause |
| It crackles when you touch the plug | Worn plug or socket |

The test can't measure your speakers. It only sends a clean signal to one side, and your ears do the rest.

## Swap things to corner the fault

Swapping takes a minute and beats an hour of settings.

**Wired headphones:** plug them into a phone or another computer. Then plug a second pair into this computer. If the silence follows the headphones, they're broken. If it stays with the computer, it's a setting or the socket.

**Desktop speakers:** swap the left and right cables at the back. If the silent side moves to the other speaker, the speaker is fine, and the signal or cable on that channel is missing. If the same speaker stays silent, that speaker is dead.

**Laptop speakers:** plug in headphones. If both ears play, Windows is sending both channels, and one of the built-in speakers has failed or come loose.

## Look at the plug and the socket

A 3.5 mm plug that's a millimeter short of its end position can touch only one of the two sound contacts. Push it in until it clicks. Take off a thick phone case if it keeps the plug out.

Then turn the plug slowly while the left and right tones play. If the missing side comes and goes, something is worn. A second pair tells you which part: if it does the same in this socket, the socket is worn.

With the power off, look into the socket with a light. Pocket fluff packs down at the bottom and holds the plug out. A wooden toothpick gets it loose. Don't use metal.

Earpieces also block up. On earbuds, one side that has become quiet over some weeks is often wax in the mesh. Clean it the way the maker describes.

## Balance and mono in Windows 11

Two settings can cause this, and Microsoft describes both on its page about [audio in one channel](https://support.microsoft.com/en-us/windows/hardware/bluetooth/fix-bluetooth-audio-only-playing-in-one-channel). It's written for Bluetooth, but the settings apply to wired sound too.

**Balance**

1. Go to **Start** > **Settings** > **System** > **Sound**.
2. Under **Output**, select the device you're listening to.
3. Under **Output settings**, find **Volume** and set **Left** and **Right** to the same number.

Windows keeps this for each device. Your headphones can be off balance while the speakers are fine, so check the one that's playing.

**Mono audio**

On the same **Sound** page, look for the **Mono audio** switch. With mono on, both sides get the same mix. That doesn't make a side silent, but it explains why left and right sound the same in the test. Turn it off to get stereo back.

**Format**

Microsoft's page also suggests choosing **2 channels, 16 bit, 48000 Hz (DVD Quality)** under **Format** in the output settings. A format with one channel can't carry stereo.

If those are right, set **Audio enhancements** to **Off** under the same device and test again. Surround and "3D" effects from your PC maker's own audio app can also move sound to one side, so switch those off as well.

## The same settings on a Mac and an iPhone

- **Mac balance:** **System Settings** > **Sound** > **Output**, select your device, and move the [**Balance** slider](https://support.apple.com/guide/mac-help/change-the-sound-output-settings-mchlp2256/mac) to the middle.
- **Mac mono:** **System Settings** > **Accessibility** > **Audio** > [**Play stereo audio as mono**](https://support.apple.com/guide/mac-help/change-audio-settings-for-accessibility-unac611/mac).
- **iPhone:** **Settings** > **Accessibility** > **Audio & Visual** has [both **Mono Audio** and the balance slider](https://support.apple.com/guide/iphone/adjust-audio-settings-iphb80ab7516/ios).

## Wireless earbuds: the second bud didn't join

True wireless earbuds are two separate devices, and sometimes only one of them connects. Microsoft's steps are to remove the pair and add it again:

1. Go to **Settings** > **Bluetooth & devices** > **Devices**.
2. Select the earbuds, then **Disconnect** and **Remove Device**.
3. Put both buds in their case. Check that both charging lights come on. A bud that doesn't charge is a simple reason for silence.
4. Put them in pairing mode, then choose **Add device** > **Bluetooth** and select them.
5. If Windows asks about the second bud, connect that one too.

If one bud stays silent on your phone as well, reset the pair as its manual describes before you call it broken.

## Only in one app or one video

When the tones play on both sides, the hardware is fine. Open the same video in another browser or on your phone. Many old recordings, and videos made with a mic on one channel, really do have sound on one side only.

This is where mono is useful. Turn **Mono audio** on while you watch, and you'll hear the one channel in both ears. It's also a fair stopgap for headphones with one dead side: you lose stereo, but you no longer miss half of the conversation.

## Repair or replace

If the same side is silent on every device, a cable break near the plug is the usual reason on wired headphones. Bend the cable gently near the plug and near the earcup while a tone plays. If the sound flickers, you've found the place. Headphones with a removable cable only need a new cable. For the rest, check the warranty before you open anything.

A worn laptop socket costs more to repair than the way around it. A small USB sound adapter or a Bluetooth headset doesn't use the socket at all. If you use a headset, check the mic after the change as well. [Which plug a headset needs](/blog/headset-mic-not-detected/) explains the adapters.
