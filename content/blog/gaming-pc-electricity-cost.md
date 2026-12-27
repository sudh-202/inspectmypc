---
title: "How Much Electricity Does a Gaming PC Use? Cost Per Year"
description: "A gaming PC drawing 456 W for 3 hours a day costs about $93 a year in the US, £163 in the UK or €186 in Germany. The formula, card table and price sources."
publishDate: "2027-01-19"
publishAt: "2027-01-19T05:30:00.000Z"
order: 112
category: "How-to"
tools: ["/gpu/", "/gpu-detector/", "/compare/"]
keywords: ["gaming pc electricity cost", "how much electricity does a gaming pc use", "gpu power consumption cost", "cost to run gaming pc per hour", "gaming pc watts per hour"]
related: ["check-power-supply-wattage", "ps5-vs-gaming-pc", "laptop-gpu-tgp-explained"]
---
A mid-range gaming PC that draws about 456 watts costs roughly 9 US cents, 15 pence, 17 euro cents or 3 rupees per hour of play. At three hours a day, that is about $93, £163, €186 or ₹3,250 a year at the prices below.

Your own figure needs one formula and two numbers.

## The formula

**Watts ÷ 1,000 × hours × price per kWh = cost**

A kWh is what a 1,000 watt device uses in one hour. So a PC drawing 400 W for 5 hours uses 2 kWh. If your price is 30 cents, that session cost 60 cents.

A shortcut for daily use: every 100 watts, at three hours a day for a year, is 109.5 kWh. Multiply that by your price.

## The prices used here

| Place | Price per kWh | What it is | Source and date |
|---|---|---|---|
| United States | 18.64 cents | Average home price, October 2026, preliminary | [EIA](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_3), 22 December 2026 |
| Great Britain | 32.69 pence | Average price cap rate, Direct Debit, 1 January to 31 March 2027 | [Ofgem](https://www.ofgem.gov.uk/news/changes-energy-price-cap-between-1-january-and-31-march-2027) |
| Germany | 37.3 cents | Average home price in 2026 so far | [BDEW](https://www.bdew.de/service/daten-und-grafiken/bdew-strompreisanalyse/), October 2026 |
| India (Uttar Pradesh) | ₹6.50 | Highest city home rate, above 300 units a month, 2026-27 | [UPPCL notice](https://www.dvvnl.org/UploadFiles/tariffPlan/Press%20English_FY%202026-27.pdf) |

These aren't measured the same way, so don't use them to rank countries:

- **The US average** hides large differences between states.
- **The British rate** leaves out the daily standing charge, which you pay whether you play or not. It also has no VAT at the moment, because VAT on electricity is suspended until 30 June 2027. Ofgem doesn't cover Northern Ireland with this cap.
- **The German average** has part of the fixed monthly fee inside it. An extra hour of gaming costs only the per-kWh part of your contract, so it is somewhat cheaper than shown.
- **India has no single price.** Each state sets its own, in steps. We use Uttar Pradesh as an example, without its fixed charge and surcharges. City homes there pay ₹5.50 for the first 150 units and ₹6.00 up to 300. Gaming comes on top of your normal use, so your highest step is the right one to apply.

The best price is on your own bill. Look for the rate per kWh, or per unit.

## What the graphics card alone costs

The card is usually the biggest user in a gaming PC. These are the makers' board power figures from our [GPU database](/gpu/), at three hours a day for a full year.

| Card | Board power | kWh a year | US | UK | Germany | India (UP) |
|---|---|---|---|---|---|---|
| RTX 4060 | 115 W | 126 | $23 | £41 | €47 | ₹819 |
| RTX 5060 Ti | 180 W | 197 | $37 | £64 | €74 | ₹1,281 |
| RTX 5070 | 250 W | 274 | $51 | £89 | €102 | ₹1,779 |
| RX 9070 XT | 304 W | 333 | $62 | £109 | €124 | ₹2,164 |
| RTX 5090 | 575 W | 630 | $117 | £206 | €235 | ₹4,093 |

This is close to the most each card should use, not an average. A light game, or a frame rate limit, keeps the card well below its board power. For one hour a day, divide by three.

## A whole PC, step by step

This is our estimate for a PC with an RTX 5070. The processor and "rest" lines are assumptions, so put in your own.

1. Graphics card: **250 W**
2. Processor while gaming: **100 W**
3. Mainboard, memory, drives and fans: **60 W**
4. Sum: 410 W
5. The power supply loses some as heat. At 90% efficiency, 410 ÷ 0.9 = **456 W from the wall**
6. 456 W × 3 hours × 365 days = **499 kWh a year**

| | Per hour | Per year at 3 hours a day |
|---|---|---|
| US | 8.5 cents | $93 |
| UK | 14.9 pence | £163 |
| Germany | 17 cents | €186 |
| India (UP) | ₹2.96 | ₹3,246 |

Add your monitor. The label or manual states its watts, and the same formula applies.

### Don't use the number on the power supply

A 750 W power supply doesn't draw 750 W. That is the most it can deliver. The PC takes only what its parts need. So a bigger one doesn't raise your bill by itself. If you want to know what yours is rated for, see [how to check your power supply](/blog/check-power-supply-wattage/).

## Measure your own PC

An estimate can be off by a lot, and measuring is cheap.

1. Plug an energy meter between the wall and the PC. Leave the monitor on another socket, or include it on purpose.
2. Play your usual game for an hour.
3. Read the kWh figure, not the watts. It already covers menus, loading and quiet scenes.
4. Multiply it by your price.

Software can show the graphics card's own power, but not the whole PC. Don't use a browser test for this. No website can read power use, and that includes our tools.

## What lowers the bill

**Limit the frame rate.** If your monitor shows 60 or 144 pictures a second, more than that is wasted work. The limit is in the game's settings or your graphics driver. It costs nothing and is the first thing to try.

**Turn the PC off when you stop.** A game left in the menu overnight can use as much as an evening of play. Many menus aren't limited at all.

**Use a lower power limit.** Graphics card tools let you reduce the maximum. How much speed you lose depends on the card, so change it in small steps and compare in your own game.

**Don't buy a new card to save power.** Going from an RTX 3080 (320 W) to an RTX 5060 Ti (180 W) saves 140 W at full load. At three hours a day, that is 153 kWh a year: about $29, £50 or €57. The card costs far more than it saves. Lower power is a nice extra on an upgrade you want for other reasons, and you can [compare any two cards](/compare/) for it.

## Is a console or laptop cheaper to run?

A laptop usually is, because its graphics chip has a much lower power limit than the desktop card with the same name. Our guide to [laptop graphics power](/blog/laptop-gpu-tgp-explained/) shows how to find yours. For a console, use the same formula with the power figure from its maker.

## Sources

- [Electric Power Monthly, table 5.3 (US Energy Information Administration)](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_3)
- [Energy price cap, 1 January to 31 March 2027 (Ofgem)](https://www.ofgem.gov.uk/news/changes-energy-price-cap-between-1-january-and-31-march-2027)
- [Strompreisanalyse, October 2026 (BDEW)](https://www.bdew.de/service/daten-und-grafiken/bdew-strompreisanalyse/)
- [Approved tariff for 2026-27 (U.P. Power Corporation)](https://www.dvvnl.org/UploadFiles/tariffPlan/Press%20English_FY%202026-27.pdf)

All prices read on 27 December 2026.
