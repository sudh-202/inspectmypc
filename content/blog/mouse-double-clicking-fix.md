---
title: "Mouse Double-Clicking on One Click? How to Test and Fix It"
description: "Mouse double clicking when you click once? Run our mouse test, rule out Windows 11 settings and USB issues, then pick cleaning, warranty or a replacement."
publishDate: "2026-12-20"
publishAt: "2026-12-20T13:30:00.000Z"
order: 35
category: "Troubleshooting"
tools: ["/mouse-test/"]
keywords: ["mouse double clicking when i click once", "mouse double click test", "mouse switch failing", "double click speed windows 11", "fix double clicking mouse"]
related: ["keyboard-ghosting-test", "controller-stick-drift-test"]
---
A mouse that double-clicks on a single click is usually one of two things: a Windows setting that makes one click behave like two, or a worn button switch. You can tell which in about five minutes. Test the mouse first, check the settings second, and only then start thinking about hardware.

Do the steps in order, and run the test again after each one. That way you know exactly which step fixed it, or ruled something out.

## Test the mouse first

Our [mouse test](/mouse-test/) shows what your mouse sends, before any Windows folder setting gets involved.

1. Open the [mouse test](/mouse-test/) and click inside the dashed box.
2. Click the left button 30 to 50 times at a normal pace, one deliberate click at a time.
3. Watch the **Buttons** table. **Clicks** counts every press, and **Fast doubles** counts a second press that arrives within 80 ms of releasing the same button.
4. Repeat for the right button and the others.

The 80 ms limit is our own judgment, not an industry standard. It's short enough that a person is very unlikely to click that fast by accident, which is why a rising Fast doubles number usually means a worn switch. The page also lists the gaps between your recent left clicks, so you can see the timing for yourself.

Here's how to read what you get:

- **Clicks matches your count and Fast doubles stays at 0.** The mouse sends one click per press. The double-click you see happens after the click, so the cause is a Windows setting or the app. Go to the next section.
- **Clicks runs higher than your presses, or Fast doubles climbs.** The mouse itself is sending extra clicks. Work through the connection and software checks, then the hardware tests.
- **It happens on one button only.** That suggests the switch under that button. A setting would more likely affect every button.

## What the test can't see

The page counts the clicks your browser receives, so it only sees what Windows passes along. Our own FAQ notes that some mouse software remaps side buttons to keyboard shortcuts, and the page won't see those as mouse buttons. For the main left and right buttons that rarely matters. If the fault is on a side button, reset it to its default in the maker's software and test again.

It also won't tell you what a particular app does with the clicks. That's why the next two sections matter.

## Rule out Windows settings

**Single-click to open.** This is the one to check first. If File Explorer is set to open items with a single click, every click looks like a double-click. Logitech's support article for a mouse that double-clicks from day one points here.

