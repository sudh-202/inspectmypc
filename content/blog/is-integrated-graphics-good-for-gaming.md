---
title: "Is Integrated Graphics Good Enough for Gaming?"
description: "Is integrated graphics good for gaming? Yes for esports and older games, no for ray-traced new releases. See publisher minimums and dual-channel RAM."
publishDate: "2026-12-27"
publishAt: "2026-12-27T05:30:00.000Z"
order: 55
category: "Gaming"
tools: ["/gpu-detector/", "/can-my-gpu-run/", "/check-my-pc-performance/", "/ram-checker/"]
keywords: ["is integrated graphics good for gaming", "intel iris xe gaming", "radeon integrated graphics games", "can i game without a graphics card", "games for integrated graphics"]
related: ["integrated-vs-dedicated-graphics-laptop", "check-ram-dual-channel", "how-to-increase-fps-low-end-pc", "steam-winter-sale-2026-games-your-pc-can-run"]
---
Yes, for a lot of games. Integrated graphics handles esports titles, indie games and older releases at modest settings, and it runs out of room on the newest big-budget games. Two things decide which side of that line you land on: which integrated chip you actually have, and whether your RAM runs in dual channel.

You won't find frame rates here, because we haven't benchmarked these chips and won't invent numbers. What we do have is what publishers print in their own requirements, plus what Intel and AMD say about their chips.

## What game publishers ask for

Plenty of popular games set a floor that integrated chips can reach. This table uses the requirement lines as published on Riot's support site, Mojang's site and Steam (we read the Steam pages on December 6, 2026).

| Game | Minimum graphics line, in the publisher's words | Reading it |
|---|---|---|
| VALORANT | Intel HD 4000 or AMD Radeon R5 220 | Riot names an Intel integrated chip for its 30 FPS tier |
| Among Us | Intel HD Graphics 4600 | An integrated chip is the minimum |
| Counter-Strike 2 | A video card with 1 GB or more, DirectX 11, Shader Model 5.0 | No card named |
| Hades | 1 GB VRAM, DirectX 10+ support | No card named |
| Stardew Valley | 256 MB video memory, shader model 3.0+ | No card named |
| Vampire Survivors | DX11, DX12 capable | No card named |
| Minecraft: Java Edition | Vulkan 1.3 GPU with at least 2 GB of VRAM | Mojang says 12 GB of RAM with integrated graphics, 8 GB with a discrete GPU |

Riot's [VALORANT spec page](https://support.riotgames.com/en-us/valorant/support-tools/minimum-recommended-pc-specs) pairs its minimum with a 30 FPS target and lists a GeForce GT 730 or Radeon R7 240 for 60 FPS. Mojang's Java Edition announcement targets 1080p at 30 FPS on the Fast preset for its minimum, and says some older integrated graphics options now fall below it.

So these lines are floors, not promises. A requirement that says "DirectX 11" tells you the game will start, not how smooth it feels. But it does show that a whole category of games was built to run on whatever graphics a basic PC has.

## Where integrated graphics runs out

The newest games are written around graphics cards. DOOM: The Dark Ages asks for a ray-tracing GPU with 8 GB of dedicated VRAM, even for 1080p at 60 FPS on Low. Indiana Jones and the Great Circle says hardware ray tracing is required and names 8 GB cards at minimum.

Dedicated VRAM is the sticking point. Microsoft's [DirectX team explains](https://devblogs.microsoft.com/directx/gpus-in-the-task-manager/) that many integrated GPUs avoid reserving memory for graphics and rely purely on memory shared with the CPU. That's efficient, but it's a different thing from a card's own VRAM.

Grand Theft Auto V Enhanced puts it in writing. Its Steam page names the GTX 1630 or RX 6400 with 4 GB of VRAM as the minimum, and adds that integrated graphics may be incompatible. Monster Hunter Wilds lists a GTX 1660 with 6 GB of VRAM for its minimum, which is a lot to ask of shared memory.

Our [Can my GPU run it?](/can-my-gpu-run/) tool holds Steam requirements for 27 popular games, so you can see which of them name a card at all.

