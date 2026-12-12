---
title: "Does My Browser Support WebGPU? How to Check and Enable It"
description: "Does my browser support WebGPU? Check in one click, see which Chrome, Edge, Firefox and Safari versions ship it, and fix the 'supported but no adapter' error."
publishDate: "2026-12-25"
publishAt: "2026-12-25T13:30:00.000Z"
order: 50
category: "How-to"
tools: ["/webgpu-check/", "/browser-checker/", "/gpu-detector/", "/gpu-benchmark/"]
keywords: ["does my browser support webgpu", "webgpu not supported", "enable webgpu chrome", "webgpu firefox safari", "webgpu vs webgl"]
related: ["how-to-check-gpu-windows-11", "check-directx-version-dxdiag", "integrated-vs-dedicated-graphics-laptop"]
---
Open the [WebGPU check](/webgpu-check/) and it tells you in a second. It reports one of three results: **Available**, **Present but blocked**, or **Not supported**. If you see Available, the browser handed the page a GPU and WebGPU apps should run.

Support is still moving, so anything in this guide is a snapshot. The version numbers below are as of December 2026, taken from Chrome's and Mozilla's own documentation, and they'll be out of date at some point. Check the pages linked in the sources for the current picture.

## Check it with one click

The [WebGPU check](/webgpu-check/) tests your browser directly. Besides the status, it shows the adapter's vendor and architecture, optional features and limits.

Vendor and architecture are deliberately coarse, for example "nvidia" and "ampere". Browsers limit the detail to make you harder to fingerprint. For the exact graphics card name, use the [GPU detector](/gpu-detector/). To see your exact browser version, use the [browser checker](/browser-checker/).

## Check it yourself in the console

MDN's page on the [WebGPU API](https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API) shows the standard test. First, WebGPU only works on secure pages, meaning HTTPS. Then the browser exposes `navigator.gpu`, and you ask it for an adapter, which is the browser's handle on a physical GPU.

Open a normal HTTPS page, press **F12** to open DevTools, click the **Console** tab and paste this:

```js
navigator.gpu ? await navigator.gpu.requestAdapter() : "No navigator.gpu: this browser has no WebGPU"
```

Read the result like this. A `GPUAdapter` object means WebGPU is working. The message means `navigator.gpu` is missing, so the browser or its version doesn't have the feature, or it's switched off. `null` means the browser has WebGPU and declined to give you a GPU, which is the case covered below.

## Which browsers support WebGPU

