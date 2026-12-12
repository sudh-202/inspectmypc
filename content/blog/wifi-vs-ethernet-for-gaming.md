---
title: "Wi-Fi vs Ethernet for Gaming: Does a Cable Really Help?"
description: "Wi-Fi vs Ethernet for gaming: what HP, Xbox, NVIDIA and Microsoft say, why wired is steadier, and how to test both on your own PC with a speed and ping test."
publishDate: "2026-12-27"
publishAt: "2026-12-27T17:00:00.000Z"
order: 57
category: "Gaming"
tools: ["/internet-speed-analysis/", "/network-latency-test/"]
keywords: ["wifi vs ethernet for gaming", "is ethernet better for gaming", "wifi lag spikes gaming", "powerline vs wifi gaming", "does ethernet lower ping"]
related: ["what-is-a-good-ping-for-gaming", "why-is-my-pc-so-slow", "how-to-increase-fps-low-end-pc"]
---
Ethernet is the safer choice for gaming, mainly because it's steadier. HP's gaming networking guide rates a wired connection as the lowest and most consistent in latency, and both Xbox and NVIDIA recommend a wired connection when you can use one. A good 5 GHz Wi-Fi link is still fine for a lot of games.

What nobody publishes is a number. There's no official figure for how many milliseconds a cable saves, because it depends on your router, your walls and your neighbors. So this guide shows you how to measure the difference on your own PC instead of quoting one.

## What the official sources say

None of these pages promises a particular ping. They agree on direction.

**HP** rates Ethernet latency as "lowest" and its consistency as "very stable". Wi-Fi comes out as "low to moderate" latency that "can vary with interference and distance". HP's [gaming networking guide](https://www.hp.com/us-en/tech-takes/gaming/glossary/gaming-networking.html) also says even 1 to 2% packet loss is noticeable in fast online games, and that weak Wi-Fi signals are a common cause.

