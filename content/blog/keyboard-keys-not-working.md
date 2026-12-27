---
title: "Some Keyboard Keys Not Working? Find the Cause First"
description: "Some keyboard keys not working? A one-minute key test tells you whether to look at Windows settings, the driver, dirt under the key or a failed keyboard."
publishDate: "2027-01-06"
publishAt: "2027-01-06T05:30:00.000Z"
order: 86
category: "Troubleshooting"
tools: ["/keyboard-tester/"]
keywords: ["some keyboard keys not working", "laptop keys not working", "keyboard key not responding", "certain keys on keyboard not working windows 11", "keyboard tester"]
related: ["keyboard-ghosting-test", "test-used-laptop-before-buying", "how-to-test-webcam-and-microphone"]
---
When only some keys are dead, the cause is usually dirt or a worn key, or a Windows setting that ignores short presses. Press the bad key in our [keyboard tester](/keyboard-tester/) first. If it lights up there, the keyboard works and the fault is in an app or shortcut. If it stays grey, work through the steps below in order.

## Split the problem in one minute

Open the tester, click the page and press each bad key three times: a quick tap, a normal press, and a press held for two seconds. A held key turns blue and a key that has registered turns green.

| What you see | Where the fault is | Go to |
|---|---|---|
| Lights up on every press | An app, a game binding or a shortcut | "The key works here but not in your app" |
| Lights up only when you hold it | Filter keys, or a weak contact | Step 1, then step 4 |
| Lights up only when you press hard or off-centre | Dirt or wear under the key | Step 4 |
| Never lights up, and neighbouring keys are fine | That key, or something that remaps it | Steps 2 to 5 |
| Several keys fail after a spill | Liquid damage | "After a spill" |
| Fails only while other keys are held | Rollover limit | Our [ghosting guide](/blog/keyboard-ghosting-test/) |
| Nothing lights up at all | Connection, battery or the whole keyboard | Steps 2 and 3 |

Some keys stay grey on a healthy keyboard. **Fn** is handled inside the keyboard, **Print Screen** may never reach a web page, and Windows or the laptop's own software may take media keys before the browser sees them. Test those by what they do.

## Step 1: Turn off Filter keys

Filter keys makes Windows [ignore brief or repeated keystrokes](https://support.microsoft.com/en-us/windows/make-your-mouse-keyboard-and-other-input-devices-easier-to-use-10733da7-fa82-88be-0672-f123d4b3dcfe). With it on, a quick tap can vanish while a long press works, which feels exactly like a failing keyboard.

It is easy to switch on by accident. Microsoft's developer documentation says holding the [right Shift key for eight seconds](https://learn.microsoft.com/en-us/windows/win32/api/winuser/ns-winuser-filterkeys) can toggle it.

On Windows 11, open **Settings > Accessibility > Keyboard** and turn off **Filter keys**. Then repeat the quick tap in the tester. If the key now answers, you are finished.

## Step 2: Swap one thing

This step decides whether to blame the keyboard or the PC, and it costs nothing.

- **External keyboard:** plug it into another computer. If the same keys fail there, the keyboard is at fault. If they work, the fault is on your PC.
- **Laptop keyboard:** plug in any USB keyboard. If its keys work and the built-in ones don't, Windows is handling key presses correctly.
- **Wireless keyboard:** charge it or change the batteries, then retest near the receiver.
- **USB keyboard on a hub or dock:** connect it straight to the PC.

If you have no second keyboard, press **Windows + Ctrl + O** for the on-screen one. It lets you type a password that contains the dead letter while you work on the fault.

## Step 3: Test a laptop keyboard before Windows starts

A key that fails outside Windows can't be a Windows problem. Restart the laptop and open its startup or BIOS menu, then use the bad keys there if the menu allows it.

HP describes a version of this check in its [notebook keyboard guide](https://support.hp.com/us-en/document/ish_6302754-9324442-16): turn the laptop on and press **Esc** repeatedly. If the Startup Menu never opens, HP says the built-in keyboard hardware isn't working. HP also has a Keyboard Test in its PC Hardware Diagnostics tool.

The menu check proves only that the keys you used there work. If your bad key is **J**, opening a menu with **Esc** says nothing about it. You need a menu with a text field, such as a BIOS password or search box. Leave without saving.

## Step 4: Clean the key

Turn the PC off, or unplug the keyboard. Tip it so loose crumbs fall out, then blow short bursts of compressed air around the bad key. Press the key repeatedly and retest.

Apple publishes a precise method for its own laptops: hold the machine [at about 75 degrees and spray from left to right](https://support.apple.com/en-us/102365), then repeat with the laptop turned on each side. The can must stay upright.

Think before you lift a keycap. On most mechanical keyboards the caps are made to come off. On a laptop, small clips hold them and break easily, and HP warns against removing a key while the computer is under warranty.

## Step 5: Reinstall the keyboard driver

Do this when a key fails in Windows but works in the startup menu, or when the trouble began after an update. [Microsoft's steps](https://support.microsoft.com/en-us/windows/update-drivers-through-device-manager-in-windows-ec62f46c-ff14-c91d-eead-d7126dc1f7b6) are:

1. Save your work. Have a mouse ready, because the keyboard may stop until you restart.
2. Right-click **Start** and select **Device Manager**.
3. Expand **Keyboards**, right-click your keyboard and select **Uninstall device**.
4. Restart from the Start menu. Windows tries to reinstall the driver.

If an update started the problem, open the keyboard's **Properties**, then the **Driver** tab, and look for **Roll Back Driver** instead.

A driver rarely breaks one letter and spares the rest. Before you spend an evening on drivers for a single dead key, close any program that can remap keys, such as the keyboard maker's own software.

## The key works here but not in your app

The key reached the browser, so the hardware and driver did their part. Check these:

- **One game:** look at its key bindings and reset them.
- **One app:** another program may own the shortcut. Close overlays, recorders and macro tools one at a time.
- **Function keys:** F1 to F12 may be set to brightness and volume. Hold **Fn** and try again. On many Lenovo laptops [Fn + Esc switches the two modes](https://download.lenovo.com/pccbbs/pubs/ideapad_slim5_14_16/ug/html_en/en/intro_fnlock.html).
- **Number pad:** press **Num Lock** once. In the tester's event list, **key** should show a digit and not a word such as "End".

## After a spill

Shut the computer down at once, unplug it, and don't use the tester to see how bad it is. Power and liquid together do the damage. If the laptop holds work you need, have it opened and cleaned before you switch it on again. For a separate keyboard, unplug it and let it dry fully first.

A group of keys that fails together often points to the wiring rather than the keys. Keys share row and column wires, so one damaged track can silence several. Cleaning the caps won't fix that.

## When to stop and replace it

Stop when the key stays grey after cleaning, on a second computer or outside Windows. An external keyboard is worth replacing if it's out of warranty. For a laptop, ask the maker for the price of the keyboard for your exact model. On some laptops it is one part with the upper case, which makes the repair much larger.

Until then, plug in a USB keyboard. Write down which keys fail and what the tester shows. A repair shop will ask, and "J and M fail, also in the BIOS" saves them the same tests.
