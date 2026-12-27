---
title: "Mouse Scroll Wheel Jumping or Going the Wrong Way? Fixes"
description: "Mouse scroll wheel jumping up when you scroll down? A one-direction test separates a dirty or worn wheel from a scroll setting, with a fix for each."
publishDate: "2027-01-15"
publishAt: "2027-01-15T13:30:00.000Z"
order: 104
category: "Troubleshooting"
tools: ["/mouse-test/"]
keywords: ["mouse scroll wheel jumping", "scroll wheel goes up when scrolling down", "mouse wheel scrolling wrong direction", "scroll wheel test", "fix erratic mouse scrolling"]
related: ["mouse-double-clicking-fix", "keyboard-typing-double-letters", "controller-stick-drift-test"]
---
A wheel that jumps back while you scroll in one direction is usually dirty or worn inside. A wheel that always goes the wrong way is a setting, and you can change it in seconds. Scroll slowly in one direction in our [mouse test](/mouse-test/) and count: mixed directions mean the wheel, a steady wrong direction means the setting.

## The 20-notch test

1. Open the [mouse test](/mouse-test/) and press **Reset**.
2. Put the pointer inside the dashed box.
3. Turn the wheel towards you, one notch at a time, 20 times. Pause briefly after each notch.
4. Read **Wheel up / down**.
5. Reset, then do 20 notches away from you.
6. Reset once more and scroll fast in one direction for a few seconds.

| Wheel up / down after 20 notches towards you | Meaning |
|---|---|
| 0 / 20 | Healthy |
| 20 / 0 | Direction setting is reversed |
| 3 / 17, or any mix | The wheel sends false steps back |
| 0 / 14 | Notches are being lost |
| 0 / 60 or another high number | A high-resolution wheel. Normal |
| Clean when slow, mixed when fast | Early wear, or a weak wireless link |

The page counts wheel events, not notches. Mice with smooth or free-spinning wheels send several small events per notch, so for those ignore the total and look only at whether the other direction stays at zero.

A result of 0 / 20 here with jumps elsewhere is good news. The wheel is fine and the program you use is the problem.

## Steady but reversed: change the setting

**Windows 11.** Open **Settings > Bluetooth & devices > Mouse**. Under **Scrolling**, set **Scrolling direction** to [Down motion scrolls down](https://support.microsoft.com/en-us/windows/change-mouse-settings-e81356a4-0e74-fe38-7d01-9d79fbf8712b). Microsoft's Windows 10 instructions don't list this option. There, look in the mouse maker's software.

**Mac.** Open **System Settings > Mouse**, click **Point & Click** and change [Natural scrolling](https://support.apple.com/guide/mac-help/mouse-settings-mh29222/mac). Turned on, the page follows your fingers, which suits a trackpad and feels backwards with a wheel.

**Mouse software.** Programs such as Logi Options+ can reverse the wheel too. If Windows and the software both reverse it, the two cancel out, and an update to either one brings the problem back. Set the direction in one place only.

## Too fast is a setting as well

If the wheel goes the right way but skips past what you want to read, look at the same Windows page. **Lines to scroll at a time** sets how far one notch moves. If **Roll the mouse wheel to scroll** is set to **One screen at a time**, every notch jumps a full page, which many people take for a broken wheel.

Two more things look like faults:

- **Ctrl is held or stuck.** The wheel then zooms in most programs. Our [keyboard tester](/keyboard-tester/) shows a stuck key as blue.
- **Another window scrolls.** Windows can scroll a window you only point at. Turn off **Scroll inactive windows when hovering over them** if that surprises you.

## Mixed directions: treat the wheel

Inside the mouse, a small sensor called an encoder turns the movement of the wheel into steps. Dust or worn contacts make it misread a step, and a misread step can come out as a step back. That is why the page twitches upwards while you scroll down.

Go from free to costly, and repeat the 20-notch test after each step. Logitech lists most of these in its guides for [erratic scrolling](https://support.logi.com/hc/en-001/articles/44673774868887) and for the [G502](https://support.logi.com/hc/en-us/articles/17690449974679-Scrolling-on-my-G502-X-is-erratic).

1. **Clean around the wheel.** Switch the mouse off or unplug it. Blow compressed air into the gap on both sides while you turn the wheel, then roll it fast in both directions for half a minute. A soft brush helps with hair.
2. **Connect it directly.** Move the cable or receiver to another USB port on the PC, without a hub. Restart.
3. **Charge it or change the battery.** A weak battery or a distant receiver can lose steps. If that is the reason, pointer movement usually suffers too.
4. **Update the firmware** in the maker's software, and reset the mouse to its default settings there.
5. **Turn off smooth scrolling** in that software. [Logitech suggests it](https://support.logi.com/hc/en-gb/articles/360023370593-Scroll-wheel-stuck-or-does-not-respond) for a wheel that doesn't respond properly.
6. **Test on a second computer.** If the count is mixed there too, no setting on your PC will fix it.

Clean first even if the mouse is new. It costs nothing, and pet hair needs days, not years.

## Did cleaning really fix it?

Dirt moves around, so a wheel often behaves for an hour after cleaning. Write down your three results (slow down, slow up, fast) and repeat them the next day. If the false steps return within a week, the encoder is worn and cleaning will only buy time.

At that point:

- **Under warranty:** claim it. "20 notches down gave 17 down and 3 up, on two computers" is hard to argue with. Don't open the mouse, as that can end the warranty.
- **Out of warranty and you can solder:** the encoder is a small part that can be replaced. You need the same height and type, so look up your exact model first.
- **Out of warranty and you can't:** replace the mouse, or use Page Up and Page Down until you do.

Spraying oil or household lubricant into the wheel isn't a fix. It can spread to the sensor and the button switches, and it holds the next lot of dust.

## Only one program jumps

If the test is clean, look at the program where it happens:

- **A web page:** some sites control scrolling themselves. Try a plain page, such as a long article.
- **A browser:** switch off its smooth scrolling option or an extension that changes scrolling, then restart it.
- **A document that jumps back:** it may still be loading pictures above your position, which moves the text.
- **A game:** the wheel may be bound to weapon change with a delay between steps. Compare with a key bound to the same action.

## Touchpads and tilt wheels

The test counts touchpad scrolling as well, as many small events in both directions. A finger rarely moves in a perfectly straight line, so a few in the wrong direction mean nothing there. Use the 20-notch test only with a wheel you can feel clicking.

**Tilt left / right** should stay at 0 / 0 unless you push the wheel sideways. If it climbs during normal scrolling, the tilt switch is firing by itself, and pages will drift sideways.

While you have the page open, click each button 30 times as well. Switches wear like wheels do, and the [double-click guide](/blog/mouse-double-clicking-fix/) explains the **Fast doubles** column.
