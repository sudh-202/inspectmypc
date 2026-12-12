---
title: "Keyboard Ghosting: Why Some Keys Don't Register Together"
description: "Keyboard ghosting explained: why keys don't register together, how rollover and anti-ghosting work, and a WASD, Shift and Space test you can run in a minute."
publishDate: "2026-12-20"
publishAt: "2026-12-20T05:30:00.000Z"
order: 34
category: "How-to"
tools: ["/keyboard-tester/"]
keywords: ["keyboard ghosting test", "keys not registering when pressed together", "n key rollover test", "anti ghosting keyboard", "laptop keyboard ghosting gaming"]
related: ["is-my-pc-good-for-gaming", "controller-stick-drift-test", "test-used-laptop-before-buying"]
---
Keyboard ghosting is when you hold several keys at once and one of them doesn't register, or a key you never touched shows up. It's usually a limit in how the keyboard is wired, not a broken switch, and you can test for it in a minute with our [keyboard tester](/keyboard-tester/).

The fix is rarely a setting. It's a keyboard that reports more keys at once, or a key layout that avoids the combinations your keyboard can't handle.

## Ghosting, blocking and rollover

Three terms get used as if they meant the same thing. They don't.

- **Ghosting**, strictly speaking, is a phantom key. [Wikipedia's article on key rollover](https://en.wikipedia.org/wiki/Rollover_(key)) describes how, on a basic matrix keyboard, three keys can close three corners of a rectangle in the switch grid, and the controller then registers a fourth key that nobody pressed.
- **Blocking**, which Wikipedia calls jamming, is the fix most modern keyboards use. They spot the ambiguous pattern and ignore the third key. You see no phantom, but the third key does nothing.
- **Rollover** is how many keys the keyboard can report at once. A 2-key rollover keyboard reliably detects two. N-key rollover, or NKRO, scans every key independently, so each press is detected however many others are held.

In everyday use, people say "ghosting" for all of it. Microsoft's own definition is the loose one: when a number of keys are pressed at once, some of them don't respond. So when a forum thread complains about ghosting, the problem is usually a missing key, not a phantom one.

"Anti-ghosting" is a marketing label, not a measurement. More on that below.

Don't confuse any of this with monitor ghosting, where moving objects leave trails on a screen. That's a display problem, and our [ghosting test](/ghosting-test/) covers it.

## Why some keys don't register together

Microsoft's [anti-ghosting research](https://www.microsoft.com/applied-sciences/projects/anti-ghosting) lists three possible causes, and a keyboard can suffer from any of them.

**The wiring.** Keys sit on a grid of row and column wires, and a keypress connects one row to one column. One key, or two keys that don't share a row or column, can be read without confusion. Three keys that share rows and columns are ambiguous. Microsoft says five different sets of keys can produce the same pattern, so a typical keyboard stops reporting new keys when it hits one.

**The reporting protocol.** Microsoft says the standard keyboard reporting protocol limits a keyboard to six QWERTY keys plus modifiers. Wikipedia is more specific: that six-key cap belongs to the simple boot protocol that a BIOS uses, and the report protocol operating systems use isn't limited the same way. Either way, six keys plus Ctrl, Shift, Alt and Win is a common ceiling on cheaper keyboards.

**The software.** Microsoft's preliminary testing found that many Windows programs have trouble when 12 or more keys are reported at once. Games, where you often hold many keys at once, are where you're most likely to hit that.

The hardware cure is a diode on every switch. Wikipedia says that blocks the false current path and makes a keyboard immune to ghosting and jamming. Microsoft points out it takes over a hundred diodes, which makes it relatively expensive. Some gaming keyboards cut the cost by adding diodes only to frequently used keys such as WASD and the arrows.

## What "anti-ghosting" and "NKRO" really promise

HP's [explainer on keyboard ghosting](https://www.hp.com/us-en/tech-takes/gaming/explainer/what-is-keyboard-ghosting.html) gives the clearest version of how these labels differ.

| Label | What it means | The catch |
|---|---|---|
| 2-key rollover | Two simultaneous keys are reliable | A third press can ghost or be blocked |
| 6-key rollover | Six regular keys plus modifiers, the USB basic report | Press more and some are dropped |
| 10-key rollover | Handles ten at once, and no more | Ten is the cap |
| Anti-ghosting | Some key combinations are protected | Which ones isn't always stated |
| N-key rollover | Every key works at once | Needs hardware built for it |

HP says typical keyboards recognize about three to six simultaneous presses. It also warns that anti-ghosting on a group of keys, such as the movement keys, doesn't guarantee there's no ghosting when those keys are combined with others outside the group. Microsoft makes the same point more bluntly: a keyboard labeled "Anti-Ghosting" may only guarantee a subset of keys, and a claim of "up to" some number of keypresses can still leave many three-key combinations failing.

Laptops are no different. Dell's [support article on the Alienware m16](https://www.dell.com/support/kbdoc/en-ca/000306463/alienware-m16-r1-and-m16-r2-keyboard-ghosting-issue) describes wrong characters appearing when you press several keys together or type fast. Dell says the anti-ghosting technology list includes only commonly used key combinations and isn't comprehensive, and the article lists no workaround.

## Test it: WASD, Shift and Space

You're testing the combination a game actually uses, because ghosting depends on which keys you hold. Wikipedia notes the combinations that jam vary by brand and model.

1. Open the [keyboard tester](/keyboard-tester/). Keys light up while you hold them and turn green once tested.
2. Hold **W** and **A**, the way you'd run diagonally.
3. Add **Left Shift**, as if sprinting. Then add **Space** for a jump.
4. Watch the on-screen keys. All four should stay lit.
5. Check **Max held at once**. It shows the most keys the page saw held together.
6. Swap in the keys your own game uses, such as crouch, reload or an ability key, and repeat.

HP suggests a simpler cross-check. Open Notepad and press as many letter keys as you can at once. On a typical keyboard without full anti-ghosting, HP's example is pressing eight letters and seeing only six. The letters that show up and their order can change from attempt to attempt.

Some limits apply to any browser test. The tester's own FAQ notes that **Fn** is handled inside the keyboard and never reaches the computer, and that shortcuts Windows reserves, like Win + L or Alt + Tab, are caught before the page sees them. Media keys may also be taken by the operating system. A key that lights up here was reported by the keyboard and delivered by Windows, so if a game still misses it, look at the game's key bindings next.

## Reading the result

- **All keys stay lit and Max held at once covers your combo.** The keyboard isn't ghosting. Look at the game's bindings, or for software that remaps keys.
- **One key goes dark when you add another, in one specific combination.** That's blocking. It's typical of keyboards without a diode on every key, and it will repeat every time you hold that combo.
- **A key lights up that you didn't press.** That's a true phantom key. It's rarer now, because most keyboards block instead.
- **Max held at once stops at a low number whichever keys you press.** That points at a rollover limit. Compare the number with the keyboard's spec sheet.
- **A key types twice, or a key doesn't register on its own.** That's not ghosting. The tester also counts chatter events for double-typing keys. A key that fails on its own needs cleaning or replacing.

HP adds that even a keyboard with full anti-ghosting can miss keys when something physical, usually dust or debris, stops a press from registering. Clean it before you decide it's the wiring.

## What you can do about it

**Move your keybinds.** Put the actions you hold together on keys that don't clash. Because some gaming keyboards add diodes only to WASD and the arrows, keeping your heaviest combos near those keys is a sensible habit.

**Replace the keyboard if you need a lot of keys at once.** Look for N-key rollover on the spec sheet of the exact model, because rollover claims differ even between models from one brand. Run the same test on any keyboard you're thinking of buying, since the box only tells you what the maker claims.

**On a laptop,** an external keyboard sidesteps the built-in layout. If you test a used laptop before buying, add this check to your list. Our [used laptop checklist](/blog/test-used-laptop-before-buying/) covers the rest.

**If it's a controller that's dropping inputs,** use the [gamepad tester](/gamepad-tester/) instead. Our guide to [stick drift](/blog/controller-stick-drift-test/) covers the usual cause.

Write down the combinations that failed and the Max held figure from the tester. You'll need both if you contact the maker, and they're a quick filter when you shop for a new keyboard.

## FAQ

### What is keyboard ghosting?
It's when pressing several keys together makes some of them fail to register, or makes a phantom key appear. It's caused by how the keyboard's switches are wired and reported, so it depends on which keys you hold.

### What's the difference between ghosting and key rollover?
Ghosting is the symptom, a missing or phantom key. Rollover is the number of keys a keyboard can report at once. A higher rollover, up to N-key rollover where every key works at once, means fewer combinations fail.

### Does anti-ghosting mean every key works together?
No. HP and Microsoft both say anti-ghosting may cover only a group of keys or a list of common combinations. Look for N-key rollover if you need all keys to register together.

### How many keys can my keyboard register at once?
It depends on the model. HP says typical keyboards recognize about three to six simultaneous keys, and a 10-key rollover board handles ten. The keyboard tester's Max held at once figure shows what yours reaches.

### Do laptop keyboards have ghosting?
Some do. Dell's Alienware m16 article says its anti-ghosting list covers only commonly used combinations, so other combinations can fail. Test the combos you use before you blame a game.

## Sources

- [Anti-Ghosting FAQ (Microsoft Applied Sciences)](https://www.microsoft.com/applied-sciences/projects/anti-ghosting-faq)
- [Anti-Ghosting (Microsoft Applied Sciences)](https://www.microsoft.com/applied-sciences/projects/anti-ghosting)
- [Rollover (key) (Wikipedia)](https://en.wikipedia.org/wiki/Rollover_(key))
- [What Is Keyboard Ghosting? (HP Tech Takes)](https://www.hp.com/us-en/tech-takes/gaming/explainer/what-is-keyboard-ghosting.html)
- [Alienware m16 R1 and m16 R2 Keyboard Ghosting Issue (Dell Support)](https://www.dell.com/support/kbdoc/en-ca/000306463/alienware-m16-r1-and-m16-r2-keyboard-ghosting-issue)
