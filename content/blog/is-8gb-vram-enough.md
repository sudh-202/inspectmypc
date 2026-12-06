---
title: "Is 8GB VRAM Enough for Gaming at 1080p?"
description: "Is 8GB VRAM enough? At 1080p, mostly yes. See what Steam requirement pages, Nvidia and AMD say, where 8GB runs out, and when 16GB is worth paying for."
publishDate: "2099-01-01"
order: 12
category: "Gaming"
tools: ["/gpu-detector/", "/gpu/", "/can-my-gpu-run/"]
keywords: ["is 8gb vram enough", "8gb vram 1080p", "8gb vs 16gb vram", "how much vram do i need for gaming", "vram for 1440p"]
related: ["how-much-vram-do-i-have", "how-to-check-gpu-windows-11", "can-my-pc-run-this-game"]
---
For 1080p gaming, 8 GB of VRAM is still enough for most games in late 2026, provided you're willing to lower texture quality or skip ray tracing in the heaviest new releases. It's also what most people have. In Valve's November 2026 [Steam Hardware Survey](https://store.steampowered.com/hwsurvey/Steam-Hardware-Software-Survey-Welcome-to-Steam), 8 GB is the most common amount of video memory at 35.01% of surveyed PCs, and 1920 x 1080 is the most common resolution at 49.92%.

Where it stops being enough is fairly well marked now, because publishers have started printing VRAM figures in their system requirements. This guide sticks to those published numbers and to what Nvidia and AMD have said themselves. You won't find frame rates here, because we haven't benchmarked these cards ourselves and won't invent numbers.

## What game publishers ask for

Our [Can my GPU run it?](/can-my-gpu-run/) tool holds the Steam requirements for 27 popular games, copied from the store pages on December 5, 2026. Going through them for VRAM gives a clear picture.

Not one of the 27 asks for more than 8 GB in so many words. Four state 8 GB as the recommended amount: Baldur's Gate 3, Grand Theft Auto V Enhanced, Monster Hunter Wilds and The Witcher 3. Several others recommend a pair of cards where one has 8 GB and the other has more. Battlefield 6 and Palworld both name the 8 GB RTX 3060 Ti next to the 12 GB RX 6700 XT, and Starfield names the 8 GB RTX 2080 next to the 16 GB RX 6800 XT.

The picture changes with the newest ray-traced games. We pulled two more from Steam on December 6, 2026, and both list 8 GB as the floor.

| Game (Steam requirements) | Minimum | Recommended | Target for "recommended" |
|---|---|---|---|
| Baldur's Gate 3 | 4 GB or more | 8 GB or more | Not stated |
| Grand Theft Auto V Enhanced | 4 GB | 8 GB | Not stated |
| The Witcher 3: Wild Hunt | 6 GB | 8 GB | Not stated |
| Monster Hunter Wilds | 6 GB | 8 GB | 1080p, 60 fps with frame generation, Medium |
| DOOM: The Dark Ages | 8 GB | 10 GB | 1440p, 60 fps, High |
| Indiana Jones and the Great Circle | 8 GB cards | 12 GB cards | 1440p native, 60 fps, High |

The last two rows are the ones to look at. DOOM: The Dark Ages asks for a ray tracing card with 8 GB of dedicated VRAM just to run 1080p at 60 fps on Low, and 10 GB for 1440p on High. Indiana Jones names the 8 GB RTX 2060 Super and RX 6600 for 1080p on Low, and the 12 GB RTX 3080 Ti and RX 7700 XT for 1440p on High. Both games require hardware ray tracing.

So 8 GB runs from "recommended" for most of the popular catalog down to "minimum" for a couple of the newest releases. None of them states a requirement above 8 GB for a 1080p target.

## What Nvidia and AMD say

Both companies still sell new cards with 8 GB, and both have explained why.

