---
title: "Can My PC Run Phantom Blade Zero? Specs Explained"
description: "Phantom Blade Zero needs a GTX 1660 or RX 5500 XT, 16 GB of RAM and an SSD. Ray tracing is optional. See how common graphics cards measure up to the list."
publishDate: "2027-01-05"
publishAt: "2027-01-05T17:00:00.000Z"
order: 82
category: "Gaming"
tools: ["/can-my-gpu-run/", "/gpu-detector/", "/upgrade-advisor/", "/gamepad-tester/"]
keywords: ["can my pc run phantom blade zero", "phantom blade zero system requirements", "phantom blade zero gtx 1650", "phantom blade zero ray tracing", "phantom blade zero steam deck"]
searchNames: ["Phantom Blade Zero", "Phantom Blade 0", "PBZ", "Phantom Blade", "Phantom Blade Zero PC"]
games: ["phantom-blade-zero"]
related: ["is-gtx-1650-still-good-for-gaming", "ssd-or-hdd-windows-11", "is-8gb-vram-enough", "game-awards-2026-winners-on-pc"]
---
Your PC can run Phantom Blade Zero if it has a GTX 1660 or RX 5500 XT 8GB, 16 GB of RAM, a Core i7-8700K or Ryzen 5 3600, and 145 GB free on an SSD. Ray tracing is optional, so older GTX cards aren't shut out.

