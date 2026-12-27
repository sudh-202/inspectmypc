---
title: "How to Test a Used Graphics Card Before You Buy It"
description: "Test a used graphics card in 20 minutes: what to ask first, what to look at, how to spot a fake with GPU-Z, and how to run a stress test in the browser."
publishDate: "2027-01-20"
publishAt: "2027-01-20T05:30:00.000Z"
order: 115
category: "How-to"
tools: ["/gpu-detector/", "/gpu-stress-test/", "/gpu-benchmark/", "/gpu/"]
keywords: ["test used graphics card", "buying used gpu checklist", "fake graphics card check", "gpu-z fake", "gpu stress test online", "used gpu artifacts"]
related: ["safe-gpu-temperature-gaming", "check-power-supply-wattage", "is-8gb-vram-enough"]
---
See the card running before you pay. In about 20 minutes you can confirm that it is the model in the advert, that it holds a steady load, and that it shows no picture errors. If the seller can't show it in a working PC, treat the price as the price of an untested part.

## Before you travel: four questions

Ask these by message, so that you have the answers in writing.

1. **What is the exact model?** "RTX 3060" isn't enough: there is a 12 GB and an 8 GB version. Ask for a photo of the sticker on the back with the model and serial number.
2. **Can I see it running in a PC for 20 minutes?** A good seller expects this.
3. **Is there a receipt, and does the maker's warranty pass to a new owner?** Rules differ by brand. Check the maker's page, not the seller's word.
4. **Why are you selling it, and has it been opened or repaired?**

Then check that it fits your PC: its length, its power plugs, and your [power supply](/blog/check-power-supply-wattage/).

## Is it still worth buying?

Look up the card in our [GPU database](/gpu/) for its launch date and memory. Two age limits matter:

- **NVIDIA GTX 900 and GTX 10 series:** [regular game drivers ended in October 2025](https://www.engadget.com/2313688/how-long-nvidia-gpu-supported/). Security updates continue until October 2028. These cards still work, but new games get no tuning for them, so the price should be low.
- **Memory:** many new games want 8 GB. Read [whether 8 GB is enough](/blog/is-8gb-vram-enough/) before paying for a fast card with less.

## Step 1: Look at it, switched off

| Look at | Walk away or bargain |
|---|---|
| Power socket | Walk away if the plastic is brown, melted or deformed |
| Gold contacts at the slot | Walk away if they are burnt or scratched through. Dust is fine |
| Circuit board | Walk away if it is bent, cracked or has parts missing |
| Screws | Marks mean it was opened. Ask why |
| Fans | Spin them with a finger. Scraping or wobbling means a repair |
| Heatsink | Dust can be cleaned. Rust or sticky residue can't be explained away |
| Sticker | Model and serial should match the box and the receipt |

A card used for mining isn't automatically bad, and you can't prove its past by looking. Judge its state now.

## Step 2: Make sure it isn't a fake

The classic trick is an old, slow card with changed software that reports a newer name. Windows believes it. So do websites, because they repeat the name the driver gives them.

**Open the [GPU detector](/gpu-detector/) first.** It shows the name the browser gets, and the published specs for that model. If the name already differs from the advert, you are finished. If it matches, you know only what the card claims to be. If it shows the processor's built-in graphics, set the browser to High performance under **Settings > System > Display > Graphics** and restart it.

**Then run GPU-Z,** a free tool from TechPowerUp. Since 2018 it has compared the claimed model with the chip that is really there. On a mismatch it puts the word FAKE in brackets before the name and [shows a yellow warning sign](https://www.notebookcheck.net/GPU-Z-updated-with-the-ability-to-detect-faked-NVIDIA-cards.338240.0.html).

That check was built around a list of older NVIDIA chips, so no warning isn't proof. Compare these by hand as well:

- the GPU code name, for example GA106 for a desktop RTX 3060
- the number of shaders and the memory size, against the maker's page
- the video outputs. A "new" card with a VGA socket deserves suspicion

A price far below every other advert is the oldest warning of all.

## Step 3: Put it under load

You can do this on the seller's PC without installing anything.

1. Open the [GPU stress test](/gpu-stress-test/) in Chrome or Edge. Close other programs.
2. Choose **Heavy**, or **Extreme** for a fast card, and **10 minutes**.
3. Check that the page says the GPU is saturated. If it doesn't, choose a heavier load. Otherwise the card is resting and the test means little.
4. Keep the tab in front. It stops if you switch away.
5. Watch the picture, and listen to the fans.

### How to read it

| What you see | What it suggests |
|---|---|
| Flat frame rate, 0 context-lost events | No obvious fault under this load |
| Frame rate falls more than 10% after the start | It may be slowing down from heat. Dust, old paste or poor airflow |
| One or more context-lost events | The driver reset. Could be the card, the driver, the power supply or an overclock. Don't buy until it's explained |
| Coloured dots, flashing shapes, stripes | Likely a faulty chip or memory. Walk away |
| Screen goes black, PC restarts | Card or power supply. Walk away unless the seller can show which |

Small falls are normal while a card warms up. Rattling fans are a repair, not a disaster, and a faint electrical whine is common and harmless.

### What this test misses

It runs in a browser, so it can't push the card as hard as a big game, and it can't read temperatures. It also fills only a small part of the video memory. A fault in the rest stays hidden.

Two extra checks cover that, if the seller agrees:

- **OCCT** has a [test for the card's own memory](https://www.corsair.com/us/en/explorer/diy-builder/how-tos/tools-to-test-your-pc/). Any error is a reason not to buy. By default it keeps running after errors, so read the result and don't rely on it to stop.
- **A demanding game** for five minutes, with a monitoring program showing the temperature. Our guide to [safe GPU temperatures](/blog/safe-gpu-temperature-gaming/) has the limits.

## Step 4: Two last looks

- **Device Manager:** open **Display adapters** and double-click the card. "This device is working properly" is what you want. **Code 43** means [the driver told Windows that the device failed](https://support.microsoft.com/en-us/topic/error-codes-in-device-manager-in-windows-524e9e89-4dee-8883-0afa-6bca0456324e). A driver reinstall may cure it, but let the seller do that before you pay.
- **Every video output:** move the cable to each one. A dead socket is easy to miss.

## If you can only buy by post

You can't test first, so move the risk. Pay through a service with buyer protection, not by bank transfer. Ask for a short video that shows the serial number and the card running in one shot. When it arrives, film the unpacking and run steps 1 to 4 on the same day, while you can still complain.

## Decide with three answers

1. Is it the model in the advert, according to GPU-Z and the sticker?
2. Did it hold ten minutes under full load without errors?
3. Is it cheap enough that you could live with no warranty?

Three times yes: buy it. One no: ask for a lower price only if you know what the repair costs. If the first answer is no, leave.

## Sources

- [GPU-Z detects faked NVIDIA cards (Notebookcheck)](https://www.notebookcheck.net/GPU-Z-updated-with-the-ability-to-detect-faked-NVIDIA-cards.338240.0.html)
- [How long will your NVIDIA GPU be supported? (Engadget)](https://www.engadget.com/2313688/how-long-nvidia-gpu-supported/)
- [Device Manager error codes (Microsoft)](https://support.microsoft.com/en-us/topic/error-codes-in-device-manager-in-windows-524e9e89-4dee-8883-0afa-6bca0456324e)
- [Tools to test your PC (Corsair)](https://www.corsair.com/us/en/explorer/diy-builder/how-tos/tools-to-test-your-pc/)