**NVIDIA** says it recommends [a hardwired Ethernet connection for GeForce NOW](https://www.nvidia.com/en-us/geforce-now/system-reqs/), and a router with a 5 GHz Wi-Fi connection if you're wireless. It asks for 15 Mbps for 720p at up to 60 FPS and 25 Mbps for 1080p at 60 FPS, and requires less than 80 ms of latency to its data center.

**Xbox** calls wired Ethernet the preferred option for cloud gaming, and says [5 GHz Wi-Fi is supported](https://news.xbox.com/en-us/2025/12/19/getting-started-with-xbox-cloud-gaming/). It recommends at least 20 Mbps for a stable connection. Where a router broadcasts two bands, you may need the device to connect only to the 5 GHz network.

Those last two are about cloud gaming, where the game runs on a server and streams video to you, so they put numbers on bandwidth. HP's page is the one written about ordinary online play.

**Microsoft** gives a practical test in its [Wi-Fi troubleshooting guide](https://support.microsoft.com/en-us/windows/experience/connectivity-networking/fix-wi-fi-connection-issues-in-windows). If the PC gets online when you connect it straight to the modem with an Ethernet cable, the problem is likely the Wi-Fi router.

## Wi-Fi, Ethernet and powerline compared

| | Ethernet | Wi-Fi (5 or 6 GHz) | Powerline adapters |
|---|---|---|---|
| Latency (HP's rating) | Lowest | Low to moderate | No official figure found |
| Consistency | Very stable | Can vary with interference and distance | Depends on your wiring |
| Packet loss | Rare | More likely with weak signals | No official figure found |
| What you need | A cable to the router | Nothing extra | A pair of adapters on the same circuit |

HP gives no latency or loss figures for powerline, and we found no official ones either. TP-Link, which sells the adapters, says [actual speed is typically 20 to 30% of the declared rate](https://www.tp-link.com/us/support/faq/2928/), depending on your home's wiring.

## Why Wi-Fi misbehaves

Wi-Fi shares the air. Netgear's explanation of the three bands is worth knowing.

- **2.4 GHz** covers the most distance but is slower, and crowded by things like microwaves and garage door openers.
- **5 GHz** has less coverage but is faster, and Netgear says it tends to be less crowded.
- **6 GHz** has the least coverage and the fastest speeds, with fewer devices competing. It needs Wi-Fi 6E or newer hardware and isn't approved everywhere.

Walls and floors cut high frequencies the most. A PC two rooms away can end up on the busy band with a weak signal.

You can see which band your PC is using. In Windows 11, go to **Settings** > **Network & internet** > **Wi-Fi**, open your network's properties and look at **Network band (channel)**, as Microsoft's Wi-Fi guide describes. If it says 2.4 GHz and your router also offers 5 GHz, try the faster band, as Microsoft suggests in its troubleshooting steps.

## Test Wi-Fi against a cable on your own PC

Run the same two tests twice, once on each connection. You're looking for a gap.

1. Pause downloads, cloud sync and streaming on every device.
2. On Wi-Fi, in the spot where you actually play, open the [internet speed test](/internet-speed-analysis/). Note the download, upload, latency and jitter. Run it three times, because one result can be a fluke.
3. Open the [ping and latency test](/network-latency-test/) and run 100 samples. Note the median, the 95th percentile, jitter and failed requests.
4. Plug in an Ethernet cable. Turn Wi-Fi off in the quick settings panel so you know which link you're measuring.
5. Repeat both tests, three times each.

Compare the two sets. The median shows the typical request, and the 95th percentile shows how bad the slow ones get. For games, spikes matter more than averages.

Read the results with HP's thresholds in mind. HP says to aim for jitter of a few milliseconds and 0% packet loss. Our latency test counts failed requests, which isn't the same as true packet loss, but repeated failures mean something is dropping traffic.

Keep the tool's limits in mind. It times requests to Cloudflare's nearest server, not your game's server, so it can't tell you your in-game ping. It does show whether your own connection is steady, and that part is the same for every server. Our guide to [what a good ping is](/blog/what-is-a-good-ping-for-gaming/) explains the numbers.

### Pros of Ethernet

- Lowest and most consistent latency, per HP
- Packet loss is rare
- No interference from neighbors or microwaves
- Recommended by both Xbox and NVIDIA for cloud gaming

### Cons of Ethernet

- Needs a cable run to the router
- A long run across a room is awkward in a rented home
- An old port or adapter can cap your speed. TP-Link notes that its AV600 powerline adapters top out around 100 Mbps because of their 10/100 Ethernet ports
- Doesn't help if the slowdown is your provider or the game server

## If you can't run a cable

First, move closer or switch bands. Microsoft's guide says to keep the device close to the router and free of obstructions, and to try a network on a different frequency band.

Powerline adapters are the next option, and HP lists them as an alternative when wired isn't practical. TP-Link's instructions are specific: plug each adapter directly into a wall outlet, not a power strip, extension cord or surge protector, and both units must be on the same electrical circuit. TP-Link also says interference from household wiring is the main reason real speed falls short of the label.

A plain long Ethernet cable, run along a wall or under a rug, avoids both Wi-Fi and wiring problems.

## When a cable won't fix it

If both tests look bad, the problem is further out. Restart the router, test at a different time of day, and then talk to your provider. If the cable test is good but only some games lag, the cause is probably the distance to that game's server.

Your next step is to run the Wi-Fi and cable tests tonight, write down both sets of numbers, and let the gap decide whether a cable is worth the trouble.

## FAQ

### Is Ethernet better than Wi-Fi for gaming?
Generally yes. HP rates Ethernet as having the lowest and most consistent latency, and Xbox and NVIDIA both prefer wired for cloud gaming. The advantage is mostly steadiness: fewer spikes and less packet loss than a weak Wi-Fi signal.

### Does Ethernet lower ping?
Often, but there's no official number for how much. A cable removes the wireless link, which is where interference and signal problems come in. Test your own setup with a speed and latency test on both connections to see the gap.

### Why do I get lag spikes on Wi-Fi?
Wi-Fi shares the air with neighbors' networks and household devices, and signal weakens with distance and walls. HP says weak signals make packet loss more likely. Check which band you're on and move closer to the router.

### Is 5 GHz Wi-Fi good enough for gaming?
For many games, yes. Xbox says 5 GHz Wi-Fi is supported for cloud gaming and NVIDIA recommends a 5 GHz router if you aren't wired. It's still more exposed to walls and interference than a cable.

### Are powerline adapters better than Wi-Fi for gaming?
It depends on your wiring. We found no official latency figures for powerline. TP-Link says real speed is typically 20 to 30% of the declared rate, and adapters must be on the same circuit and plugged straight into a wall outlet.

## Sources

- [Gaming Networking: Latency, Ping, Wi-Fi, and Ethernet (HP Tech Takes)](https://www.hp.com/us-en/tech-takes/gaming/glossary/gaming-networking.html)
- [GeForce NOW system requirements (NVIDIA)](https://www.nvidia.com/en-us/geforce-now/system-reqs/)
- [Getting started with Xbox Cloud Gaming (Xbox Wire)](https://news.xbox.com/en-us/2025/12/19/getting-started-with-xbox-cloud-gaming/)
- [Fix Wi-Fi connection issues in Windows (Microsoft Support)](https://support.microsoft.com/en-us/windows/experience/connectivity-networking/fix-wi-fi-connection-issues-in-windows)
- [Faster and more secure Wi-Fi in Windows (Microsoft Support)](https://support.microsoft.com/en-us/windows/experience/connectivity-networking/faster-and-more-secure-wi-fi-in-windows)
- [What is the difference between 2.4 GHz, 5 GHz, and 6 GHz wireless frequencies? (NETGEAR Support)](https://kb.netgear.com/29396/What-is-the-difference-between-2-4-GHz-5-GHz-and-6-GHz-wireless-frequencies)
- [Powerline Adapter Speed vs Actual Speed Explained (TP-Link)](https://www.tp-link.com/us/support/faq/2928/)
- [How to Set Up & Pair TP-Link Powerline Adapters (TP-Link)](https://www.tp-link.com/us/support/faq/4332/)
