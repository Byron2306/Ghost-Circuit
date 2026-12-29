# Ghost Circuit R20E • Balance

Open Ghost-Circuit-R20E.html offline. On the title screen choose Bosses or press H, then choose 1–6. The list contains story spoilers. The practice fights use fixed equipment and formations. They have no rewards and do not write a campaign save. L opens the action log and offers an exit. Retry resets the battle. The next boss button cycles through all six chapters.

In campaign battles the band below the arena gives a counter hint on your turn. A red reticle indicates a pending skill. The enemy panels show the current forecast, which can change if an ally falls. Broken or countered skills lose their attack effect. The boss can fall before its escorts. Its defeat animation plays once, then play resumes until the remaining enemies are defeated. The Vicar and the Promise retain their invocation and Anchor mechanics.

Sparks off gives short, low-motion outcomes. Playback ×2 in Boss Practice, Teamwork or Six Signatures also speeds up the boss sequences. FX controls the synthesized sound effects. The preview shows each major attack followed by a staged lethal outcome, with the game effects and no music. These are frame captures using each chapter’s art and renderer.

## Save transfer

Schema 15 is unchanged. Browser storage can depend on the HTML path. Export a JSON backup from Saves in the old build, then use Saves → Import → Load in R20E.

## Balance changes

Ordinary enemy HP scales by 95%, 98%, 96%, 92%, 92% and 90% of the prior values in chapters I through VI. Early two-person parties face less incoming damage. Rewards use the pre-tuning HP budget. The Redactor has a faster turn gauge and more HP. The Quorum has slightly less endurance. Recall drains up to 11 HP per survivor. Ordination takes up to 15 splash HP. Start Again heals 56, the second shift runs at 61 speed and the returning ushers have a floor of 112 HP.

## Matched campaign comparison

Both runs use tests/campaign.js, seed 242, immediate decisions and Sparks off. This policy uses routine actions and healing without solo or combined ultimates. Damage is cumulative HP lost, including damage healed later. It is not maximum HP, a win probability or a human difficulty score. Simulated seconds include animation time and omit player thinking. The six practice clears in boss-results.json used a different policy including signatures and counters.

| Chapter finale | Crew actions D → E | HP lost D → E | Seconds D → E |
|---|---|---|---|
| PORT AUTHORITY IX | 16 → 16 | 142 → 142 | 29.3 → 29.8 |
| REDACTOR | 20 → 21 | 175 → 231 | 40.45 → 44.75 |
| THE QUORUM | 27 → 25 | 409 → 394 | 51.15 → 48.85 |
| FIRST MOUTH | 35 → 31 | 848 → 599 | 71.65 → 62.4 |
| THE VICAR | 35 → 32 | 1186 → 807 | 70.8 → 64 |
| THE PROMISE | 50 → 38 | 1896 → 908 | 119.95 → 76.2 |

All 47 enemy groups, credit balances and XP totals at encounter entry matched. The campaign completed and 19 saved fixtures reloaded. Raw reports are in qa/R20D-baseline.json and tests/campaign-report.json.

## Test scope

The Chromium combat harness ran 163 boss assertions, 182 Teamwork checks, 104 signature checks and 17 First Break checks, with artwork loading bypassed. Chapter-specific render runs covered all six finale attacks and collapses. The boss menu was checked at 375 × 720 and 1366 × 768. Full offline startup could not be verified under the build environment’s memory limit. The complete source archive was independently rebuilt and compared with the shipped HTML. Historical screenshots and older reports are for reference.

Run python3 build.py then python3 qa/verify.py with Python Playwright and Chromium installed to run the integrated test suite. Set CHROME to a Chromium executable when needed. Tests launch a disposable browser profile and regenerate campaign reports.
