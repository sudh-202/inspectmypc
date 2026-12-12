---
title: "Integrated or Dedicated GPU? How to Tell What Your Laptop Uses"
description: "How to tell if your laptop has dedicated graphics: check Task Manager for GPU 0 and GPU 1, see why a browser shows Intel UHD, and make a game use the right GPU."
publishDate: "2026-12-13"
publishAt: "2026-12-13T13:30:00.000Z"
order: 14
category: "How-to"
tools: ["/gpu-detector/", "/webgpu-check/", "/check-my-pc-specs/"]
keywords: ["how to tell if laptop has dedicated graphics", "integrated vs dedicated graphics", "is my laptop using integrated graphics", "force game to use dedicated gpu", "two gpus in task manager"]
related: ["how-to-check-gpu-windows-11", "is-integrated-graphics-good-for-gaming", "laptop-gpu-vs-desktop-gpu"]
---
Press **Ctrl + Shift + Esc**, open the **Performance** tab and look down the left side. If you see both **GPU 0** and **GPU 1**, your laptop has two graphics processors. One with a name like Intel UHD Graphics or Intel Iris Xe is the integrated one built into the processor. One with a name like GeForce RTX, Radeon RX or Intel Arc is the dedicated card.

Having two doesn't mean you're using the good one. Laptops switch between them on the fly, and a lot of everyday software, browsers included, runs on the weaker chip to save battery. That's why a website can tell you "Intel UHD" on a laptop that's sold as a gaming machine.

## Check what's inside: Task Manager and Device Manager

Task Manager is the quickest check.

1. Press **Ctrl + Shift + Esc**.
2. Click the **Performance** tab. If you only see a small window, click **More details** first.
3. In the left pane, select **GPU 0**, then **GPU 1** if it exists.
4. Read the model name in the top-right corner of each graph.

Microsoft's [explanation of GPUs in Task Manager](https://devblogs.microsoft.com/directx/gpus-in-the-task-manager/) says the numbers are assigned by physical location on the PCI bus. So GPU 0 isn't "the main one" and GPU 1 isn't "the extra one". The order tells you nothing about speed. The same post says this page needs a graphics driver that supports WDDM 2.0 or newer, so a missing GPU section can point to an old driver.

Pureinfotech's guide for Windows 11 lists the naming pattern to look for. Intel UHD Graphics, Intel Iris Xe, and AMD Radeon Graphics without "RX" are typically integrated. GeForce RTX, Radeon RX and Intel Arc are typically dedicated.

**Device Manager** gives the same answer without the graphs. Open Start, search for **Device Manager**, and expand **Display adapters**. Two entries means two GPUs. One entry means the laptop has integrated graphics only, which is common on thin-and-light models and cheaper machines.

## Integrated vs dedicated at a glance

Intel's [graphics support page](https://www.intel.com/content/www/us/en/support/articles/000057824/graphics.htm) defines the two types, and the differences explain most of what you'll notice in daily use.

| | Integrated | Dedicated |
|---|---|---|
| Where it lives | Inside the processor | Separate chip on the board |
| Memory | Shares system RAM | Has its own video memory |
| Power and heat | Lower, runs cooler | Higher, produces more heat |
| Speed | Enough for everyday work | Built for games, 3D and video work |
| Common names | Intel UHD, Iris Xe, Radeon Graphics | GeForce RTX, Radeon RX, Intel Arc |

Intel says integrated graphics are most often found in laptops, while dedicated cards are most common in desktop PCs. A laptop with both is trying to get you the cooler, longer-lasting chip most of the time and the faster one when you need it.

One thing that confuses people in Task Manager: the integrated GPU still shows **Dedicated GPU memory**. Microsoft explains that on integrated chips this is simply system memory set aside for graphics, and some integrated GPUs have none. **Shared GPU memory** is ordinary system RAM either side can borrow. A low dedicated number next to an Intel name doesn't mean something is wrong.

## Why a website shows Intel when you own an NVIDIA laptop

Open the [GPU detector](/gpu-detector/) on a gaming laptop and it may report an Intel chip. It's reading the graphics the browser is using, and not the full list of hardware in the machine.

When a web page asks for a graphics context, the browser can pass a hint about what it prefers. MDN's [documentation for WebGL contexts](https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/getContext) lists the `powerPreference` values as `default`, `high-performance` and `low-power`. It calls them hints, and with `default` the browser decides. On Windows, the per-app Graphics setting covered below feeds into that choice too.

So the result usually reflects how Windows has decided to run your browser. For a normal browser window the answer is often the integrated chip, because it saves power. Nothing is broken, and the dedicated card is still in there.

The [WebGPU check](/webgpu-check/) works the same way. It shows the vendor and architecture of the adapter the browser hands back, kept deliberately coarse to limit fingerprinting. Treat both tools as "what is my browser using" checks.

If you want everything the machine contains, the [spec checker](/check-my-pc-specs/) pulls the browser-visible parts onto one page, but Task Manager is still the source for the full list. Our Windows guide to [checking your GPU](/blog/how-to-check-gpu-windows-11/) covers more routes, including dxdiag.

## See which GPU a game is actually using

Having a dedicated card is one thing, and having your game run on it is another. To check:

