---
title: "How Much RAM Do You Need for Gaming in 2027?"
description: "How much RAM for gaming in 2027? 16 GB runs nearly everything and 32 GB is what new releases recommend. See real Steam requirements and published tests."
publishDate: "2099-01-01"
order: 5
category: "Gaming"
tools: ["/ram-checker/", "/check-my-pc-performance/", "/can-my-gpu-run/"]
keywords: ["how much ram for gaming", "is 16gb ram enough for gaming", "16gb vs 32gb ram gaming", "is 8gb ram enough for gaming", "do i need 32gb ram"]
related: ["what-ram-do-i-have", "is-my-pc-good-for-gaming", "how-to-check-ram-speed-windows-11"]
---
16 GB of RAM is enough for nearly every PC game going into 2027, and 32 GB is what a growing list of big releases recommend. 8 GB still covers esports titles and older games, and not much else.

That lines up with what players own. In Valve's [Steam Hardware Survey](https://store.steampowered.com/hwsurvey/Steam-Hardware-Software-Survey-Welcome-to-Steam) for November 2026, 41.39% of users had 16 GB and 37.38% had 32 GB. Only 7.26% were still on 8 GB.

The rest of this post shows where those answers come from: the requirements publishers print on their store pages, and three sets of published tests from 2026.

## What game publishers ask for

These are the memory lines from each game's Steam page, checked in December 2026.

| Game | Minimum RAM | Recommended RAM |
|---|---|---|
| Counter-Strike 2 | 8 GB | Not listed |
| Rainbow Six Siege | 8 GB | 8 GB |
| Clair Obscur: Expedition 33 | 8 GB | 16 GB |
| ARC Raiders | 12 GB | 16 GB |
| Battlefield 6 | 16 GB | 16 GB |
| Monster Hunter Wilds | 16 GB | 16 GB |
| Borderlands 4 | 16 GB | 32 GB |
| Kingdom Come: Deliverance II | 16 GB | 32 GB |
| Stalker 2 | 16 GB | 32 GB |
| Mafia: The Old Country | 16 GB | 32 GB |
| Doom: The Dark Ages | 16 GB | 32 GB |
| Escape from Tarkov | 16 GB | 64 GB |

Two patterns stand out. No game here needs more than 16 GB to start, and 16 GB has become the usual minimum for big-budget releases.

The 32 GB figures all sit in the recommended column, and the notes beside them say what they're for. Stalker 2, Mafia: The Old Country and Doom: The Dark Ages each tie their recommended spec to 1440p on High settings. Their 16 GB minimums are tied to 1080p on Low or Medium.

