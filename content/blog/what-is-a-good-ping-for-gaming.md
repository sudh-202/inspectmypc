---
title: "What Is a Good Ping for Gaming? Ping, Jitter and Packet Loss"
description: "What is a good ping for gaming? Under 50 ms is good, 100 ms is noticeable. See how jitter and packet loss matter, how to test them and what to fix first."
publishDate: "2026-12-17"
publishAt: "2026-12-17T17:00:00.000Z"
order: 27
category: "Gaming"
tools: ["/network-latency-test/", "/internet-speed-analysis/", "/input-lag-test/"]
keywords: ["what is a good ping for gaming", "good jitter for gaming", "packet loss gaming", "how to lower ping", "is 100ms ping bad"]
related: ["wifi-vs-ethernet-for-gaming", "why-is-my-pc-so-slow", "how-to-increase-fps-low-end-pc"]
---
Under 50 milliseconds is a good ping for almost any online game. Under 20 ms feels instant, anything from 50 to 100 ms is playable but you may notice a slight delay in fast games, and past 100 ms the delay becomes noticeable. Those bands come from HP's gaming networking guide, and they're about as close to a standard as this topic gets. I couldn't find a game studio or standards body that publishes one number for every game.

Ping is only one of three numbers that decide whether online play feels smooth. The other two are jitter and packet loss, and a connection with a decent ping can still feel terrible if either of them is bad. This guide covers all three, what the published guidance says, how to test your own connection and what to fix first.

## Ping, jitter and packet loss in plain terms

**Ping** is how long a small message takes to travel to a server and back, in milliseconds. Lower is better. It's the number most games show in a corner of the screen.

**Jitter** is how much that time changes from one moment to the next. HP defines it as the variation in latency from one moment to the next. Picture a connection that averages 30 ms but swings between 10 and 90. It will likely feel worse than one that sits at a steady 50.

**Packet loss** is data that never arrives. The game has to wait, guess, or snap your character back to where the server thinks it should be. That's the rubber-banding people complain about.

Ping gets the attention because it's easy to see, but a steady connection can be nicer to play on than a faster, jumpy one.

## What counts as a good ping

Here are HP's bands for ping in gaming, from its [gaming networking guide](https://www.hp.com/us-en/tech-takes/gaming/glossary/gaming-networking.html), published on its Tech Takes site in October 2026.

| Ping | HP's description |
|---|---|
| Under 20 ms | Excellent, feels instant |
| 20 to 50 ms | Very good, smooth for almost any game |
| 50 to 100 ms | Playable, slight delay in fast games |
| 100 to 150 ms | Noticeable delay |
| Over 150 ms | Frequent lag and rubber-banding |

This answers "is 100 ms ping bad" with some nuance. By HP's table, 100 ms is where the delay turns noticeable, not where a game becomes unplayable. A slower-paced game tends to tolerate it better than a fast shooter.

HP also says jitter should be as low as possible, ideally a few milliseconds, and gives a packet loss target of 0%. Its warning on loss is that even 1 to 2% is noticeable in fast online games.

## Where there's no official number

I went looking for per-genre thresholds from the companies that make games, consoles and graphics cards. They largely don't exist. Here's what I found.

