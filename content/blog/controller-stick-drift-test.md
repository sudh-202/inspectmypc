---
title: "How to Test Controller Stick Drift on PC (Xbox, PS5, Switch)"
description: "How to test stick drift on PC with a gamepad tester: what the numbers mean, software fixes to try first, and what to do for Xbox, PS5 and Switch controllers."
publishDate: "2026-12-14"
publishAt: "2026-12-14T17:00:00.000Z"
order: 18
category: "How-to"
tools: ["/gamepad-tester/"]
keywords: ["how to test stick drift on pc", "controller drift test", "joystick drift checker", "ps5 controller drift test", "deadzone test"]
related: ["ps5-controller-not-working-on-pc", "mouse-double-clicking-fix", "keyboard-ghosting-test"]
---
Connect the controller, open the [gamepad tester](/gamepad-tester/), press any button, then let go of both sticks and read the number under each one. A healthy stick rests very close to zero. If a stick sits well away from zero while you're not touching it, or the dot creeps across the screen on its own, that's drift.

The test takes about a minute. The more useful part is what you do afterward, because a lot of drift is a setting or a bit of dust and not a dead stick. This guide covers the test, the numbers, and the fixes for Xbox, PlayStation and Switch controllers, in the order that's worth trying them.

## Run the test

1. Plug the controller into the PC by USB cable or pair it over Bluetooth.
2. Open the [gamepad tester](/gamepad-tester/) and press any button. Browsers only reveal a controller after it sends input, so if nothing appears, press a button with the tab in front.
3. Put the controller down or hold it without touching either stick.
4. Read each stick's x and y offset. The tester shows each stick's position from −1 to 1.
5. Now roll each stick slowly around its edge and watch the dot.

The page also draws a dashed inner circle at a 0.1 radius, roughly the size of the dead zone many games use. Leave the tab in front while you test, because some background apps can grab the controller and starve the page of input.

MakeTechEasier's [guide to checking controller dead zones](https://maketecheasier.com/check-controller-deadzones) uses the same visual approach with a different online tester. Each stick is a crosshair with a white dot. Leave the sticks still, where slight jitter is normal, then move them slowly in every direction. The dot should follow your movement. If it stops short when you push all the way, as the author's PS4 stick did at about halfway when pushed straight up, that's a dead zone problem, which is related but not the same as drift.

## What numbers count as drift

Here's the honest part: neither Microsoft, Sony nor Nintendo publishes a threshold for what counts as drift. The figures below are the rules of thumb our tester uses, and individual games apply their own dead zones on top.

| Reading with hands off | What it means | What to do |
|---|---|---|
| Within about 0.05 of zero | Healthy | Nothing |
| Between 0.05 and 0.1 | Borderline | Watch it; a small in-game dead zone will hide it |
| Above roughly 0.1 | Drift that most games will register | Work through the fixes below |
| A dot that wanders or jumps | Worn or dirty sensor | Clean, recalibrate, then consider repair |

Check these other three things while you're there:

- **Full range.** The dot should reach the outer circle in every direction. Many sticks overshoot slightly on the diagonals, which is normal.
- **Smoothness.** Jumps or flicker between center and edge point to a worn sensor.
- **Triggers.** They should rise smoothly from 0 to 1. A trigger that never reaches 0 or stops short of 1 can leave a game thinking you're holding it or never pressing it fully.

Write the number down. You'll want it for comparison after each fix.

## Rule out software first

Drift that shows up in one game but not in the tester points to settings. Drift that shows in the tester too means something deeper, but it can still be software on the PC.

**Close anything that sits between the controller and the game.** A Microsoft Q&A answer on exactly this problem recommends temporarily disabling Steam and third-party controller software. The tester's own FAQ says the same about apps like Steam that can take exclusive control. Run the test with those closed and compare.

**Try a different port and cable.** The same Q&A thread suggests the rear USB ports on a desktop, not the front panel or a hub. For a wired test, use a cable that carries data and not only power.

**Recalibrate in Windows.** Search the Start menu for **Set up USB game controllers**, select your controller, click **Properties**, and open the **Settings** tab. You'll find **Calibrate** and **Reset to default** there, and both are worth a try. MakeTechEasier lists the reset as one of its fixes.

**Check Steam's calibration.** In Steam, go to **Steam** > **Settings** > **Controller** > **General Controller Settings**, select the controller, and click **Calibrate**. The sliders adjust dead zone compensation. If a game ignores it, raise the dead zone in that game's own controller settings, which the Q&A answer above also suggests.

A bigger dead zone hides drift without repairing anything. It's a fine workaround for a few months, and it costs you some fine control near the center of the stick.

## Fixes by controller

### Xbox controllers

