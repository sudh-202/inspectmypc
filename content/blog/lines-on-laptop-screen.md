---
title: "Lines on Your Laptop Screen: Panel, Cable or Graphics?"
description: "Lines on your laptop screen? A screenshot and an external monitor show if the panel, the display cable or the graphics chip is at fault, before you pay."
publishDate: "2027-01-15"
publishAt: "2027-01-15T05:30:00.000Z"
order: 105
category: "Troubleshooting"
tools: ["/screen-test/", "/dead-pixel-test/", "/gpu-detector/"]
keywords: ["lines on laptop screen", "vertical lines on laptop screen", "horizontal lines on laptop display", "laptop display cable fault", "lines on screen but not external monitor"]
related: ["dead-pixel-vs-stuck-pixel", "find-laptop-model-number", "dead-pixel-warranty"]
---
Lines on a laptop screen come from the panel, the cable that runs to it through the hinge, or the graphics side (the chip or its driver). Two free checks separate them: take a screenshot, and connect an external monitor. If both are clean, the fault is in the panel or its cable.

Do these before you let anyone sell you a new screen, because a driver problem can look just like a broken panel.

Back up your files first if the lines are spreading. You may lose the picture before you've finished.

## Check 1: the screenshot

A screenshot is a copy of the picture before it goes to the screen. It can't contain a fault that happens later, in the cable or the panel.

1. With the lines visible, press **Windows key + Print Screen**, or **Shift + Command + 3** on a Mac.
2. Send the picture to your phone.
3. Look at it there.

Don't judge it on the laptop. The lines on the panel lie over everything you open, so a clean screenshot looks broken on it.

- **The lines are in the screenshot:** the computer drew them. Suspect the graphics driver, an app or the graphics chip.
- **The screenshot is clean:** the picture was fine when it left Windows. Go on to check 2.

## Check 2: the external monitor

Connect a monitor or TV with HDMI or USB-C, press **Windows key + P** and choose **Duplicate**, so both show the same picture.

Technicians on iFixit use the same split. In [one answer about a laptop with lines](https://www.ifixit.com/Answers/View/795820/Lines+on+laptop+screen), lines on the external screen as well point to the motherboard, where the graphics circuit sits. A clean external screen points to the display cable, its connections or the panel.

## Read the two results together

| Screenshot | External monitor | Most likely fault | Next step |
|---|---|---|---|
| Clean | Clean | Panel or display cable | The lid check |
| Clean | Lines | Graphics output, or the monitor's own cable | Try another cable and port, then the driver steps |
| Lines | Lines | Driver or graphics chip | The driver steps |
| Lines | Clean | An app or driver problem on one display | The driver steps |

There's a limit to check 2. Some gaming laptops have two graphics chips, and the HDMI socket may be wired to a different one from the built-in screen. A clean external picture then clears only the chip that feeds the socket. The screenshot still counts. Our [GPU detector](/gpu-detector/) shows which chip your browser is using.

## Check 3: the lid

This one tells a cable from a panel. Open our [screen test](/screen-test/), choose a solid white or mid grey pattern, and move the lid slowly through its whole range.

- **The lines flicker, move or vanish at certain angles:** the cable is the main suspect. It bends at the hinge every time you open the laptop.
- **Nothing changes:** the panel is more likely.

A [second iFixit answer](https://www.ifixit.com/Answers/View/829188/LIFEBOOK+U938+The+screen+has+vertical+lines+on+it.) adds a finer version. Keep the lid still, press down gently on one hinge, then on the other, and watch for a change. Don't press on the screen itself, because that can crack a panel that was fine.

While the pattern is up, look at the lines on several colors. A thin line that's always there, in the same place and one color, on black, white, red, green and blue, belongs to the panel.

## What the lines look like

The look alone isn't proof, but it helps you to decide which check to believe.

| Pattern | Often means |
|---|---|
| One thin, sharp line, top to bottom or side to side | A failed row or column in the panel |
| A block of lines that began after a knock or pressure | Damaged panel, often with a dark blot |
| Lines that come and go when the lid moves | Display cable |
| Colored blocks, checkerboards or torn shapes that change | Graphics driver or chip |
| Lines only in one game or video | That app, or the driver |

These are our rules of thumb. The three checks above decide.

## Before Windows starts

There's one more test that needs no equipment. Restart the laptop and watch the maker's logo, or open the firmware setup screen (the key is often F2 or Delete, and the maker's support page lists it). Windows and its driver aren't running yet.

If the lines are already there, no driver or Windows setting is to blame. If the logo is clean and the lines come with Windows, start with the driver.

Some laptops also have a built-in panel test that fills the screen with plain colors. Search the maker's support site for "LCD self-test" with your model. If you don't know it, [find the model number](/blog/find-laptop-model-number/) first.

## The driver steps

Do these when the lines are in the screenshot, or appear only once Windows is running. They're from Microsoft's [screen flickering page](https://support.microsoft.com/en-us/windows/hardware/display-graphics/troubleshoot-screen-flickering-in-windows).

1. Press **Windows key + Ctrl + Shift + B**. This resets the graphics driver without closing your work. Restart if nothing changes.
2. If it began after an update: open **Device Manager** > **Display adapters**, right-click your adapter, select **Properties**, and on the **Driver** tab select **Roll Back Driver**. A greyed-out button means there's no older driver to return to.
3. Otherwise, choose **Uninstall Device** on the same tab, tick **Attempt to remove the driver for this device**, and restart. Windows installs a driver again.
4. Get the current driver from the laptop maker's support page.

Lines that survive all this, in the screenshot and on both screens, point to the graphics chip. If they get worse when the laptop is hot, [check it for overheating](/blog/laptop-overheating-loud-fan/) before you decide.

## What to do with the answer

**Panel.** It can't be repaired, only replaced. Under warranty, send your photos, the clean screenshot and a photo of the clean external monitor. Those three answer most of the questions support will ask. A line isn't a dead pixel, so the [pixel limits makers publish](/blog/dead-pixel-warranty/) shouldn't decide the case.

**Cable.** Ask the repair shop to check and reseat the display cable before it orders a panel. The part is a small one, but the lid has to be opened to reach it.

**Graphics chip.** On most laptops it's soldered to the motherboard, so the repair often means a new board. Ask for a fixed price, and compare it with what the laptop is worth.

**No repair.** If the external monitor is clean, the laptop still works as a desktop. Connect a monitor, press **Windows key + P** and choose **Second screen only**. That also gives you time to copy your files.
