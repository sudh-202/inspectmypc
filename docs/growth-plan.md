# Traffic and AdSense plan (27 December 2026)

Goal: about 500 real visitors a day, and AdSense approval. The numbers behind this are in `search-data-2026-12-27.md`.

## What the data says

1. Bing is the main channel (60% of sessions) and it is shrinking: about 15,000 impressions a day in October, 6,600 now.
2. Google has not fetched 892 of our pages. More pages will not help there; fewer and better ones may.
3. People search for test tools far more than for "pc specs": keyboard, microphone, webcam, controller, dead pixels.
4. Part of the counted visitors are bots (Singapore, 0 seconds). Judge progress by engaged sessions, not by users.

## Before asking AdSense again (aim: late January)

| Step | State |
|---|---|
| No ads on pages Google is told not to index | being built, branch `adsense-cleanup` |
| About 20 comparisons for Google; the rest stay for Bing | being built |
| Fuller About and Contact, editorial policy, author "InspectMyPC team" (no invented people) | being built |
| True dates in the sitemap; no contradictions between text and numbers | being built |
| Improve 30 game pages by hand; real screenshots or tests in 15 guides | next |
| Ask Google to index the 20 best pages | after the next release |
| Check the indexed count | 4 January |

Owner's decision, 27 December: three guides a day go on. Guides on games without a PC version give a tentative date,
marked as our estimate, and quote reports with their source.

## Topics, in order

1. **Keyboard tester**: match what the leading pages do (full layouts, numpad, stuck and double presses, laptop and Mac
   layouts), then answer the common faults on the page.
2. **Mic, webcam and camera test**, then **controller tester** (drift, vibration), then **dead pixel test**.
3. **Can I run it**: official requirements within a day of release; Counter-Strike 2, Valorant, Fortnite, Minecraft and
   Roblox pages. Not covered yet: Stranger Than Heaven (14 January), Dark Heresy (28 January), Persona 4 Revival
   (17 February), State of Decay 3 (2 March).
4. **Own data**: how much memory games ask for, from our 412 games. Other sites can quote it.

## Countries and languages

- English now: United States, United Kingdom, Canada, India. India searches most for the keyboard tester (272,500).
- A visitor may choose to see what is popular in their country first (branch `country-picks`).
- Translations after approval, test tools first: Spanish, then Portuguese, then Japanese and German, each checked by a
  native reader. Machine translation of the whole site would add hundreds of thin pages: do not do it.
- Chinese: the count is high but may include bots, and the site is not hosted in China. Not now.

## Measure every Friday

Engaged sessions without Singapore, Bing impressions and clicks, Google's indexed count, visits to the test tools.
