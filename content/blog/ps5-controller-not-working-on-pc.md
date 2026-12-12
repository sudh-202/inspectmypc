---
title: "PS5 Controller Not Working on PC? Fixes That Work"
description: "PS5 controller not working on PC? Check whether Windows sees it first, then fix Bluetooth, USB, Steam Input and game support problems, step by step."
publishDate: "2026-12-15"
publishAt: "2026-12-15T05:30:00.000Z"
order: 19
category: "Troubleshooting"
tools: ["/gamepad-tester/", "/check-my-pc-specs/", "/check-my-pc/"]
keywords: ["ps5 controller not working on pc", "dualsense not detected windows 11", "ps5 controller bluetooth pc", "ps5 controller works in steam but not games", "ds4windows dualsense"]
related: ["controller-stick-drift-test", "how-to-check-pc-specs", "how-to-test-webcam-and-microphone"]
---
Most PS5 controller problems on PC fall into one of three buckets: Windows doesn't see the controller at all, Windows sees it but Steam or another program is fighting over it, or the game simply doesn't support the DualSense properly. The quickest way to tell which one you have is to open the [gamepad tester](/gamepad-tester/) and press a button.

If the controller shows up there and every button lights up, your cable, Bluetooth link and drivers are fine, and the fix is in the game or in Steam. If it doesn't show up, the problem is the connection, and that's where to start.

## Step one: check whether the PC sees the controller

1. Connect the controller by USB cable or Bluetooth.
2. Open the [gamepad tester](/gamepad-tester/) and keep that browser tab in front.
3. Press any button on the controller.

Browsers only reveal a controller after you press something on it, so a blank page right after connecting doesn't mean much. Press a button first. Once it appears, you'll see live stick positions, trigger values and every button, with pressed buttons turning green.

Here's what the result tells you.

| What you see in the tester | What it usually means | Go to |
|---|---|---|
| Controller listed, buttons respond | Connection and drivers are fine | Game and Steam section |
| Nothing listed, over Bluetooth | Pairing failed or the controller is paired elsewhere | Bluetooth section |
| Nothing listed, over USB | Bad cable, port or driver entry | USB section |
| Listed, but stick or trigger values look wrong | Possibly a hardware fault | [Stick drift guide](/blog/controller-stick-drift-test/) |

One more thing before you start swapping cables. Sony lists 64-bit Windows 10 and Windows 11 as the supported systems for the DualSense. If you're not sure what you're running, the [PC spec checker](/check-my-pc-specs/) shows your Windows version.

## Fix a DualSense that won't pair over Bluetooth

