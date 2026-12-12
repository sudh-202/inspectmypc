---
title: "What Power Supply Do I Have? Check Without Opening the PC"
description: "How to check what power supply you have: why Windows can't show PSU wattage, where to find it without opening the PC, and how to read it before a GPU upgrade."
publishDate: "2026-12-24"
publishAt: "2026-12-24T17:00:00.000Z"
order: 48
category: "How-to"
tools: ["/gpu-detector/", "/gpu/", "/check-my-pc-specs/"]
keywords: ["how to check what power supply i have", "check psu wattage without opening", "is my psu enough for new gpu", "prebuilt pc psu", "psu wattage calculator"]
related: ["how-to-check-pc-specs", "how-to-check-motherboard-model", "how-to-check-gpu-windows-11"]
---
You can't read your power supply's wattage in Windows. A standard PC power supply has no data connection to the motherboard, so no monitoring program can see what it is. [CG Director's guide](https://www.cgdirector.com/find-out-what-power-supply-you-have/) says the same: the PSU doesn't send data to the motherboard or the operating system.

You still have ways to find the number without taking the PC apart: your order history, the maker's spec page for a prebuilt, or the sticker on the PSU itself. This guide goes through them in order of effort, then covers what to do with the number when you're thinking about a new graphics card.

## Why Task Manager and spec tools can't show it

Windows can tell you your CPU, memory, drives and graphics card, because those parts report themselves. A standard power supply just converts wall power to the voltages your parts use. It doesn't identify itself to anything.

That includes our own tools. The [spec checker](/check-my-pc-specs/) and [GPU detector](/gpu-detector/) read what a browser exposes, which is graphics, display and basic system information, and a browser can't see a PSU. Be wary of any site or app that claims to detect your wattage. At best it's guessing from your other parts.

## Check these first, without opening anything

**Your order history.** [Overclockers UK](https://www.overclockers.co.uk/blog/what-psu-do-i-have/) suggests starting with your order history, the retailer's website or your email receipts. This works for prebuilt and self-built PCs alike, and it takes two minutes.

**Your prebuilt's model page.** CG Director's route for a prebuilt is to find the PC's model name or number (a case sticker, the manual or the invoice), search for it and open the manufacturer's product page. The specifications there should list the PSU's wattage and form factor. If you're not sure of your model, our guides on [how to check PC specs](/blog/how-to-check-pc-specs/) and [finding your motherboard model](/blog/how-to-check-motherboard-model/) help.

**The back of the case.** Overclockers notes that some PSUs have visible branding where the power cable plugs in. That may give you a brand but rarely the wattage.

**Laptops.** A laptop has no desktop-style PSU. CG Director says to look up the exact laptop model on the maker's support page for the charger and battery specs.

## Read the label on the PSU

If you do open the case, the PSU is usually in the bottom rear corner. CG Director puts about 90% of desktop PSUs there. The sticker faces into the case. Overclockers says it should show the brand, wattage, efficiency rating (such as 80 PLUS Gold) and model number.

Two warnings about that label:

- **The big number on the box isn't always the output.** MSI notes that on some power supplies the total rated output on the specification label differs from the wattage in the product name. Trust the rated output on the label.
- **Badges can lie.** Corsair says an 80 PLUS badge is just one aspect of a PSU and can be faked, and that a printed wattage "may represent the actual output, but could also be a fictitious number."

The label may also list amps for the **+12V** rail. For a graphics card upgrade, the total rated wattage and the connectors are the things to compare with the card maker's figures.

## How to check inside the case safely

You often don't need to remove the PSU. The side panel is usually enough to see the sticker.

1. Shut the PC down fully, not sleep.
2. Switch the PSU off at its rear switch and unplug the power cable from the wall.
3. Press the case's power button for a few seconds to drain leftover power.
4. Work on a hard surface, such as a table, not on carpet. Overclockers recommends wood to reduce static.
5. Loosen the rear thumbscrews and slide off the side panel.
6. Find the PSU, read the sticker and take a photo of it with your phone.
7. If you do slide the PSU out, don't force it. CG Director warns to check that the cables are long enough to give.

Don't open the PSU itself. Everything you need is on the outside.

## Is my PSU enough for a new graphics card?

Card makers publish power figures. NVIDIA's [RTX 5070 family page](https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5070-family/) lists these:

| Card | Total graphics power | Required system power |
|---|---|---|
| RTX 5070 Ti | 300 W | 750 W |
| RTX 5070 | 250 W | 650 W |

NVIDIA attaches a footnote to the required system power: the minimum is based on a PC configured with a Ryzen 9 9950X processor, it recommends a PCIe CEM 5.1 compliant PSU, and power requirements can differ depending on your system. The page also lists the cables needed: two PCIe 8-pin cables (an adapter comes in the box) or a PCIe Gen 5 cable rated 300 W or higher.

That shows two things to check, not one. Wattage matters, but so does whether your PSU has the right connectors. A PSU with plenty of wattage and no matching cables is still a problem.

The same figures show up in the [GPU database](/gpu/). Every card page lists board power, and our own pages say that card makers publish a recommended PSU wattage. You can open the [RTX 5070 Ti](/gpu/geforce-rtx-5070-ti/) and [RTX 5070](/gpu/geforce-rtx-5070/) pages to see the board power in our data, which matches NVIDIA's 300 W and 250 W. Our data has board power, not recommended PSU wattage, so the card maker's own page is where you get that.

To find your current card, run the [GPU detector](/gpu-detector/). Then look up the replacement on its maker's spec page and compare the required system power with your PSU's label.

## Wattage calculators

Vendor calculators add up component power and suggest a minimum. [Seasonic](https://www.seasonic.com/wattage-calculator) describes its calculator as adding together the power requirements of your parts, and says the result is only an indication of the minimum power your system needs. be quiet! says its calculator uses each component's peak power consumption from the manufacturer's information. [Corsair](https://www.corsair.com/explorer/tools/psu/power-supply-calculator/) offers one too.

Treat the result as a floor. A calculator only sees the wattage you enter, not how good the PSU is, and it can't know your exact parts if you guess. If your PSU's rating is close to the calculator's number, the card maker's required figure is the better tiebreaker.

**If you can't read the label:**

- If the sticker is worn or the PSU is unbranded, ask the PC's maker or the shop that built it.
- If you're replacing it, choose a unit from a vendor with a published spec sheet, not a generic one.
- If the card's required system power is much higher than anything you can confirm, hold off on the upgrade until you know.

Take that photo of the label first. It's the one fact about your PC that no tool can give you, and you'll want it next time you upgrade.

## FAQ

### How do I check what power supply I have?
Check your order history or the maker's product page for a prebuilt. Otherwise, switch the PC off, unplug it, open the side panel and read the sticker on the PSU. Windows can't show it.

### Can I check PSU wattage without opening the PC?
Yes, sometimes. An order receipt or a prebuilt's spec sheet usually lists wattage. Some PSUs also show branding at the back. If none of those work, you need to read the label inside the case.

### Can Task Manager show my power supply?
No. A standard power supply doesn't send data to the motherboard or Windows, so no software can read it. Task Manager can show your CPU, memory and graphics card, not the PSU.

### Is my PSU enough for a new GPU?
Compare the PSU's rated wattage with the card maker's required system power, and check for the right power connectors. NVIDIA lists 750 W required system power for the RTX 5070 Ti and 650 W for the RTX 5070, with notes about system differences.

### What do the numbers on a PSU label mean?
Look for the brand, total rated wattage, efficiency rating such as 80 PLUS Gold and the model number. MSI notes the total rated output on the label is the figure to trust over the name on the box.

## Sources

- [How to Find Out What Power Supply You Have (CG Director)](https://www.cgdirector.com/find-out-what-power-supply-you-have/)
- [What PSU Do I Have? (Overclockers UK)](https://www.overclockers.co.uk/blog/what-psu-do-i-have/)
- [GeForce RTX 5070 family specifications (NVIDIA)](https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5070-family/)
- [How to Avoid Power Supply Pitfalls (Corsair)](https://www.corsair.com/us/en/explorer/diy-builder/power-supply-units/how-to-avoid-power-supply-pitfalls/)
- [5 Things to Pay Attention to When Choosing a Power Supply (MSI)](https://www.msi.com/support/technical_details/PSU_Power_Selection_Note)
- [Seasonic wattage calculator](https://www.seasonic.com/wattage-calculator)
- [Corsair power supply calculator](https://www.corsair.com/explorer/tools/psu/power-supply-calculator/)
