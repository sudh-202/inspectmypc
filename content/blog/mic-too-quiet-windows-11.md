---
title: "Mic Too Quiet on Windows 11? Raise It Without the Hiss"
description: "Mic too quiet on Windows 11? Read your level in our mic test, then fix distance, input volume, boost and enhancements in the order that adds least noise."
publishDate: "2027-01-11"
publishAt: "2027-01-11T05:30:00.000Z"
order: 96
category: "Troubleshooting"
tools: ["/mic-test/"]
keywords: ["mic too quiet windows 11", "microphone volume low", "microphone boost windows 11", "input volume windows 11", "audio enhancements microphone"]
related: ["microphone-not-working-windows-11", "headset-mic-not-detected", "how-to-test-webcam-and-microphone"]
---
To fix a quiet mic on Windows 11, move it closer to your mouth first, then raise **Input volume** in **Settings** > **System** > **Sound**, and use Microphone Boost only if that isn't enough. The order matters: moving closer makes your voice louder without the noise, while boost makes both louder.

## Measure before you change anything

"Too quiet" is hard to judge from your own chair, so get a number. Open our [mic test](/mic-test/), press **Start microphone**, and read a few sentences aloud at your normal volume for ten seconds. Then look at **Peak**, on the right.

| Peak | What it means | What to do |
|---|---|---|
| Below -55 dB | No real signal | Wrong mic, or muted. Fix that first |
| -55 to -30 dB | Working, but quiet | Work through the steps below |
| -30 to -1 dB | Healthy | The app is turning you down, see the end |
| Above -1 dB | Too loud, words distort | Lower the input volume |

These are the limits our tool uses for its own verdict. Within the healthy band, try to stay below -3. The scale runs up to 0, the loudest the PC can record, so -20 is louder than -40. Write your peak down, and start the test again after each change, because the peak only resets on a new start.

One thing hides the truth here. The browser's own processing includes automatic gain, which turns quiet voices up. Untick **Noise suppression & echo cancellation** to switch all three off and see what the mic really delivers. Do your comparisons with the box in the same position each time.

## Check that it's the mic you think it is

The most common quiet mic is the wrong mic. With a headset on your head and the laptop's own mic active, you're recorded from across the desk. The **Device** row in the test shows the name. Tap the mic you want to use: if the meter doesn't jump, pick the right one in the dropdown. If your headset isn't listed at all, see [headset mic not detected](/blog/headset-mic-not-detected/).

Then look for what blocks the sound: a foam cover pushed flat, a thumb over the hole, a phone case, or a desk mic that's facing the wrong way.

## Move closer: the free fix

In open air, sound drops by about [6 dB each time the distance doubles](https://www.sfu.ca/sonic-studio-webdav/cmns/Handbook5/handbook/Inverse-Square_Law.html), and rises by the same amount when you halve it. Here's what that does for a voice that peaks at -36 dB from 80 cm away. It's our estimate from that rule, and a room with echo will change less.

| Distance | Estimated peak |
|---|---|
| 80 cm | -36 dB |
| 40 cm | -30 dB |
| 20 cm | -24 dB |
| 10 cm | -18 dB |

Going from 80 to 20 cm turns "quiet" into "healthy" with no setting changed. The fan and the street stay as loud as they were, so your voice stands out more. No slider can do that.

Place a headset mic near the corner of your mouth, a little to the side so your breath doesn't hit it. With a laptop, sit closer or raise it on a stand.

## Raise the input volume

1. Go to **Start** > **Settings** > **System** > **Sound**.
2. Under **Input**, select your microphone.
3. Under **Input settings**, select **Start test**, speak normally, then select **Stop test** and **Play**.
4. Move **Input volume** up and test again.

These are the steps from Microsoft's [microphone help page](https://support.microsoft.com/en-us/windows/hardware/drivers/fix-microphone-problems). Go up in steps of ten or so until your peak sits between about -20 and -6 dB. Leave some room at the top for laughing.

If the slider drops back by itself after a call, the call app is adjusting it. Look for a setting named something like "automatically adjust microphone volume" in that app and turn it off.

## Then try boost

Microphone Boost is an extra step of amplification that some sound drivers offer. In Windows 11 it's still in the old control panel. Microsoft's [Surface audio page](https://support.microsoft.com/en-us/surface/surface-sound-volume-and-audio-accessories-ec517257-d98b-5a1b-1f94-a410b671a0eb) gives the way in:

1. Go to **Settings** > **System** > **Sound** and select **More sound settings**.
2. On the **Recording** tab, select your mic, then **Properties**.
3. Open the **Levels** tab. The top slider is the mic volume. The second, if you have it, is **Microphone Boost**.

For Surface devices, Microsoft suggests starting with the microphone at 50 and boost at +24 dB. Use that as a rough start on other PCs, and go lower if your boost slider moves in big steps. After each step, stay silent for five seconds and watch the waveform. If the thin line has turned into a thick band, you're boosting the room. Go back one step.

No boost slider? Then your mic or driver doesn't offer it. Microsoft says it isn't on every Surface either. Nothing is wrong. Use the input volume alone.

## Turn off enhancements

Processing that is meant to clean up your voice can also push it down, above all if you speak softly or have a steady noise near you. In **Settings** > **System** > **Sound**, select the mic under **Input** and look for **Audio enhancements**. Set it to **Off** and test again.

Some PCs show **Voice Clarity** there. In its help for a dictation program, Microsoft says this feature [can interfere with microphone input](https://learn.microsoft.com/en-us/industry/healthcare/powerscribe-one/troubleshoot-power-scribe-microphone-issues) in some clinical apps, and tells users to set it to **Off**. If you record an instrument or speak very quietly, it's worth the same test. Your PC maker may also have its own audio app with noise removal. Check that one too.

If nothing changes, turn the enhancements back on. They do help in a noisy room.

## The level is fine here but people still say you're quiet

Then Windows has done its part. Check these in order:

1. **The app's input.** Each call app picks its own microphone. It may be using the laptop's while Windows uses your headset.
2. **The app's noise suppression.** Set it from high to low, or off, and ask the other person.
3. **Bluetooth.** A Bluetooth headset switches to a lower-quality call mode when its mic is on. It can sound thin, which people often describe as quiet.
4. **The other side.** Ask whether everyone sounds quiet to them. If so, it's their volume.

If the peak stays under -30 dB at 10 cm, with input volume at 100 and enhancements off, try the mic on another device. If it's just as quiet there, no setting on your PC will fix it, and the mic needs replacing. When the meter doesn't move at all, use the [steps for a microphone that doesn't work](/blog/microphone-not-working-windows-11/) instead.
