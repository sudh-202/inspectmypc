---
title: "Keyboard Typing Wrong Characters? Match It to the Cause"
description: "Keyboard typing wrong characters? Find your symptom, such as swapped Z and Y or letters turning into numbers, and undo the setting that causes it."
publishDate: "2027-01-12"
publishAt: "2027-01-12T05:30:00.000Z"
order: 98
category: "Troubleshooting"
tools: ["/keyboard-tester/"]
keywords: ["keyboard typing wrong characters", "keyboard typing wrong letters", "keyboard typing numbers instead of letters", "change keyboard layout windows 11", "at sign and quotes swapped"]
related: ["numpad-not-working-windows-11", "keyboard-keys-not-working", "keyboard-ghosting-test"]
---
A keyboard that types the wrong characters is nearly always set to the wrong layout in Windows. Hold the **Windows key** and press **Space** to switch to the next installed layout, then type again. If the wrong characters follow another pattern, find it in the table, because each pattern has its own cause.

## What comes out tells you why

| You press | You get | Cause |
|---|---|---|
| Shift + 2 | " when you expect @, or the reverse | UK and US layouts swapped |
| Z | Y, and the reverse | German layout on a US keyboard, or the reverse |
| Q | A, and W gives Z | French layout |
| U, I, O, J, K, L | 4, 5, 6, 1, 2, 3 | Number pad mode on a compact laptop |
| F5 | Brightness, volume or another action | Function key mode |
| A letter | A menu or a shortcut opens | A modifier key is stuck or latched |
| a | A, everywhere | Caps Lock, or a stuck Shift |
| ' or ^ | Nothing, until the next letter | A layout with dead keys, such as US International |
| One key | Two letters, or a neighbour as well | Dirt, damage or a rollover limit |

The first three and the dead keys are all the layout. That is why it comes first.

## Fix the layout in Windows 11

The language icon near the clock shows the layout in use. [Microsoft's page](https://support.microsoft.com/en-us/windows/manage-the-language-and-keyboard-input-layout-settings-in-windows-12a10cb4-8626-9b77-0ccb-5013e0c7c7a2) describes two ways to change it: select that icon, or hold the Windows key and tap Space to go through the list. If Space does nothing, only one layout is installed.

To add the right one:

1. Open **Settings > Time & language > Language & region**.
2. Select the three dots next to your language, then **Language options**.
3. Under **Keyboards**, select **Add a keyboard** and choose the layout printed on your keys.

Then **remove the one you don't use**, from the same screen. The Windows + Space shortcut is easy to hit by accident, and with a single layout installed it can do no harm. If **Remove** is greyed out, that layout is the only one for the language, so add the right one first.

A language and a layout are different things. English (United Kingdom) can be used with a US keyboard, and Windows may put a layout under a language where you wouldn't look for it.

## Keyboard or Windows? One look decides

If you aren't sure that the layout is to blame, open the [keyboard tester](/keyboard-tester/) and press a wrong key. The **Last events** list shows two values:

- **code** is the physical key by its position on a US keyboard. The Windows layout [doesn't change it](https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/code).
- **key** is the character that came out.

Press the key to the right of T. If **code** says KeyY and **key** says "z", the keyboard sent the right signal and Windows is using a German layout. If **code** itself names a different key from the one you pressed, then something remaps it before Windows sees it. That can be the keyboard maker's software, or a mode built into the keyboard.

The labels on our diagram are always the US ones, so on a French or German keyboard the lit key may not match your cap. Judge by position.

## Letters come out as numbers

This belongs to small laptops where the number pad is hidden under the letters. HP's support page on [incorrect characters](https://support.hp.com/us-en/document/ish_9167490-9167678-16) gives Num Lock as the usual reason. Press **Num Lock**, or **Fn + Num Lock** on some models.

If you can't sign in to Windows for this reason, use the eye icon in the password box to see what you type. The sign-in screen also has an on-screen keyboard under its accessibility icon. Our [numpad guide](/blog/numpad-not-working-windows-11/) covers the key combinations for compact laptops.

## F keys do the wrong thing

Laptops give the top row two jobs, and one switch decides which comes first. On Lenovo laptops that have it, [Fn + Esc turns FnLock on and off](https://download.lenovo.com/pccbbs/pubs/ideapad_slim5_14_16/ug/html_en/en/intro_fnlock.html), and a light on the Esc key shows the state. Other makers use another key, often one with a small padlock on it, or a setting in the BIOS.

So if F5 stopped refreshing the page and now dims the screen, nothing is broken. Hold **Fn** for the other job, or switch the lock.

## Letters trigger shortcuts

If pressing E opens File Explorer, Windows believes the Windows key is down. There are two reasons.

**Sticky keys is on.** It lets people press a shortcut [one key at a time](https://support.microsoft.com/en-us/windows/make-your-mouse-keyboard-and-other-input-devices-easier-to-use-10733da7-fa82-88be-0672-f123d4b3dcfe), so a tapped Ctrl stays active for the next key. Microsoft's documentation says [pressing Shift five times](https://learn.microsoft.com/en-us/windows/win32/api/winuser/ns-winuser-stickykeys) can turn it on, which happens in games. Turn it off in **Settings > Accessibility > Keyboard**.

**The key is physically stuck.** In the tester, take your hands off and read **Held right now**. It should be 0. If it isn't, the blue key on the diagram is the one to clean.

A remote desktop session can leave a key stuck as well. Tap Ctrl, Alt, Shift and Windows once each, on both sides, to release them.

## Filter keys changes what arrives, not which character

Filter keys often gets the blame here. It makes Windows ignore short or repeated presses, so letters go missing: "hello" becomes "helo". If your text has gaps rather than wrong characters, turn Filter keys off on the same page as Sticky keys and read our guide to [keys that don't work](/blog/keyboard-keys-not-working/).

## It's wrong in one program only

- **Word or Outlook** may be using a language you set for that document. AutoCorrect can also replace what you typed.
- **A game** may read key positions and ignore the layout, so the letter on the cap won't match the hint on screen. Look for a layout option or change the bindings.
- **A remote desktop** uses the layout of the far computer in many setups. Change it there.
- **One window only:** switch the layout while that window is in front, then check the language icon again.

## When it is the keyboard

Wrong characters are a hardware fault when **code** in the tester changes from press to press, or when one press lights two keys. After a spill, that is the usual picture. If it only happens when you type fast or hold several keys, read about [ghosting](/blog/keyboard-ghosting-test/) before you buy anything. To be certain, plug in another keyboard. If that one types correctly with the same layout, the first keyboard is at fault.