1. **Update the firmware.** Plug the controller into a Windows PC with a USB cable, open the **Xbox Accessories** app, select the controller and check for updates. That's the route in this [Microsoft Q&A answer on Series X controller drift](https://learn.microsoft.com/en-us/answers/a/7586950).
2. **Use the app's stick calibration.** [Xbox's announcement](https://news.xbox.com/en-us/2024/02/14/xbox-february-update-rolls-out-2024/) describes a self-calibration tool for Xbox Wireless Controllers in the Accessories app, aimed at minor thumbstick problems such as inconsistent responses. It doesn't fix drift from ordinary wear.
3. **Clean around the base.** The Q&A answer suggests a cotton swab dipped in isopropyl alcohol and a blast of compressed air to clear debris.

If the drift continues, the answer suggests contacting Xbox Support.

### PS5 DualSense controllers

Sony's [DualSense troubleshooting page](https://www.playstation.com/en-us/support/hardware/troubleshoot-dualsense/) gives the reset for stick drift or unresponsive sticks:

1. Turn off the PS5 and unplug the controller's USB cable.
2. Press and hold the reset button, in a small hole beside the Sony logo on the back, for at least 5 seconds. Use a pin or similar tool.
3. Reconnect the controller with the official USB cable and press the **PS** button.

Update the PS5's system software as well; Sony's page links to the steps. If the reset doesn't help, the page lists "Button or analog stick issue" as a repair option and points you to PlayStation Repairs.

### Nintendo Switch and Switch 2 controllers

Nintendo's [calibration page](https://en-americas-support.nintendo.com/app/answers/detail/a_id/22340/~/how-to-calibrate-the-controllers) applies to Joy-Con, the Pro Controller and the Nintendo 64 Controller. Update the system first (**System Settings** > **System** > **System Update**), then:

1. Open **System Settings** > **Controllers and Sensors** > **Calibrate Control Sticks**. On Switch 2, the menu is **Controllers & Accessories**.
2. Fully tilt the stick in any single direction and hold it for a few seconds.
3. Follow the on-screen checks to confirm the stick responds correctly.

Nintendo says that if a Pro Controller's sticks still don't respond correctly after its steps, the controller needs servicing through Nintendo Support.

Switch controllers are the least predictable on a PC. If the tester doesn't see yours after you press a button, do the calibration on the console itself, where the on-screen check works as a test. For other detection problems with PlayStation pads, our guide to a [PS5 controller not working on PC](/blog/ps5-controller-not-working-on-pc/) covers the usual causes.

## When it's the hardware

Run the [gamepad tester](/gamepad-tester/) again after each fix and compare with the number you wrote down. If a reset or calibration pulls the offset back near zero and it stays there for a few days, you're done.

If the offset keeps coming back, or grows, the stick module is worn. Check whether the controller is still under warranty before anything else. The vendor paths above, Xbox Support, PlayStation Repairs and Nintendo Support, are the first stop. Check the warranty terms before you open a controller yourself.

Peripherals fail in other ways too. If the mouse or keyboard are acting up as well, see our guides on [mouse double-clicking](/blog/mouse-double-clicking-fix/) and [keyboard ghosting](/blog/keyboard-ghosting-test/).

## FAQ

### How do I test stick drift on PC?
Connect the controller, open an online gamepad tester and press a button so the browser detects it. Let go of both sticks and read the offset under each one. Close to zero is healthy, and a stick resting well above about 0.1 is drifting.

### What number counts as stick drift?
There's no official figure from Microsoft, Sony or Nintendo. As a rule of thumb, a resting offset under about 0.05 is healthy and above about 0.1 will register in games with small dead zones. Games apply their own dead zones, so the same stick can feel fine in one title and drift in another.

### Can I fix stick drift in software?
Often for mild cases. Update the controller's firmware, recalibrate it in Windows, Steam, the Xbox Accessories app or the Switch menu, and raise the in-game dead zone. A bigger dead zone hides drift without repairing the stick, and worn sticks may drift again.

### Is stick drift caused by dust?
Sometimes. A Microsoft Q&A answer suggests cleaning around the base of the stick with a cotton swab and isopropyl alcohol, plus compressed air. If cleaning doesn't help, the sensor is probably worn.

### Does the tester work with PS5 and Switch controllers?
It works with Xbox and PlayStation controllers and most USB or Bluetooth gamepads. Switch controllers can be harder to get recognized on a PC. If yours doesn't show up, use the Calibrate Control Sticks option on the console instead.

## Sources

- [Microsoft Q&A: Fix stick drift on an Xbox Series X controller in Windows 11](https://learn.microsoft.com/en-us/answers/a/7586950)
- [Microsoft Q&A: Controller stick drift across several controllers on PC](https://learn.microsoft.com/en-us/answers/a/8233018)
- [Xbox Wire: Xbox February Update (stick calibration in the Accessories app)](https://news.xbox.com/en-us/2024/02/14/xbox-february-update-rolls-out-2024/)
- [PlayStation Support: How to troubleshoot DualSense wireless controller issues](https://www.playstation.com/en-us/support/hardware/troubleshoot-dualsense/)
- [Nintendo Support: How to calibrate the controllers on Nintendo Switch](https://en-americas-support.nintendo.com/app/answers/detail/a_id/22340/~/how-to-calibrate-the-controllers)
- [Nintendo Support: How to calibrate the controllers on Nintendo Switch 2](https://en-americas-support.nintendo.com/app/answers/detail/a_id/68192)
- [MakeTechEasier: How to check controller dead zones](https://maketecheasier.com/check-controller-deadzones)
