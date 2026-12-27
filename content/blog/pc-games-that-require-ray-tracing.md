---
title: "PC Games That Require a Ray Tracing Graphics Card"
description: "Six PC games won't accept a GTX card because they need ray tracing hardware. See the list, which graphics cards qualify, and where ray tracing stays optional."
publishDate: "2027-01-02"
publishAt: "2027-01-02T17:00:00.000Z"
order: 73
category: "Gaming"
tools: ["/gpu-detector/", "/gpu/", "/can-my-gpu-run/", "/upgrade-advisor/"]
keywords: ["games that require ray tracing", "ray tracing required games list", "is gtx obsolete", "can gtx 1660 run ray tracing games", "does my gpu support ray tracing"]
games: ["gears-of-war-e-day", "doom-the-dark-ages", "indiana-jones-and-the-great-circle", "final-fantasy-vii-rebirth", "metro-exodus"]
related: ["can-my-pc-run-metro-2039", "can-my-pc-run-gears-of-war-e-day", "nvidia-gpu-names-explained", "is-gtx-1650-still-good-for-gaming"]
---
We found six PC games that need a graphics card with ray tracing hardware: DOOM: The Dark Ages, Indiana Jones and the Great Circle, Gears of War: E-Day, Ace Combat 8, Metro Exodus Enhanced Edition and, from February 2027, Metro 2039. A GTX card of any kind fails all of them.

So no, your GTX hasn't stopped working for new games in general. Among the 412 games whose Steam requirements we store, only three say in writing that ray tracing hardware is required. But all of the big ones are recent, and the list is growing.

## The list