That minimum buys less than it seems to, though. The [Steam page](https://store.steampowered.com/app/4115450/) says it is for 1080p at 30 fps *with upscaling enabled*. For a fast sword-fighting game, many people will want to land above it.

## The official list, with the small print

| | Minimum | Recommended |
|---|---|---|
| Aims for | 1080p, 30 fps, upscaled | 1440p, 60 fps, upscaled |
| Nvidia card | GTX 1660 6GB | RTX 3060 Ti 8GB |
| AMD card | RX 5500 XT 8GB | RX 6700 XT 12GB |
| Processor | Core i7-8700K or Ryzen 5 3600 | Core i5-10600K or Ryzen 5 5600X |
| Memory | 16 GB | 16 GB |
| Storage | 145 GB, SSD | 145 GB, SSD |
| Windows | 10 or 11, 64-bit | 10 or 11, 64-bit |

There is nothing listed for 1080p at 60 fps, which is probably what you were hoping to read. It falls somewhere between the two columns.

**What "upscaling enabled" means.** The game draws each frame at a lower resolution, then software rebuilds it to fit your screen. You gain speed and lose some fine detail. Since both columns already count on it, you can't switch it on later as a bonus. It's part of the deal.

## Find your card

We compared cards from our [GPU database](/gpu/) with the listed ones, looking at the same maker's raw compute and memory. That's a rough guide across generations, not a frame rate.

- **GTX 1650:** below minimum. It has 4 GB of memory where the listed card has 6 GB, and about 40% less compute.
- **GTX 1060 6GB:** a near miss, with the right memory and about 13% less compute than the GTX 1660. It isn't a supported card, so use the refund window if you try.
- **GTX 1660, 1660 Super, 1660 Ti:** you are the minimum. Expect to play at 1080p with settings low.
- **RTX 2060 and RX 6600:** above minimum and well short of recommended. These are 1080p cards here.
- **RTX 3060:** about four fifths of the RTX 3060 Ti's compute, with 12 GB of memory. The 1440p target is a stretch; 1080p is the sensible place for it.
- **RTX 4060:** a hair under the RTX 3060 Ti on paper, from a newer generation, with the same 8 GB. Treat it as close to the recommended line.
- **RTX 5060, RTX 4060 Ti, RX 7600 XT and up:** at or past recommended.

Your exact result is on the [Phantom Blade Zero check](/can-my-gpu-run/phantom-blade-zero/). A laptop chip is weaker than the desktop card it shares a name with, so aim one step higher there.

### Steam Deck and other handhelds
Valve rates the game **Verified** on Steam Deck. The studio also said in its [launch letter](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1847920302231212) that it tested extensively on handhelds and lower-end PCs. The Deck's small, low-resolution screen helps a lot. A desktop monitor plugged into one is a harder job.

## Leave ray tracing off at first

S-GAME says it put a lot of time into making the game look right with ray tracing turned off. Take that at its word. Neither column on Steam promises anything with ray tracing on.

There's a practical side too. Since the [4 November patch](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1848557880478393), the ray tracing shaders are no longer prepared at startup by default, which cut the wait before the menu. Turn the setting on and the game has to build them at the next restart. A long pause then is normal.

If frames are short, [Power Up Gaming's settings guide](https://powerupgaming.co.uk/2026/11/02/best-pc-settings-for-phantom-blade-zero/) names High-Quality Hair as the first thing to switch off, then Environment Detail down to Medium. It also warns against using frame generation to rescue a low frame rate, because it needs a good one to start from.

## Storage catches more people than the graphics card

145 GB is a lot, and a hard drive doesn't qualify: "SSD installation required" is in both columns.

You may also have seen the figure 300 GB. That came from the studio's [pre-load notice](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1847286114044771) in October, which asked people to keep that much free during the pre-load process. It isn't the installed size. Still, don't aim for exactly 145 GB free. Updates have been as big as 7 GB, and a completely full drive causes trouble of its own.

Not sure what kind of drive you have? [Check SSD or hard disk](/blog/ssd-or-hdd-windows-11/) takes a minute.

## If it crashes or stutters on a PC that should be fine

1. **Update the game.** The [28 November patch](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1850460852992316) lowered video memory and system memory use, mostly in cutscenes and snowy areas. Problems you read about in launch week may be gone.
2. **Remove mods.** The studio names old mods as a cause of trouble after updates.
3. **Clear the shader cache.** In Steam, right-click the game, choose **Manage**, then **Browse local files**. Open `PBZ\ProjectPBZ\Saved\Cache` and delete the files inside. The game rebuilds them at the next start.
4. **Look at your Nvidia driver.** At launch the studio saw unstable performance with driver 621.01 and advised 617.42 until a newer one arrived. That advice is two months old, so try the current driver first.

## Is it worth upgrading for?

With 8 GB of RAM, yes, and that's the first purchase: 16 GB is the floor here and in many other new games. Confirm what you have in the [RAM checker](/ram-checker/) or Task Manager.

With a GTX 1650 and an otherwise decent desktop, a graphics card is the part to change. Anything from the RX 6600 or RTX 3060 upward clears the minimum with room. If your processor is older than a Ryzen 5 3600 as well, run the [upgrade advisor](/upgrade-advisor/) before you spend, because one new part may not be enough.

With a GTX 1660 or better and 16 GB, just try it. Steam refunds a game bought within the last two weeks and played for under two hours.

## FAQ

### Does Phantom Blade Zero need an internet connection to play?
It is a single-player game. The Steam page lists Denuvo copy protection, which can need to go online to confirm your copy, so start it once at home before you travel.

### Does it run on Windows 10?
Yes. Windows 10 and 11 are both listed, in 64-bit versions.

### Is there a Mac version?
No. Steam lists Windows only, and the console version is for PS5.

## Sources

- [Phantom Blade Zero on Steam](https://store.steampowered.com/app/4115450/) (requirements read on 27 December 2026)
- [S-GAME: launch letter, ray tracing and driver notes](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1847920302231212)
- [S-GAME: pre-load notice](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1847286114044771)
- [S-GAME: patch notes, 4 November 2026](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1848557880478393)
- [S-GAME: patch notes, 28 November 2026](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1850460852992316)
- [Power Up Gaming: best PC settings](https://powerupgaming.co.uk/2026/11/02/best-pc-settings-for-phantom-blade-zero/)
- [Steam Refunds](https://store.steampowered.com/steam_refunds/)
