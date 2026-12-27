---
title: "Mac Keyboard Not Working? Checks for MacBook and External"
description: "Mac keyboard not working? Start with Slow Keys and Mouse Keys, then clean the keys, check the cable or Bluetooth, and run Apple's own keyboard diagnostic."
publishDate: "2027-01-13"
publishAt: "2027-01-13T13:30:00.000Z"
order: 101
category: "Troubleshooting"
tools: ["/keyboard-tester/"]
keywords: ["mac keyboard not working", "macbook keyboard not working", "some keys not working on mac", "external keyboard not working on mac", "slow keys mac"]
related: ["keyboard-typing-wrong-characters", "keyboard-typing-double-letters", "how-to-check-mac-specs"]
---
If some keys on your Mac don't respond, turn off **Slow Keys** and **Mouse Keys** in **System Settings > Accessibility** before you suspect the hardware. If no key responds on a MacBook, connect the charger, because a low battery warning you can't see may be blocking it. Both checks come from [Apple's own page](https://support.apple.com/guide/mac-help/if-your-mac-doesnt-respond-to-key-presses-mchlp1240/mac), and both take less than a minute.

The rest depends on which keyboard you have and how much of it is dead. The menu names below are for the current System Settings app.

## MacBook: some keys don't respond

**1. Slow Keys.** Open **Apple menu > System Settings > Accessibility > Keyboard** and make sure Slow Keys is off. When it's on, you have to hold a key longer than usual before the Mac accepts it. Normal typing then seems to fail at random.

**2. Mouse Keys.** Go to **Accessibility > Pointer Control** and turn Mouse Keys off. Apple says that while it's on, [you can't use the keyboard or number pad to enter text](https://support.apple.com/guide/mac-help/use-your-keyboard-like-a-mouse-with-mac-mh27469/mac). For a quicker route, press **Option + Command + F5** and deselect Mouse Keys in the panel.

**3. Test each key.** Open our [keyboard tester](/keyboard-tester/) in Safari or Chrome and press the keys that fail. The Command keys are marked Win/⌘ on the diagram and Option is marked Alt.

- The key turns green: the Mac receives it. Look at the app you were using, or at its shortcuts.
- The key stays grey: continue with cleaning.
- The key turns green only when you press hard: also continue with cleaning.

Don't count **Fn** or the Globe key as a failure, since the page can't see it. The top row may also stay grey, because those keys control brightness, sound and other features first. Hold [Fn or Globe while you press them](https://support.apple.com/en-us/102439) to send F1 to F12.

**4. Clean it Apple's way.** For a MacBook from 2015 or later and a MacBook Pro from 2016 or later, Apple gives [exact steps](https://support.apple.com/en-us/102365):

1. Hold the open Mac at about 75 degrees, so that it's not quite vertical.
2. Spray the keyboard with compressed air from left to right. Keep the straw about half an inch away and don't turn the can upside down.
3. Turn the Mac onto its right side and spray again from left to right.
4. Turn it onto its left side and repeat.

If the key still doesn't answer after this, Apple's advice is service. Don't lift the caps yourself.

## Caps Lock is a special case

Caps Lock seems broken on many Macs that are fine. It has a slight delay on purpose, to stop accidental presses. Apple says to hold it until its light comes on. If it never does, check **System Settings > Keyboard > Keyboard Shortcuts > Modifier Keys**, where [Caps Lock can be given another job or none](https://support.apple.com/guide/mac-help/change-the-behavior-of-the-modifier-keys-mchlp1011/mac). The same screen explains a Command or Control key that does the wrong thing. **Restore Defaults** resets it.

## MacBook: no key responds

Work down this list and stop when something changes:

1. Connect the charger and wait a few minutes. If you have an external keyboard, connect it too.
2. Press and hold the power button for up to 10 seconds until the Mac turns off, then start it again. You lose unsaved work, so do this only when the trackpad can't help you restart normally.
3. Type at the login window. If the keyboard works there and stops after you sign in, the cause is something that starts with your account, such as a remapping app.
4. Run Apple Diagnostics, described below.

## External keyboard on a Mac

**Bluetooth.** Check that the keyboard is switched on and charged and that Bluetooth is on. Disconnect it and connect it again. If it worked with another computer or a tablet recently, it may still be connected there, so turn Bluetooth off on that device for a moment.

**USB.** Unplug the keyboard and push the connector fully back in. Then try the other port, without a hub or dock in between.

**Then swap.** Two tests tell you which side needs repair:

| Test | Result | What Apple concludes |
|---|---|---|
| Your keyboard on another port or another Mac | It works there | Your Mac may need repair |
| Another keyboard on your Mac | That one works | Your keyboard may need service |

**A Windows keyboard on a Mac.** Everything may work and still feel wrong. The Windows key acts as Command and Alt acts as Option, and they sit the other way round from an Apple keyboard. You can swap them on the Modifier Keys screen. If the screen offers a choice of keyboards, select the external one first.

If the top row of a non-Apple keyboard ignores the function key setting, [Apple says](https://support.apple.com/en-us/102439) you may need software from the keyboard's maker.

## Keys work but type the wrong thing

Turn on the Input menu: **System Settings > Keyboard**, click **Edit** next to Text Input, and turn on **Show Input menu in menu bar**. The menu shows which layout is active, and you can change it there. Pressing the Globe key by accident can also change the layout, if [that key is set to Change Input Source](https://support.apple.com/guide/mac-help/keyboard-settings-kbdm162/mac).

If you press and hold a letter and get accents instead of repeats, that is [normal on a Mac](https://support.apple.com/guide/mac-help/enter-characters-with-accent-marks-on-mac-mh27474/mac). For other mix-ups, see our guide to [wrong characters](/blog/keyboard-typing-wrong-characters/).

## Type without the keyboard for now

You can finish what you were doing. In the Input menu, choose **Show Keyboard Viewer** and [click the keys on screen](https://support.apple.com/guide/mac-help/use-the-keyboard-viewer-mchlp1015/mac). It also helps with a password that contains the dead letter once you are signed in.

The Keyboard Viewer has a second use. With it open, press the suspect key and look for a reaction on screen. It's a check that needs no internet connection.

## Run Apple Diagnostics

This is the closest thing to a verdict you can get at home. Since macOS Tahoe 26, it lets you [choose a diagnostic for the built-in keyboard](https://support.apple.com/en-us/102550); older versions run a general test.

1. Shut down the Mac and unplug everything except power, keyboard, mouse, display and network cable.
2. **Apple silicon:** hold the power button until you see startup options, release it, then hold **Command + D** until the Mac restarts.
3. **Intel:** turn the Mac on and hold **D** at once.
4. Follow the instructions and write down any reference code.

There is an obvious catch: the test starts with keys. If Command or D is one of the dead ones, use an external keyboard to begin.

## Before you pay for a repair

Back up the Mac first, because it may be away for days. Bring the reference code and a list of the keys that failed. If you use a cover on the keyboard, take it off and test again before you go, as a thin cover can hold a key down.