On Windows 11, open **File Explorer**, click the three-dot button and choose **Options**. On the **General** tab, under **Click items as follows**, select **Double-click to open an item (single-click to select)**. On Windows 10 the **Options** button sits on the **View** tab. [MakeUseOf's guide](https://www.makeuseof.com/tag/fix-double-clicking-mouse-windows/) walks through both.

**Double-click speed.** On Windows 11, go to **Settings** > **Bluetooth & devices** > **Mouse**, then select **Additional mouse settings** under **Related settings**. On the **Buttons** tab, drag the **Speed** slider under **Double-click speed**. Microsoft's [mouse settings page](https://support.microsoft.com/windows/change-mouse-settings-e81356a4-0e74-fe38-7d01-9d79fbf8712b) has the same path.

Be clear about what this does. It sets how close together two clicks must be for Windows to count them as a double-click. It can't repair a switch that fires twice within a few milliseconds, but a setting someone changed by accident can make normal clicking feel wrong. MakeUseOf suggests testing the slider by double-clicking a folder icon.

**ClickLock.** On the same **Buttons** tab, make sure **Turn on ClickLock** is unchecked. MakeUseOf says to uncheck it as part of the same fix.

On Windows 10, which Microsoft stopped supporting on October 14, 2025, MakeUseOf gives the path as **Settings** > **Devices** > **Mouse** > **Additional mouse options**.

## Rule out the connection and software

If the test shows extra clicks, try the cheap fixes before blaming the switch.

- **Wired mouse:** plug it straight into the PC, not a hub or extender, and try another port. Logitech and MakeUseOf both say this.
- **Wireless mouse:** replace or charge the battery, move the receiver closer, and keep it away from metal. MakeUseOf also says to unpair the mouse from other computers.
- **Maker software:** open Logitech G Hub, Razer Synapse or whatever came with the mouse, and check the button assignments. Logitech says that if the double-click only happens in one program, you should look at the program's settings and the assignments in the mouse profile.
- **Other programs:** try the desktop, File Explorer and a browser. If it only happens in one place, the mouse is probably fine.
- **Driver:** press **Windows + X**, choose **Device Manager**, expand **Mice and other pointing devices**, right-click your mouse, choose **Uninstall device** and restart.
- **Safe Mode:** if the problem disappears there, something installed is interfering. MakeUseOf suggests uninstalling unfamiliar or mouse-related software under **Settings** > **Apps**.

A long-running [Microsoft Q&A thread](https://learn.microsoft.com/en-us/answers/a/3280347) on this problem shows how stubborn it can be. The Microsoft moderator there opened with the questions worth asking yourself: does it happen in every app, what does Device Manager say about the mouse, and did anything change recently? The original poster had replaced the mouse, scanned for malware and used Safe Mode, and no single cause was ever confirmed. One later poster reported that switching the primary button from left to right, applying, then switching back made it stop. It's an anecdote, not a Microsoft fix, but it costs 30 seconds if you're stuck.

## Is it the switch? Three isolation tests

These tests tell you whether the fault travels with the mouse.

**Another computer.** Logitech's advice is to plug the mouse into a working computer. If it still double-clicks there, contact support. MakeUseOf says the same: a fault that follows the mouse points to a defective mouse, and one that stays with your computer points to software.

**Another mouse.** Plug a different mouse into your PC. If it clicks normally, your Windows setup is fine.

**Swap the buttons.** Go to **Settings** > **Bluetooth & devices** > **Mouse** and change **Primary mouse button** to **Right**. Now the physical left button sends right-clicks. Run the [mouse test](/mouse-test/) again and see which row picks up the **Fast doubles**. If they move to the Right row, the fault is in that physical button. If they stay in the Left row, it's something other than the switch.

## What to do about a failing switch

You have three options, and none of them are magic.

**Clean it.** MakeUseOf recommends cotton swabs and compressed air around the top buttons. It can help if grime is the problem. It won't repair a worn switch.

**Use the warranty.** If the mouse is young, contact the maker. Logitech's pages say to contact support when the double-click follows the mouse to another computer, or when it only started recently.

**Repair or replace.** MakeUseOf says repairing a mouse is only worth the effort for an expensive one, and that otherwise you should replace it.

Skip the "double-click fix" downloads some sites push. Some utilities filter fast second clicks in software. That might hide the symptom, but it means running a program from an unknown source all the time, and the switch keeps wearing. None of the Microsoft, Logitech or MakeUseOf steps above involve one. If you need to remap buttons, use your maker's own software.

Keyboards have the same fault, where one press types two letters. Our [keyboard tester](/keyboard-tester/) counts those as chatter events, and our guide to [keyboard ghosting](/blog/keyboard-ghosting-test/) covers the other way keyboards drop or add keys.

Write down the date the fault started and which button it is. If the mouse is under warranty, support will ask both.

## FAQ

### Why does my mouse double-click when I click once?
Either Windows is set to open items with a single click, or the switch under the button is worn and sends two clicks. Run the mouse test: if Fast doubles climbs, the mouse is sending the extra click.

### How do I test if my mouse is double-clicking?
Open our mouse test and click the left button 30 to 50 times at a normal pace. If the Fast doubles count goes up, the mouse sent a second press within 80 ms of releasing the first. Do the same for every button you use.

### Does changing the double-click speed fix it?
Not for a worn switch. The slider in Mouse Properties only changes how close together two clicks must be to count as a double-click. It's still worth checking in case the setting was changed.

### How do I tell a software problem from a failing mouse?
Try the mouse on another computer, or another mouse on yours. If the fault follows the mouse, the mouse is at fault. If it stays with your PC, look at Windows settings and installed software.

### Can I fix a double-clicking mouse myself?
Cleaning around the buttons with compressed air can help if dirt is the cause. If the switch is worn, the realistic options are the warranty, a repair or a replacement. MakeUseOf says repair is only worthwhile for an expensive mouse.

## Sources

- [Change mouse settings (Microsoft Support)](https://support.microsoft.com/windows/change-mouse-settings-e81356a4-0e74-fe38-7d01-9d79fbf8712b)
- [Mouse double-clicks when clicked once (Logitech Support)](https://support.logi.com/hc/articles/360023223994-Mouse-double-clicks-when-clicked-once)
- [Gaming mouse double-clicks when clicked once (Logitech Support)](https://support.logi.com/hc/en-my/articles/360023362273-Gaming-mouse-double-clicks-when-clicked-once)
- [How to fix a double-clicking mouse in Windows (MakeUseOf)](https://www.makeuseof.com/tag/fix-double-clicking-mouse-windows/)
- [Mouse single click acting as double click (Microsoft Q&A)](https://learn.microsoft.com/en-us/answers/a/3280347)