[Escape from Tarkov](https://store.steampowered.com/app/3932890/Escape_from_Tarkov/) is the outlier with 64 GB recommended. It's one game, and PC Gamer notes that its memory use climbs quickly once a raid fills with live players.

## What the published tests found

Requirement lists are cautious by nature, so it helps to see what happens when someone measures.

**PC Gamer, April 2026.** Nick Evanson checked the memory use of 27 recent games, picked the eight hungriest, and [ran each with 16 GB and 32 GB](https://www.pcgamer.com/hardware/memory/my-testing-shows-that-16-gb-of-system-memory-is-still-absolutely-fine-for-todays-pc-games-but-there-are-some-caveats-to-it-all) at 4K with settings maxed.

With an RTX 5090, Cyberpunk 2077 averaged 83 fps on 16 GB and 84 fps on 32 GB. With an RTX 5070 it was 36 against 38. His verdict was that 16 GB "is absolutely fine", with a caveat about background apps that comes up further down.

**TechSpot, January 2026.** Steven Walton [tested 13 games](https://www.techspot.com/review/3076-how-much-ram-do-i-need-2026/) at 8, 16, 32 and 64 GB, at 4K on an RTX 5090, with Chrome and Discord left open in the background. 16 GB kept pace with 32 GB in twelve of them.

The exception was Mafia: The Old Country, "the first game we've tested where 16GB of system memory isn't quite enough". It wanted around 20 GB for smooth frame times.

**Corsair, updated November 2026.** Corsair [ran a 2x8GB DDR5 kit](https://www.corsair.com/br/en/explorer/diy-builder/memory/are-16gb-2x8gb-dram-kits-good-for-gaming/) at 1080p with Discord, Chrome and two game launchers open. Memory use reached roughly 12 to 13 GB and the games ran smoothly. Corsair sells memory, so it's worth noting its conclusion: 16 GB works, and "ideally, we would still recommend 32GB".

Three different testers, one result. 16 GB holds up today, with a short and growing list of exceptions.

## Stutter, 1% lows and why your graphics card matters

Running short of memory rarely lowers your average frame rate by much. What it does is make the game hitch.

When a game needs more memory than is free, Windows pushes data out to the page file on your drive and pulls it back when needed. Each trip takes far longer than reading from RAM, and you feel it as a pause. Benchmarks capture this as the "1% low", the frame rate of the slowest 1% of frames.

TechSpot's 8 GB results show it clearly. In Borderlands 4, "average frame rates appeared similar" to the bigger configurations, while "the 1% lows suffered heavily due to very inconsistent frame times". In Space Marine 2 the frame rate on 8 GB looked fine, but the game had quietly swapped high-resolution textures for "low-resolution, muddy assets".

So if a game feels choppy while the FPS counter says everything's fine, check memory before blaming the graphics card.

There's a twist that most RAM advice leaves out. How much system memory you need depends on how much video memory your graphics card has.

When a card runs out of VRAM, the overflow lands in system RAM. TechSpot paired an 8 GB Radeon RX 9060 XT with 16 GB of RAM in Marvel Rivals and got what it called "terrible frame time performance". In Spider-Man 2, going from 16 GB to 32 GB of RAM improved the 8 GB card's 1% lows by more than 60%, while the 16 GB version of the same card barely changed.

PC Gamer saw a smaller version of the same thing. With the 12 GB RTX 5070, 32 GB of RAM lifted 1% lows by 11% in Stalker 2 and by 34% in Escape from Tarkov.

If you have an 8 GB graphics card and 16 GB of RAM, you're the person most likely to benefit from 32 GB.

## 16 GB vs 32 GB: is the upgrade worth it?

### Pros of going to 32 GB

- You meet the recommended spec for games like Stalker 2, Borderlands 4 and Kingdom Come: Deliverance II instead of only the minimum.
- There's room for everything else. PC Gamer found its 16 GB runs left only 3 to 5 GB free with nothing but the game running, which gets tight once a browser, Discord or streaming software is open.
- It cushions a graphics card that's short on VRAM, which is where the biggest measured gains were.
- TechSpot calls 32 GB "the sweet spot for gamers", enough for every game it tested.

### Cons of going to 32 GB

- In most games you won't see it. Average frame rates in both PC Gamer's and TechSpot's tests were nearly identical at 16 GB and 32 GB.
- Memory got expensive. Both outlets noted that a 32 GB DDR5 kit cost far more than a 16 GB one when they tested, and PC Gamer argued the difference was better spent on a faster graphics card. Prices move, so check them the week you buy.
- Many thin laptops have soldered memory, so the upgrade isn't possible at all.
- If your slots are already full, upgrading means replacing sticks, not adding to them.

## Is 8 GB still enough, and who needs 64 GB?

8 GB will run Counter-Strike 2 and Rainbow Six Siege, which both list it as the minimum. For current big-budget games it's a struggle. TechSpot described 8 GB as "effectively a non-starter" in Doom: The Dark Ages, and found several other games technically playable but with noticeable stutter.

64 GB is rarely worth it for games alone. TechSpot's 64 GB results were no better than its 32 GB ones. The exceptions are specific: Escape from Tarkov recommends it, and it makes sense if the same PC also edits video or runs virtual machines.

## Check what you have before you buy

Plenty of people shopping for RAM don't know what's in their PC, or whether it has a free slot. Two minutes of checking can save you a return.

1. Open the [RAM checker](/ram-checker/) for a quick read. Browsers cap the figure at 8 GB, so "8 GB" there means "8 GB or more".
2. For the exact amount, press **Ctrl + Shift + Esc**, click **Performance**, then **Memory**. The total is at the top right. **Slots used** tells you whether there's room to add sticks, and **Form factor** tells you which kind to buy.
3. Start the game that's giving you trouble, play for ten minutes, then look at **In use** on that same screen. If it's close to the total and the game hitches, RAM is your bottleneck. If there are several gigabytes spare, more RAM won't fix it.
4. Look up the game on [Can my GPU run it](/can-my-gpu-run/) to see the publisher's memory figure next to the graphics card requirement.

If you do upgrade, buy a matched pair. Stalker 2's requirements ask specifically for "Dual Channel RAM", which means two sticks working together. Then run the [performance test](/check-my-pc-performance/) before and after, so you have your own numbers to compare.

Not sure whether your current memory is DDR4 or DDR5? [What RAM do I have?](/blog/what-ram-do-i-have/) shows how to find the type and part number so the new kit matches.

## FAQ

### Is 16 GB of RAM enough for gaming?
Yes. Published tests from PC Gamer and TechSpot in 2026 found 16 GB performed the same as 32 GB in nearly every game, and 16 GB meets the minimum requirement of every game checked for this article. It gets tight if you keep a browser, Discord or streaming software open, or if your graphics card has only 8 GB of video memory.

### Is 32 GB of RAM better than 16 GB for gaming?
It mostly improves smoothness, not average frame rate. The clearest gains in testing were in 1% lows for heavy games such as Escape from Tarkov and Stalker 2, and on graphics cards that run out of VRAM. In most other games the two amounts performed the same.

### Is 8 GB of RAM enough for gaming?
Only for lighter games. Counter-Strike 2 and Rainbow Six Siege list 8 GB as their minimum, but most new big-budget games list 16 GB. TechSpot's testing found 8 GB caused stutter in many current titles.

### Do I need 32 GB of RAM for 1440p?
Several recent games recommend it. Stalker 2, Mafia: The Old Country and Doom: The Dark Ages all list 32 GB in recommended specs that target 1440p on High settings. Plenty of other games still recommend 16 GB, so check the ones you play.

### Is 64 GB of RAM overkill for gaming?
For almost every game, yes. TechSpot's 64 GB results were no better than its 32 GB results in the games it tested. Escape from Tarkov is a rare game that recommends 64 GB.

## Sources

- [PC Gamer: Look, 16 GB of RAM is absolutely fine for PC gaming in 2026](https://www.pcgamer.com/hardware/memory/my-testing-shows-that-16-gb-of-system-memory-is-still-absolutely-fine-for-todays-pc-games-but-there-are-some-caveats-to-it-all)
- [TechSpot: How Much RAM Do Gamers Need? 8GB vs. 16GB vs. 32GB vs. 64GB](https://www.techspot.com/review/3076-how-much-ram-do-i-need-2026/)
- [Corsair: Are 16GB (2x8GB) DRAM kits good for gaming?](https://www.corsair.com/br/en/explorer/diy-builder/memory/are-16gb-2x8gb-dram-kits-good-for-gaming/)
- [Steam Hardware & Software Survey, November 2026](https://store.steampowered.com/hwsurvey/Steam-Hardware-Software-Survey-Welcome-to-Steam)
- [Escape from Tarkov system requirements on Steam](https://store.steampowered.com/app/3932890/Escape_from_Tarkov/)
- [Mafia: The Old Country system requirements on Steam](https://store.steampowered.com/app/1941540/Mafia_The_Old_Country/)
- [Kingdom Come: Deliverance II system requirements on Steam](https://store.steampowered.com/app/1771300/Kingdom_Come_Deliverance_II/)
- [S.T.A.L.K.E.R. 2: Heart of Chornobyl system requirements on Steam](https://store.steampowered.com/app/1643320/STALKER_2_Heart_of_Chornobyl/)
- [DOOM: The Dark Ages system requirements on Steam](https://store.steampowered.com/app/3017860/DOOM_The_Dark_Ages/)
- [Counter-Strike 2 system requirements on Steam](https://store.steampowered.com/app/730/CounterStrike_2/)
