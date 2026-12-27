---
title: "Numpad Not Working on Windows 11? Check These in Order"
description: "Numpad not working on Windows 11? Press Num Lock, turn off Mouse keys, then use a key test to see which fault you have. Covers compact laptops too."
publishDate: "2027-01-10"
publishAt: "2027-01-10T13:30:00.000Z"
order: 95
category: "Troubleshooting"
tools: ["/keyboard-tester/"]
keywords: ["numpad not working windows 11", "num lock on but numpad not working", "mouse keys numpad", "laptop number pad not working", "number pad moves mouse"]
related: ["keyboard-keys-not-working", "test-laptop-keyboard-before-buying", "keyboard-ghosting-test"]
---
Press **Num Lock** once and try again. If the number pad still types nothing, turn off **Mouse keys** in **Settings > Accessibility > Mouse**. With that setting on, the pad moves the mouse pointer and types no numbers. These two cover most cases, because a number pad seldom breaks all at once.

If neither helps, one test shows where to look next.

## Four results, four causes

Open the [keyboard tester](/keyboard-tester/), press **1** on the number pad, and look at the diagram and the **Last events** list. The list shows two values. **code** is the physical key, **key** is what Windows made of it.

| code | key | What it means |
|---|---|---|
| Numpad1 | 1 | The pad works. The fault is in the app you use |
| Numpad1 | End | Num Lock is off |
| Nothing appears, but the pointer moves | | Mouse keys is on |
| Nothing appears, nothing moves | | The key press doesn't arrive: connection, setting or hardware |

The second row is useful because the light on a keyboard can mislead you. Many laptops have no Num Lock light at all, and a wireless keyboard may not show the state. The **key** column always tells you.

## Num Lock is off

[Num Lock switches the pad](https://developer.mozilla.org/en-US/docs/Web/API/UI_Events/Keyboard_event_key_values) between numbers and a second set of functions, usually arrows, Home, End and the Page keys. Press it and test again.

If it goes off by itself, look for the moment it happens:

- **At each start:** some PCs have a Num Lock setting in the BIOS or UEFI menu. Look for "NumLock" under the startup options.
- **When you use a second keyboard:** each keyboard has its own key, but Windows can treat Num Lock as one state for all. Pressing it on one can change the other.
- **By accident:** on many laptops Num Lock sits next to Backspace or Delete. Turn on **Toggle keys** in **Settings > Accessibility > Keyboard** and Windows will [play a sound](https://support.microsoft.com/en-us/windows/make-your-mouse-keyboard-and-other-input-devices-easier-to-use-10733da7-fa82-88be-0672-f123d4b3dcfe) whenever you press it.

## Mouse keys is on

Mouse keys lets people steer the pointer from the number pad. It has a keyboard shortcut, so you may have turned it on without noticing: Microsoft documents [left Alt + left Shift + Num Lock](https://learn.microsoft.com/en-us/windows/win32/api/winuser/ns-winuser-mousekeys).

To turn it off:

1. Press **Windows + U** to open **Accessibility**.
2. Under **Interaction**, select **Mouse**.
3. Turn off **Mouse keys**.

Here is why this fault confuses people. While Mouse keys is on, Num Lock moves the pad between pointer control and normal typing. An option decides whether the pointer moves with Num Lock on or off. So the pad may work half of the time, depending on a key you had stopped thinking about. A user in the [Framework laptop forum](https://community.frame.work/t/solved-numpad-working-but-not-for-typing-numbers/75406) reported this exact case: the pad was fine, and Mouse keys was the reason it typed nothing.

## Your laptop has no separate number pad

Compact laptops deal with this in one of three ways.

**Numbers hidden under letters.** On these, a block of letter keys around U, I, O, J, K and L turns into a number pad. Look for small digits printed on those keys. [Lenovo's page for IdeaPad laptops](https://support.lenovo.com/us/en/solutions/ht117805) says to press Fn with F8, F7 or Insert, depending on the model. If letters suddenly come out as digits, this mode is on and the same keys turn it off.

**A number pad on the touchpad.** Some laptops light up a grid on the touchpad when you touch an icon in its corner. It's a feature of the touchpad, so Num Lock doesn't control it and our keyboard diagram may not show it. Use the maker's instructions for your model.

**No number pad at all.** Then the choices are:

- The on-screen keyboard. Press **Windows + Ctrl + O**, select **Options** and tick [Turn on numeric keypad](https://support.microsoft.com/en-us/windows/use-the-on-screen-keyboard-osk-to-type-ecbb5e08-5b4e-d8c8-f794-81dbf896267a). It's good for the odd special character and slow for real work.
- A separate USB number pad, if you enter figures every day.

The number row above the letters is no full replacement. Some programs treat the two as different keys, and Alt codes for special characters expect the pad.

## The pad works in the tester but not in one app

Windows is delivering the keys, so look at the program:

- **A game:** it may have bound actions to "Numpad 1" and "1" separately. Check the key bindings.
- **A spreadsheet or accounting program:** click inside a cell first, and check whether Scroll Lock is on.
- **A remote desktop or virtual machine:** the far computer has its own Num Lock state, and it can differ from yours. Press Num Lock inside the remote window.
- **A password box:** type the digits into Notepad first to see what the pad produces.

## Nothing arrives at all

Now treat it as a keyboard fault, and look at how much of the pad is dead.

**The whole pad.** Restart the PC. Then plug the keyboard into another USB port, not a hub. Close the keyboard maker's software, since it can remap or disable keys. In **Device Manager**, expand **Keyboards**, right-click the device, choose **Uninstall device** and [restart so that Windows installs it again](https://support.microsoft.com/en-us/windows/update-drivers-through-device-manager-in-windows-ec62f46c-ff14-c91d-eead-d7126dc1f7b6).

**A few keys.** That is dirt or wear. The number pad's Enter and 0 take the most use. Clean around them with compressed air and see our guide to [keys that don't work](/blog/keyboard-keys-not-working/).

**The pad works on another PC.** Then the setting or driver on yours is wrong. Go back to Mouse keys and check it in the account you are signed in to, since a second Windows account can have different settings.

**The pad fails on two PCs.** Replace the keyboard, or buy a separate number pad and keep the rest.
