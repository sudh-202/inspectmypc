---
title: "Xbox Controller Not Detected on PC? Fix Each Connection"
description: "Xbox controller not detected on PC? Find out whether Windows, the browser or one game misses it, and fix the cable, Bluetooth, adapter or Steam Input."
publishDate: "2027-01-19"
publishAt: "2027-01-19T13:30:00.000Z"
order: 113
category: "Troubleshooting"
tools: ["/gamepad-tester/"]
keywords: ["xbox controller not detected on pc", "xbox controller not connecting to pc", "xbox controller bluetooth windows 11", "xbox wireless adapter not working", "steam not detecting xbox controller"]
related: ["controller-vibration-not-working-pc", "controller-stick-drift-test", "ps5-controller-not-working-on-pc"]
---
Connect the controller with a USB cable that can carry data, then press a button in our [gamepad tester](/gamepad-tester/). If it appears there, Windows detects it and your problem is wireless, Steam or the game. If it doesn't appear even by cable, try another cable first, because many cables that charge a controller can't do anything else.

## Find out who can't see it

"Not detected" can mean three different things. Check them from the bottom up.

1. **Does Windows see it?** Open **Settings > Bluetooth & devices** and look for the controller. You can also search the Start menu for **Set up USB game controllers**, which lists every pad Windows can use.
2. **Does a browser see it?** Open the [tester](/gamepad-tester/), keep that tab in front and **press a button**. Browsers [hide a controller until you use it](https://developer.mozilla.org/en-US/docs/Web/API/Gamepad_API/Using_the_Gamepad_API), so an empty page before the first press means nothing.
3. **Does the game see it?**

| Windows | Tester | Game | Go to |
|---|---|---|---|
| No | No | No | The section for your connection |
| Yes | No | No | Restart the PC, close Steam, then test again. After that, "Reinstall it" |
| Yes | Yes | No | "Steam and games" |
| Yes | Yes | Sometimes | "It connects, then drops" |

## By cable

- **Change the cable.** A cable that came with a power bank or a lamp often has no data wires. If the controller lights up but Windows makes no sound and lists nothing, suspect the cable.
- **Use a port on the PC itself,** not a hub, a monitor or the front panel of an old case.
- **Listen for the Windows connection sound** when you plug it in. No sound on two ports and with two cables points to the controller's socket.

Get the cable working before you try wireless, even if you never want to play with it. It tells you that the controller works, and it's the way to update it.

## By Bluetooth

**Make sure the controller has Bluetooth.** Early Xbox One controllers don't. Look at the plastic around the Xbox button. Microsoft explains that on Bluetooth models [it's part of the front faceplate](https://support.xbox.com/en-US/help/hardware-network/accessories/connect-and-troubleshoot-xbox-one-bluetooth-issues). On models without Bluetooth, it belongs to the top piece with the bumpers. Controllers that came with an Xbox Series X or S have Bluetooth. If yours doesn't, you need a cable or the wireless adapter.

**Pair it again from the start.**

1. In **Settings > Bluetooth & devices**, find an old entry for the controller and [remove it](https://support.microsoft.com/en-us/windows/hardware/bluetooth/fix-bluetooth-problems-in-windows).
2. Turn off any Xbox console nearby. The controller may keep connecting to it.
3. Turn the controller on, then hold the small **Pair** button on its top edge until the Xbox button flashes quickly.
4. Select [Add device, then Bluetooth](https://support.microsoft.com/en-us/windows/pair-a-bluetooth-device-in-windows-2be7b51f-6ae9-b757-a3b9-95ee40c3e242), and choose the controller. If it's not in the list, select **Show all devices**.

If the button stops flashing before Windows finds it, hold Pair again.

**Check the PC's side.** If no Bluetooth device pairs, the controller isn't the problem. Microsoft's Windows 11 advice starts with the Bluetooth troubleshooter in the **Get Help** app. It also warns that devices in USB 3.0 ports can disturb Bluetooth when they're too close.

## With the Xbox Wireless Adapter

The adapter doesn't use Bluetooth, so don't look for the controller under **Add device**. You pair the two directly: press the button on the adapter, then hold **Pair** on the controller. The flashing stops when they have found each other.

If nothing happens:

- Move the adapter to another USB port. An extension cable that brings it out from behind the PC can help with range.
- Open **Device Manager** and look for the adapter. If it has a warning sign or is listed as unknown, run **Windows Update** so that Windows can fetch its driver.
- See [Microsoft's page for the adapter](https://support.xbox.com/en-US/help/hardware-network/accessories/troubleshoot-xbox-wireless-adapter-for-windows), which covers an adapter that doesn't install, doesn't pair or loses the connection.

Some PCs have Xbox Wireless [built in](https://support.xbox.com/en-US/help/hardware-network/controller/connect-xbox-wireless-controller-to-pc) and need no adapter.

## Update the controller

Outdated firmware is worth ruling out for any connection. Install the **Xbox Accessories** app from the Microsoft Store, connect the controller by cable or adapter, and let the app [check for an update](https://support.xbox.com/en-US/help/hardware-network/controller/update-xbox-wireless-controller). Don't unplug it during the update.

It can also go the other way. If Bluetooth trouble began right after an update, Microsoft lets you [go back to an earlier version](https://support.xbox.com/en-US/help/hardware-network/accessories/controller-firmware-reversion) in the same app.

## Reinstall it

When Windows lists the controller but nothing can use it, make Windows set it up again:

1. Connect it by cable. Right-click **Start** and open **Device Manager**.
2. Find the controller. It may be under a heading for Xbox peripherals or under **Human Interface Devices**. Unplug it and see which entry disappears.
3. Right-click it, select [Uninstall device](https://support.microsoft.com/en-us/windows/update-drivers-through-device-manager-in-windows-ec62f46c-ff14-c91d-eead-d7126dc1f7b6) and confirm.
4. Unplug the controller, restart the PC and plug it in again.

## Steam and games

If the tester shows the controller and a game doesn't, the connection is good. Leave the drivers alone.

**In Steam,** open **Steam > Settings > Controller** with the pad connected. If Steam lists it, the rest depends on Steam Input. On Windows, Steam Input works by [giving the game an emulated Xbox controller](https://partner.steamgames.com/doc/features/steam_controller/steam_input_gamepad_emulation_bestpractices). That helps games that know no other pad. For a game that already handles an Xbox controller well, it can lead to double input or none. Change the Steam Input setting for that one game, restart the game and compare.

**Outside Steam,** Steam's help doesn't normally reach the game. Close Steam completely and test again.

**In the game,** check three things:

- It supports controllers at all. Look for controller support on the store page.
- It was started after the controller was connected. Some games look for one only at launch.
- No other pad is ahead of yours. Games that use XInput see [up to four controllers](https://learn.microsoft.com/en-us/windows/win32/xinput/getting-started-with-xinput), and some listen only to the first. Unplug wheels, receivers and virtual pads.

## It connects, then drops

Start with fresh batteries or a full charge. Then shorten the distance and move the adapter or Bluetooth stick away from USB 3.0 drives. If it drops only by cable, wiggle the plug gently at the controller while the tester is open. If the controller vanishes from the page, the socket or cable is loose.

If it also drops on a second PC, the fault travels with the controller, and it's time to look at the warranty. If only the rumble is missing, see our guide to [controller vibration](/blog/controller-vibration-not-working-pc/).
