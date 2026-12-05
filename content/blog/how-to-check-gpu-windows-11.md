---
title: "How to Check What GPU You Have on Windows 11 (5 Ways)"
description: "How to check your GPU on Windows 11 or 10 with Task Manager, Device Manager, dxdiag and Settings, and why browsers sometimes show the wrong card."
date: "2026-12-05"
tools: ["/gpu-detector/", "/check-my-pc-specs/", "/gpu/"]
---
The fastest way to see what graphics card you have on Windows 11: press **Ctrl + Shift + Esc** to open Task Manager, click **Performance**, and select **GPU 0** in the left column. The model name appears in the top-right corner. If your PC has two GPUs, you'll also see **GPU 1**.

That covers most people. Below are four more ways to check, what each one tells you that the others don't, and why a website can sometimes report a different GPU than the one you paid for. Every method here also works on Windows 10 unless noted.

## 1. Task Manager (quickest, shows usage too)

1. Press **Ctrl + Shift + Esc**, or right-click the Start button and choose **Task Manager**.
2. Click **Performance** (the heart-rate icon in the left sidebar on Windows 11).
3. Click **GPU 0**, then **GPU 1** if it exists.

The top-right shows the full model name, for example "NVIDIA GeForce RTX 4060 Laptop GPU" or "Intel(R) UHD Graphics". Underneath the graphs you'll find the driver version, driver date, DirectX version, and **Dedicated GPU memory**, which is your VRAM. If you're specifically after VRAM, the guide on [how much VRAM you have](/blog/how-much-vram-do-i-have/) goes deeper.

Task Manager is also the best place to confirm *which* GPU a game is using. Start the game, switch back to Task Manager and watch which GPU's graph climbs.

## 2. Device Manager

1. Right-click the Start button and choose **Device Manager** (or press **Win + X**, then pick it from the menu).
2. Expand **Display adapters**.

Every graphics adapter Windows knows about is listed here. A gaming laptop typically shows two entries: an Intel or AMD integrated GPU and an NVIDIA or AMD dedicated one.

Device Manager is useful when something is wrong. If you see **Microsoft Basic Display Adapter** instead of a real model name, Windows doesn't have a proper driver installed. Download the driver from NVIDIA, AMD, Intel or your laptop maker, and the real name will appear after a restart.

## 3. DirectX Diagnostic Tool (dxdiag)

1. Press **Win + R**, type `dxdiag`, and press **Enter**.
2. Wait for the green progress bar at the bottom to finish.
3. Open the **Display** tab. If you have more than one display or GPU, there may be **Display 2** or **Render** tabs as well.

The Display tab shows the chip type, manufacturer, display memory, driver details and supported DirectX feature levels. On laptops with hybrid graphics, the **Render** tab often holds the dedicated GPU, because the integrated chip drives the screen while the dedicated one only renders.

Click **Save All Information** to export everything to a text file. That's handy if someone on a support forum asks for your specs.

## 4. Settings > Display > Advanced display

1. Open **Settings** (**Win + I**).
2. Go to **System** > **Display** > **Advanced display**.
3. Under **Display information**, look for the line that says the display is connected to a GPU.

This tells you which GPU your monitor is physically plugged into. That matters on desktops: if you have a graphics card but your monitor cable is in the motherboard's video port, you're running on integrated graphics. Move the cable to the ports on the graphics card itself.

On Windows 10 the path is **Settings** > **System** > **Display** > **Advanced display settings**.

## 5. NVIDIA, AMD or Intel software

If your drivers came with the vendor's control software, it will list the GPU too:

- **NVIDIA:** open **NVIDIA Control Panel** and click **System Information** in the bottom-left corner, or open the **NVIDIA App** and check its system section.
- **AMD:** open **AMD Software: Adrenalin Edition**, click the gear icon, and select the **System** tab.
- **Intel:** Intel's graphics software shows adapter details in its system or support section.

These are the best places to see driver versions and vendor-specific details like clock speeds, but they only show that vendor's hardware.

## Bonus: PowerShell one-liner

If you prefer a command, open PowerShell and run:

```powershell
Get-CimInstance Win32_VideoController | Select-Object Name, DriverVersion, VideoProcessor
```