Nvidia's [VRAM explainer](https://www.nvidia.com/en-us/geforce/news/rtx-40-series-vram-video-memory-explained/), published with the RTX 4060 family in May 2023, says that in most games the 8 GB and 16 GB versions of the RTX 4060 Ti can both play at maximum settings with the same performance. It also concedes that a handful of games are best played on High with the 8 GB card and Ultra with the 16 GB one, and that higher resolutions generally need more memory.

AMD made a similar argument two years later. Defending the 8 GB version of the Radeon RX 9060 XT in May 2025, AMD's Frank Azor said that most gamers still play at 1080p and have no use for more than 8 GB, that the most-played games worldwide are mostly esports titles, and that a 16 GB version of the same GPU exists for anyone who needs it. [Tom's Hardware](https://www.tomshardware.com/pc-components/gpus/the-majority-of-gamers-are-still-playing-at-1080p-and-have-no-use-for-more-than-8gb-of-memory-amd-justifies-rx-9060-xts-8gb-of-vram), which reported the comment, added the counterpoint that demanding big-budget games can overwhelm 8 GB cards even at 1080p.

That matches the requirement pages. Both companies sell 8 GB as the 1080p size and offer 16 GB versions of the same chip, such as the RTX 5060 Ti and RX 9060 XT, for more headroom.

## 8 GB by setting level

Here's how those sources sort out by what you're trying to run.

| What you want to run | Is 8 GB enough? | Basis |
|---|---|---|
| 1080p, low to medium | Yes | Monster Hunter Wilds recommends 8 GB for 1080p on Medium, and no game above lists a higher minimum |
| 1080p, high or ultra | Usually, with textures down a step in a few games | Nvidia's "High on 8 GB, Ultra on 16 GB" caveat |
| 1080p with ray tracing | Borderline in the newest games | DOOM: The Dark Ages and Indiana Jones list 8 GB as the minimum at 1080p on Low |
| 1440p, high | Not in the newest big releases | Those two games recommend 10 GB and 12 GB cards |
| 4K | No | Nvidia: higher resolutions need more VRAM |

Esports and older games sit comfortably in the first row. Apex Legends recommends a GTX 970 on Steam, and Rainbow Six Siege recommends a 6 GB RTX 2060 or an 8 GB RX 6600.

## What running out of VRAM looks like

When a game needs more video memory than the card has, it usually keeps running. Nvidia's explainer describes what happens: the missing data is fetched from system memory, or from the drive if it isn't there, and games cope in different ways. Some dump memory and reload, which you feel as a hitch. Others bring new textures in more slowly.

In practice you see sudden stutter when you turn the camera or enter a new area, textures that stay blurry for a moment, or a frame rate that's fine at first and worse after a while.

Don't rely on an overlay's VRAM number to diagnose it. Nvidia points out that games often reserve memory they may not need, so the figure on screen overstates real use. It suggests watching the 1% low frame rate and how the game feels. If lowering texture quality one step makes the stutter disappear, VRAM was the cause. Our guide on [how much VRAM you have](/blog/how-much-vram-do-i-have/) shows where Windows reports your card's dedicated memory.

## Pros and cons of an 8 GB card today

### Pros
- Meets the recommended VRAM on Steam for most popular games at 1080p
- Performs the same as the 16 GB version of the same GPU whenever memory isn't the limit
- Typically costs less than the 16 GB version, which frees budget for other parts
- Plenty for esports games and older releases

### Cons
- Already the stated minimum for some new ray-traced games
- Falls short of publishers' recommendations at 1440p in those games
- Texture quality is the first setting you'll have to turn down
- VRAM is fixed to the card, so there's no upgrade later

## 8 GB vs 16 GB: who should pay for more

**You already own an 8 GB card and play at 1080p.** Keep it. Nothing in the requirement lists says you need to replace it. When a new game stutters, drop textures one notch before you blame the card.

**You're buying a card for 1080p esports or a backlog of older games.** 8 GB is fine, and the money you save is better spent on a faster GPU tier or a better monitor.

**You're buying for new big-budget games and want the card to last several years.** Get more than 8 GB if you can. The newest requirement pages already treat 8 GB as the entry point, and requirements rarely come back down.

**You have a 1440p monitor, or plan to buy one.** Go for 12 GB or 16 GB. This is where publishers' recommendations have already moved past 8 GB.

Laptop buyers should be the most careful, because a laptop's graphics chip and its memory can't be swapped later.

## Check your own card

1. Open the [GPU detector](/gpu-detector/) to see which graphics card your browser reports. A browser can't read VRAM directly, so the next step fills that in.
2. Look the card up in the [GPU database](/gpu/) for its memory size and other published specs. Some models were sold in two sizes, so confirm yours in Task Manager under **Performance** > **GPU** > **Dedicated GPU memory**.
3. Pick the games you care about in [Can my GPU run it?](/can-my-gpu-run/) to compare your card with each publisher's minimum and recommended lines. For the bigger picture, including CPU and RAM, see [can my PC run this game](/blog/can-my-pc-run-this-game/).

If your card has 8 GB and your games list 8 GB or less as recommended, you're set. If the ones you're waiting for list more, lower textures first and look for 12 GB or more in your next card.

## FAQ

### Is 8GB VRAM enough for 1080p gaming?
Yes for most games. Popular titles on Steam list 8 GB or less as their recommended video memory, and esports games need far less. A few of the newest ray-traced releases list 8 GB as the minimum, so expect to lower texture quality in those.

### Is 8GB VRAM enough for 1440p?
It works in older and lighter games, but new big-budget releases have moved past it. DOOM: The Dark Ages recommends 10 GB for 1440p on High, and Indiana Jones and the Great Circle recommends 12 GB cards. For a 1440p monitor, 12 GB or 16 GB is the safer buy.

### Is 16GB VRAM worth it over 8GB?
It is if you play new big-budget games, use ray tracing, play above 1080p or plan to keep the card for years. Nvidia says both sizes perform the same in most games, so at 1080p in esports and older titles you won't see a difference.

### How much VRAM do I need for ray tracing?
Ray tracing adds to a game's memory use. Recent games that require it, such as DOOM: The Dark Ages, list 8 GB as the minimum for 1080p on low settings and 10 GB or more for 1440p. Treat 8 GB as the floor and 12 GB or more as comfortable.

### How do I know if I'm running out of VRAM?
The usual signs are stutter when you turn quickly or enter a new area, textures that load in late, and frame rates that get worse the longer you play. Lower texture quality by one step. If the stutter goes away, VRAM was the limit.

## Sources

- [Steam Hardware & Software Survey, November 2026 (Valve)](https://store.steampowered.com/hwsurvey/Steam-Hardware-Software-Survey-Welcome-to-Steam)
- [A Deeper Look At VRAM On GeForce RTX 40 Series Graphics Cards (NVIDIA)](https://www.nvidia.com/en-us/geforce/news/rtx-40-series-vram-video-memory-explained/)
- [AMD justifies the RX 9060 XT 8GB (Tom's Hardware)](https://www.tomshardware.com/pc-components/gpus/the-majority-of-gamers-are-still-playing-at-1080p-and-have-no-use-for-more-than-8gb-of-memory-amd-justifies-rx-9060-xts-8gb-of-vram)
- [DOOM: The Dark Ages on Steam](https://store.steampowered.com/app/3017860/)
- [Indiana Jones and the Great Circle on Steam](https://store.steampowered.com/app/2677660/)
- [Monster Hunter Wilds on Steam](https://store.steampowered.com/app/2246340/)
- [Baldur's Gate 3 on Steam](https://store.steampowered.com/app/1086940/)
- [Grand Theft Auto V Enhanced on Steam](https://store.steampowered.com/app/3240220/)
- [The Witcher 3: Wild Hunt on Steam](https://store.steampowered.com/app/292030/)