This table pulls together the [Chrome documentation](https://developer.chrome.com/docs/web-platform/webgpu/overview), the [web.dev announcement](https://web.dev/blog/webgpu-supported-major-browsers?hl=en) and the WebGPU working group's [implementation status page](https://github.com/gpuweb/gpuweb/wiki/Implementation-Status), which was last edited on October 2, 2026.

| Browser and platform | Status | Starting version |
|---|---|---|
| Chrome and Edge on Windows, macOS, ChromeOS | Shipped | 113 |
| Chrome on Android | Android 12 and later, Qualcomm and ARM GPUs | 121 |
| Chrome on Linux | Intel Gen12 and newer GPUs | 144 |
| Chrome on Linux | NVIDIA on Wayland, driver 535.183.01 or newer | 147 |
| Firefox on Windows | Shipped | 141 |
| Firefox on macOS | Apple silicon, macOS 26 and later | 145 |
| Safari on macOS, iOS, iPadOS, visionOS | Shipped, enabled by default | 26 |

Some platforms are still partial. On the implementation status page:

- Chrome on Linux with other hardware is behind a flag.
- Chrome on Windows on ARM64 is behind a flag.
- Firefox on Apple silicon Macs covers all macOS versions from version 147, but Intel Macs are Nightly only.
- Firefox on Linux is Nightly only, and Mozilla expects to ship there in 2026.
- Firefox on Android is behind a flag and off by default.

Edge is built on the same engine as Chrome, and web.dev lists it alongside Chrome from version 113.

One source disagrees. The caniuse page for WebGPU, which I opened on December 6, doesn't mark Firefox as fully supported and shows Safari on Mac as partial, while Mozilla's documentation and web.dev say Firefox 141 shipped on Windows and Safari 26 supports it. I haven't worked out why. The browser makers' own pages are the more direct source, but the safest test is always the one in your own browser.

The pages also differ on timing. Chrome's overview page, updated in August 2025, said Linux support was coming soon, and the later pages show it rolling out in stages.

## It says supported, but no adapter

This is the most common frustration. MDN says `requestAdapter()` resolves to `null` if an appropriate adapter isn't available, and that the browser decides whether to return one. MDN doesn't list the exact reasons, so here's what Chrome's own troubleshooting page says to check:

1. Go to **chrome://settings/system** and make sure **Use graphics acceleration when available** is on. Chrome's page says WebGPU is disabled when it's off. Restart the browser after changing it.
2. Open **chrome://gpu** and find the WebGPU line. **WebGPU: Hardware accelerated** is what you want. **Software only, hardware acceleration unavailable** means Chrome found no usable GPU path, and the page suggests updating your GPU drivers.
3. If the line says **WebGPU has been disabled via blocklist or the command line**, your GPU or driver is on a blocklist.
4. Update your graphics driver from NVIDIA, AMD or Intel, then restart the browser. Flags come after that, as a last resort.

Laptops add a wrinkle. MDN says the system can return a lower-power adapter instead of a high-performance one. Chrome's page says that on Windows the browser usually uses the adapter allocated for its other workloads, which is often the integrated GPU, and offers the `chrome://flags/#force-high-performance-gpu` flag to force the faster one. Our [integrated vs dedicated graphics](/blog/integrated-vs-dedicated-graphics-laptop/) guide explains why laptops have two.

A fallback adapter is possible too. MDN says a fallback adapter is a software implementation, and you can check `adapter.isFallbackAdapter` before using it. That runs on the CPU and is much slower than a real GPU.

## Turning WebGPU on with flags

Only reach for flags if the steps above don't help, and read the warning first. Chrome's page describes these as options for platforms WebGPU doesn't fully support yet:

- `chrome://flags/#enable-unsafe-webgpu` enables WebGPU where it isn't supported, and can lift the adapter blocklist.
- `chrome://flags/#ignore-gpu-blocklist` overrides the built-in software rendering list.
- For experimental support on Linux, Chrome's page says to enable `chrome://flags/#enable-vulkan` as well.
- In Firefox Beta or Nightly on Android, the implementation status page says to set `gfx.webgpu.ignore-blocklist` in `about:config`.

Restart the browser after changing any of them. The word "unsafe" is in the flag name for a reason. A blocklist exists because a GPU and driver combination caused trouble, so you may see crashes or rendering glitches. If something goes wrong, turn the flag back off.

## WebGPU vs WebGL

WebGL is the older graphics API in browsers, and WebGPU is meant to replace it. The caniuse page calls it the successor, and Chrome's team said when it shipped that WebGPU gives access to more advanced GPU features and first-class support for general computation on the GPU, not just drawing.

Chrome's launch post also claimed reduced JavaScript workload for the same graphics and more than threefold gains in machine learning inference. Those were Google's own figures from the Chrome 113 launch, so treat them as claims from the people who built it.

In practice, WebGPU matters for newer 3D web apps and for running AI models in the browser. Most sites you use every day still work through WebGL, and that doesn't change if your browser lacks WebGPU.

You can see both in action. The [GPU benchmark](/gpu-benchmark/) renders three scenes in WebGPU where your browser supports it and falls back to WebGL 2 where it doesn't. On Auto it picks for you. Compare runs that used the same API, since the scores aren't identical.

## What to do next

If the check says Not supported, update your browser first, because support keeps arriving in new versions. If it says Present but blocked, work through the **chrome://gpu** steps and your driver. If you're on Linux, expect gaps and keep a second browser around. Once it reads Available, run the [GPU benchmark](/gpu-benchmark/) to see it work.

## FAQ

### Does my browser support WebGPU?
Open the WebGPU check page and read the status. Chrome and Edge 113 and later support it on Windows, macOS and ChromeOS, and Safari 26 supports it on Apple's current systems. Firefox 141 supports it on Windows, and other platforms are still rolling out.

### Why does it say WebGPU is not supported?
The most common reasons are an old browser version, a platform that isn't covered yet, such as Chrome on most Linux hardware or Firefox on Linux, or hardware acceleration being turned off. Update the browser, confirm acceleration is on, and check chrome://gpu in Chrome.

### How do I enable WebGPU in Chrome?
On a supported system you don't need to. If it's blocked, turn on graphics acceleration at chrome://settings/system and update your graphics driver. Chrome's documentation says the enable-unsafe-webgpu flag can lift the blocklist, but it can also cause instability.

### Does Firefox support WebGPU?
On Windows, yes, from Firefox 141. On Apple silicon Macs it shipped in Firefox 145 for macOS 26 and later, with all macOS versions covered from 147. Linux and Android are not yet in the regular release as of the implementation status page.

### Is WebGPU better than WebGL?
It offers more advanced GPU features and general-purpose computing, and it's meant to supersede WebGL. For ordinary browsing you won't notice the difference. Most existing web graphics still run on WebGL.

## Sources

- [Chrome for Developers: WebGPU overview](https://developer.chrome.com/docs/web-platform/webgpu/overview)
- [web.dev: WebGPU is now supported in major browsers](https://web.dev/blog/webgpu-supported-major-browsers?hl=en)
- [WebGPU working group: Implementation Status](https://github.com/gpuweb/gpuweb/wiki/Implementation-Status)
- [Chrome for Developers: WebGPU troubleshooting tips](https://developer.chrome.com/docs/web-platform/webgpu/troubleshooting-tips)
- [Chrome for Developers: What's new in WebGPU (Chrome 147-148)](https://developer.chrome.com/blog/new-in-webgpu-147-148)
- [Chrome for Developers: Chrome ships WebGPU](https://developer.chrome.com/blog/webgpu-release)
- [MDN: WebGPU API](https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API)
- [MDN: GPU.requestAdapter()](https://developer.mozilla.org/en-US/docs/Web/API/GPU/requestAdapter)
- [Can I use: WebGPU](https://caniuse.com/webgpu)