It lists every adapter. Ignore the `AdapterRAM` property if you see it elsewhere: it's a 32-bit value and caps at about 4 GB, so it under-reports cards with more memory.

## The browser method (no install, works on any OS)

You can also open our [GPU detector](/gpu-detector/) and get a result in a second. It works on Windows, macOS, Linux, ChromeOS and phones, and nothing is uploaded: the page reads what your browser exposes through WebGL and WebGPU and shows it to you locally.

The catch is that the browser only knows what the graphics driver and the browser itself are willing to tell it. That leads to a few results that look odd at first.

### Why the browser shows "ANGLE (...)"

Chrome and Edge on Windows don't talk to your GPU through OpenGL directly. They use a translation layer called ANGLE that converts WebGL calls into Direct3D 11. So the renderer string looks like this:

```
ANGLE (NVIDIA, NVIDIA GeForce RTX 3060 (0x00002504) Direct3D11 vs_5_0 ps_5_0, D3D11)
```

The real model is the part in the middle. The rest describes the translation layer: the vendor, a hardware ID in brackets, and the Direct3D shader model. "ANGLE" itself is not a graphics card, and seeing it doesn't mean anything is wrong.

### Why the browser shows a generic name

Some browsers deliberately blur the GPU name to reduce fingerprinting. Safari on Macs typically reports just "Apple GPU". Firefox may report a simplified or generalized model name. Chrome generally shows the full name, though that could change. If you want the exact model, use one of the Windows methods above.

### Why the browser shows integrated graphics on a gaming laptop

This is the most common question. Laptops with hybrid graphics (often called NVIDIA Optimus or AMD switchable graphics) run everyday apps on the power-saving integrated GPU and wake the dedicated GPU only for demanding programs. Your browser counts as an everyday app, so a web-based check sees the Intel or AMD integrated chip. Your RTX card is still there.

To make your browser use the dedicated GPU:

1. Open **Settings** > **System** > **Display** > **Graphics**.
2. Find your browser in the list (or add it with **Browse**).
3. Click it, choose **Options**, select **High performance**, and click **Save**.
4. Fully close and reopen the browser.

On Windows 10 the same setting lives under **Settings** > **System** > **Display** > **Graphics settings**.

### Why it says "SwiftShader" or "Basic Render Driver"

If you see **Google SwiftShader**, **Microsoft Basic Render Driver**, or a similar software renderer, the browser isn't using your GPU at all. Usually hardware acceleration is switched off. In Chrome, go to **Settings** > **System** and turn on **Use graphics acceleration when available**, then relaunch. Edge has the same toggle under **Settings** > **System and performance**. If it's already on, update your graphics driver, because browsers block acceleration on some older or buggy drivers.

## What to do with the answer

Once you know the model, you can look up its full specs in our [GPU database](/gpu/), check whether it meets a game's requirements with [Can My GPU Run It](/can-my-gpu-run/), or grab a full rundown of the rest of your system with the [PC spec checker](/check-my-pc-specs/).

## FAQ

### How do I check what graphics card I have on Windows 11?

Press Ctrl + Shift + Esc to open Task Manager, go to the Performance tab and click GPU 0. The model name is shown in the top-right corner. If your PC has a second GPU, it appears as GPU 1.

### Why does my laptop show Intel graphics instead of my NVIDIA card?

Most gaming laptops have both an integrated and a dedicated GPU, and Windows uses the integrated one for light tasks to save power. Both are listed in Task Manager and Device Manager. To force an app onto the dedicated GPU, go to Settings > System > Display > Graphics, select the app, and set it to High performance.

### What does "Microsoft Basic Display Adapter" mean?

It means Windows is using a generic fallback driver because the proper graphics driver isn't installed. Install the latest driver from NVIDIA, AMD, Intel or your PC manufacturer, restart, and the real GPU name will appear in Device Manager.

### Can a website see exactly which GPU I have?

Often, but not always. Websites can read a GPU name through WebGL or WebGPU, but some browsers simplify or hide it for privacy, and on hybrid-graphics laptops the browser usually runs on the integrated GPU. Task Manager or dxdiag will always give you the exact model.
