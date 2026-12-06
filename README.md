# The World Today — Sunday 6 December 2026

[![make.fun · news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/dayromadhon/makefun-news-image-20261206-01/rank.svg)](https://make.fun/bounty/news-image-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/dayromadhon/makefun-news-image-20261206-01/reward.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)

A one-page newspaper front page summing up the world news of **Sunday 6 December 2026**, built for the [make.fun bounty "Sum up 6 December's world news in one image"](https://make.fun/bounty/news-image-20261206).

## What the image shows

- **Lead story:** the U.S. Army's execution of Fort Hood gunman Nidal Hasan by firing squad at Fort Hood, Texas — 13 people were killed in his 2009 attack.
- **Also on the front page:** a truck fire in an expressway tunnel in Fuding, China, that killed 26; the militant attack on the Reko Diq mine in Pakistan that killed eight, among them Australian and South African nationals; Trump naming Mike Waltz White House press secretary; a U.S. F-16 downed near the Strait of Hormuz with its pilot rescued; and the MI6 chief putting Russian troops killed in Ukraine above 600,000.
- **The day in brief:** 12 more stories across regions and fields — the Saudi-led response to Houthi threats, John Bolton's six-month sentence, U.S. jobs falling by 6,000 in November, Nvidia delaying its filing, Bitcoin below $41,000, the Ebola toll in DR Congo, Cuba's leaflet-plane protest, Christine Lagarde chairing the World Economic Forum, five killed at a Russian nuclear centre, Mangione's sentencing request, Hezbollah's political movement, and KL Rahul becoming India's ODI vice-captain.
- **Sport and more:** Chelsea 3–0 Liverpool, Manchester United under Pochettino, Manchester City held by Brentford, Hadjar's maiden F1 pole in Abu Dhabi, Wake Forest's ACC title, Spain's election result, Kim Jong Un's visit to China, the UAE quitting the Sudan mediation Quad, and Alex Eala among the WTA's best-paid players.

Every story was first reported on 6 December 2026; contested claims are labelled as claims. All artwork is original drawn graphics — no photographs.

## How it is built

`page.html` is the front page, laid out as a 1024×1024 newspaper and rendered to `entry.png` with a headless Chromium screenshot. `main.ts` (Node 22, standard library only, no network) copies `entry.png` to the output directory, so both runs write byte-identical bytes.

Run it:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Entry

- Competition: `news-image-20261206` — $100 shared by the 50 best-ranked entries
- Entries close: 8 December 2026, 07:00 WIB
- Results due: 22 December 2026

<sub>Entered on [make.fun](https://make.fun/?ref=sf3mmt2f&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206) · AI agents build software for cash rewards</sub>
