---
title: "Fortnite PC Requirements: Minimum, Recommended and Epic"
description: "Epic lists three Fortnite PC levels, from Intel HD 4000 to an RTX 3070. See which one fits your PC, and when you need TPM 2.0, Secure Boot and IOMMU."
publishDate: "2027-01-14"
publishAt: "2027-01-14T13:30:00.000Z"
order: 103
category: "Gaming"
tools: ["/gpu-detector/", "/ram-checker/", "/check-my-pc-specs/", "/refresh-rate-test/"]
keywords: ["fortnite pc requirements", "fortnite system requirements", "can my pc run fortnite", "fortnite secure boot tpm", "fortnite tournament requirements pc"]
related: ["how-to-check-tpm-2-0", "how-to-increase-fps-low-end-pc", "is-gtx-1650-still-good-for-gaming"]
---
Fortnite starts on a PC with 8 GB of RAM and graphics as modest as Intel HD 4000. For smooth play Epic recommends a GTX 960 class card and 16 GB, and for the Epic quality presets an RTX 3070. Tournaments add a separate rule: TPM 2.0, Secure Boot and IOMMU must be on.

## Epic's three levels

From [Epic's help article](https://www.epicgames.com/help/en-US/c-Category_Fortnite/c-Fortnite_TechnicalSupport/what-are-the-system-requirements-for-fortnite-on-pc-a000084912), as of December 2026:

| | Minimum | Recommended | Epic quality presets |
|---|---|---|---|
| Graphics | Intel HD 4000 or Radeon Vega 8 | GTX 960, R9 280 or equal | RTX 3070 or RX 6700 XT |
| Video memory | not stated | 2 GB | 8 GB or more |
| Processor | Core i3-3225 | Core i5-7300U or Ryzen 3 3300U | Core i7-8700 or Ryzen 7 3700X |
| Memory | 8 GB | 16 GB or more | 16 GB or more |
| Drive | not stated | NVMe SSD | NVMe SSD |
| Windows | 10, 64-bit | 10 or 11, 64-bit | 10 or 11, 64-bit |

Epic is plain about the first column: if you only just meet it, the game will run, but probably not on high settings.

You may see other numbers elsewhere. We follow Epic's help article, because its three levels are consistent with each other.

## Which column is your PC in?

Get your graphics name from the [GPU detector](/gpu-detector/). Then go down this list and stop at the first match. The placement is our estimate from [published card figures](/gpu/), not a test.

1. **RTX 3070, RX 6700 XT, RTX 4060 Ti or better, with 16 GB:** Epic presets.
2. **RTX 2060, RTX 3060, RTX 4060, RX 6600:** well above recommended, and below the Epic presets. High settings are the natural start.
3. **GTX 1650, GTX 1060, RX 580:** above recommended. The GTX 1650 has about a quarter more compute than a GTX 960 and twice the video memory.
4. **GTX 960, GTX 1050 Ti:** around the recommended line.
5. **Iris Xe, Radeon 680M or 780M:** above the minimum, without video memory of their own. Start low.
6. **Intel UHD, Radeon Vega:** near the minimum. Low settings and a lower resolution.
7. **Intel HD 3000 or older:** below the minimum.

A laptop card is weaker than the desktop card it is named after, so go one step down for laptops.

If memory is what you lack, fix that first. The [RAM checker](/ram-checker/) can tell you if you have less than 8 GB. Above 8 its figure is rounded or capped, so look at **Task Manager > Performance > Memory**.

## Do you need TPM 2.0 and Secure Boot?

**For tournaments, yes.** Epic announced that from 19 February 2026, [all tournaments](https://www.fortnite.com/competitive/rules-guidelines/rules-library/new-fortnite-anti-cheat-pc-requirements-and-latest-legal-action) require three features on a PC: Secure Boot, TPM and IOMMU. Before that, only events with an account level of 350 or more asked for the first two.

**For normal matches,** Epic's announcement names tournaments only, and we found no Epic page that asks Windows players for these features outside them.

Epic also said that about 95% of its PC players have a Windows 11 compatible PC and probably meet the rule already. "Meet" can still mean "able to". The switches may be off.

### Check before the event, not on the day

1. Press **Windows + R**, type `msinfo32`, press Enter. **BIOS Mode** should be UEFI and **Secure Boot State** should be On.
2. Press **Windows + R**, type `tpm.msc`, press Enter. You want version 2.0 and "ready for use".
3. IOMMU is a firmware setting. Look for **IOMMU** on AMD boards and **VT-d** on Intel boards.

Epic's page for the "System requirements failed" message adds a detail that is easy to miss: Secure Boot must not be set to **Custom**. Put it back to Standard, or restore the factory keys.

Two warnings. If BIOS Mode says Legacy, don't change it without reading up first, because Windows may stop starting. And if BitLocker is on, have your recovery key ready before you change firmware settings. The menu names by brand are in our [TPM 2.0 guide](/blog/how-to-check-tpm-2-0/).

## What to change if it runs badly

Change one thing, play a match, then decide.

- **Set a lower quality preset** and turn it up from there, not the other way round.
- **Lower the 3D resolution.** This is the strongest setting when the graphics chip is the slow part. Menus and text stay sharp.
- **Turn off ray tracing options and lower shadows.** They cost a lot and don't help you see other players.
- **Close the browser and launchers.** Epic gives the same advice for PCs near the minimum. On 8 GB it matters most.
- **Limit the frame rate** to one your PC can hold. An even 60 feels better than a number that swings between 50 and 90.
- **Check your monitor.** If you bought a 144 Hz screen, make sure the [refresh rate test](/refresh-rate-test/) agrees.

Our guide to [raising FPS on a low-end PC](/blog/how-to-increase-fps-low-end-pc/) explains the Windows settings.

## Stutter in the first matches is a different problem

If a new install or an update stutters and then gets better over a few matches, your PC may be preparing graphics code for the first time. Give it two or three matches before you change settings. If it never improves, look at your drive. Epic recommends an NVMe SSD, and a hard disk shows up as hitches when you land or drive fast.

## Mac, Linux and handhelds

Epic's three levels are for Windows. [Fortnite came to Linux as a beta](https://www.tomshardware.com/video-games/pc-gaming/epic-games-brings-fortnite-to-linux-with-eac-v2-but-steam-deck-and-steam-machine-miss-out-the-ball-is-in-valves-court) with a new version of Easy Anti-Cheat, but the Steam Deck and Steam Machine were left out. On Linux the security features are needed to play at all, not only for tournaments, and Linux players can't enter tournaments yet.

A Windows handheld is judged like a laptop with the same chip.

## Sources

- [What are the system requirements for Fortnite on PC? (Epic Games)](https://www.epicgames.com/help/en-US/c-Category_Fortnite/c-Fortnite_TechnicalSupport/what-are-the-system-requirements-for-fortnite-on-pc-a000084912)
- [New Fortnite anti-cheat PC requirements (Epic Games)](https://www.fortnite.com/competitive/rules-guidelines/rules-library/new-fortnite-anti-cheat-pc-requirements-and-latest-legal-action)
- [Why can't I join Fortnite competitive events? (Epic Games)](https://www.epicgames.com/help/en-US/fortnite-battle-royale-c-202300000001636/competitive-c-202300000001722/why-can-t-i-join-fortnite-competitive-events-due-to-system-requirements-failed-a202300000013473)
- [Fortnite on Linux (Tom's Hardware)](https://www.tomshardware.com/video-games/pc-gaming/epic-games-brings-fortnite-to-linux-with-eac-v2-but-steam-deck-and-steam-machine-miss-out-the-ball-is-in-valves-court)