Pairing a PS5 controller to a PC works differently from pairing it to a console. [Sony's PC pairing guide](https://www.playstation.com/en-gb/support/hardware/pair-dualsense-controller-bluetooth/) gives these steps.

1. Make sure the player indicator light is off. If it's on, hold the PS button until it goes out, and unplug any USB cable.
2. Hold the **Create** button, then hold the **PS** button until the light bar starts blinking. That's pairing mode.
3. On the PC, open **Settings** > **Bluetooth & devices** and make sure **Bluetooth** is **On**.
4. Select **Add device**, choose **Bluetooth**, and pick the controller from the list. Select **Done** when it finishes.

Those PC-side steps come from [Microsoft's Bluetooth pairing page](https://support.microsoft.com/en-us/windows/pair-a-bluetooth-device-in-windows-2be7b51f-6ae9-b757-a3b9-95ee40c3e242). If the controller doesn't appear, Microsoft suggests selecting **Show all devices**. A desktop with no Bluetooth built in also needs a USB Bluetooth adapter.

The common reasons pairing fails:

- **The PS5 is still on.** A controller only pairs with one device at a time, and a console nearby can grab it. SlashGear's guide says to power the console off completely before pairing to a PC.
- **It's still remembered by the PC from an earlier attempt.** Sony says that each time you change devices you must pair the controller again. Remove the old entry in **Bluetooth & devices** and start over from step 1.
- **The controller wasn't actually in pairing mode.** After holding Create and PS, the light bar should be blinking. If it isn't, turn the controller off and repeat the steps.

If you share one controller between a PC, a phone and a console, Sony also describes pairing slots. Holding an action button plus the PS button for over five seconds lets you choose a slot, with Triangle for slot 1, Circle for slot 2, Cross for slot 3 and Square for slot 4. Most people never need it, but it saves re-pairing every time you switch.

## Fix a DualSense that won't work over USB

Plug it in with a USB-C cable that carries data, not just power. Charge-only cables exist, and swapping to a different USB-C cable was part of one Microsoft advisor's fix in the thread below.

Try a different cable and a different port, ideally one on the back of a desktop. If you have a second PC handy, plug it in there too. In one [Microsoft Q&A thread](https://learn.microsoft.com/en-us/answers/questions/4175506/ps5-controller-is-not-working-anymore-as-it-used-t), the same DualSense worked on another computer, which pointed the finger at the first PC's setup and not the controller.

That thread also shows something that confuses people. Over USB, the poster's DualSense appeared under the **Audio** section of Windows settings, and under **Input** when connected by Bluetooth. The DualSense has a headset jack that works over a wired connection, so an audio entry on its own isn't proof of a fault. Judge it by what the tester shows.

When Windows has clearly got a bad entry for the controller, the advice in that thread was to clear it out:

1. Close Steam.
2. Open **Control Panel** > **Hardware and Sound** > **Devices and Printers**.
3. Right-click the **Wireless Controller**, choose **Remove device**, and tick the option to delete the driver.
4. Plug the controller back in, ideally with a different USB-C cable, so Windows sets it up again.

Nobody in the thread claimed this fixes everything. One reply said a similar fix worked for a while before the problem returned, so treat it as a reset, not a cure. If it keeps coming back, look at what else is touching the controller, covered next.

One detail from Sony: haptic feedback and the headset jack only work on PC with a wired connection. If the vibration feels flat over Bluetooth, that's by design.

## It works in the tester but not in the game

This is the most common version of the problem, and it usually isn't a fault with the controller.

**Check the game's controller support first.** Open the game's Steam store page and look for the **Controller Support** line. It says either full or partial support. Sony's guide points to the same place. Games that accept generic controllers will work with the DualSense, but some games only understand Xbox-style input and ignore everything else.

**Then look at Steam Input.** Steam can take over any controller you plug in and translate it into whatever the game expects. In Steam, go to **Steam** > **Settings** > **Controller**, as described in [Valve's Steamworks guide](https://partner.steamgames.com/doc/features/steam_controller/getting_started_for_players). For PlayStation controllers, Valve says to make sure the matching configuration support box is checked. Labels shift between Steam versions, so look for the entry that mentions PlayStation.

Steam Input can also be the cause. SlashGear notes that a game's built-in DualSense features, such as the touchpad, motion and haptics, work best when external input tools like Steam Input are switched off. So if a game with proper DualSense support behaves oddly, try turning that Steam setting off. If a game with no PlayStation support ignores the controller, try turning it on.

Only change one thing at a time, and test after each change. Otherwise you won't know which switch did it.

**Third-party mappers.** Tools such as DS4Windows exist for games that only accept Xbox controllers. The DS4Windows site describes it as an open-source input mapper that can present your controller to games as an Xbox 360 pad, and says it handles DualSense controllers too. If you use it alongside Steam Input, expect the two to conflict, since both are trying to reshape the same inputs. Pick one.

## Update the firmware and reset the controller

If nothing above helped, two more things are worth a try.

**Update through Sony's PC app.** [Sony's DualSense page](https://www.playstation.com/en-gb/support/hardware/pair-dualsense-controller-bluetooth/) says to download the PlayStation Accessories app from the PlayStation site and use it to update the controller. Don't unplug the controller or shut the PC down while it's updating.

**Reset it.** Sony's [troubleshooting page](https://www.playstation.com/en-us/support/hardware/troubleshoot-dualsense/) describes a reset: disconnect the USB cable, find the small reset button in the hole next to the Sony logo on the back, and press and hold it with a pin or similar tool for at least five seconds. Sony's steps are written for a console, and sources disagree on whether a reset clears the pairing, so be ready to pair the controller with your PC again.

If the controller still won't connect after a reset, or you're seeing disconnects, a button fault or a battery issue, Sony points to PlayStation Repairs. At that point, try the controller on a second device before you blame the PC. If you end up asking a forum for help, a [PC health report](/check-my-pc/) gives you the Windows and hardware details people will ask for.

## FAQ

### Why is my PS5 controller not working on my PC?
The usual causes are a charge-only USB cable, a failed Bluetooth pairing, Steam Input taking over the controller, or a game that doesn't support the DualSense. Open an online gamepad tester and press a button. If the controller appears, the connection is fine and the problem is the game or Steam.

### How do I connect a PS5 controller to a PC with Bluetooth?
Turn the controller off, hold the Create button, then hold the PS button until the light bar blinks. On the PC, open Settings, then Bluetooth & devices, select Add device, choose Bluetooth and pick the controller. Switch the PS5 itself off first so it doesn't grab the controller.

### Why does my PS5 controller work in Steam but not in other games?
Steam can translate the controller for games it manages through Steam Input. A game that doesn't use it has to understand the DualSense by itself, or accept generic controllers, or you need a mapper such as DS4Windows that makes the controller look like an Xbox pad.

### Do I need DS4Windows for a PS5 controller?
Not for most modern games. Windows pairs the controller without it, and Steam Input handles many titles. DS4Windows is for games that only recognize Xbox controllers, and you shouldn't run it at the same time as Steam Input for the same controller.

### Why is my PS5 controller listed as audio on Windows?
The DualSense has a headset jack that works over a wired connection, and one Microsoft Q&A poster saw their controller under Audio over USB. An audio entry alone isn't proof of a fault, so check an online gamepad tester instead.

## Sources

- [How to use DualSense wireless controllers with PC, Mac and mobile devices (PlayStation Support)](https://www.playstation.com/en-gb/support/hardware/pair-dualsense-controller-bluetooth/)
- [How to troubleshoot DualSense wireless controller issues (PlayStation Support)](https://www.playstation.com/en-us/support/hardware/troubleshoot-dualsense/)
- [Pair a Bluetooth device in Windows (Microsoft Support)](https://support.microsoft.com/en-us/windows/pair-a-bluetooth-device-in-windows-2be7b51f-6ae9-b757-a3b9-95ee40c3e242)
- [PS5 controller is not working anymore (Microsoft Q&A)](https://learn.microsoft.com/en-us/answers/questions/4175506/ps5-controller-is-not-working-anymore-as-it-used-t)
- [Steam Controller Getting Started for Players (Steamworks Documentation)](https://partner.steamgames.com/doc/features/steam_controller/getting_started_for_players)
- [How to connect a PS5 controller to a PC (SlashGear)](https://www.slashgear.com/1317267/how-to-connect-ps5-controller-pc/)
- [DS4Windows](https://ds4-windows.com/)
