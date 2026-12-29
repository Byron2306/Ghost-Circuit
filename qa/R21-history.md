# R21 • Living Worlds

## Play

For a single offline file, open Ghost-Circuit-R21.html. For the desktop folder edition, extract the whole ZIP and open Play.html. Keep the assets directory next to it. Both editions run in a browser. F toggles fullscreen.

From R20E, open Saves, select the record and export a backup. Import the JSON through Saves in R21 and load it. The save schema remains 15. Local browser storage can differ between file locations, so keep the backup. Night Post clues and opened letters are saved in campaign flags. Street clocks restart at first light when loading a game.

## Night Post

N from the title starts a separate walkable tour. Use Next stop or N → Visit to switch chapters. Story locations and saves are disabled there. Exit through Title or N → End tour. In the campaign, walk to the same places to earn permanent rewards. N opens the letter log while exploring. Tap a gold postbox, walk up and press Enter or choose Walk to postbox. Follow the clue on foot. The seal appears within about four tiles. Lost letters can be opened without reading the clue first. Three offer a distraction or an optional fight, and either choice delivers the letter.

| Chapter | Postbox location | Coordinates |
|---|---|---|
| I | Sable City | 34, 46 |
| II | The Choir | 34, 43 |
| III | Central Exchange | 40, 33 |
| IV | Ash Shore | 34, 41 |
| V | Nave of Wires | 33, 42 |
| VI | Platform Zero | 34, 42 |

Each letter gives a kit and 65–190 credits. The sixth gives 300 additional credits and unlocks Play rain in the log. New dialogue uses subtitles. The rain recording is synthesized in the game. The short preview uses staged field footage, synthesized traffic sounds and the rain effect.

Toma visits the Soup, Parts and Tea stands in sequence on row 42. Each shift lasts 30 seconds of active walking-screen time. Use Wait for next shift in a city to advance it. Residents stop to talk and do not occupy the collision grid. Sparks off removes vehicle motion, steam, animated sparkles and the rain overlay.

## Controller pilot

Use a standard browser-mapped gamepad. The left stick or D-pad moves the crew. A talks or confirms, B backs out where supported, X opens Night Post and Y opens the map in the campaign. On a battle turn the shoulder buttons cycle enemies. This first pass covers exploration and common menus. Keep keyboard or pointer available for advanced commands and file selection. Only simulated controller input was tested.

## Verification

The full standalone build launched in Chromium. qa/living.js passed 213 checks, including 114 routes to permanent destinations in Sable City and all nine Glass Meridian wards. Every resident lane was checked for walkability and clearance. The six tour letters, optional battles, campaign collection on the opposite Choir branch and Pier Nine shift, repeat rewards, autosave restoration and simulated gamepad input were exercised. See qa/living-results.json.

The test route in tests/campaign.js advances the residents while navigating. Its 47 encounter groups, XP and credit balances at encounter entry, 3,599 steps and 686 revisited steps matched qa/R20E-baseline.json. Encounter timing remains unchanged. All 19 campaign fixtures reloaded and the 466 combat assertions passed. The extracted desktop entry point was tested separately in Chromium, including the 390 × 844 tour menu. This is automated coverage, not a human playtest or verification of every OS and physical controller.

To rebuild both editions, run python3 build.py from this directory. Run python3 qa/verify.py with Python Playwright and Chromium for integrated checks. Set CHROME to the browser executable if needed. The tests use disposable storage and refresh reports.
