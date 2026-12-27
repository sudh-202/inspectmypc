---
title: "How to Test a Used Laptop Before You Buy It (Checklist)"
description: "How to test a used laptop before buying: a 15-minute, no-install checklist for the screen, keyboard, camera, battery, storage and the seller's account locks."
publishDate: "2026-12-12"
order: 11
category: "How-to"
tools: ["/check-my-pc/", "/dead-pixel-test/", "/keyboard-tester/", "/webcam-test/", "/mic-test/", "/battery-checker/", "/check-my-pc-specs/"]
keywords: ["how to test a used laptop before buying", "used laptop checklist", "what to check when buying a second hand laptop", "test refurbished laptop", "used gaming laptop checklist"]
related: ["how-to-check-battery-health", "dead-pixel-vs-stuck-pixel", "how-to-test-webcam-and-microphone"]
---
You can test most of a used laptop in about 15 minutes without installing anything on it. Open a browser, run the screen, keyboard, webcam, microphone and battery checks below, then use a few screens built into Windows to confirm the specs, the battery wear and that the seller's account is really gone.

Most checklists tell you to download a disk utility or a stress-testing program. That's awkward when the laptop still belongs to a stranger and you're standing in a coffee shop. Everything here runs in a browser tab or is already part of Windows, macOS or ChromeOS. Bring your phone for a hotspot, a USB stick and a pair of wired headphones.

## Before you meet the seller

Ask for the exact model number and look it up. Three things are worth knowing before you travel.

**Can it run a supported operating system?** Windows 10 support ended on October 14, 2025, and Microsoft's consumer Extended Security Updates program runs until October 12, 2027. A laptop that can't run Windows 11 will stop getting security updates when that ends. Our guide to [Windows 11 compatibility](/blog/is-my-pc-windows-11-compatible/) lists what's required.

**Is it a Chromebook?** Every Chromebook has a date after which it stops getting updates. You'll check it in step 7, but ask the seller for it now.

**Will they leave it signed in for testing?** A laptop that's already been wiped is good news for ownership, but you can't test it until it's set up. Ask the seller to bring it charged, with the charger, signed in to an account they can remove in front of you.

## Step 1: Look it over, closed and open

- **Case and hinges.** Open and close the lid slowly. It should hold at any angle without creaking or wobbling.
- **Bulges.** A trackpad that's pushed up, or a base that no longer sits flat on a table, points to a swollen battery. That's a safety problem, so walk away.
- **Ports.** Look inside each one for bent pins, and check that the charging port doesn't wiggle.
- **Screen surface.** With the display off, tilt it under a light to find scratches and pressure marks.
- **Charger.** Check that it's the right one for the model and that the cable isn't frayed.

## Step 2: Confirm the specs match the listing

Connect the laptop to your phone's hotspot and open [Check My PC](/check-my-pc/) for a one-page health report. Then open the [PC specs checker](/check-my-pc-specs/), which lists everything the browser can read: screen resolution, graphics chip, processor thread count and more.

A browser can't read everything, and it's better you know that than trust a number that isn't there. It can't see the processor's model name, and the memory figure is rounded (older browser versions stop at 8 GB even on a 32 GB machine). So confirm the processor and memory in Windows itself:

1. Open **Settings** > **System** > **About**. Read **Processor** and **Installed RAM** and compare them with the listing.
2. Press **Ctrl + Shift + Esc**, select **Performance**, and click **Disk** to see the drive's size and whether it's an SSD or HDD. Click **GPU** to see the graphics chip's name.

On a Mac, **Apple menu** > **About This Mac** shows the chip and memory.

## Step 3: Test the screen

A screen is one of the costliest parts to replace, so give it a few minutes.

1. Turn the brightness all the way up and open the [dead pixel test](/dead-pixel-test/). It fills the screen with solid colors. Look for dots that stay black, or stay one color, on every background. Our guide to [dead and stuck pixels](/blog/dead-pixel-vs-stuck-pixel/) explains the difference and which ones can sometimes be fixed.
2. Run the [screen test](/screen-test/) to step through the other patterns. You're looking for lines, flicker, dark patches and uneven color.
3. Open the [backlight bleed test](/backlight-bleed-test/) and look at the edges and corners on a black screen. This one needs dim surroundings, so cup your hands around the screen or step into a darker corner. A faint glow in the corners is common on laptop panels. Bright patches along an edge are not.

Then tilt the lid gently back and forth while watching the picture. Flickering as the hinge moves usually points to a damaged display cable.

## Step 4: Keyboard, trackpad, camera, mic and speakers

1. Open the [keyboard tester](/keyboard-tester/) and press every key once, including the function row, both Shift keys and the arrow keys. Each should register one time. A key that doesn't register, or fires twice, is a fault.
2. Use the trackpad for a minute: click in every corner, drag something, scroll with two fingers.
3. Open the [webcam test](/webcam-test/) and allow camera access. You should get a live preview with the resolution shown.
4. Open the [mic test](/mic-test/), allow microphone access and talk. The level meter should move, and the playback lets you hear yourself, which tests the speakers at the same time. Listen for crackling or one silent side.
5. Plug in your headphones to check the audio jack, and put your USB stick into each USB port in turn to confirm they all work.

If the camera or microphone doesn't appear at all, our guide to [testing a webcam and microphone](/blog/how-to-test-webcam-and-microphone/) covers the permission settings that commonly block them.

## Step 5: Battery and charger

Open the [battery checker](/battery-checker/) in Chrome or Edge. It shows the charge level and whether the laptop is charging. Unplug the charger and plug it back in a few times. The status should flip each time, which confirms the charger, the cable and the port are all working.

No website can read battery wear, though. For that, use the report built into Windows:

