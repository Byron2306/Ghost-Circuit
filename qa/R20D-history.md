# Ghost Circuit R20D • Teamwork

On the title screen press J or click Teamwork, then select 1–8. The eight sequences use the battle engine in an isolated training encounter. Next, Replay and Teamwork let you cycle through the crew without affecting campaign progress. U still opens the solo showcase.

## Battle

Choose an enemy with T or its panel. Press J on a participant’s turn. Select a card for the cost, effect and availability, then click Launch or press Enter. Back or Escape cancels without spending charge. A downed ally needs a revive. A reserve must be in the front four before the fight. B remains the early Return Fare shortcut.

Each participant starts at 1 of 3 and gains a point per ordinary action. A pair spends 2 each and a trio spends 3 each. Only the leader loses a turn and no energy is required. Anyone in the combination can lead. Playback ×2 shortens the cut-ins and Sparks off gives a reduced version. The FX switch controls the synthesized sounds. Existing voices and music are unchanged.

| Crew | Technique | Timing |
|---|---|---|
| Vex + Bit | Return Fare | Reflect a skill for higher damage and cancel the target’s next attack. |
| Orra + Senna | Dead Air | Silence the next skill. Ordinary attacks still get through. |
| Atlas + Kesh | Gravemouth | Pierce guard and reset initiative. Targets with at least 300 maximum HP take 42 extra damage. |
| Vex + Orra | Neon Plague | Mark all surviving enemies for Storm or Eclipse Choir. |
| Bit + Atlas | Guardian Express | Give each standing ally 50 shield and repair the lowest HP percentage by up to 50. |
| Senna + Kesh | Blood Reversal | Heal from damage dealt. Against a draining foe, reverse the next drain for 34 party HP each. |
| Vex + Bit + Atlas | Last Line | Strike every enemy and block the next damaging enemy action, including splash. |
| Orra + Senna + Kesh | Eclipse Choir | Spend every enemy mark for 42 extra damage per mark to each foe. |

Match Strike to BIO, Breach to MECH, Mind Spike to PSI. The bonus is 20 Break in First Break fights and 10 damage elsewhere. Port Authority IX enters phase II below 45% HP. Its Salvo hits the party on the heavy turn. Return Fare can still stop it with only the original crew.

## Save transfer

Schema 15 is unchanged. Browser storage can vary by file path. From R20C choose Saves, select a record and export. In R20D use Saves → Import → Load. Keep the old JSON backup.

## Verification

Run python3 build.py. For automated browser testing install Python Playwright and Chromium and run python3 qa/verify.py. Set CHROME to the browser executable if needed. The runner uses disposable saves and refreshes campaign reports.

The full offline HTML loaded in headless Chromium. The title control was checked at 375 × 720 and 1366 × 768. The browser ran qa/teamwork.js (182 checks), qa/signatures.js (104), qa/break.js (17) and both relay branches with and without Return Fare. The campaign automation completed 47 encounters and 19 save reloads. See teamwork-results.json, signature-results.json, first-break.json and tests/campaign-report.json. These scripted checks do not establish human play balance. Teamwork.png and Return-Fare-R20D.png are current. Older screenshots and historical notes describe previous releases. The separate preview renders 590 frames of the game effects with synthesized sounds and no background music.
