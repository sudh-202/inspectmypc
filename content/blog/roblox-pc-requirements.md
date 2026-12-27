---
title: "Roblox Requirements for PC, Mac and Chromebook"
description: "Roblox needs 64-bit Windows 10 or 11, macOS 10.13 or a Chromebook with Google Play. See the official list, what Studio needs, and the new browser version."
publishDate: "2027-01-16"
publishAt: "2027-01-16T05:30:00.000Z"
order: 106
category: "Gaming"
tools: ["/check-my-pc-specs/", "/gpu-detector/", "/browser-checker/", "/network-latency-test/"]
keywords: ["roblox pc requirements", "roblox system requirements", "roblox on chromebook", "roblox mac requirements", "roblox studio requirements", "roblox in browser"]
related: ["how-to-check-specs-on-chromebook", "is-integrated-graphics-good-for-gaming", "how-to-increase-fps-low-end-pc"]
---
Almost any working computer can run Roblox: 64-bit Windows 10 or 11, a Mac with macOS 10.13 or newer, or a Chromebook with the Google Play Store turned on. Roblox suggests only 1 GB of memory and a 1.6 GHz processor. The operating system stops more people than the hardware does.

## The official list

From [Roblox's help article](https://en.help.roblox.com/hc/en-us/articles/203312800-Computer-Hardware-Operating-System-Requirements), as of December 2026.

| | Windows PC | Mac | Chromebook |
|---|---|---|---|
| System | Windows 10 or 11, 64-bit | macOS 10.13 or newer | ChromeOS 53 or newer |
| How you play | Roblox app | Roblox app | Android app from Google Play |
| Graphics | DirectX 10 or higher | not stated | not stated |
| Memory | 1 GB or more | not stated | not stated |
| Processor | 1.6 GHz, from 2005 or newer | not stated | not stated |
| Storage | 300 MB | not stated | not stated |

Roblox also suggests an internet connection of 4 to 8 Mb/s. Linux is not supported.

## Why "1 GB" is not the whole story

The list says when Roblox opens. It doesn't say when it is pleasant.

Roblox isn't one game. It is a platform full of games made by its users, and each one is as heavy as its maker built it. A simple obstacle course and a detailed city with 50 players have nothing in common except the app around them. No requirement list can cover both.

Roblox gives a better hint in the same article: for the best performance, use a desktop less than five years old with its own graphics card, or a laptop less than three years old with integrated graphics. Between that and the minimum lies most of the world's computers.

Our suggestion, which is an estimate and not a Roblox figure: 4 GB of memory for light games with nothing else open, and 8 GB if you want a browser or Discord beside it.

### A simple test

1. Open the heaviest game you want to play, with a full server.
2. If it is slow, press Esc, open the settings and lower **Graphics Quality** by hand.
3. If it's still slow at the lowest level, the computer is the limit.
4. If players jump around but the picture is smooth, it's the connection. Run the [latency test](/network-latency-test/) to see.

## Windows: check two things

**Is Windows 64-bit?** Open **Settings > System > About** and read **System type**. A 32-bit Windows can't run the app, even on a processor that could.

**Which graphics chip do you have?** The [GPU detector](/gpu-detector/) shows it. DirectX 10 dates from Windows Vista, so nearly every PC that runs Windows 10 passes.

If the detector says "software rendering", your PC isn't using its graphics chip at all. Install the graphics driver from Intel, AMD or NVIDIA before you blame Roblox.

## Mac

macOS 10.13 High Sierra is the oldest version listed. Open **Apple menu > About This Mac** to see yours. Old Macs can often be updated a few versions, and that costs nothing. All Macs with an Apple chip are far above the line.

## Chromebook

On a Chromebook you play the Android version. So you need the Google Play Store:

1. Select the time at the bottom right, then open **Settings**.
2. Look for the Google Play Store under **Apps** and turn it on.
3. Install Roblox from the store.

If there is no Play Store option, the Chromebook is probably managed by a school or company, and the administrator decides.

You can check memory and processor with our guide to [Chromebook specs](/blog/how-to-check-specs-on-chromebook/). Cheap models with 4 GB will run simple games, and struggle in big ones.

## No app: playing in the browser

This is new. On 1 December 2026, Roblox [announced a public beta of Web Play](https://devforum.roblox.com/t/web-play-public-beta-now-rolling-out/5011667), which runs games in a browser tab. It asks for more than the app does:

- **Browser:** Google Chrome only
- **Windows or Intel Mac:** a fifth-generation Core i5 from 2015, or better
- **Mac with an Apple chip:** all of them
- **Android:** phones such as the Redmi A5, Galaxy A15 5G, Galaxy S10 or Pixel 6
- **Chromebooks:** not on the list
- **iPhone and iPad:** not supported

It reaches accounts step by step over the next months. If you have it, a **Play in browser** button appears on a game's page. If your computer is below the line, the button stays hidden.

Roblox lists some rough edges too. It uses more memory than the app, voice chat is missing, and on a PC with two graphics chips it may pick the slower one. If the app works for you, the app is the better choice. Not sure which browser you're in? The [browser checker](/browser-checker/) says.

Be careful with other sites that offer "Roblox unblocked" or a browser version. The real one is a button on Roblox's own site.

## Roblox Studio needs a real computer

Studio is the tool for making games. It has its own rules:

- Windows or Mac only. [Roblox says](https://create.roblox.com/docs/education/resources/frequently-asked-questions-education) it doesn't run on Chromebooks, tablets or phones.
- Windows 10 or macOS 10.14 at the least. Windows 11 and macOS 14 or newer are recommended.
- A mouse with a scroll wheel is recommended. A trackpad works.

This matters if you're buying a computer for a child who wants to build, not only play. A Chromebook closes that door. A cheap Windows laptop with 8 GB keeps it open.

## Buying for Roblox

You don't need a gaming PC. In order of what matters:

1. A supported system: Windows 11 on anything new.
2. 8 GB of memory, 16 GB if Studio is part of the plan.
3. A processor from the last few years. Its built-in graphics are enough for most games on Roblox.
4. A separate graphics card only for other, heavier games.

## Sources

- [Computer hardware and operating system requirements (Roblox)](https://en.help.roblox.com/hc/en-us/articles/203312800-Computer-Hardware-Operating-System-Requirements)
- [Web Play public beta (Roblox Developer Forum)](https://devforum.roblox.com/t/web-play-public-beta-now-rolling-out/5011667)
- [Frequently asked questions for education (Roblox)](https://create.roblox.com/docs/education/resources/frequently-asked-questions-education)
- [Roblox Studio setup (Roblox)](https://developer.roblox.com/en-us/articles/Studio-Setup)