1. Start the game and let it reach a menu or gameplay.
2. Press **Alt + Tab** out, or use a second monitor, and open Task Manager.
3. Go to **Performance** and click each GPU in turn.
4. Watch the **3D** graph. The GPU doing the work shows steady activity while the other stays near zero.

Task Manager can also show which GPU a single process uses. Microsoft's post says each process on the **Processes** tab gets a second column identifying the GPU and engine behind its utilization number, so you can find the game and read it straight off.

If the busy graph belongs to the Intel chip while a heavy game runs, Windows has put the game on the wrong GPU, and that's fixable.

## Make a program use the dedicated GPU

On Windows 11 the setting lives in **Settings**. Microsoft's [support page](https://support.microsoft.com/en-us/topic/3f006843-2c7e-4ed0-9a5e-f9389e535952) gives the path, which needs a PC with more than one GPU.

1. Open **Settings** > **System** > **Display** > **Graphics**.
2. Find the app under **Custom options for apps**. If it isn't listed, use **Add desktop app** and browse to its `.exe`.
3. Select the app, click **Options**, and choose a graphics preference.
4. Click **Save**, then close and restart the app.

Microsoft lists the choices as **Let Windows decide**, **Power saving** and **High performance**. Pick **High performance** for a game. Power saving asks for the lowest-power GPU, which on most laptops is the integrated one.

The same page works for your browser, if you're running something heavy in a tab. Add it, set it to High performance, and relaunch. Then reload the GPU detector to see whether the name changed. It's not guaranteed, because the preference is a request and not an order.

You may also see a preferred-processor setting in NVIDIA Control Panel. NVIDIA's [own help page](https://www.nvidia.com/content/Control-Panel-Help/vLatest/en-us/mergedProjects/nv3d/Setting_the_preferred_graphics_processor.htm) says that since Windows 10 version 20H1, Windows assigns the GPU for apps and this overrides what's set in the control panel. For per-app changes on a current system, use the Windows Graphics page.

On a Mac, it's simpler. Apple says the graphics cards currently in use are listed next to **Graphics** in About This Mac, and on Intel MacBook Pros the **Energy** tab in Activity Monitor shows which apps are on the higher-performance GPU. Apple silicon Macs don't have the two-GPU question, since graphics are part of the chip.

## When there's only one GPU

If Task Manager shows one entry and it's an Intel or AMD integrated name, that's your graphics. Nothing in Settings will conjure a second one. Modern integrated chips handle video, office work and light gaming, and our post on [whether integrated graphics is good enough for gaming](/blog/is-integrated-graphics-good-for-gaming/) goes through what to expect.

If you thought you'd paid for a dedicated card, check the model's spec sheet using the System Model from msinfo32 before assuming something is broken. Some laptops in a range ship with integrated graphics only, and the name can be nearly identical to the one with a card.

## FAQ

### How do I tell if my laptop has dedicated graphics?
Open Task Manager with Ctrl + Shift + Esc and go to the Performance tab. Two GPU entries, one named GeForce, Radeon RX or Arc, means you have a dedicated card. You can also expand Display adapters in Device Manager and count the entries.

### Why does my browser show Intel graphics instead of NVIDIA?
Laptops with two GPUs often run the browser on the integrated chip to save battery, and a web page can only see the one the browser is using. Setting the browser to High performance under Settings > System > Display > Graphics can change that, though it's not guaranteed.

### How do I force a game to use the dedicated GPU?
In Windows 11, go to Settings > System > Display > Graphics, add or select the game, click Options, choose High performance and save. Restart the game afterward, then check Task Manager to confirm the right GPU is busy.

### Why are there two GPUs in Task Manager?
Your laptop has an integrated GPU inside the processor and a dedicated one on the board. Windows switches between them depending on the app. The numbers GPU 0 and GPU 1 come from their physical location and don't rank their speed.

### Does a dedicated GPU drain my laptop battery faster?
It can. Intel notes that dedicated graphics use more power and generate considerably more heat than integrated graphics. That's the reason laptops keep the integrated chip for light work and only wake the dedicated one for demanding apps.

## Sources

- [Microsoft DirectX blog: GPUs in the Task Manager](https://devblogs.microsoft.com/directx/gpus-in-the-task-manager/)
- [Microsoft Support: Optimizations for windowed games in Windows 11 (graphics preference per app)](https://support.microsoft.com/en-us/topic/3f006843-2c7e-4ed0-9a5e-f9389e535952)
- [Microsoft DirectX blog: Navigating the redesigned Graphics settings page](https://devblogs.microsoft.com/directx/navigating-the-redesigned-graphics-settings-page)
- [Intel: Integrated vs discrete graphics](https://www.intel.com/content/www/us/en/support/articles/000057824/graphics.htm)
- [Pureinfotech: Determine integrated or discrete GPU in Windows 11](https://pureinfotech.com/determine-integrated-discrete-gpu-windows-11/)
- [MDN: HTMLCanvasElement.getContext (powerPreference)](https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/getContext)
- [NVIDIA Control Panel Help: Setting the preferred graphics processor](https://www.nvidia.com/content/Control-Panel-Help/vLatest/en-us/mergedProjects/nv3d/Setting_the_preferred_graphics_processor.htm)
- [Apple Support: Find out which graphics processor is in use on your MacBook Pro](https://support.apple.com/en-us/HT202053)