| Source | What it publishes | What it doesn't |
|---|---|---|
| [NVIDIA GeForce NOW](https://www.nvidia.com/en-us/geforce-now/system-reqs/) | Less than 80 ms to an NVIDIA data center; 15 Mbps for 720p at 60, 25 Mbps for 1080p at 60 | Anything on jitter or loss, in the figures I read |
| [Xbox Cloud Gaming](https://news.xbox.com/en-us/2025/12/19/getting-started-with-xbox-cloud-gaming/) | At least 20 Mbps for a stable connection | Nothing on latency, in the post I read |
| [Microsoft's Teams test](https://learn.microsoft.com/en-us/microsoft-365/enterprise/office-365-network-mac-perf-onboarding-tool?view=o365-worldwide) | Loss under 1%, latency under 100 ms, jitter under 30 ms | Anything about games, since it's for voice and video calls |

The first two are about streaming games from a data center, where your connection carries the whole picture. The third isn't for gaming at all, but it's one of the few vendor documents that sets all three numbers. So treat it as a sensible bar for a connection in general, not a gaming rule.

As for "competitive shooter versus MMO" tables you'll see elsewhere, I haven't found a primary source for those, so I won't make one up. Fast, twitchy games feel delay the most. Slower ones are more forgiving. Beyond that, HP's bands are the best guide.

## Game ping vs a ping test

They aren't the same thing, and this trips people up. The number a game shows is the time to that game's own server. A test that measures your connection to somewhere else will give a different figure.

Our [ping and latency test](/network-latency-test/) is a good example. It sends 50 or 100 small HTTPS requests to Cloudflare's nearest server and reports the median, the 95th percentile, jitter and failed requests. It's not an ICMP ping, it's not the route to any game server, and the failed-request figure isn't true packet loss. What it does show is if your own connection is steady, because the stretch from your PC through your router to your provider is shared by everything you do online.

That's useful because the problem is often at home. If a test to a nearby server is jumpy, every game will be jumpy.

## Test first, then fix

1. **Check the basics with the [internet speed test](/internet-speed-analysis/).** It measures download and upload speed along with idle latency and jitter. Pause downloads and cloud sync first, so you're measuring the connection and not your own traffic.
2. **Run the [latency test](/network-latency-test/) on Wi-Fi.** Look at the median and the 95th percentile. A median that looks fine with a 95th percentile far above it means regular spikes, and spikes are what you feel in a game.
3. **Run it again on a cable**, or standing next to the router. If the numbers settle down, the wireless link was the problem.
4. **Check the game's own ping display** for the server you actually play on. If the game shows high ping but your tests look fine, the issue is distance to the server or the route, not your home network.

One more thing worth knowing: latency under load. A connection can show a low ping when idle and a much higher one while someone's downloading. Microsoft's connectivity test flags this, which is usually called bufferbloat, when latency rises by 100 ms or more during a download. So run your test while the network is busy as well as quiet. If it climbs, pause the downloads or look at your router's QoS settings.

Don't confuse ping with input lag. Ping is about the network, and input lag is the delay between pressing a button and seeing the result on screen. The [input lag test](/input-lag-test/) measures the browser's share of that, and it's a separate problem.

## How to lower your ping

HP lists ten steps. These are the ones that tend to make the biggest difference, in the order I'd try them.

1. Connect your PC to the router with an Ethernet cable.
2. Pick a game server in a nearby region.
3. Pause downloads, uploads and streaming on the rest of your network.
4. Move closer to the router, or switch to the 5 GHz or 6 GHz band if you have to stay on Wi-Fi.
5. Restart the router and modem, and update the router's firmware.
6. Turn on QoS or a gaming mode on the router, if it has one.
7. Turn off a VPN while you play. A VPN adds a hop and can change the route, according to our latency test's notes.
8. If ping stays high on a wired connection, contact your internet provider. HP suggests that as the last step.

None of this will fix distance. If the server is on another continent, there's a floor on how low the number can go.

## Wi-Fi vs Ethernet

HP doesn't give millisecond figures for either, but it's clear about the difference. A wired connection has the lowest and most consistent latency. Wi-Fi's depends on signal strength and traffic, and walls, distance and interference all affect it. HP adds that Wi-Fi 6E and Wi-Fi 7 can come close to wired in good conditions.

NVIDIA and Xbox both lean the same way. NVIDIA recommends a hardwired Ethernet connection or a router with 5 GHz Wi-Fi for GeForce NOW. Xbox's cloud gaming post prefers wired Ethernet and says 5 GHz Wi-Fi also works, with a note to make a dual-band router's device connect only over the 5 GHz network.

The practical rule: use a cable if you can, and 5 GHz if you can't. Our guide on [Wi-Fi vs Ethernet for gaming](/blog/wifi-vs-ethernet-for-gaming/) goes further into the trade-offs.

## FAQ

### What is a good ping for gaming?
Under 50 ms is good for almost any game, and under 20 ms is excellent, according to HP's gaming networking guide. From 50 to 100 ms is playable with a slight delay in fast games. There's no single official threshold from game makers.

### Is 100 ms ping bad for gaming?
HP's bands call 100 to 150 ms a noticeable delay, so it isn't unplayable, but you'll feel it in fast games. Slower-paced games are more forgiving. If your ping sits near 100 ms, check the server region and try a cable first.

### What is a good jitter for gaming?
As low as possible. HP says a few milliseconds is ideal, and Microsoft's Teams connectivity test uses under 30 ms as its pass mark for calls. Jitter is how much your ping changes moment to moment, and spikes hurt more than a slightly higher average.

### How much packet loss is acceptable in gaming?
Ideally none. HP's target is 0%, and it says even 1 to 2% is noticeable in fast online games. Microsoft's test for calls uses under 1% as a pass.

### How do I lower my ping?
Use an Ethernet cable, pick a nearby game server, and stop other downloads on the network. If you must use Wi-Fi, move closer to the router and use the 5 GHz band. If ping stays high on a wired connection, contact your provider.

## Sources

- [Gaming Networking: Latency, Ping, Wi-Fi, and Ethernet (HP Tech Takes)](https://www.hp.com/us-en/tech-takes/gaming/glossary/gaming-networking.html)
- [GeForce NOW system requirements (NVIDIA)](https://www.nvidia.com/en-us/geforce-now/system-reqs/)
- [Getting started with Xbox Cloud Gaming (Xbox Wire)](https://news.xbox.com/en-us/2025/12/19/getting-started-with-xbox-cloud-gaming/)
- [Microsoft 365 network connectivity test tool (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/enterprise/office-365-network-mac-perf-onboarding-tool?view=o365-worldwide)
