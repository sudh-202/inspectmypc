---
title: "Website Can't Access Your Camera or Mic? Undo the Block"
description: "Clicked Block by mistake? Let a website use your camera or microphone again in Chrome, Edge, Firefox and Safari, and see what to check if it still fails."
publishDate: "2027-01-08"
publishAt: "2027-01-08T13:30:00.000Z"
order: 90
category: "How-to"
tools: ["/webcam-test/", "/mic-test/", "/browser-checker/"]
keywords: ["website cannot access camera", "allow microphone in chrome", "unblock camera in browser", "safari camera permission website", "edge camera permission"]
related: ["how-to-test-webcam-and-microphone", "microphone-not-working-windows-11", "webcam-not-working-windows-11"]
---
When a website can't reach your camera or microphone, the browser has most likely saved a "block" for that site, and it won't ask you again until you remove it. Click the icon to the left of the web address, set the camera and microphone to allow, and reload the page.

If you're not sure the site is the problem, open our [webcam test](/webcam-test/) or [mic test](/mic-test/) in the same browser. Permissions are saved per site, so the result splits the problem in two:

- **Our test works, the other site doesn't.** The block belongs to that one site. Use the steps for your browser below.
- **Both fail.** The browser's default setting, or the permission in Windows or macOS, is off. Skip to the last two sections.

## Chrome

The quick way, from [Google's site settings page](https://support.google.com/chrome/answer/114662?hl=en&co=GENIE.Platform%3DDesktop):

1. Go to the site that doesn't work.
2. Click the **View site information** icon to the left of the address.
3. Select **Site settings**.
4. Change **Camera** and **Microphone** to **Allow**, then reload the page.

To see every site you've blocked, use the list instead. [Google's camera and microphone page](https://support.google.com/chrome/answer/2693767?hl=en&co=GENIE.Platform%3DDesktop) gives this path: **More** > **Settings** > **Privacy and security** > **Site settings** > **Camera** or **Microphone**. Blocked sites are under **Not allowed to use your camera** (or microphone). Select one to allow it, or delete it so that Chrome asks again.

That same page has a dropdown for the default device. If the site gets a picture or sound from the wrong hardware, change it there.

When Chrome asks, you now have three answers: **Allow while visiting the site**, **Allow this time** and **Never allow**. "Allow this time" is a good choice for a site you'll use once.

## Edge

Microsoft's [camera and microphone privacy page](https://support.microsoft.com/en-us/windows/privacy/windows-camera-microphone-and-privacy) describes the current menu:

1. Select **Settings and more** > **Settings**.
2. Select **Privacy, search, and services**, then **Site Permissions** > **All sites**.
3. Select the website.
4. Use the **Camera** and **Microphone** dropdowns to change **Block** to **Allow**.

Older versions call the section **Cookies and site permissions**. It contains one more switch that catches people out. In its [help for Teams on the web](https://support.microsoft.com/en-us/office/troubleshoot-device-features-in-microsoft-teams-on-the-web-567ba59d-fa4d-4c41-87a6-baaa6ec70e33), Microsoft says that if **Ask before accessing (recommended)** is off for the camera, Edge blocks the camera instead of asking. If no site ever shows you a prompt, look there first.

## Firefox

Firefox puts a permissions icon in the address bar when a site has a setting that differs from the default. Click it and clear the blocked camera or microphone entry with the **X**. Firefox then asks again the next time the site wants access. Mozilla covers this in [its permissions article](https://support.mozilla.org/en-US/kb/how-manage-your-camera-and-microphone-permissions).

For the full list:

1. Open **Settings** and select **Privacy & Security**.
2. Under **Permissions**, find **Camera** or **Microphone** and select **Settings**.
3. Change the site to **Allow**, or select it and choose **Remove website**.
4. Check the box **Block new requests asking to access your camera** at the bottom. If it's ticked, no new site can ask. Clear it.
5. Select **Save changes**.

## Safari on a Mac

Apple's [Safari guide](https://support.apple.com/guide/safari/websites-ibrwe2159f50/mac) has the path:

1. Choose **Safari** > **Settings**, then click **Websites**.
2. Select **Camera** in the list on the left, then do the same for **Microphone**.
3. Next to the website, choose **Ask** or **Allow** in place of **Deny**.

Selecting the site and clicking **Remove** clears your choice. Apple notes that these two settings aren't shared between your devices, so allowing a site on the Mac does nothing for your iPhone.

## Safari on an iPhone

Open the site, tap the **Page Menu** button, then **Website Settings**, and change the camera or microphone there. The default for all sites is in the Settings app under **Apps** > **Safari** > **Camera** and **Microphone**, where you choose **Ask**, **Deny** or **Allow**. Both are in [Apple's iPhone guide](https://support.apple.com/guide/iphone/browse-the-web-privately-iphb01fc3c85/ios).

## No prompt and no block in the list

Sometimes there's nothing to undo, because the browser never let the site ask. Three rules explain most of these cases. They come from [MDN's page on the function websites use](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia).

- **The address starts with http://.** Browsers only offer the camera and microphone on secure pages. Type `https://` in front of the address. If the site has no secure version, you can't fix that from your side.
- **The video tool sits inside another page.** A help desk chat or course portal may show the call in a frame. The outer page has to pass on the permission, and if it doesn't, you're never asked. Look for a link that opens the call in its own tab.
- **You ignored the prompt.** A site can wait forever for an answer you didn't notice. Reload and look near the address bar.

On a work or school computer, the organization may have set the permission. The option is then locked, and only the IT team can change it.

## The browser itself has no permission

A browser can only pass on what the system gives it. If every site fails, check this level.

**Windows 11:** in **Settings** > **Privacy & security** > **Camera**, turn on **Camera access**, **Let apps access your camera** and **Let desktop apps access your camera**. Do the same under **Microphone**. If the microphone still fails, follow [our Windows 11 microphone steps](/blog/microphone-not-working-windows-11/). For the camera, use the [Windows 11 webcam guide](/blog/webcam-not-working-windows-11/).

**Mac:** go to **Apple menu** > **System Settings** > **Privacy & Security**, click [**Camera**](https://support.apple.com/en-us/102437) or [**Microphone**](https://support.apple.com/guide/mac-help/control-access-to-the-microphone-on-mac-mchla1b1e1fe/mac), and turn on your browser. Quit the browser and open it again.

Then return to the webcam test. It names the problem in words: "blocked" means a permission is still off, "no camera was found" means the computer doesn't see the hardware, and "couldn't be started" usually means another program has it.

## Before you allow everything

It's tempting to set the default to allow and be done with it. Don't. Allow the one site you need and leave the default on ask. You can tidy up in a minute: open the camera list in your browser, and delete any site you don't recognize or no longer use. Deleting is safe, because the site has to ask again.
