---
title: "How to Check Specs on a Chromebook (CPU, RAM, Storage)"
description: "How to check specs on a Chromebook: use the Diagnostics app, chrome://system and Storage management to find your CPU, RAM and storage without extensions."
publishDate: "2026-12-07"
order: 2
category: "How-to"
tools: ["/check-my-pc-specs/", "/ram-checker/", "/gpu-detector/", "/browser-checker/"]
keywords: ["how to check specs on chromebook", "chromebook system information", "chrome://system", "how much ram does my chromebook have", "chromebook diagnostics app"]
related: ["how-to-check-pc-specs", "what-ram-do-i-have", "how-to-check-battery-health"]
---
A Chromebook has no single "About this computer" screen that lists everything. The quickest way to check specs is to press **Ctrl + Search + Esc**, which opens the built-in Diagnostics app with your processor and memory, then look at **Storage management** in Settings for your storage.

That covers the three numbers most people need. For the graphics chip, the exact memory module size or the date your Chromebook stops getting updates, there are a few more places to look, and none of them need an extension.

## Diagnostics app: CPU, memory and battery

Diagnostics is the closest thing ChromeOS has to a system information panel. There are three ways to open it:

1. Press **Ctrl + Search + Esc**. On newer keyboards the Search key is called the Launcher key.
2. Select the time at the bottom right, open **Settings**, select **About ChromeOS**, then **Diagnostics**.
3. Press the Launcher key and type **Diagnostics**.

