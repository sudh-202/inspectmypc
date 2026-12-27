---
title: "CPU vs GPU Bottleneck: How to Tell Which One Is Holding You Back"
description: "CPU bottleneck explained: two tests that show whether your CPU or GPU is limiting your frame rate, a table for reading the results, and what to do next."
publishDate: "2026-12-11"
order: 9
category: "Hardware explained"
tools: ["/check-my-pc-performance/", "/gpu-detector/", "/check-my-pc-specs/"]
keywords: ["cpu bottleneck explained", "is my cpu bottlenecking my gpu", "how to check for bottleneck", "gpu usage low cpu usage high", "bottleneck calculator accurate"]
related: ["what-cpu-do-i-have", "how-to-check-gpu-windows-11", "why-is-my-pc-so-slow"]
---
In every game, one part of your PC sets the frame rate and the rest wait for it. If your graphics card sits at 99 to 100% usage while you play, the GPU is the limit, and that's the normal, healthy state. If the GPU is well below that and the frame rate is still lower than you'd like, the CPU (or something else) is holding it back.

That's the whole idea of a bottleneck. You don't need a calculator to find yours. You need two short tests in a game you actually play, and they take about ten minutes.

## What a bottleneck actually is

Intel's [explanation](https://www.intel.com/content/www/us/en/gaming/resources/what-is-bottlenecking-my-pc.html) is a good one: a bottleneck is a component that limits the others because of the gap in what each can do. It has nothing to do with a part being old or cheap in itself.

In a game the work is split. The CPU runs the game's logic, physics, audio and networking, and it prepares the drawing instructions for each frame. The GPU turns those instructions into pixels. If the GPU finishes its frames faster than the CPU can hand over new instructions, the GPU waits. If the CPU is ready long before the GPU has finished drawing, the CPU waits.

One of them is always waiting, so every PC has a bottleneck in every game. It only becomes a problem when the frame rate is lower than you want, or when it's uneven and you feel stutter.

