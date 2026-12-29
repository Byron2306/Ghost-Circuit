# Ghost Circuit • Foundation and Limit Break A

## Play

Open Ghost-Circuit-R20A.html offline. On the cover, select Drill or press 0. Port Authority IX starts with Crush queued. On Vex's turn press 2 for Breach. The warning changes to SAFE. After the gauge fills, INTERRUPTED spends the enemy turn and the next attack returns to normal. Try again using Strike to see the difference. L opens the log and pauses combat. Exit drill returns to the cover. Training never writes a campaign save or grants rewards.

The bars below the battlefield show each enemy’s next action and its current turn gauge. At 100% it acts. Clocks stop during animations and crew decisions. A plus sign with ALL warns of an additional party effect. The forecast updates when the party changes or someone falls. Choose a panel on your turn, click an enemy, or use left, right or T. The gold edge and arrow identify your chosen target. BREACH means Vex can cancel that particular attack for one energy. Other skills still use their chapter rules, including Anchor and Recall. Breach's mark and delay remain in effect. No new persistent charge, joint moves or signature ultimates in A.

L also reopens the most recent battle while walking. The export holds up to 200 recent actions, with elapsed game time and net HP changes since the last entry. Secondary effects between turns, including poison or a phase change, may appear on the following entry. This log is for testing. It clears at the next fight or reload.

## Saves

In R19, open Saves, select the record, then Export. In the new file, select Saves, Import, check the chapter and choose Load. Save manually when satisfied. Browser storage for local HTML files can be different at each path. Keep a separate JSON copy. Schema 15 and existing slot names are retained. Unreadable slots are flagged. Continue uses the most recent valid record in the campaign bank.

The 19 files under tests/fixtures are real game saves. I-no-recruits starts with Vex and Bit. I-budget has 125 credits after the first weapon purchase. I-port starts before the Port Authority fight. II through VI follow the same campaign. IV-decision and V-decision precede their final fights. VI-decision resumes at the last choice. VI-rain, VI-stay and VI-both are post-choice. Shortcut saves use their separate chapter banks. Importing a fixture replaces your active run if confirmed. Export personal progress before testing.

## Reproduce

Run python3 build.py from the extracted game directory. To verify with Python Playwright, point CHROME at a Chromium executable, or install the Playwright browser. Use a fresh disposable browser profile. The tests exercise storage including clear and corruption. Run python3 qa/verify.py from the game directory to regenerate the inventory, mobile screenshot, timings, fixtures and report. Run python3 qa/reference.py /path/to/Ghost-Circuit-R19.html for the reference sample. The original 12 scripts under tests are independent. run_campaign.py is a helper for the QA runner.

The campaign runner uses a fixed random seed, normal encounter generation, map navigation, shop and dialogue controls, accelerated ticks and immediate command choices. It takes the relay hack and completes three jobs to unlock the third Tribunal verdict. It never assigns campaign credits, recruits or levels. It tests alternate endings from the earned decision save and only then runs the shortcut starts. Each trail record contains destination, zone, mode, credits, XP and simulation seconds at departure. Back counts visits to previously crossed map cells. Fight records include elapsed simulation time, party turns, kits and net damage and healing. The test skips reading and thinking time. It cannot measure unaided discovery.

qa/dialogue.csv contains 752 distinct text and role keys from scripts and audio tables. IDs are stable for unchanged role and text. The recording and bounds come from tracing the game's actual dialogue routing with playback intercepted. Shared entries may have more than one trigger. Includes earlier reels and generated guidance, quest and credit messages. Some fragments and dynamically composed permutations still need manual review. The 28 unavailable Bit entries, Sol's subtitle lines and Senna's optional local introduction are flagged. The inventory is a routing check, not a listening pass.

## Still to measure with players

On the target laptop, test with a first-time player for an hour. Record time to first encounter, when and how they discover targeting, how often they choose to interrupt, shop choices, navigation errors and retries. Repeat a crowded street, the Tribunal, a six-person exchange and the prologue with Sparks on and off. Capture memory, frame times, browser and display settings. Compare with the automated sample before tuning the next milestone.

## Qualification record

Reference files remain archived independently. R19 HTML is 70,269,541 bytes, SHA-256 5599ed4ea6720489b31bf45e60267099df9336bab59467fec8bfca09685269cc. The R19 source archive is 50,893,772 bytes, SHA-256 fa5b6c52a0501b4e8ebb175b3df9aa9f4fa0e5e287dff0d838bb9fe999891794. Rebuilding the reference reproduced the archive's companion HTML exactly. R20A is 70,276,836 bytes, SHA-256 dcd8a81cb33bc7598e4311d5ffbfd653fa9ec8f174d6bccb90613d3efbf71136.

The R19 and R20A routes each completed 47 encounters with no retries. The first ambush occurred 61 tile transitions in, around 24 simulated seconds. The party made 686 revisits in 3,599 transitions on R20A. In this one route, Port Authority IX dealt 265 net HP damage in R19 and 186 in R20A. The fight took 31.15 simulated seconds both times. The result only covers one action policy and seed.

Local Linux headless Chromium 158.0.8127.0, single process, software rendering, 1366 × 768. Title ready in 2.85 s on the reference and 3.26 s on the candidate. Sampled R20A peak Chromium RSS about 499 MiB at 100 ms intervals across the QA run. See both performance JSON files for 36-frame samples per scene and setting. The reduced opening and boss showed occasional long frames. Profiles are brief and environment-dependent.

The original 12 scripts (cast, chapters 1 through 6, display, frames, opening, theatre, voices) each passed on R19 after retries and on the integrated R20A build. The voices check requests metadata explicitly for lazy audio. After the narrow-screen correction, verify.py passed the drill, log pause, one-shot interrupt, targeting, KO, 320/390/740/1366 widths, corrupt data fallback, campaign and fixture reloads. Opening was also rechecked. Chromium exited intermittently in this constrained workspace. Recorded points included initial page load, sprite 3 of 21, street after the opening, the display screenshot sequence after zone 12 and the all-sprite pass after voice playback. Treat memory stability as open until the laptop pass.
