---
title: "How Much VRAM Do I Have? How to Check Your GPU's Video Memory"
description: "Check how much VRAM your graphics card has on Windows, Mac, or Linux, understand dedicated vs shared GPU memory, and see why browsers can't report it."
date: "2026-12-05"
tools: ["/gpu-detector/", "/gpu/", "/can-my-gpu-run/"]
---
On Windows 11, open Task Manager (**Ctrl + Shift + Esc**), go to **Performance**, and click your **GPU**. The **Dedicated GPU memory** figure is your VRAM. On an Apple silicon Mac, there's no separate VRAM, because the GPU shares the Mac's unified memory. On Linux with an NVIDIA card, run `nvidia-smi`.

The one number that trips people up is **shared GPU memory**, which isn't VRAM at all. This guide explains the difference, shows several ways to check on each system, and covers why no website can read your video memory directly.

## Dedicated vs shared GPU memory

Before checking, it helps to know what you're looking for.

- **Dedicated GPU memory (VRAM)** is fast memory built onto a graphics card, or reserved specifically for the GPU. This is the number that matters for games and graphics work.
- **Shared GPU memory** is regular system RAM that Windows lets the GPU borrow when it needs more. It's much slower for the GPU to use than real VRAM. On Windows, this is usually set to about half of your installed RAM.

If a tool adds the two together, you'll see a much bigger number than your card actually has. A card with 8 GB of VRAM in a PC with 32 GB of RAM can easily show more than 20 GB of "total graphics memory".

## How to check VRAM on Windows 11

### Task Manager

1. Press **Ctrl + Shift + Esc** to open Task Manager.
2. Go to the **Performance** tab.
3. Click **GPU 0** (and **GPU 1** if you have one). Laptops with both integrated and dedicated graphics show two GPUs.
4. Check the figures below the graphs:
   - **Dedicated GPU memory**: your VRAM, shown as used / total
   - **Shared GPU memory**: system RAM the GPU can borrow
   - **GPU memory**: the two combined

The GPU name is in the top-right corner. If an integrated GPU shows very little or no dedicated memory, that's expected. It uses shared memory instead.

### DirectX Diagnostic Tool (dxdiag)

1. Press **Windows + R**, type `dxdiag`, and press Enter.
2. Open the **Display** tab. On laptops with two GPUs, check the **Render** tab too, which usually shows the dedicated GPU.
3. In the **Device** section, look at:
   - **Display Memory (VRAM)**: dedicated plus shared memory combined, despite the label
   - **Dedicated Memory**: your actual VRAM
   - **Shared Memory**: borrowed system RAM

That **Display Memory (VRAM)** label is the main source of confusion. Go by **Dedicated Memory**.

### Display adapter properties

1. Open **Settings > System > Display**.
2. Click **Advanced display**.
3. Click **Display adapter properties for Display 1** (or whichever display is connected to the GPU you want to check).
4. On the **Adapter** tab, read **Dedicated Video Memory**.

The same window also lists **Total Available Graphics Memory** and **Shared System Memory**. Again, dedicated video memory is the figure you want.

Your GPU maker's app (such as the NVIDIA App or AMD Software: Adrenalin Edition) also shows VRAM, usually in a system info section. For a full walkthrough of identifying the card itself, see our guide on [how to check your GPU in Windows 11](/blog/how-to-check-gpu-windows-11/).

## How to check VRAM on a Mac

### Apple silicon (M1 and later)

Apple silicon Macs use **unified memory**. The CPU, GPU, and other parts of the chip all share one pool of memory, so there's no separate VRAM figure to look up. To see how much memory you have in total, click the **Apple menu > About This Mac** and read the **Memory** line.

The GPU can use a large portion of that pool, but not all of it, because macOS keeps some for the system and apps. That's why a Mac with more unified memory can handle bigger graphics or machine learning workloads.

### Intel Macs

1. Hold **Option**, click the **Apple menu**, and choose **System Information**.
2. In the sidebar, select **Graphics/Displays**.
3. Each GPU is listed with a **VRAM** line. A dedicated GPU shows something like **VRAM (Total)**, while integrated Intel graphics shows **VRAM (Dynamic, Max)**, meaning it borrows from system memory.

## How to check VRAM on Linux

### NVIDIA GPUs

With the NVIDIA proprietary driver installed, run:

```
nvidia-smi
```

The **Memory-Usage** column shows used and total VRAM, like `1024MiB / 8192MiB`. For just the name and total:

