---
title: "Headset Mic Not Detected on a PC: Check the Plug First"
description: "Headset mic not detected, but the sound works? Check if you need one plug or two, then the USB or Bluetooth setup, and confirm the fix with our mic test."
publishDate: "2027-01-09"
publishAt: "2027-01-09T05:30:00.000Z"
order: 93
category: "Troubleshooting"
tools: ["/mic-test/", "/speaker-test/"]
keywords: ["headset mic not detected", "headset mic not working one plug", "trrs splitter for pc headset", "bluetooth headset mic hands free", "usb headset mic not showing"]
related: ["microphone-not-working-windows-11", "how-to-test-webcam-and-microphone"]
---
If you can hear sound but the PC doesn't find the headset's microphone, look at the plug before you touch a driver. A headset with one 3.5 mm plug needs a combined headset socket, and most of the "missing mic" cases on desktops are that plug sitting in a headphones-only socket.

USB and Bluetooth headsets fail for different reasons, so go to the part that matches yours.

## See what the PC finds

Plug in or connect the headset, open our [mic test](/mic-test/) and press **Start microphone**. Then look at three things on the page:

- **Microphones found** counts the inputs the browser can see.
- The dropdown lists them by name. It appears when there's more than one.
- **Device** shows which one you're testing right now.

A laptop or webcam has its own mic, so a moving meter doesn't prove that the headset works. Tap the headset's mic with a fingernail. If the meter jumps, that's the one you're testing. If it only reacts when you tap the laptop, the headset isn't being used.

## Wired headset: count the rings

Look at the metal tip of the plug. The black rings divide it into contacts.

| Plug | Contacts | Carries |
|---|---|---|
| Two rings | 3 | Stereo sound only, or a mic only |
| Three rings | 4 | Stereo sound and the mic together |

Now look at the computer. One socket with a headset symbol takes the four-contact plug. Two sockets, one for headphones and one for a mic, each want a three-contact plug. Microsoft's [sound help page](https://support.microsoft.com/en-us/windows/hardware/audio/fix-sound-or-audio-problems-in-windows) says green is usually the output and pink is usually the mic input.

That gives four combinations:

| Headset | Computer | What to do |
|---|---|---|
| One plug, three rings | One headset socket | Works directly. Push the plug all the way in |
| One plug, three rings | Separate green and pink sockets | Needs a headset splitter |
| Two plugs | Separate green and pink sockets | Works directly. Don't swap the plugs |
| Two plugs | One headset socket | Needs the opposite adapter |

The two adapters look alike and are easy to mix up. StarTech's [splitter for a one-plug headset](https://www.startech.com/en-us/products/muyhsfmm) shows what to look for in the first case: one four-contact socket for the headset, and two three-contact plugs for the PC. A headphone splitter that lets two people listen has the same shape but no mic contact, so it won't help.

One more detail for older or unusual headsets: there are two ways to wire the four contacts, called CTIA and OMTP. StarTech's page says its adapter is made for CTIA, and that headsets using only OMTP may have sound or mic problems with it.

If the plug and socket match and the mic still isn't there, pull the plug out, close any app that uses sound, and push it in again until it clicks. If a small window asks what you plugged in, choose headset and not headphones. Then try the headset on a phone or another laptop with a combined socket. A headset that fails there too has a broken mic, cable or inline mute switch.

## USB headset: it should show up by itself

A USB headset, or one with a USB dongle, has its own sound hardware. It doesn't use the PC's sockets or their driver at all. So if it's missing, the connection is the first suspect.

1. Plug it straight into the PC, not into a hub, monitor or keyboard.
2. Try a second port.
3. Go to **Settings** > **System** > **Sound** and look under **Input**. The headset should be listed by name.
4. Select it. Make sure that apps and Windows are allowed to use it for audio.

If it shows under **Output** but not under **Input**, reinstall it. In **Device Manager**, open **Sound, video and game controllers**, right-click the headset and select **Uninstall device**. Restart, and Windows sets it up again.

This independence is also a useful trick. If the PC's own socket is worn out, a USB headset or a small USB sound adapter goes around it.

## Bluetooth headset: two modes, one mic

A Bluetooth headset can connect in two ways. Microsoft's Windows team explains them in [a post about Bluetooth audio](https://techcommunity.microsoft.com/blog/windowsosplatform/cutting-the-wire-without-cutting-the-audio-quality/4447942):

- **Music mode (A2DP)** has good stereo sound, and no microphone.
- **Hands-free mode (HFP)** has the microphone, with mono sound of lower quality.

So there are two different complaints here, and only one of them is a fault.

**"My music sounds terrible when a call starts."** That's hands-free mode doing its job. The sound comes back when the app lets go of the mic. If you want good sound during a call, choose the laptop's built-in mic as the input and keep the headset for listening.

**"The headset plays music but isn't in the mic list."** Windows is only using the music side. Try this in order:

1. Check that the headset isn't connected to your phone at the same moment.
2. Go to **Settings** > **System** > **Sound**. Under **Input**, select the headset. If it isn't there, select **Add device** and follow the prompts, which is [Microsoft's route for a Bluetooth mic](https://support.microsoft.com/en-us/windows/hardware/drivers/how-to-set-up-and-test-microphones-in-windows).
3. If that doesn't help, remove the headset under **Settings** > **Bluetooth & devices** > **Devices**, put it in pairing mode, and add it again.
4. Read the headset's manual. Some headphones have no microphone at all.

### The newer way: LE Audio

Newer hardware can avoid the choice between good sound and a mic. The same Microsoft post says Windows 11 can keep stereo sound while the mic is on if the headset and the PC both support Bluetooth LE Audio, Windows 11 is on version 24H2 with current updates, and the PC maker has supplied a matching Bluetooth audio driver. Microsoft adds that not every PC with Bluetooth LE supports LE Audio. Both sides need it, so a new headset alone may change nothing.

## Prove it works

Go back to the mic test and choose the headset by name. Do the fingernail check, then press **Record 5 s & play back** and listen. A good headset mic sounds closer and has less room echo than a laptop mic.

If the headset passes here and one game or call app still can't hear you, the app has its own input setting. If the headset is in the list but the meter stays flat, a permission or mute is the more likely cause, and our [Windows 11 microphone guide](/blog/microphone-not-working-windows-11/) goes through those. While the headset is connected, a run through **Left only** and **Right only** in the [speaker test](/speaker-test/) tells you whether both ears work too.