## Not all integrated graphics are the same

"Integrated" covers a huge range. AMD's own spec pages show it. The Ryzen 5 7600X has AMD Radeon Graphics with 2 graphics cores at 2200 MHz. The Ryzen 7 8700G has the [Radeon 780M with 12 graphics cores](https://www.amd.com/en/products/processors/desktops/ryzen/8000-series/amd-ryzen-7-8700g.html) at 2900 MHz. Both count as integrated, and they're a long way apart.

Intel's range is similar. Its gaming CPU guide says most Intel CPUs have integrated graphics, and the only ones that don't are the F models, which expect a graphics card. Newer Core Ultra chips use Intel Arc Graphics inside the processor.

Handhelds show how far the idea can go. Valve lists the Steam Deck's chip as 8 RDNA 2 compute units at 1.6 GHz, and our [console pages](/consoles/) put it next to the PlayStation and Xbox. That's still graphics built into a processor.

## Why dual-channel RAM matters so much

An integrated GPU has no memory of its own, so every texture and frame goes through the same RAM the processor uses. How fast that RAM can move data is the limit.

Here's a comparison from our own data. Even the low-end GTX 1650 has [128.1 GB/s](/gpu/geforce-gtx-1650/) to its own memory (the GDDR5 version, per our GPU database). Tom's Hardware, [reporting AMD's guidance for Ryzen 8000G](https://www.tomshardware.com/pc-components/cpus/amd-says-dual-channel-ddr5-6000-is-the-sweet-spot-for-ryzen-8000g-apus), puts dual-channel DDR5-6000 at a peak of 96 GB/s, shared between the CPU cores and the graphics. AMD's technical marketing manager called dual-channel RAM an "absolute must" for those chips.

Intel says the same. Its support article on [Arc Graphics](https://www.intel.com/content/www/us/en/support/articles/000102035/graphics.html) states that dual-channel memory must be used for full Arc Graphics performance, and that a laptop with a single stick can show up as plain "Intel Graphics" instead. A separate Intel support article on gaming performance problems lists dual memory channel as a fix for lag on Intel graphics.

Many budget laptops ship with one stick. Our guide on [checking dual-channel RAM](/blog/check-ram-dual-channel/) shows how to find out, and whether a second stick will fit.

### Pros of integrated graphics

- No extra card to buy, power or cool
- Fine for esports, indie and older games, based on publishers' own requirement lines
- Runs cooler and uses less power in a laptop, which Intel notes can extend battery life
- A well-built chip, like the one in the Steam Deck, can go a long way

### Cons of integrated graphics

- Shares RAM with the processor, so single-channel memory hurts
- No dedicated VRAM, which the newest games now ask for
- Can't be upgraded separately from the processor
- Chips vary widely, so the label alone tells you little

## Check what your PC has

1. Open the [GPU detector](/gpu-detector/) to see which graphics chip your browser reports. A name like Intel UHD Graphics or AMD Radeon Graphics means integrated.
2. Open the [RAM checker](/ram-checker/) for your memory size. Browsers round and cap that reading (older versions and Android stop at 8 GB), so treat a reading at the cap as "this much or more". It can't tell you whether the RAM is dual channel.
3. Run the [PC performance test](/check-my-pc-performance/) for a CPU and GPU benchmark you can repeat after a change.
4. Pick the games you care about in [Can my GPU run it?](/can-my-gpu-run/) and read each publisher's minimum line.

If a game stutters, Intel's low frame rate guide says to turn down shadows, reflections and lighting first. Our guide to [raising FPS on a low-end PC](/blog/how-to-increase-fps-low-end-pc/) goes through the rest in order.

## Should you buy a graphics card?

Not if you mainly play the games in the table above. Check your RAM first. If your laptop or board has a free slot, a second stick is often the simplest change that helps an integrated chip.

Yes if the games you want ask for dedicated VRAM, hardware ray tracing or a named card, as DOOM and Indiana Jones do. And if you're shopping for a laptop to game on, look for the exact chip name, since "integrated" on a spec sheet could mean either end of that range.

## FAQ

### Is integrated graphics good for gaming?
It's good for esports titles, indie games and older releases at modest settings. Publishers like Riot and Mojang list integrated chips or low VRAM in their minimums. It falls short on new games that require ray tracing or 8 GB of dedicated VRAM.

### Can I game without a graphics card?
Yes, as long as your processor has integrated graphics. Intel says only its F-series chips lack it. If your CPU has a name ending in F, you need a graphics card just to get a picture.

### Why does dual-channel RAM matter for integrated graphics?
The integrated GPU uses system RAM, and two sticks double the width of the path to memory. Intel says dual-channel memory is needed for full Arc Graphics performance, and AMD calls it an absolute must for Ryzen 8000G.

### Is Intel Iris Xe or AMD Radeon better for gaming?
It depends on the exact chip, not the brand. Both companies sell small and large integrated graphics, and AMD's own pages show 2 graphics cores on one Ryzen and 12 on another. Look up the model number before comparing.

### Can integrated graphics run Minecraft?
Yes. Mojang's current minimum for Java Edition is a Vulkan 1.3 GPU with 2 GB of VRAM, plus 12 GB of RAM if the graphics are integrated. Some older integrated chips now fall below that minimum.

## Sources

- [VALORANT Minimum and Recommended PC Specs (Riot Games Support)](https://support.riotgames.com/en-us/valorant/support-tools/minimum-recommended-pc-specs)
- [Minecraft: Java Edition system requirements update (Minecraft.net)](https://www.minecraft.net/en-us/article/minecraft-java-edition-system-requirements)
- [GPUs in the Task Manager (Microsoft DirectX Developer Blog)](https://devblogs.microsoft.com/directx/gpus-in-the-task-manager/)
- [Intel Graphics is showing instead of Intel Arc Graphics (Intel Support)](https://www.intel.com/content/www/us/en/support/articles/000102035/graphics.html)
- [Performance Issues Encountered While Gaming with Intel Graphics (Intel Support)](https://www.intel.com/content/www/us/en/support/articles/000036462/graphics.html)
- [How to Fix Your Low Frame Rate (Intel)](https://www.intel.com/content/www/us/en/gaming/resources/how-to-fix-your-low-frame-rate.html)
- [How to Choose a Gaming CPU (Intel)](https://www.intel.com/content/www/us/en/gaming/resources/gaming-cpu.html)
- [AMD Ryzen 5 7600X specifications (AMD)](https://www.amd.com/en/products/processors/desktops/ryzen/7000-series/amd-ryzen-5-7600x.html)
- [AMD Ryzen 7 8700G specifications (AMD)](https://www.amd.com/en/products/processors/desktops/ryzen/8000-series/amd-ryzen-7-8700g.html)
- [AMD says dual-channel DDR5-6000 is the sweet spot for Ryzen 8000G APUs (Tom's Hardware)](https://www.tomshardware.com/pc-components/cpus/amd-says-dual-channel-ddr5-6000-is-the-sweet-spot-for-ryzen-8000g-apus)
- [Steam Deck tech specs (Valve)](https://www.steamdeck.com/en/tech)
- [Among Us on Steam](https://store.steampowered.com/app/945360/)
- [Counter-Strike 2 on Steam](https://store.steampowered.com/app/730/)
- [Hades on Steam](https://store.steampowered.com/app/1145360/)
- [Stardew Valley on Steam](https://store.steampowered.com/app/413150/)
- [Vampire Survivors on Steam](https://store.steampowered.com/app/1794680/)
- [DOOM: The Dark Ages on Steam](https://store.steampowered.com/app/3017860/)
- [Indiana Jones and the Great Circle on Steam](https://store.steampowered.com/app/2677660/)
- [Grand Theft Auto V Enhanced on Steam](https://store.steampowered.com/app/3240220/)
- [Monster Hunter Wilds on Steam](https://store.steampowered.com/app/2246340/)
