# R20C • Six Signatures

Choose Six Signatures on the title screen or press U, then use 1–6. This showcase uses the combat engine and a fixed training formation. It does not write campaign progress. Choose Next, Replay, Choose crew or Title after impact.

In battle, each crew member starts with one point and gains one per ordinary action, up to three. Select a target first with T or the enemy panel. Use U or the charge button to inspect the move. Unleash spends three points and the active turn. Back costs nothing. Vex and Bit can still use B for Return Fare in First Break encounters at two points each. Only the leader spends a turn. Charges reset each fight. The First Break drill starts at two.

Playback ×2 shortens the animations. Sparks off reduces motion. Damage, healing, charge and combat records commit independently of playback. The six new effects use the FX switch and synthesized audio. Existing voices and music are unchanged.

| Crew | Move | Effect |
|---|---|---|
| Vex | Blackout Protocol | Pierce guard, mark and interrupt. Story targets get a delay. |
| Bit | Emergency Fare | Damage one enemy, heal the crew, clear poison and revive the first fallen crew member. |
| Orra | Hymn of the First Spark | Strike all enemies and consume marks for 60 bonus damage each. |
| Senna | Borrowed Tomorrow | Rewind a target’s turn gauge and protect its predicted victim against one direct hit. |
| Kesh | Garden of Teeth | Drain life for the team, delay organic enemies and interrupt Recall at the Rootheart. |
| Atlas | Orbital Foundry | Strip guards, blast all foes and intercept the next direct attack at 20% damage. |

## Migration

Schema 15 is unchanged. Local storage can vary between HTML file paths. In R20B open Saves, select a record and export it. In R20C choose Saves → Import → Load. Keep the original JSON as a backup.

## Checks

Run python3 build.py then python3 qa/verify.py with Playwright and Chromium installed. Set CHROME to the browser executable if needed. The runner uses disposable saves and refreshes reports. The historical screenshots and performance reports in qa predate R20C.

R20C was tested in Chromium using the game scripts with media loading bypassed for combat checks. See signature-results.json for 104 assertions, first-break.json for the 17 pair checks and four relay comparisons, and tests/campaign-report.json for the automated campaign. All 19 test saves reloaded. These scripted checks do not measure player difficulty. A separate render harness loaded the art needed for the six attacks and rendered 360 frames. The preview uses those frames and the game's synthesized FX without music. The full standalone browser startup could not be verified in the constrained build environment. The zip was rebuilt separately for binary comparison.