The shortcut is the one Google gives in its own [Steam for Chromebook instructions](https://support.google.com/chromebook/answer/14220699) for finding "the CPU and RAM information". The same help page sends you to this screen for your device's code name.

According to [Google's Diagnostics help page](https://support.google.com/chromebook/answer/10566784?hl=en), the app shows:

- **CPU:** current usage, temperature and speed, with a live graph. The processor's model name is listed here too.
- **Memory:** how much is in use, plus a memory test you can run.
- **Battery:** health, cycle count and electrical current.

It needs ChromeOS version 90 or later, which any Chromebook still receiving updates will have. What it doesn't show is your storage or your graphics chip.

The CPU and memory tests on this screen are for troubleshooting. Google warns that the CPU tests put the device under stress, so don't start one in the middle of something important.

## chrome://system: every detail on one long page

If Diagnostics is the summary, `chrome://system` is the raw data. It isn't pretty, but it's the most complete view you'll get.

1. Open a new Chrome tab.
2. Type `chrome://system` in the address bar and press Enter.
3. Click **Expand all**, then press **Ctrl + F** to search the page.

These are the entries to search for:

- **cpuinfo** for the processor's details.
- **meminfo** for total and available memory. The figures are in kB, so an 8 GB Chromebook shows a total of roughly 8 million kB.
- **memory_spd_info** for the installed memory module. Dell's support article for its Chromebooks points to the **Size_MB** line in this entry as the place to read installed RAM.
- **disk_usage** for storage and partitions.

Don't worry if the total under meminfo is slightly less than the amount on the box. Some memory is reserved before ChromeOS ever sees it.

## Storage: Settings or the Files app

Google's current steps for checking storage are:

1. Select the time at the bottom right.
2. Open **Settings**.
3. In the **System preferences** section, select **Storage management**.

On older ChromeOS versions the same page lives under **Device** > **Storage management**. Either way, it shows how much space is left and what's using the rest: Downloads, Offline files, Browsing data, Android storage and other users on the device.

There's a faster way if you only want the free space figure. Open the **Files** app and click the menu button in the top-right corner. The available space is at the bottom of that menu.

## Graphics, and a check that runs in the browser

ChromeOS doesn't list the graphics chip in Settings or Diagnostics. Type `chrome://gpu` in the address bar instead. The page is long and technical, and the line you want is **GL_RENDERER** in the driver information section, which names the chip.

If you'd like that in plain English, our [GPU detector](/gpu-detector/) reads the same graphics chip name through the browser and shows it at the top of the page.

Since a Chromebook is mostly a browser anyway, a browser-based check works well on one. The [spec checker](/check-my-pc-specs/) puts your operating system, CPU thread count, approximate RAM, graphics chip, display resolution and battery level on one page, with a button to copy the whole report. That's handy when you're selling the machine or asking someone for help.

Be clear on its limits, though. A browser can't read the CPU model name, and it only gets a rounded, capped memory figure.

From Chrome 147 the [RAM checker](/ram-checker/) can show 2, 4, 8, 16 or 32 GB; older versions stop at 8 GB, where an 8 GB and a 16 GB model look the same. For exact values, go back to Diagnostics or `chrome://system`.

The [browser checker](/browser-checker/) is useful for one specific thing: it shows your exact Chrome version, which is the first thing a support forum will ask for.

## Which method shows what

A dash means that method isn't the place to look.

| Spec | Diagnostics app | chrome:// pages | Settings | Browser check |
|---|---|---|---|---|
| CPU model | Yes | Yes (cpuinfo) | - | Thread count only |
| RAM | Yes | Yes (meminfo, memory_spd_info) | - | Rounded, max 32 GB (8 GB before Chrome 147) |
| Storage | - | Yes (disk_usage) | Yes (Storage management) | - |
| Graphics chip | - | Yes (chrome://gpu) | - | Yes |
| Battery health | Yes | - | - | Charge level only |
| Update end date | - | - | Yes (About ChromeOS) | - |

Older guides tell you to install the Cog System Info Viewer extension to see all this in one window. It did the job in its day, but everything in the table above is already built in.

## What counts as good specs, and how long they'll last

Once you have the numbers, you need something to compare them with. Google has published two useful reference points.

The first is [Chromebook Plus](https://blog.google/products/chromebooks/chromebook-plus/), the label Google introduced in October 2023 for better-equipped models. Its minimum is an Intel Core i3 12th Gen or AMD Ryzen 3 7000 series processor or above, 8 GB or more of RAM, 128 GB or more of storage, a Full HD IPS display and a 1080p webcam.

The second is the Steam for Chromebook beta, which asks for an Intel i3 or Ryzen 3 CPU, at least 8 GB of RAM and at least 128 GB of storage. If your Chromebook clears those, it's on the capable end of the range. A 4 GB model is fine for browsing and documents, and you'll notice the limit with many tabs open.

On a Chromebook there's one "spec" that matters more than any of these, and that's the date it stops getting updates. To find it:

1. Open **Settings** and select **About ChromeOS**.
2. Select **Additional details**.
3. Under **Update schedule**, look for "This device will get automatic updates until" followed by a date.

Check that date before you buy a used Chromebook or hand one down. A machine with decent hardware and six months of updates left is a worse buy than a slower one with years to go. If you're buying remotely, ask the seller for a photo of that screen along with the Diagnostics page.

For other computers in the house, [how to check your PC specs](/blog/how-to-check-pc-specs/) covers the same job on Windows, macOS and Linux.

## FAQ

### How much RAM does my Chromebook have?
Press Ctrl + Search + Esc to open Diagnostics and look at the Memory section. For the installed module size, open chrome://system, expand memory_spd_info and read the Size_MB line. Websites can only see a rounded, capped figure.

### What is chrome://system on a Chromebook?
It's a built-in page that lists detailed system information as plain text, including the processor under cpuinfo, memory under meminfo and storage under disk_usage. Type chrome://system into the address bar, click Expand all and use Ctrl + F to find the entry you need.

### How do I find out what processor my Chromebook has?
Open the Diagnostics app with Ctrl + Search + Esc and look at the CPU section, or open chrome://system and search for cpuinfo. A website can't show the processor model because browsers don't expose it.

### How do I check storage on a Chromebook?
Select the time at the bottom right, open Settings, and choose Storage management in the System preferences section. On older ChromeOS versions it's under Device. The Files app also shows free space at the bottom of its menu.

### Do I need an extension to see my Chromebook's specs?
No. The Diagnostics app, chrome://system, chrome://gpu and the Storage management page are all built into ChromeOS and cover the processor, memory, storage, graphics and battery between them.

### How do I know when my Chromebook stops getting updates?
Go to Settings, select About ChromeOS, then Additional details, and read the date under Update schedule. After that date the device no longer receives automatic software updates.

## Sources

- [Google Chromebook Help: Use Diagnostics to troubleshoot your issue](https://support.google.com/chromebook/answer/10566784?hl=en)
- [Google Chromebook Help: Play Steam for Chromebook (Beta)](https://support.google.com/chromebook/answer/14220699)
- [Google Chromebook Help: Free up space on your Chromebook](https://support.google.com/chromebook/answer/1061547?hl=en)
- [Google Chromebook Help: Update your Chromebook's operating system](https://support.google.com/chromebook/answer/177889?hl=en)
- [Google: Introducing Chromebook Plus](https://blog.google/products/chromebooks/chromebook-plus/)
- [Dell Support: How to determine the amount of RAM installed in your Chromebook](https://www.dell.com/support/kbdoc/en-us/000146742/how-to-determine-the-amount-of-random-access-memory-ram-installed-in-your-chromebook)
- [groovyPost: How to Find Your Chromebook Hardware and System Specs](https://www.groovypost.com/howto/find-chromebook-hardware-and-system-specs/)
- [Technipages: How to find your Chromebook's hardware specs](https://www.technipages.com/how-to-find-your-chromebooks-hardware-specs)