1. Open the Start menu, type **cmd** and open Command Prompt.
2. Run this command:

```
powercfg /batteryreport
```

3. Open the HTML file it saves and find **Installed batteries**. Compare **Design Capacity** with **Full Charge Capacity**.

Divide full charge capacity by design capacity and multiply by 100 to get the battery's health as a percentage. There's no official pass mark, so use the number to judge the asking price against the cost of a replacement battery. The full method, including macOS, is in [how to check battery health](/blog/how-to-check-battery-health/).

## Step 6: Storage health and a short stress test

If the laptop has an NVMe SSD, Windows 11 can [show its health](https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/what-to-do-about-a-critical-warning-for-a-storage-device) without extra software:

1. Go to **Settings** > **System** > **Storage** > **Advanced storage settings** > **Disks & volumes**.
2. Select the drive and choose **Properties**.
3. Read **Estimated remaining life** and **Available spare** under drive health.

Microsoft says Windows only monitors NVMe drives this way. For a SATA SSD or a hard disk you won't see these figures, and a full check needs a tool you'd install after buying.

Now load the machine. Start the [CPU stress test](/cpu-stress-test/) and let it run for five minutes while you finish talking to the seller. A browser can't read temperatures, so use your senses. The fan should spin up smoothly without grinding or rattling. The laptop will get warm, but it shouldn't freeze, restart or shut off. A machine that fails here has a cooling problem.

## Step 7: Make sure it will really be yours

A laptop that works perfectly is still a bad buy if someone else can lock it.

**Windows**

1. Go to **Settings** > **System** > **Activation**. It should say Windows is activated. Microsoft's [activation page](https://support.microsoft.com/en-us/windows/activation/activate-windows) lists the wording you may see. "Windows is not activated" means you'd be paying for a license on top.
2. Go to **Settings** > **Accounts** > **Access work or school**. If a company or school account is connected, the laptop may still be managed by that organization, and only its IT department can release it.
3. Restart once and watch for a password prompt before Windows loads. A firmware or drive password the seller can't remove isn't something a reinstall will fix.
4. When you've agreed to buy, have the seller reset it: **Settings** > **System** > **Recovery** > **Reset this PC** > **Remove everything**. Microsoft also tells sellers to remove the device from their Microsoft account afterward. If there's no time to wait, do the reset yourself before you put any of your own data on it.

**Mac**

Macs with Apple silicon or the T2 chip have [Activation Lock](https://support.apple.com/en-us/102541), which stays on for as long as Find My is turned on. Ask the seller to use **System Settings** > **General** > **Transfer or Reset** > **Erase All Content and Settings**, which signs them out, turns off Find My and Activation Lock, and wipes the Mac. If the setup screen ever asks for someone else's Apple Account, don't complete the purchase.

**Chromebook**

Select the time at the bottom right, then **Settings** > **About ChromeOS** > **Additional details**, and read [the Update schedule section](https://support.google.com/chromebook/answer/9367166?hl=en). It shows when the last automatic update is due. If it says updates are managed by an administrator, the Chromebook belongs to a school or business.

If a step fails, you have a specific fault to price in or a clear reason to say no. Keep the battery report and a photo of the specs screen with your receipt.

## FAQ

### How do I test a used laptop without installing software?
Use browser-based tests for the screen, keyboard, webcam and microphone, and the tools already in Windows for everything else. Settings shows the specs, activation status and NVMe drive health, and the powercfg /batteryreport command shows battery wear.

### How do I check the battery health of a used laptop?
On Windows, run powercfg /batteryreport in Command Prompt and compare Design Capacity with Full Charge Capacity in the report. On a Mac, open System Settings, choose Battery and click the info button next to Battery Health.

### How can I tell if a used laptop is locked to someone else?
On Windows, look for a work or school account under Settings > Accounts and for a password prompt before Windows starts. On a Mac, make sure the seller has erased it and turned off Find My, because Activation Lock stays on until they do. On a Chromebook, check whether it reports being managed by an administrator.

### Is it safe to buy a used laptop that only runs Windows 10?
Windows 10 no longer receives security updates for home users, so it isn't a good choice for banking, shopping or email unless the laptop can be upgraded to Windows 11. Check the model against the Windows 11 requirements before you buy.

### What extra checks does a used gaming laptop need?
Confirm the dedicated graphics chip in Task Manager under Performance, since a browser may only report the integrated one. Run a stress test for longer than five minutes and listen to the fans, because gaming laptops run hot and a tired cooling system only shows itself under load.

## Sources

- [What to do about a critical warning for a storage device (Microsoft Support)](https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/what-to-do-about-a-critical-warning-for-a-storage-device)
- [Activate Windows (Microsoft Support)](https://support.microsoft.com/en-us/windows/activation/activate-windows)
- [Reset your PC (Microsoft Support)](https://support.microsoft.com/en-us/windows/experience/backup-recovery/reset-your-pc)
- [Before you recycle, sell, or gift your Xbox or Windows PC (Microsoft Support)](https://support.microsoft.com/en-US/accounts-billing/security/before-you-recycle-sell-or-gift-your-xbox-or-windows-pc)
- [Manage User Accounts in Windows (Microsoft Support)](https://support.microsoft.com/en-us/windows/manage-user-accounts-in-windows-104dc19f-6430-4b49-6a2b-e4dbd1dcdf32)
- [Activation Lock for Mac (Apple Support)](https://support.apple.com/en-us/102541)
- [What to do before you sell, give away, trade in, or recycle your Mac (Apple Support)](https://support.apple.com/en-us/102773)
- [Check your Chromebook's update schedule (Chromebook Help)](https://support.google.com/chromebook/answer/9367166?hl=en)
