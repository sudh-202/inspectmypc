---
title: "Why Is My PC So Slow All of a Sudden? 10 Checks"
description: "Why is my PC so slow all of a sudden? Ten checks in order, from a two-minute Task Manager look to startup apps, storage, updates, heat and malware."
publishDate: "2099-01-01"
order: 10
category: "Troubleshooting"
tools: ["/check-my-pc/", "/check-my-pc-performance/", "/ram-checker/", "/internet-speed-analysis/"]
keywords: ["why is my pc so slow all of a sudden", "windows 11 slow fix", "computer running slow", "laptop slow after update", "how to speed up pc"]
related: ["cpu-gpu-bottleneck-explained", "what-ram-do-i-have", "how-to-check-pc-specs"]
---
A PC that was fine last week and crawls today hasn't worn out. Something changed: an app is hogging the processor or memory, the drive has filled up, an update is half finished, or a laptop is running hot and slowing itself down. The fastest way to find out which is Task Manager. Press **Ctrl + Shift + Esc**, open **Processes**, and click the **CPU**, **Memory** and **Disk** column headers one at a time to see what's sitting at the top.

The ten checks below start with the two-minute ones and then split by symptom, so you can skip to the part that matches what you're seeing. Menu paths are for Windows 11. Most of them come straight from Microsoft's own [performance tips](https://support.microsoft.com/en-us/help/4002019), and nearly all work on Windows 10 too.

## Start here: three checks that take two minutes

**1. Restart, properly.** Microsoft's list ends with this one for a reason. Closing the lid or letting the PC sleep isn't a restart. In Task Manager, go to **Performance** > **CPU** and look at **Up time**. If it shows days, select **Start** > **Power** > **Restart** before you try anything else. A restart clears stuck processes and lets waiting updates finish.

**2. See what's using the PC right now.** Still slow after a restart? Open Task Manager again:

1. Press **Ctrl + Shift + Esc** and select **Processes**.
2. Click the **CPU** header to sort by processor use, then do the same for **Memory** and **Disk**.
3. Watch for a minute. A single app holding the top spot is your suspect.

If it's something you recognize, like a browser, a game launcher or a sync app, close it and see whether the PC recovers. If it's a Windows process such as Windows Modules Installer Worker (updates) or Antimalware Service Executable (a security scan), that's normal background work and it usually settles on its own. If it goes on for hours, jump to check 6.

**3. Get a baseline from your browser.** Run [Check My PC](/check-my-pc/) for a quick health report, then the [PC performance test](/check-my-pc-performance/), which runs a CPU and GPU benchmark right in the browser tab. Write the scores down.

This tells you something Task Manager can't. If the hardware benchmarks fine but Windows feels slow, the cause is software, and the checks below will find it. If the scores are poor even with everything else closed, look at heat (check 9) and at the hardware itself.

A browser has blind spots, so read the results with that in mind. It can't see your CPU's model name or any temperatures, and Chromium browsers report at most 8 GB of memory. An "8 GB" reading in the [RAM checker](/ram-checker/) means 8 GB or more.

## If it's slow to start up

**4. Trim the startup apps.** Every program that launches at sign-in adds to boot time and keeps using memory afterward.

1. Press **Ctrl + Shift + Esc** and select **Startup apps**.
2. Right-click anything you don't need the moment Windows loads and choose **Disable**.

Disabling doesn't uninstall anything. The app still opens when you click it. Chat clients, game launchers and updaters for software you rarely use are the usual candidates. Leave security software alone.

**5. Check free space and drive health.** A system drive that's nearly full slows everything, including updates.

1. Go to **Settings** > **System** > **Storage**.
2. Open **Temporary files**, review the list and select **Remove files**.
3. Turn on **Storage Sense** if you'd like Windows to clear temporary files for you.

While you're there, find out what kind of drive you have. In Task Manager, **Performance** > **Disk** shows each drive's type, SSD or HDD. If Windows lives on an HDD and the Disk column in Task Manager spends long stretches at 100%, the drive is the bottleneck, and no setting will change that.

For NVMe SSDs, Windows can also [report drive health](https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/what-to-do-about-a-critical-warning-for-a-storage-device). Go to **Settings** > **System** > **Storage** > **Advanced storage settings** > **Disks & volumes**, select the drive and choose **Properties**. You'll see **Estimated remaining life**, **Available spare** and **Temperature**. Microsoft notes this only works for NVMe drives, not SATA SSDs or hard disks. If Windows shows a critical warning there, back up your files before you do anything else.

## If it got slow after an update

**6. Let the update finish, then check for the next one.** A PC is often sluggish while a large update is still installing or tidying up in the background. Restart once, leave it plugged in for a while, and then:

1. Go to **Settings** > **Windows Update** and select **Check for updates**. A slowdown caused by one update is often fixed by the next.
2. Open **Advanced options** > **Optional updates** and install any driver updates listed, especially graphics and chipset drivers.

If the slowdown started right after one specific update and hasn't cleared in a day or two, you can remove it under **Settings** > **Windows Update** > **Update history** > **Uninstall updates**. Microsoft says it doesn't recommend removing updates, and some can't be removed, so treat this as a last resort.

One more thing if you're still on Windows 10. Support ended on October 14, 2025, and Microsoft's consumer Extended Security Updates program runs until October 12, 2027. After that a home PC on Windows 10 gets no security fixes, so check whether yours can move up with our guide to [Windows 11 compatibility](/blog/is-my-pc-windows-11-compatible/).

## If the browser is the slow part

**7. Count your tabs and extensions.** If the PC is fine until the browser is open, the browser is using the memory. Each tab and extension is its own process.

In Chrome, select **More** (the three dots) > **More tools** > **Task manager**, sort by memory, and end the tabs or extensions at the top. Then go to **More** > **Settings** > **Performance** and turn on **Memory Saver**, which Google says [deactivates tabs you aren't using](https://support.google.com/chrome/answer/12929150?hl=en) and reloads them when you come back. In Edge, **Shift + Esc** opens its Browser Task Manager, and sleeping tabs do the same job as Memory Saver.

Remove extensions you don't use, too. A badly behaved extension costs memory on every page you open, and that task manager list is where it shows up.

**8. Rule out the internet connection.** A slow connection looks a lot like a slow computer when most of what you do is in a browser. The giveaway is that pages and video stall while File Explorer, Settings and offline apps open instantly.

Run the [internet speed test](/internet-speed-analysis/) to measure download, upload, latency and jitter, then run it again on your phone over the same Wi-Fi. If both are slow, restart the router and talk to your provider. If only the PC is slow, move closer to the router or try a cable.

## If games or heavy apps are slow

**9. Check heat and power settings.** Laptops protect themselves from overheating by slowing the processor down. The pattern is easy to spot: quick for the first few minutes, then slow, with the fan loud and the case hot to the touch.

No website can read your temperatures. What you can do is run the [CPU stress test](/cpu-stress-test/), which loads every core and shows whether performance drops as the minutes pass. If it does, clear the vents, get the laptop off the bed or sofa and onto a hard surface, and think about having the dust cleaned out.

Then check the power mode. Go to **Settings** > **System** > **Power & battery** and set **Power mode** to **Best performance** while the laptop is plugged in. Microsoft warns this uses more battery, so switch it back when you're on the move.

If the problem is specifically low frame rates in games, the cause is usually the graphics card or processor and not Windows. Our guide to [CPU and GPU bottlenecks](/blog/cpu-gpu-bottleneck-explained/) shows how to find out which.

## If nothing above explains it

**10. Scan for malware.** Unwanted software running in the background uses the processor and network without showing a window.

1. Go to **Settings** > **Privacy & security** > **Windows Security** > **Virus & threat protection**.
2. Select **Quick scan**.

While you're in Settings, open **Apps** > **Installed apps** and uninstall anything you don't recognize or no longer use.

## When the hardware is the real limit

Sometimes every check comes back clean and the PC is still slow. Microsoft says as much on its own tips page: older PCs may see limited gains from tuning.

Two hardware limits cause most of it, and Task Manager shows both. If **Memory** sits near full with only a browser and a couple of apps open, the PC needs more RAM. Our guide to [what RAM you have](/blog/what-ram-do-i-have/) shows how to check whether there's a free slot. If Windows runs from an HDD, replacing it with an SSD is the biggest improvement you can make to an older machine. Intel's own [advice on bottlenecks](https://www.intel.com/content/www/us/en/gaming/resources/what-is-bottlenecking-my-pc.html) makes the same point about load times and stutter.

If you can't tell which matters more for your PC, the [PC upgrade advisor](/upgrade-advisor/) is built to answer that. And keep the benchmark scores from check 3. Run the test again after each change and you'll know what helped.

## FAQ

### Why is my computer suddenly so slow?
The usual causes are a single app using most of the CPU or memory, too many startup programs, a nearly full drive, an update still installing, overheating, or malware. Open Task Manager with Ctrl + Shift + Esc and sort the Processes tab by CPU, Memory and Disk to see which one applies.

### How do I speed up Windows 11?
Restart, disable startup apps you don't need in Task Manager, free up space under Settings > System > Storage, and install pending updates. If the PC is still slow, check whether memory is constantly full or Windows is installed on a hard disk, because those need a hardware upgrade.

### Why is my laptop slow after a Windows update?
Large updates keep working in the background for a while after they install, and occasionally an update causes a problem that a later one fixes. Restart, leave the laptop plugged in, then check Windows Update again, including optional driver updates.

### Will more RAM make my PC faster?
Only if memory is what's running out. If Task Manager shows memory near full during normal use, more RAM helps a lot. If there's plenty free, adding more won't change anything.

### Can a virus make my PC slow?
Yes. Malware often runs in the background using the processor, disk and network. Run a Quick scan from Windows Security, and uninstall any apps you don't recognize.

### Is my PC slow or is it my internet?
If websites and video are slow but apps, files and settings open quickly, it's the connection. Run a speed test on the PC and on a phone using the same Wi-Fi to compare.

## Sources

- [Tips to improve PC performance in Windows (Microsoft Support)](https://support.microsoft.com/en-us/help/4002019)
- [What to do about a critical warning for a storage device (Microsoft Support)](https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/what-to-do-about-a-critical-warning-for-a-storage-device)
- [How to uninstall a Windows Update (Microsoft Support)](https://support.microsoft.com/en-us/windows/deployment/updates-lifecycle/how-to-uninstall-a-windows-update)
- [Customize Chrome performance (Google Chrome Help)](https://support.google.com/chrome/answer/12929150?hl=en)
- [Speed up Google Chrome (Google Chrome Help)](https://support.google.com/chrome/answer/1385029?hl=en)
- [Fix high CPU or memory usage in Microsoft Edge (Microsoft Learn)](https://learn.microsoft.com/en-us/troubleshoot/microsoft-edge/performance/edge-high-cpu-memory)
- [What is bottlenecking my PC? (Intel)](https://www.intel.com/content/www/us/en/gaming/resources/what-is-bottlenecking-my-pc.html)
