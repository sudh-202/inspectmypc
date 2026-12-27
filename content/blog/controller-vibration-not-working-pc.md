---
title: "Controller Vibration Not Working on PC? Find the Weak Link"
description: "Controller vibration not working on PC? Test the motors in a browser that supports it, then check the game, Steam, the cable and the Xbox Accessories app."
publishDate: "2027-01-18"
publishAt: "2027-01-18T13:30:00.000Z"
order: 110
category: "Troubleshooting"
tools: ["/gamepad-tester/"]
keywords: ["controller vibration not working pc", "xbox controller not vibrating on pc", "ps5 controller vibration pc", "controller rumble test", "test controller vibration online"]
related: ["ps5-controller-not-working-on-pc", "controller-stick-drift-test", "mouse-scroll-wheel-jumping"]
---
Open our [gamepad tester](/gamepad-tester/) in Chrome or Edge, press a button on the controller and click **Test vibration**. If the controller shakes, its motors work and the fault is in the game or in Steam. If it doesn't, check the connection and the controller's own vibration setting before you blame the motors.

The choice of browser matters. In Firefox this test can't work at all, whatever the state of your controller.

## Which browsers can make a controller vibrate

A web page needs one particular browser feature to run the motors. According to [Mozilla's documentation](https://developer.mozilla.org/en-US/docs/Web/API/Gamepad/vibrationActuator), it is missing from some widely used browsers, and support also depends on the system and the controller. The support data behind that page says:

| Browser | Can it run the main motors? |
|---|---|
| Chrome on a computer | Yes, since version 68 |
| Edge | Yes |
| Safari on a Mac | Yes, since version 16.4 |
| Safari on iPhone and iPad | No |
| Firefox | No |

If the browser lacks the feature, our page shows the label **No vibration API** where the button would be. That says something about the browser and nothing about the controller. Buttons and sticks still work there, so Firefox is fine for the rest of the test.

## Read the result

**It shakes for almost a second.** The test runs both main motors for 0.8 seconds, the strong one at full power and the light one at 60%. You should feel a deep shake on one side and a finer buzz on the other. If one side stays still, that motor is suspect.

**The button is there and nothing happens.** The browser offers the feature, but the command didn't reach the motors. The page can't show an error in this case, so don't take silence as proof of a dead motor. Go through the next section and try again.

**The controller doesn't appear.** Solve that first. For a PlayStation pad, our [PS5 controller guide](/blog/ps5-controller-not-working-on-pc/) has the steps.

**The triggers don't buzz on an Xbox controller.** That is expected here. Xbox controllers have extra motors in the triggers, and our button doesn't use them. Chrome can do it [since version 126](https://developer.chrome.com/release-notes/126), but a page has to ask for it separately.

## No shake in the test: check these

1. **Charge the controller** or put in fresh batteries. Motors need far more power than buttons, so a weak battery may stop them while everything else works.
2. **Use a USB cable** in place of Bluetooth. If it shakes by cable only, the motors are fine and the wireless link or driver is the cause.
3. **Close Steam completely,** from its icon near the clock. Steam can take over a controller, and it's one less thing between the browser and the motors. Reload the page afterwards.
4. **Check the vibration setting in the controller.** An Xbox controller can have vibration [reduced or turned off](https://support.xbox.com/en-US/help/hardware-network/accessories/change-controller-vibration-xbox-one-windows-10) in the Xbox Accessories app. The setting may have been made long ago or by a previous owner. Connect by cable or wireless adapter for this, since Microsoft says most of the app's features [don't work over Bluetooth](https://support.xbox.com/en-AU/help/hardware-network/accessories/xbox-accessories-app).
5. **Update the controller.** The same app installs [firmware updates](https://support.xbox.com/en-US/help/hardware-network/controller/update-xbox-wireless-controller).
6. **Try another device.** A console, a second PC or a friend's laptop will do. If it's still on every one of them, the motors or their wiring have failed.

## It shakes in the test but not in a game

The hardware has passed. Look at the software between the game and the controller, in this order.

**The game's own menu.** Look for Vibration, Rumble, Force feedback or Haptics under Controls or Accessibility. Some games switch it off when they detect mouse input, so test while you hold only the controller.

**Whether the game has rumble at all.** Not every PC game does. Try a second game that you know shakes. If that one works, the first game is the limit.

**Steam.** For games started from Steam, Steam Input can [place an emulated Xbox controller](https://partner.steamgames.com/doc/features/steam_controller/steam_input_gamepad_emulation_bestpractices) between the pad and the game. Open **Steam > Settings > Controller** with the pad connected and check its vibration or rumble options. Then change Steam Input for that one game: if it's on, turn it off, and if it's off, turn it on. Restart the game after each change.

**Other mapping tools.** If a tool such as DS4Windows runs next to Steam Input, both translate the same pad. Use one of them.

**The wrong controller.** Windows games that use Microsoft's XInput can see [up to four controllers](https://learn.microsoft.com/en-us/windows/win32/xinput/getting-started-with-xinput). A receiver, a racing wheel or a virtual pad can take the first place, and the rumble goes there. Disconnect everything else and restart the game.

## PlayStation controllers: rumble and haptics differ

A DualSense can do ordinary rumble and also a finer kind of vibration that Sony calls haptic feedback. Sony says haptic feedback works on PC [only when the game supports it and only over USB](https://www.playstation.com/en-us/support/hardware/pair-dualsense-controller-bluetooth/).

This explains a common complaint: the pad feels rich in one game and flat or silent in the next. Before you hunt for a fault, connect it by cable. If the store page of the game doesn't mention DualSense features, ordinary rumble is the most you can expect.

Our test asks for ordinary rumble. A good result there doesn't prove that haptic feedback will work in a game.

## A quick way to decide

- Shakes in the browser, silent in one game: that game's settings.
- Shakes in the browser, silent in all Steam games: Steam Input.
- Shakes by cable, silent over Bluetooth: driver, firmware or battery.
- Silent in Chrome or Edge, by cable, with Steam closed, on two computers: hardware.

In the last case, hold the controller to your ear and shake it gently. A rattle suggests that a motor's weight has come loose. Check the warranty before you open it. If you can live without rumble, the controller is still good for everything else, and you can make sure of that by working through its buttons and sticks on the same page. The [stick drift guide](/blog/controller-stick-drift-test/) explains the numbers.