| Game | Released | What the publisher says | Lowest cards named |
|---|---|---|---|
| [Metro Exodus Enhanced Edition](https://store.steampowered.com/app/412020/) | 2021 | "Requires Nvidia RTX or AMD RX GPU" | See note below |
| [Indiana Jones and the Great Circle](/can-my-gpu-run/indiana-jones-and-the-great-circle/) | Dec 2024 | "GPU Hardware Ray Tracing Required" | RTX 2060 Super, RX 6600, Arc A580 |
| [DOOM: The Dark Ages](/can-my-gpu-run/doom-the-dark-ages/) | May 2025 | Ray tracing capable GPU with 8 GB of memory | RTX 2060 Super, RX 6600 |
| [Ace Combat 8](https://store.steampowered.com/app/2288340/) | Oct 2026 | Needs "a hardware ray tracing-enabled graphics card" | RTX 2060, RX 6600 XT |
| [Gears of War: E-Day](/can-my-gpu-run/gears-of-war-e-day/) | Oct 2026 | "Hardware Ray Tracing capable GPU is required" | RTX 2060, RTX 5050, RX 6600, RX 9060 |
| [Metro 2039](https://store.steampowered.com/app/2590240/) | 4 Feb 2027 | [Will need a ray tracing capable card](https://www.pcguide.com/news/devs-say-metro-2039-system-requirements-on-steam-absolutely-not-correct-but-confirm-one-important-detail/), says 4A Games | Not published |

This is a checked list, not a complete one. We looked through our own data and the store pages of this year's major releases, so smaller games may be missing. We'll add to it.

On Metro Exodus: the *original* version of the game doesn't need ray tracing, so owners of older cards can play that instead. "AMD RX" is also too loose a term, since plenty of RX cards lack the hardware.

## Does your card count?

Find the name in the [GPU detector](/gpu-detector/), then look here.

| Family | Ray tracing hardware |
|---|---|
| GeForce GTX 900, GTX 10, GTX 16 | No |
| GeForce RTX 20, 30, 40, 50 | Yes |
| Radeon RX 400, RX 500 | No |
| Radeon RX 5000 (5500 XT, 5600 XT, 5700 XT) | No |
| Radeon RX 6000, 7000, 9000 | Yes |
| Intel Arc A and B series | Yes |

Of the 95 desktop cards in our [GPU database](/gpu/), 65 have the hardware and 30 don't.

The RX 5000 series surprises people, because an RX 5700 XT is still a strong card. AMD only added ray tracing units with the [next generation, RDNA 2](https://en.wikipedia.org/wiki/RDNA_2).

### "But Nvidia says my GTX supports ray tracing"
It does, in a way. In 2019 Nvidia [switched on basic ray tracing effects](https://www.nvidia.com/en-us/geforce/news/geforce-gtx-dxr-ray-tracing-available-now/) by driver for the GTX 1060 6GB and higher. Those cards do the work on their normal shader cores. RTX cards have separate RT Cores for it. The games above ask for *hardware* ray tracing, and that's the part a GTX lacks.

## Having the hardware isn't always enough

Passing the yes/no question only gets you to the next line of the list.

- **RTX 2060 6GB:** named by Gears of War and Ace Combat 8. DOOM asks for 8 GB of video memory, so this card falls short there.
- **RTX 3050 6GB and Arc A380:** they have the hardware but only 6 GB of memory. DOOM asks for 8 GB, and every card Indiana Jones names has 8 GB too.
- **RX 6400:** ray tracing hardware with 4 GB of memory. For these games, it's a "yes" that means no.
- **RTX 3060, RTX 4060, RX 7600 and up:** you're past the minimum card of every game on the list that names one.
- **RX 6600:** the named minimum for three of them, but Ace Combat 8 lists the faster RX 6600 XT.

**Steam Deck** is the odd one out. Its small RDNA 2 chip has ray tracing units, and Valve rates both DOOM: The Dark Ages and Indiana Jones as Verified on it, far below their desktop minimum. Gears of War: E-Day and Ace Combat 8 are Unsupported. On a Deck, go by Valve's rating and not by the PC list.

## Games that shut out GTX cards without saying "ray tracing"

This is the group to watch, because the words you'd search for aren't there.

[Final Fantasy VII Rebirth](/can-my-gpu-run/final-fantasy-vii-rebirth/) writes "RTX series required" and "RX 6600 or above required" next to its minimum cards. The reason it gives is support for DirectX 12 Ultimate and Shader Model 6.6, which are newer graphics features. Ray tracing isn't mentioned.

Its sequel, [Final Fantasy VII Revelation](https://store.steampowered.com/app/4354570/), due on 8 April 2027, asks for Shader Model 6.6 and an operating system with DirectX 12 Ultimate, and starts at an RTX 2060 or RX 6600. It doesn't state that GTX cards are refused, so we can't say they are. We wouldn't buy it for one.

Others simply list an RTX card as the lowest they tested. That is a performance level, not a lock.

## Where ray tracing is only an option

Most new games still leave it as a setting. Each of these lists a GTX card in its official minimum:

| Game | Minimum Nvidia card |
|---|---|
| [Forza Horizon 6](/can-my-gpu-run/forza-horizon-6/) | GTX 1650 |
| [Resident Evil Requiem](/can-my-gpu-run/resident-evil-requiem/) | GTX 1660 |
| [Phantom Blade Zero](/can-my-gpu-run/phantom-blade-zero/) | GTX 1660 |
| [007 First Light](/can-my-gpu-run/007-first-light/) | GTX 1660 |
| [Pragmata](/can-my-gpu-run/pragmata/) | GTX 1660 |
| [Control Resonant](https://store.steampowered.com/app/3669870/) | GTX 1070 |

Pragmata is helpful here. It says exactly what you need if you *want* the effects: an RTX 3060 12GB or RX 6700 XT, well above its GTX 1660 minimum.

PC Gamer looked at Steam's most played recent games in February 2026 and found that [five of 21](https://www.pcgamer.com/hardware/a-fraction-of-the-most-popular-pc-games-of-the-last-year-use-hardware-level-ray-tracing-which-is-far-fewer-than-id-predict-just-24-months-ago) used proper ray tracing at all. What people actually play is still kind to older cards.

## How to check a game that isn't here

1. Open its Steam page and scroll to **System Requirements**.
2. Read the **Graphics** line *and* **Additional Notes**. Indiana Jones and Ace Combat 8 put the rule in the notes.
3. Look for "required" next to "ray tracing", "RTX" or "DirectX 12 Ultimate". "Supported" is fine. "Required" is a lock.
4. If a GTX card is named in the minimum column, ray tracing is optional. That settles it.

## Should you replace a GTX card now?

If one of the six games is the one you want to play, yes. Lowering settings won't help. An RTX 3060, RTX 4060 or RX 7600 clears the minimum of every game here that names a card. Get 8 GB of memory or more, because the 6 GB cards are already being left out.

If you play anything else, no. A GTX 1660 or GTX 1070 still meets the minimum of plenty of 2026 releases. When you do upgrade, almost any new card you can buy has the hardware, so this question answers itself. The [upgrade advisor](/upgrade-advisor/) can tell you whether the graphics card is even your weakest part.

## FAQ

### Can I turn ray tracing off in DOOM: The Dark Ages?
Not completely. The game lists ray tracing hardware even for its Low settings at 1080p, so the lowest preset still depends on it.

### Do gaming laptops with an RTX chip qualify?
Yes for the ray tracing part, since laptop RTX chips have the same kind of cores. They run slower than desktop cards with the same number, and some have only 4 or 6 GB of memory, so compare that line too.

### Does Windows matter for ray tracing?
Ace Combat 8 lists only Windows 11. Indiana Jones, DOOM and Gears of War: E-Day still accept Windows 10 as a minimum. Keep your graphics driver up to date as well.

## Sources

- [Indiana Jones and the Great Circle on Steam](https://store.steampowered.com/app/2677660/)
- [DOOM: The Dark Ages on Steam](https://store.steampowered.com/app/3017860/)
- [Gears of War: E-Day on Steam](https://store.steampowered.com/app/3010850/)
- [Ace Combat 8: Wings of Theve on Steam](https://store.steampowered.com/app/2288340/)
- [Metro Exodus on Steam](https://store.steampowered.com/app/412020/)
- [PC Guide on Metro 2039 and ray tracing](https://www.pcguide.com/news/devs-say-metro-2039-system-requirements-on-steam-absolutely-not-correct-but-confirm-one-important-detail/)
- [Nvidia: ray tracing on GeForce GTX cards](https://www.nvidia.com/en-us/geforce/news/geforce-gtx-dxr-ray-tracing-available-now/)
- [PC Gamer: how many popular games use ray tracing](https://www.pcgamer.com/hardware/a-fraction-of-the-most-popular-pc-games-of-the-last-year-use-hardware-level-ray-tracing-which-is-far-fewer-than-id-predict-just-24-months-ago)
- [RDNA 2](https://en.wikipedia.org/wiki/RDNA_2), [Radeon RX 5000 series](https://en.wikipedia.org/wiki/Radeon_RX_5000_series) and [Radeon RX 9000 series](https://en.wikipedia.org/wiki/Radeon_RX_9000_series) (Wikipedia)
