---
title: "Minecraft Java vs Bedrock: Which Runs on a Weak PC?"
description: "Bedrock is the safer pick for a weak PC: 4 GB of RAM and Intel HD 4000 are enough. Java now asks for a Vulkan 1.3 chip and 8 to 12 GB. Compare both lists."
publishDate: "2027-01-11"
publishAt: "2027-01-11T13:30:00.000Z"
order: 97
category: "Gaming"
tools: ["/gpu-detector/", "/ram-checker/", "/check-my-pc-specs/"]
keywords: ["minecraft java system requirements", "minecraft bedrock system requirements", "minecraft java vs bedrock performance", "minecraft low end pc", "minecraft vulkan 1.3"]
related: ["is-integrated-graphics-good-for-gaming", "how-to-increase-fps-low-end-pc", "what-ram-do-i-have"]
---
On a weak Windows PC, pick Bedrock. Its official minimum is 4 GB of RAM and Intel HD Graphics 4000, while Java Edition now asks for 8 GB, or 12 GB with integrated graphics, and a graphics chip that supports Vulkan 1.3.

That gap is new. Mojang raised the Java requirements in July 2026, so older guides that call the two "about the same" are out of date.

## The two official lists

These come from Mojang's [Java requirements article](https://www.minecraft.net/en-us/article/minecraft-java-edition-system-requirements) and its [PC store page](https://www.minecraft.net/en-us/store/minecraft-java-bedrock-edition-pc).

### Minimum

| | Java Edition | Bedrock Edition |
|---|---|---|
| Processor | Core i3-10100, Ryzen 3 3100, Snapdragon X or Apple M1, 4 cores | Celeron J4105 or AMD FX-4100 |
| Memory | 8 GB with a graphics card, 12 GB with integrated graphics | 4 GB |
| Graphics | Vulkan 1.3 with 2 GB of video memory, such as GTX 950, RX 460 or Intel HD 530 | Intel HD 4000 or Radeon R5 |
| System | Windows, macOS or Linux | Windows 10 (19041) or newer |

### Recommended

| | Java Edition | Bedrock Edition |
|---|---|---|
| Processor | Core i5-12400 or Ryzen 5 5600 | Core i7-6500U or AMD A8-6600K |
| Memory | 16 GB | 8 GB |
| Graphics | RTX 2060, RX 5600 XT or Arc A580, 6 GB | GeForce 940M or Radeon HD 8570D |

Mojang ties the Java numbers to a target: 1080p at 30 fps on the Fast preset for the minimum, and 1080p at 60 fps on Fancy for the recommended list. The Bedrock table gives no target, so its low numbers promise less than they seem to.

## The line that sorts old PCs: Vulkan 1.3

Memory you can add. A graphics chip in a laptop you can't. So check that first.

[Intel's support table](https://www.intel.com/content/www/us/en/support/articles/000005524/graphics.html) shows which of its built-in graphics have Vulkan 1.3:

| Intel graphics | Vulkan | Java minimum | Bedrock minimum |
|---|---|---|---|
| HD 2000, 3000 | None | Below | Below |
| HD 4000 | None | Below | Meets |
| HD 4400, 4600, 5500 | None | Below | Newer than the listed chip |
| HD 520, 530, 610 to 630, UHD | 1.3 | At or near the line | Above |
| Iris Xe, Arc | 1.3 | Above | Above |

So the break falls between Intel's fifth and sixth Core generations. A laptop with HD 5500 is under Mojang's Java line however much memory you add. HD 530 is the oldest Intel graphics Mojang names, though the processors it came in are older than the Core i3-10100 on the list.

Use the [GPU detector](/gpu-detector/) to get your chip's name. HD 520 and 620 support Vulkan 1.3, but they are laptop parts that Mojang doesn't name. We would call them borderline.

### Will Java refuse to start?

Not by itself. Mojang says computers below the new minimum should still launch the game, but it no longer guarantees how it performs. Since version 26.4, Java [uses Vulkan by default and keeps OpenGL as a fallback](https://www.gamingonlinux.com/2026/12/minecraft-java-edition-26-4-deep-freeze-is-out-with-vulkan-as-the-default-lots-of-new-content/). Mojang [plans to remove OpenGL](https://www.minecraft.net/en-us/article/another-step-towards-vibrant-visuals-for-java-edition), and then a chip without Vulkan has a real problem and not just a slow one.

If your old PC plays Java well now, keep playing. Just don't buy a second-hand laptop for Java without checking for Vulkan 1.3.

## Why integrated graphics need 12 GB

The 12 GB line surprises people. Built-in graphics have no memory of their own, so they take a share of yours, and Java wants its part on top. A laptop with 8 GB is therefore under the Java minimum even with a new processor.

The [RAM checker](/ram-checker/) may not separate 8 GB from 16 GB, because older browser versions stop at 8. Open **Task Manager > Performance > Memory** for the real figure.

## Speed isn't the only difference

Before you choose by hardware alone, check what you want to do:

- **Play with friends on phones or consoles:** you need Bedrock. Mojang says [Java and Bedrock players can't play together](https://www.minecraft.net/en-us/article/java-or-bedrock-edition).
- **Use Java mods and Java servers:** you need Java. Big mod packs ask for more than the official list.
- **Play on a Mac or Linux PC:** Java. Bedrock's PC version is for Windows.
- **Use an ARM laptop with Snapdragon X:** both lists include ARM.

You don't always have to decide with your wallet. Mojang sells the two [together as one PC product](https://www.minecraft.net/en-us/store/minecraft-java-bedrock-edition-pc). If you own it, install both and compare them on your PC.

## A quick decision

1. **Under 8 GB of RAM:** Bedrock.
2. **8 GB and integrated graphics:** Bedrock, or add memory before relying on Java.
3. **Graphics older than Intel HD 520 or without Vulkan 1.3:** Bedrock.
4. **GTX 950, RX 460 or better, with 8 GB:** either. Java at 1080p on Fast is what Mojang aims for here.
5. **RTX 2060 class and 16 GB:** either, on Fancy.

## If Java is a must on a weak PC

Work down this list and stop when it is smooth:

1. Set the graphics preset to **Fast**.
2. Lower **Render Distance**. It decides how much of the world is loaded, so it is the strongest setting you have.
3. Lower **Simulation Distance** if the processor is the slow part. That helps near farms and crowds of animals.
4. Close the browser. On 8 GB, that memory matters more than any slider.
5. Avoid shader packs. They are built for real graphics cards.

Our guide to [raising FPS on a low-end PC](/blog/how-to-increase-fps-low-end-pc/) covers the Windows side.

## Sources

- [Minecraft: Java Edition system requirements (Mojang)](https://www.minecraft.net/en-us/article/minecraft-java-edition-system-requirements)
- [Minecraft: Java and Bedrock Edition for PC (Mojang)](https://www.minecraft.net/en-us/store/minecraft-java-bedrock-edition-pc)
- [Another step towards Vibrant Visuals for Java Edition (Mojang)](https://www.minecraft.net/en-us/article/another-step-towards-vibrant-visuals-for-java-edition)
- [Java Edition requirements table (Minecraft Wiki)](https://minecraft.wiki/w/Java_Edition)
- [Supported APIs for Intel Graphics (Intel)](https://www.intel.com/content/www/us/en/support/articles/000005524/graphics.html)
