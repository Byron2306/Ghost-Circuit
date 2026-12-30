# R27AB • Corporate Occupation

qa/crown27.js exercises three facilities with each lead, a different relay operator, patrol-aware pathfinding, evidence, payouts, isolation, street detection, heat, capture and retry, checkpoint credentials, contacts, safehouse and save restoration.

# R26C • Service Life

qa/service26.js exercises the SOS preview, return to the receiver, old rescue checkpoints, saved Clinic rewards, service panels and all seven wear levels in both combat positions. tests/campaign.js takes the physical receiver route with no Clinic clears and signs at the union hall. qa/briggs26.js covers broadcast and resume.

# R26B • Full Metal

qa/metal26.js covers six-slot migration, field leadership, ambush setup, Nine Minutes, saves, both builds, armour bonuses and front-line attacks. The signature, hunt, legendary, teamwork and quarters suites include the new crew member. The two new boss opening lines use subtitles. Their Briggs replies have audio cues.

# R26A • The Company Man

qa/briggs26.js tests the rescue, duel, both testimonies, three autosave boundaries, rehearsal isolation, quarters, support cooldown, load decay and rebuild.

# R25G • No Charge

qa/bit25.js covers rescue paths, failed calls, rewinds, bypass expiry, valve puzzles, campaign and rehearsal isolation, the Briggs conversation, gold and Patch progression.

# R25F • The Last Amen

qa/orra25.js solves all six seals with and without witnesses, checks voice cues, hints, undo, campaign rewards, autosave, the patrol bypass, Relay Station and the combined blessing.

# R25E • The Hollow Brood

qa/kesh25.js traverses six hive maps in rehearsal and campaign, solves all organs, checks the hunter, undo and revival, replays the first reward, verifies all three endings and restores the campaign autosave before testing ambush bonuses.

# R25D • Weight of Orders

The browser suite runs qa/atlas25.js. It completes all six operations at or below par in the simulator and campaign. Coverage includes invalid commands, undo, heat, hull loss, the rescue interlocks, both verdicts, campaign gates, duplicate medals, save recovery and shield application.

# R25C • The Third Voice

The browser suite plays qa/psy25.js with independent move sequences for six layouts, verifies the hint distances, tests wrong answers, all three secondary puzzles, the final scene, rehearsal isolation, save recovery, Senna recruitment and both ambush rewards alongside a cleared network.

# R25B • Ghost in the Wire

The browser suite runs qa/wire25.js. It finds routes through each grid, solves the locks and clears all six roots with the starter deck. It checks simulator isolation, rig switching, trace failure, archive extraction, replay payouts, auto recovery and a subsequent campaign battle.

# R25A • Field Operations
Run qa/field25.js via qa/verify.py to exercise both sets of readings across the six chapters, movement, wrong orders, payout, save recovery, field support, practice isolation and Briggs’s load limits.


R24D adds 12 boss speeches, 16 short cuts from the crew recordings, a new vocoded Bit outburst and a parking inspector. The latter two appear in the eleven-line argument on the Peregrine. Press P then Hear argument at the title. Dialogue volume and ducking apply to introductions.

Run qa/hunts.js through qa/verify.py. It traverses each seal route and plays all 12 weakened practice fights through the turn system. Campaign tests shorten encounters to verify defeat, retreat, first-clear checkpoints and all 12 weapon effects in regular combat. The title simulator and campaign have separate reward rules.

Press G at the title or in the field. The Legendary suite in qa/legendary.js checks the 24 stash mappings, unlock paths, all 12 linked effects, unmatched loadouts, saves and practice isolation. The atlas is assets/relics.webp. Run the verifier in a disposable working copy because it rewrites generated baselines.

## Specialisations

Press K on the title screen to test all six crew members against a three-enemy patrol. Each trial leads with the selected hero and leaves the rest of the squad unspecialised. Escape or Exit test returns to the tree. Simulations award nothing and cannot write campaign saves.

In a campaign press K while exploring or open Menu → Crew → Skills. Each recruit receives one point at level 1 and another at levels 3, 5, 8 and 12, including levels already earned. Each node costs one point. Choose a technique, then follow either branch to tier II to unlock the star. Five points buy five of six nodes. Tap a learned node to refund it after removing dependants. Refund clears the hero. Auto-fill follows a preset. Changing path clears that hero's draft. Apply all equips every draft and creates a checkpoint. Close discards edits. Manual slots remain separate.

Techniques cost two energy. Strike or Mind Spike restores one. Turn bonuses move the readiness gauge on its 0–100 scale. Shields stack up to 90 HP and Veil holds four charges. All bonuses reset between encounters. Boss, Break, Signature and Teamwork demonstrations keep their fixed loadouts.

Run CHROME=/path/to/chromium python3 qa/verify.py after building. Use an isolated browser profile. qa/skills.js runs both branches of every path, practice battles, checkpoint and manual round trips, and invalid allocations.

## R23 • Resonance

Open Ghost-Circuit-R25A.html offline, or extract the whole ZIP and open index.html with assets beside it. The save format is unchanged. Browser storage may differ by file. Use Saves to export from R22 and import the JSON here. Keep the original backup.

## Listen

From the cover use P, then Hear argument. It plays the eight lines automatically, waiting for each recording to finish. Continue after the last line. This shortcut grants nothing and never writes campaign progress. In a campaign, recruit Atlas, choose Quarters, then Chess. Inspect the board and the meter and challenge the move. The existing reward and replay rules are in R22-history.md.

I opens Mix. Changes to voice, music, battle call volume, music under speech, subtitle size and reading time persist locally where storage is available. Music under speech sets a percentage of the music level. Reading time adjusts how long Auto leaves text on screen without changing voice speed. The mixer pauses gameplay. Recent lines shows up to 80 lines in the current page session. It does not write transcripts to the save. In dialogue, use 1 to advance, 2 to replay and 3 for Auto. VOICE means playback started. TEXT indicates subtitles. TEXT • RETRY indicates a failed playback request. MUTED means voices are off.

## Coverage

New cues use a role and exact subtitle key, isolated start and stop times and 20 Hz speech envelopes in src/takes23.js. The takes continue the original game sessions. Bit has a vocoder effect to give the edits a common electronic sound. Original performances still vary somewhat. Orra's new performance was unavailable. Senna's new performance did not match his existing voice and was excluded. Their unrecorded lines and other text-only roles including Sol retain subtitles. Senna's optional local intro is still available.

qa/dialogue.csv lists source dialogue, template fragments and known recorded variants. Runtime text can be assembled from variables. The in-game playback status covers those cases. The inventory distinguishes assigned recordings from lines still awaiting listening review. qa/level23.json measures each new cue after MP3 encoding with a gated K-weighted loudness estimate and sample peak. In qa/resonance.js the browser checks actual chess playback, pause, replay controls and cue routing. Run tests with a clean profile and allow browser audio. Build with python3 build.py. The extended browser harness uses Playwright and Chromium. Older phase notes and performance reports are historical.