It also moves around. How-To Geek [points out](https://www.howtogeek.com/757556/what-is-a-cpu-or-gpu-bottleneck-in-pc-gaming-and-how-to-fix-it/) that the same PC can be limited by a different part from one game to the next, because engines and genres lean on the hardware differently. A big strategy game with hundreds of units is CPU work. A good-looking single-player game at high resolution is GPU work.

## Test 1: read the usage numbers while you play

1. Start the game and get to a demanding spot, like a busy city or a big fight. Menus and loading screens tell you nothing.
2. Press **Win + G** to open Game Bar and find the **Performance** widget. It tracks CPU, GPU, VRAM, RAM and FPS, and you can choose which of them it shows.
3. Play for a minute or two and note the GPU percentage and the FPS.
4. If the GPU isn't near 100%, check the CPU properly. Press **Ctrl + Shift + Esc** to open Task Manager, go to **Performance** > **CPU**, right-click the graph and choose **Change graph to** > **Logical processors**.

Step 4 matters because the overall CPU percentage is misleading for games. Most games lean hard on a few threads and leave the rest idle, so the total can sit at 30 or 40% while the threads doing the real work are flat out.

Microsoft's own [Task Manager guide](https://learn.microsoft.com/en-us/troubleshoot/windows-server/support-tools/support-tools-task-manager) shows the math: on a PC with eight logical processors, one of them running at full load is only 12.5% of the total. On a 16-thread CPU it's about 6%. The per-processor graphs show you what the single number hides. If one or two of them are pinned at the top while the GPU sits at 60 or 70%, the CPU is your limit.

## Test 2: lower the resolution and watch the frame rate

Usage numbers can be ambiguous. This test usually isn't.

1. Turn off V-Sync and any frame rate limit in the game's settings, so nothing is capping the result.
2. Stand in the same demanding spot and note your FPS.
3. Drop the resolution by a big step, for example from 1440p to 1080p or from 1080p to 720p. Switching an upscaler such as DLSS or FSR to its performance mode does a similar job. Leave every other setting alone.
4. Go back to the same spot and compare.

Resolution is almost entirely GPU work. The CPU does the same amount of preparation for a frame whether it's drawn at 720p or 4K. So if the frame rate jumps when you lower the resolution, the GPU was the limit. If it barely moves, the GPU already had room to spare and the CPU is setting the pace.

## Reading the results

| What you see | Likely limit | What to do |
|---|---|---|
| GPU at 99 to 100%, FPS is fine | The GPU, which is normal | Nothing |
| GPU at 99 to 100%, FPS too low | GPU | Lower resolution or graphics settings, or use upscaling. A faster graphics card will help. |
| GPU well below 100%, one or more CPU threads maxed, FPS doesn't rise at lower resolution | CPU | Lower CPU-heavy settings or cap the frame rate. A faster CPU will help. |
| GPU and CPU both low, FPS stuck at exactly 30, 60 or your monitor's refresh rate | A frame cap or V-Sync | Nothing is wrong. Raise or remove the cap if you want more. |
| Dedicated GPU memory full, hitching when you turn the camera | VRAM | Lower texture quality first. |
| RAM close to 100% | System memory | Close background apps. More RAM will help. |
| Fine for the first ten minutes, then slower, with loud fans | Heat | Clear the vents and check cooling. |

The VRAM and RAM rows come from the same How-To Geek guide: when either one fills up, data spills over to much slower storage and the frame rate falls apart, whatever the CPU and GPU are doing. Our guide on [how much VRAM you have](/blog/how-much-vram-do-i-have/) shows where to read dedicated GPU memory.

One laptop-specific trap is worth ruling out. If a gaming laptop performs far worse than it should, the game may be running on the integrated graphics chip. Task Manager's GPU pages show which chip is busy, and our guide to [checking your GPU in Windows 11](/blog/how-to-check-gpu-windows-11/) explains how to read them.

## Why a bottleneck calculator can't tell you this

Bottleneck calculators ask for a CPU and a GPU and hand back a percentage. The trouble is everything they don't ask for.

They don't know which game you play, and the limiting part changes from game to game. They don't know your resolution, even though Intel notes that higher resolutions shift the load toward the graphics card. They don't know your settings, your frame cap, how much RAM you have or what else is running. The same two parts can be CPU-limited at 1080p on low settings and GPU-limited at 4K on ultra, and a single percentage can't describe both.

There's also no agreed definition of what "12% bottleneck" means, so you can't check the number against anything you measure.

Where a calculator is harmless is in flagging a pairing that's obviously lopsided before you buy. Intel's own examples are a Core i5 with an RTX 3090, or a Core i9 with an entry-level graphics card.

## What to do about a CPU limit

First decide whether it's a problem at all. If the game already runs at your monitor's refresh rate, a waiting GPU costs you nothing.

If you do want more frames:

- **Lower the settings that load the CPU.** How-To Geek names physics detail and crowd density. Draw distance and the number of characters or vehicles on screen tend to behave the same way.
- **Cap the frame rate** a little below what the CPU can manage. A CPU running flat out causes uneven frame times, and a cap often feels smoother than a higher average with stutter.
- **Turn the graphics up.** With the GPU sitting idle, higher resolution or better textures are close to free. Your FPS won't rise, but the picture improves at the same frame rate.

If none of that is enough, the fix is a faster CPU. Check exactly what you have first, because a new processor can mean a new motherboard and memory too. Our guide to [what CPU you have](/blog/what-cpu-do-i-have/) shows where to find the model.

## What to do about a GPU limit

This is the easier side. Lowering resolution, turning on an upscaler or dropping a few heavy settings (shadows, ray tracing, volumetric effects) gives you large gains without spending anything. If you've done that and still aren't happy, a graphics card is the upgrade that will show up directly in your frame rate.

Intel's advice on balance is worth keeping in mind when you shop: pick parts that complement each other. A top-end graphics card on a 60 Hz 1080p monitor and an old CPU just moves the wait somewhere else.

## Check what's in the PC before you buy anything

Before you price an upgrade, get the basics written down.

- The [GPU detector](/gpu-detector/) shows the graphics card your browser is using.
- The [PC specs checker](/check-my-pc-specs/) puts everything a browser can read on one sheet. A browser can't see your CPU's model name, and Chromium browsers give only a rounded RAM figure, so confirm those two in Task Manager.
- The [PC performance test](/check-my-pc-performance/) runs a CPU and GPU benchmark in the browser. It won't predict FPS in a particular game, but run it before and after an upgrade and you have a simple record of what changed.

Then run the two tests above in the one game you care about most. Whichever part they point to is the one worth spending on.

## FAQ

### Is my CPU bottlenecking my GPU?
Check GPU usage while you play. If it stays well below 100% in a demanding scene, with no frame cap on, and lowering the resolution doesn't raise your FPS, the CPU is the limit. If the GPU is at 99 to 100%, it isn't.

### Is 100% GPU usage bad?
No. A graphics card at full usage in a game is doing exactly what it should, and it means the rest of your PC is keeping up with it. It only matters if the frame rate is lower than you want, in which case you lower settings or resolution.

### Why is my GPU usage low when my CPU isn't at 100%?
Games rarely use every CPU thread, so one or two threads can be maxed out while the overall figure reads 30 or 40%. Switch Task Manager's CPU graph to Logical processors to see each one. Also check for V-Sync or a frame rate limit, which will hold both CPU and GPU usage down.

### Are bottleneck calculators accurate?
Not in any way you can rely on. They return one percentage for a CPU and GPU pair, but the real limit depends on the game, resolution, settings and frame cap. Testing in your own game takes ten minutes and gives a real answer.

### Does a higher resolution fix a CPU bottleneck?
It moves the limit to the GPU, but it doesn't give you more frames. The CPU still produces the same number of frames per second as before. What you gain is a sharper picture at roughly the frame rate you already had.

## Sources

- [What Is PC Bottlenecking and How Do You Avoid It? (Intel)](https://www.intel.com/content/www/us/en/gaming/resources/what-is-bottlenecking-my-pc.html)
- [What Is a CPU or GPU Bottleneck in PC Gaming? (How-To Geek)](https://www.howtogeek.com/757556/what-is-a-cpu-or-gpu-bottleneck-in-pc-gaming-and-how-to-fix-it/)
- [Troubleshoot processes by using Task Manager (Microsoft Learn)](https://learn.microsoft.com/en-us/troubleshoot/windows-server/support-tools/support-tools-task-manager)
- [Xbox Game Bar Update: Introducing the Resources Widget (Xbox Wire)](https://news.xbox.com/en-us/2020/10/29/xbox-game-bar-update-introducing-resources-widget/)
