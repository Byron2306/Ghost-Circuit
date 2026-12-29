# Ghost Circuit R20B • First Break

## Play in 30 seconds

Open Ghost-Circuit-R20B.html offline and select First Break or press 0. When Vex is ready press B, then Enter or Reflect. The attack is called Return Fare. Vex opens a gate and Bit reroutes Port Authority IX’s Crush back into its cannon. The practice encounter starts with full pair charge and 40 Break on the lead enemy. Press L for the log, then select Pack drill for a two-target version. The log also lets you exit training. No saves or rewards come from drills.

## The tradeoff

In ordinary early encounters, Vex and Bit start at 1/2 each. Each action by that character adds 1 charge, capped at 2. Either can lead when both are alive in the front line and ready at 2/2. Both spend their charge. Only the leader gives up a turn. No energy or bond is required. Cancel costs nothing. Select a target before opening the preview by pressing T or tapping its panel. Press B even when the action is locked to find out why.

Return Fare deals 76 base damage, rising to 108 against an incoming skill, plus the leader's attack bonus. Guard halves it. It fills the chosen enemy's Break meter if the enemy survives. Each enemy tracks a separate meter. At 100 that enemy loses one action. Recovery then protects it from further breaks and delay until it acts. If you can break a normal attack with a basic move, you can save the pair charge for a later skill or switch targets.

Vex's Breach builds 55 Break. Bit's Strike builds 40. Other Strikes build 25 and Mind Spike builds 30. Hit a weakness for 20 extra. Match Breach to MECH, Strike to BIO and Mind Spike to PSI. Existing marks add another 20. A fresh machine can be broken by Breach followed by Bit's Strike. Storm still consumes the mark.

This prototype covers regular fights on the early maps, the relay sentry, Marrow Hound and Port Authority IX. Dedicated story missions and later chapters keep their existing rules. Charge and Break reset every fight. Save schema 15 is unchanged. To transfer an R20A file, use Saves → select a record → Export, then Saves → Import → Load in R20B. Keep the old JSON backup. Local browser storage can vary by file path.

## Verification

Build with python3 build.py. From this directory, run python3 qa/verify.py with Python Playwright and Chromium. Set CHROME to an executable if needed. It launches a fresh browser profile and exercises storage recovery, rendering and the campaign. Tests use disposable saves. Running the suite updates fixtures and reports.

The final Linux Chromium run passed 17 targeted combat checks, both relay paths with and without the combo, a 47-encounter campaign with immediate decisions and accelerated turns, the three alternate Chapter VI choices, and 19 fixture reloads. See qa/first-break.json, tests/campaign-report.json, tests/fixtures and qa/performance.json. Screenshots in qa show the live combat renderer. The four route comparisons share one seed and one automated decision policy. They are a regression check, not a human balance study. Earlier headless runs intermittently closed while loading or capturing screenshots in this memory-constrained environment. The final full run completed without page errors. Target laptop performance and listening checks remain open.

R20A-history.md preserves the previous milestone's notes. The current drill rules above supersede them. The inventory documents prior speech coverage. Return Fare adds synthesized combat effects and no new spoken dialogue.