```
nvidia-smi --query-gpu=name,memory.total --format=csv
```

### AMD and Intel GPUs (and NVIDIA too)

Install your distribution's `mesa-utils` package (the name varies by distro) and run:

```
glxinfo -B
```

Look for **Video memory** or **Dedicated video memory** in the output. On integrated GPUs, the figure reflects what the driver reports as available, which may come from system RAM.

For AMD cards using the `amdgpu` driver, you can also read the total VRAM in bytes directly:

```
cat /sys/class/drm/card0/device/mem_info_vram_total
```

If you have more than one GPU, the card number may be `card1` instead.

## Why browsers can't report VRAM

You might expect a site like ours to just show your VRAM. It can't, and neither can any other website.

Browsers expose graphics through **WebGL** and **WebGPU**. Those APIs can usually reveal the GPU's name or vendor (sometimes masked for privacy) and what features it supports, but they don't provide the amount of video memory. Memory size is one more detail that could be used to fingerprint and track people, so browsers keep it private.

What you can do from the browser:

1. Use the [GPU detector](/gpu-detector/) to see which graphics card your browser reports.
2. Look that card up in the [GPU spec database](/gpu/) to find its official VRAM.

One caveat: the same GPU name can come with different amounts of memory, especially laptop GPUs and some desktop cards sold in more than one memory configuration. For the exact amount in your machine, use one of the OS methods above.

## How much VRAM do you actually need?

There's no single right answer, but the general relationships are well understood.

### What uses more VRAM

- **Higher resolutions.** Running at 1440p or 4K needs more memory than 1080p, because every frame and the buffers behind it are larger.
- **Texture quality.** High and ultra texture settings are usually the biggest VRAM consumers in games.
- **Ray tracing and upscaling or frame generation features.** These add their own data to memory.
- **Mods and high-resolution texture packs.**
- **Non-gaming work.** 3D rendering, video editing with high-resolution footage, and running local AI models can all use a lot of VRAM.

### What happens when you run out

When a game needs more VRAM than you have, the GPU has to swap data in and out of slower system memory. You'll typically see stuttering, textures that load late or look blurry, or the game automatically lowering texture quality. Average frame rates might look fine while the game still feels choppy.

Lowering texture quality is usually the most effective fix, since it often frees more memory than any other setting. Lowering resolution helps too.

To see whether your card meets a particular game's requirements, including VRAM, try [Can My GPU Run It](/can-my-gpu-run/).

## Integrated GPUs and shared memory

Integrated graphics (built into Intel, AMD, or Apple processors) don't have their own VRAM. They use system RAM instead. That has a few practical effects:

- **More RAM gives the GPU more room**, and memory used by graphics isn't available for apps.
- **RAM speed and configuration matter.** Integrated GPUs are often limited by memory bandwidth, so running two matched RAM sticks (dual channel) generally helps graphics performance compared to a single stick.
- **Some PCs let you set a reserved amount** of RAM for the integrated GPU in BIOS/UEFI settings, sometimes called UMA frame buffer size. Windows may then show that reserved amount as dedicated memory.

If you're on integrated graphics and want to know how much RAM you have to work with, the [RAM checker](/ram-checker/) and our guide to [finding out what RAM you have](/blog/what-ram-do-i-have/) cover that.

## FAQ

### How do I check how much VRAM I have on Windows 11?

Open Task Manager with Ctrl + Shift + Esc, go to the Performance tab, and click your GPU. The Dedicated GPU memory figure is your VRAM. You can also run `dxdiag` and read the Dedicated Memory line on the Display tab.

### Is shared GPU memory the same as VRAM?

No. Shared GPU memory is regular system RAM that Windows lets the graphics card borrow when it needs more. It's much slower for the GPU than dedicated VRAM, so only the dedicated figure reflects your card's real video memory.

### How much VRAM does a Mac have?

Apple silicon Macs don't have separate VRAM. The GPU shares the Mac's unified memory with the CPU, so the total memory shown in About This Mac is the pool the GPU draws from. Intel Macs list VRAM under System Information > Graphics/Displays.

### Can a website tell me how much VRAM I have?

No. Browser graphics APIs like WebGL and WebGPU can reveal your GPU's name but not its memory size. You can identify your GPU in the browser and look up its specs, but for the exact VRAM in your system, use Task Manager, dxdiag, System Information, or `nvidia-smi`.
