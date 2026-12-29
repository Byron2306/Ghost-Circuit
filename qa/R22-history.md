# R22 • The Peregrine

Open Ghost-Circuit-R22.html, or extract the ZIP and open Play.html with assets beside it. Use F for fullscreen. If you’re changing files or browsers, use Saves in R21 to export a JSON backup and import it in R22. Existing schema 15 saves are supported. Keep your backup.

## Boarding

Press P or tap Peregrine on the cover for an unsaved full-crew visit beginning at the chess table. Choose Deck to explore. Title ends the preview. During campaign exploration choose Quarters, press P or use the new console in the Starboard Lounge. A standard controller's Start button also opens the deck during exploration. You can use the remote link from the first chapter. Only recruited crew are available. The Night Post tour has its own controls.

Choose a portrait or numbered button. Use Escape to return to the deck, then again to leave. Cabin progress, decisions and bonds write to the current chapter's auto slot. Use Saves for manual copies. Leaving during a puzzle is safe. A completed story grants that crew member 8 extra initiative when starting on the front line. Initiative caps at 99 at setup. Decisions change the closing line and recorded keepsake. Memory replays the story.

## Pair scenes

Both characters must be recruited. Finish both cabin stories and choose Bonds, the pair and Watch. Chess is available immediately with Atlas aboard. Inspect the evidence and challenge Bit. Replay never stacks rewards. Select a pair again to disable or enable its bonus. These bonuses modify existing Teamwork actions. Normal costs, formation rules and the original lounge duets remain unchanged. Practice and title demos ignore campaign perks.

| Teamwork | Extra effect |
| --- | --- |
| Return Fare | Mark the surviving target |
| Dead Air | Reduce initiative by 20, minimum zero |
| Gravemouth | Raise each partner's shield to at least 18 |
| Neon Plague | Restore 1 energy to each partner, maximum 3 |
| Guardian Express | Cleanse poison on standing allies |
| Blood Reversal | Heal each partner for up to 20 additional HP |

New conversations use animated portraits and text. The existing voice library is unchanged. R22 walking sprites use four frames, four silhouettes and three palette sets. The street schedules, interactions and navigation rules are inherited from R21.

## Verification

From the extracted directory run python3 build.py. The optional qa/verify.py browser harness requires Playwright and Chromium. Run tests with a fresh browser profile. See quarters.js and quarters-results.json in this directory for the 109 R22 checks. The results were collected using Chromium's DevTools protocol against the embedded build. Other feature reports include living-results.json, boss-results.json, signature-results.json and teamwork-results.json. Older performance and dialogue inventories are historical.
