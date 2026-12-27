---
title: "Keyboard Typing Double Letters? How to Find Out Why"
description: "Keyboard typing double letters from one press? Read the key events to tell a repeat setting from a bouncing switch, then apply the fix that matches yours."
publishDate: "2027-01-07"
publishAt: "2027-01-07T13:30:00.000Z"
order: 89
category: "Troubleshooting"
tools: ["/keyboard-tester/"]
keywords: ["keyboard typing double letters", "keyboard double typing", "key chatter test", "keyboard repeats letters", "repeat delay windows 11"]
related: ["keyboard-keys-not-working", "mouse-double-clicking-fix", "keyboard-ghosting-test"]
---
One press that types two letters has two common causes. Either the key stays down long enough for Windows to repeat it, or the switch bounces and sends two separate presses. The first is a setting you can change in a minute. The second is wear or dirt, and no Windows setting repairs it.

You can see which one you have, because the two leave different traces.

## Read the trace

Open the [keyboard tester](/keyboard-tester/) and look at the **Last events** list. Press the bad key once, the way you normally type. The newest event is at the top.

| Events for one press, oldest first | Meaning |
|---|---|
| down, up | Normal. One letter |
| down, down (repeat), up | The key was held past the repeat delay. This is the setting |
| down, up, down, up | Two real presses arrived. This is chatter, or software that resends keys |

The word **repeat** matters. When you hold a key, the system [sends more key-down messages and only one key-up](https://learn.microsoft.com/en-us/windows/win32/inputdev/about-keyboard-input) at the end. A bouncing switch really does open and close again, so it produces a second up.

The list keeps 12 events. Press the key five times slowly and a healthy one fills ten lines, five down and five up. Any more than that is your fault showing itself.

## What the chatter counter counts

The tester also has a **Chatter events** number. It goes up when a key comes back down within 30 ms of being released. Tap the suspect key 20 to 30 times and watch it.

Know its limits:

- 30 ms is our own cut-off, chosen because a finger can't lift and press again that fast.
- A bounce slower than 30 ms isn't counted. It still shows as an extra down and up in the list, so trust the list over a zero.
- The fault may come and go. Test when the keyboard has been misbehaving, not only after a restart.
- One event in a long session proves little. The same key climbing again and again is a failing switch.

## If the trace says "repeat"

Your finger rests on the key longer than the repeat delay allows. Lengthen the delay.

**On Windows 11,** press **Windows + R**, type `control keyboard` and press Enter. On the **Speed** tab, move [Repeat delay towards Long](https://geekrewind.com/how-to-adjust-keyboard-repeat-rate-in-windows-11/) and test in the box below it. Some newer versions of Windows 11 also show the two sliders in **Settings > Accessibility > Keyboard**, where [iFixit's guide](https://www.ifixit.com/Wiki/Keyboard_Double_Typing) looks for them.

**On a Mac,** open **System Settings > Keyboard** and change [Delay until repeat](https://support.apple.com/guide/mac-help/set-how-quickly-a-key-repeats-mchl0311bdb4/mac).

Change the delay, not the rate. The delay is the wait before the first extra letter, which is the one that bothers you. The rate only sets how fast the rest follow.

If a key repeats although your finger is off it, the key is physically stuck. Look for a cap that rises slowly and go to the cleaning step.

## If the trace says "two presses"

First rule out software. iFixit's guide lists macro programs, clipboard managers, remote desktop tools and KVM switches as things that can send a key twice. Close them, connect the keyboard straight to the PC and test again.

Then plug the keyboard into another computer and open the tester there. If the same key doubles on both, the keyboard is the cause. If every key doubles on one PC only, stay with that PC's software.

Now work on the switch, cheapest step first:

1. **Clean it.** Unplug the keyboard, blow compressed air into the switch from several sides and press the key a few dozen times.
2. **Update the keyboard's firmware** if the maker offers any. Some keyboards filter bounces in firmware, and that filter is called debounce.
3. **Raise the debounce time** if your keyboard's software has the setting. Keychron, for example, documents a [debounce setting in its Launcher](https://www.keychron.com/blogs/news/how-to-set-keyboard-bounce-time-on-launcher). A longer time hides more bounces and adds a little delay to key presses. Raise it one step at a time and stop when the doubles stop.
4. **Swap the switch.** On a hot-swap keyboard, exchange the bad switch with one you rarely use, such as Scroll Lock. If the fault moves with the switch, a new switch fixes it. If it stays in the same place, the socket or board is at fault.
5. **Claim the warranty.** One key that doubles on two computers is a clear defect to report.

The swap in step 4 needs no spare parts and gives the clearest answer on this page. Check first that your keyboard is hot-swappable, because on others the switches are soldered.

## Can Windows hide the fault?

Partly. Filter keys can [ignore repeated keystrokes](https://support.microsoft.com/en-us/windows/make-your-mouse-keyboard-and-other-input-devices-easier-to-use-10733da7-fa82-88be-0672-f123d4b3dcfe), and Windows calls one part of it [BounceKeys](https://learn.microsoft.com/en-us/windows/win32/api/winuser/ns-winuser-filterkeys): after you release a key, a new press of the same key is ignored for a set time.

That is a stopgap for a laptop you can't repair this week. It also swallows honest double letters if you type "letter" or "book" quickly, and it can upset games. Turn it off again once the keyboard is fixed. If keys seem dead after you try it, that is the first thing to check, as our guide to [keys that don't work](/blog/keyboard-keys-not-working/) explains.

## Laptops are a harder case

A laptop key has no switch to swap, and few laptops offer a debounce setting. Your options are the repeat delay, cleaning, a BIOS or firmware update from the maker, and then a replacement keyboard.

If the laptop is new and a key doubles in the tester, don't wait to see whether it improves. Record a short video of the event list during single presses and return the laptop while you still can.

A mouse button can bounce in the same way. If you see double clicks as well, the [mouse double-click guide](/blog/mouse-double-clicking-fix/) has the matching test.
