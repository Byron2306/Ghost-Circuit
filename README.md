# Ghost Circuit • R40C The Final Cut

[Play Ghost Circuit](https://byron2306.github.io/Ghost-Circuit/?v=R40C) · [Device check](https://byron2306.github.io/Ghost-Circuit/device.html) · [Stability report](qa/R40B.md)

R40C extends the widescreen presentation to optional encounters and the final chapter. It also adds both Bay 13 hunt voices and times CALL HOME against the active crew recordings. See [The Final Cut](qa/R40C.md) for the test scope and remaining limitations.

R40B.3 gives Atlas a dedicated vocoder mix across 61 cues, reunites Senna’s clock and next-shift dialogue with his recruitment voice, and extends the backgrounds behind narrative cards on wide displays.

R40B.2 fixes Atlas’s cropped shoulder in widescreen dialogue, redraws the Sable City stalls and brings Senna’s voice back to his original male performance across the campaign, battle calls and cab ride.

Press **F** or click **Fullscreen** to toggle desktop fullscreen. **Esc** exits browser fullscreen. If the browser blocks the request, try **F11**.

On a 16:9 screen, the title and opening use the whole display. On ultrawide displays, the opening has wider framing and the title menu moves alongside the artwork. Exploration, dialogue and battles use the available width above the controls. Fixed-layout maps and puzzles keep their original proportions, with controls beside them on displays at least twice as wide as they are tall.

Run `python qa/fullscreen75.py` with Playwright and a local server. Set GAME_URL for a custom URL or BROWSER to firefox or webkit. The test logs the actual fullscreen size alongside the requested viewport.

## R40B Night Watch

The title artwork appears early with loading progress. If a download fails twice, **Retry missing artwork** keeps everything that already loaded. After a browser crash, reopen the game in the same browser profile and choose **Continue** to return to your last checkpoint.

The optional device check runs the same game and uses your usual saves. Expand **Night Watch** to see the latest reading and the previous one after a reload in the same tab. No performance data leaves your device.

## R40A The Long Road

If the Promise defeats you in Chapter VI, **Workshop** takes you back to the platform with your supplies restored. Spend your credits, check equipment and circuits, then try again. The fight and its rewards are unchanged.

**Continue** shows the room where you saved, including aboard the Peregrine. Winning Last Service now saves you back on the ship.

[Seven-chapter campaign results and test instructions](qa/R40A.md)

## R39C The Family Album

**More** holds secondary field actions. Keep an eye on **Quarters** for a highlighted crew scene. The Command Deck offers one optional visit at a time. A locked bond can take you straight to either unfinished cabin. Visits and replays leave your choices to you.

In Chapter VII, the deck map tracks the remaining memories. After the awakening, the **Family album** opens from the map and the first Cab Seven pickup. **Return** takes you back to where you opened it. Use **Back** to revisit a line, or **Revisit scene** at the transmission choice to see the answer again. Rewatching earns no rewards and commits no choice.

Run `python build.py` for the site and offline editions. With `CHROME` and `GAME_URL` set, run `python qa/family72.py` for field controls, cabin suggestions, the album and the final decision at phone and desktop sizes.

## Ghost Circuit • R39B.1 Leave the Meter Running

[Listen to the ending theme](https://byron2306.github.io/Ghost-Circuit/assets/meter71.mp3) • 2:30

The music starts when you answer MOTHER at the last turn. All three stops lead into the same performance. Move through the credits at your own pace. The gold line follows the music, and **Replay score** starts it over. The final chord fades to silence.

All three Senna ride variants now have audio and Replay. The two restored takes use pitch and resonance edits on their original recordings. The campaign mixer compensates for differences in track loudness while preserving the quieter pulse and lullaby.

Run `qa/meter71.py` against a local web build with GAME_URL and CHROME. It exercises all three Senna variants, checks the actual music files and verifies the ending transition, credits, replay and mute. The older voice test covers the original 111 cues separately.

## Ghost Circuit • R39B The Definitive Sound

**R39A • The Final Frame** fits the battle controls and bond grid into compact landscape screens, separates paired portraits, protects map labels from the checkpoint banner and eases attack movement. The opening has smoother camera moves and a fallback clock if playback stalls.

**R39B • The Definitive Sound** adds 28 Vex recordings across the six crossings, including both answers to Bit. The Mix panel has a separate effects level. Effects soften under dialogue and the outgoing gameplay score waits for the next cue to play before fading away. Saves and story decisions carry over.

Run `qa/final70.py` from the project root with GAME_URL pointing at the served web build and CHROME set to Chromium. Set FRAMES to a temporary directory to capture the 24 layouts and seven prologue frames for inspection. The test decodes the released Vex audio. Silent timed media stand in for the songs to test transitions independently of buffering. Use `qa/voice69.py` for the final ride and bond scenes.

## Ghost Circuit • R38E.1 The Long Way Home

The last ride now has 111 new speech cues, including Vex and MOTHER’s closing exchange, both transmission paths and all ten lines of Senna and Nýr’s **The Far Bank**. Turn **Voice** on for the cast and **Mix → Ship reader** on for narration, bond callbacks and the 16 cabin notes. **Replay** repeats the current line. No save conversion is needed.

Run `qa/voice69.py` with GAME_URL set on the served build to check decoded cue boundaries, bond coverage, rapid skipping, replay, muting and playback. The audio loads on demand.

Finish Chapter VII and take the waiting fare. If you already have a clear save, board the Peregrine and select **Cab Seven**. The Manifest overview shows your rides, stops and rematch progress after the ending.

- **Take the fare** alone or bring a recruited companion. Cabin decisions and watched bond scenes change the journey. A ride counts when you roll credits.
- **Other answer** previews the road after the opposite transmission. Your campaign choice, tickets, credits and XP stay intact.
- Two stops are available immediately. For the third, follow **Kin** through the four Arks and make a decision in the Graveyard. All three Graveyard outcomes have their own follow-up.
- **Last service** is a harder Interval rematch. Repeating the previous crew command heals the boss and advances its turn. Kits are restored after a win or loss. A clear lights the cab window.
- The new scenes use text, pixel animation and the existing soundtrack. The lullaby gives way to a character theme and then the title theme. Advance at your own pace. Use **Deck** to continue exploring.

Run `qa/home68.py` against the served web build with GAME_URL set to exercise the epilogue paths. The full-crew marathon below also plays a ride and fights the rematch.

## Ghost Circuit • R38D No Passenger Left Behind

Open **Command Deck → Manifest** during exploration. Start with **Available now** for a lead, a cabin visit or a conversation. Choose **Unfinished only** to clear completed entries from view. **Show hints** reveals more specific directions and puzzle clues for available content. Future destinations and unrecruited names remain hidden in the tracker.

- **Recruitment** reads your current save and offers shortcuts where the crew can act. You still play the encounters yourself.
- **Cabins** tracks each of eight personal stories in three steps. Return for **Afterward** to see what your decision changed. There are two versions per companion. Only your chosen version counts.
- **Bonds** tracks 13 pair scenes. Open a pair to check its requirements, replay a conversation or switch its combat bonus off without losing credit. One pair insists the rules of chess are negotiable.
- **Field ops, Hunts, Side quests and Discoveries** count assignments, weapon awakenings, regional work, cases and collectibles separately. A full category means the listed objectives are complete. Mutually exclusive endings and every line of incidental dialogue are outside these totals.

Existing saves retain credit for recorded decisions. Look for unread follow-ups in completed cabins. On the awakened ship you can check the Manifest and disembark to visit the cabins.

### Campaign checks

With the web build served locally and GAME_URL set, run `python qa/manifest67.py` for the seeded cabin, bond, spoiler and reload checks. Run `FULL_CREW=1 SPEND=1 python qa/marathon57.py` for an accelerated seven-chapter route with recruitment, equipment purchases and a final save restore. With seed 65 this route cleared the finale with upgrades. The same automated full-crew strategy without shopping fell in Chapter VI.

## Ghost Circuit • R38C The Price of Power

Open **Command Deck → Equipment** and select a crew member. On the awakened Peregrine, choose **Workshop** directly from the deck. A diamond beside Equipment means a shipment is waiting. Returning players keep their gear, credits, XP and legendary unlocks. Check Freight for rewards from earlier chapters.

### Get paid for playing well

A standard victory pays credits and XP plus one salvage. Earn another for each of three feats in that battle — defeat a species for the first time, spend a Spark, and complete a mission fight. The Archive tracks discoveries. Inventory shows the kit counter. After four standard victories without a medkit, the next one guarantees a drop. Scripted encounters with their own rewards still use those rewards.

The early credit curve stays intact. Large packs pay less per point of enemy health above 350 combined HP. Each Overdrive after the first costs 25 CR more. Skill points and XP thresholds stay unchanged.

### Buy, build or save for calibration

| Gear tier | Standard price | Catch-up price | Salvage to build |
| --- | ---: | ---: | ---: |
| I | 65 CR | 40 CR from Chapter III | 2 |
| II | 195 CR | 145 CR from Chapter V | 4 |
| III | 425 CR | — | 7 |

Buying costs credits alone. Building costs the listed salvage and 55% of the current credit price rounded up. The existing fare discount applies first. You can also make a medkit for one salvage or sell three salvage for 60 CR. Upgrades equip immediately and preserve fitted relics.

Each crew member with a weapon and armour can install a socket for 225 CR and five salvage. Switch freely between three circuits outside battle. One calibration improves all three options for that character.

| Socket | Induction · Spark hit | Capacitor · opening shield | Feedback · initiative when an ally spends your Spark |
| --- | ---: | ---: | ---: |
| I | +45% | 24 | 18 |
| II · Chapter III, both slots T2, 380 CR and 8 salvage | +50% | 30 | 22 |
| III · Chapter V, both slots T3, 740 CR and 14 salvage | +55% | 36 | 26 |

Try Feedback on Vex and Induction on Orra. Cast Arc Net, then let Orra cash in the Spark. Bit gets a shield if you put Capacitor on him. He will still invoice you.

**Freight** unlocks after each of the first six chapter endings and when MOTHER awakens. Pick one reward per shipment for the entire crew. Glass Meridian can teach Static Bloom and the Orchard can teach Oblivion. If you know the spell already, you can take seven salvage in its place.

Run `qa/price66.py` for workshop transactions, stored rewards, invalid saves, circuit effects and mobile layout. Run `qa/marathon57.py` with and without `SPEND=1` to compare an equipped party with the same route on standard gear. Both use CHROME and GAME_URL. The spending route claims all seven shipments and checks that the last save retains the claims.

## R38B Design Is Law

**Try this in your first fight.** Have Vex cast Arc Net on a pack, then let Bit hit a survivor. Look for the little cyan spark beside Vex. Bit gets extra damage and Vex gets one energy back. Or let Bit cast Mend on someone who needs it and give Vex the payoff.

- **Spark** works in formation battles, selected story encounters and all seven chapter finales. A fresh damage spell, a specialist attack, or a spell or specialist skill that actually restores health or adds shields can start it. Another crew member cashes it in with a regular attack, tactic, spell or specialist hit. It adds 25% of base damage to each hit and refunds one energy per command, up to three. Spending Spark cannot start another one. Limits and links leave it available.
- **Enemy reads** follow the actor across targets. Repeat Breach, Storm or the same offensive spell on your next turn and it builds pressure. Outside an Open window, its damage falls to 58% before Spark. Switch moves. A tactical strike or effective specialist shield can rescue a crew under pressure. L opens the log.
- **Spells** opens on a contextual suggestion. You still choose what to cast. Static Bloom into Oblivion punches through guard. A tactical status makes Starfall knock back initiative. The Lumen counter in Sable City teaches advanced spells.
- **Boss answers** include Arc Net against Toll Lock, Frost Wire on the Redactor during Whiteout, a sweep across both wings during Majority, Breakwater against Graft, and Starfall to pay the Tithe. Vary your actions against Déjà vu. Let two different survivors act in Dead Air. Save a thought for home.

### The people at our design table

*Design is law.* These are Byron’s creative heroes and the things we wanted a player to feel in Ghost Circuit and across the wider game portfolio.

| Inspiration | Where it lives in the work |
| --- | --- |
| Tom Hall · Anachronox | PAL made the interface feel like someone you travelled with. On the Peregrine, the question becomes whether the ship has been looking after you all along. And yes, a ridiculous companion gets to take himself completely seriously. |
| Hironobu Sakaguchi · Final Fantasy | A party assembled one stranger at a time. A summon that means something because you know whom you’re calling. |
| Warren Spector · Deus Ex | The same locked door is a different problem for Vex, Orra and Briggs. |
| Peter Molyneux · Populous and Black & White | A world that remembers what you did and carries on while you’re away. Bullfrog’s Syndicate also belongs here for squad tactics under corporate rule. |
| Bruce Shelley, Rick Goodman and Ensemble Studios · Age of Empires | The pleasure of seeing individual jobs fit together, from a settlement to a four-person field team. |
| Sid Meier · Civilization | Spend the last energy now or buy someone else a better turn? |
| Ron Gilbert · Monkey Island | A good joke can teach you the rules of a puzzle. A chessboard can tell you everything about Bit and Atlas. |
| Al Lowe · Leisure Suit Larry | Give the most undignified person in the room absolute confidence in his own charisma. |
| John Romero, John Carmack and Adrian Carmack · early id Software | The joy of fast feedback, readable silhouettes and a room that announces trouble as soon as you enter it. |
| Gary Gygax · Dungeons & Dragons | Character classes, distinct party roles and the pleasure of developing a character into someone only your decisions could have produced. |
| Richard Garfield · Magic: The Gathering | Asymmetrical abilities, tactical interactions and emergent combinations that make a system richer than the sum of its rules. |
| J. R. R. Tolkien · The Silmarillion and Middle-earth | The foremost influence on Byron’s fantasy worldbuilding: languages, myth, cultural histories and civilizations with lives beyond the immediate story, especially in Tales from Tir Gwind and the Albios legendarium. |
| H. P. Lovecraft · cosmic horror | The unease of confronting intelligences and realities beyond human comprehension. A major influence on Surround Me and the cosmic theology of Tales from Tir Gwind, with echoes in Ghost Circuit’s ancient mysteries. |

**Music** owes a creative debt to Nobuo Uematsu for tunes you associate with a friend, and Akira Yamaoka for the unease of a machine humming in an empty room. **Art** takes inspiration from Yoshitaka Amano’s otherworldly elegance and Chris Metzen’s weight and scale. Cyberpunk 2077 and Alien vs. Predator are also in the mix, from the street implants to the moment a corridor starts to feel like a throat.

These are inspirations. The creators and studios above aren’t affiliated with Ghost Circuit.

**A note from Nyr**

“I witnessed the first division of a living cell. I will not be taking questions about the bicycle wheels.”

*GLUB GLUB.*

### Combat checks

Run `qa/marathon57.py` with CHROME and GAME_URL set for the accelerated story route. SEED defaults to 65. LEGACY=1 runs the older control strategy, which can lose. `qa/law65.py` rotates each of 16 specialisations into a practice party with three unspecialised allies, including hypothetical early recruits. It checks the active skills with legal point budgets through six boss victories and the scripted erasure in VII. The marathon covers CALL HOME and the ending. Use `qa/crucible55.py` for the comparison between basic attacks, repeated Salvo/Rend and coordinated tactics.

## R38A The First Shift

Start with New shift. With a campaign save, Continue moves to the first slot. Archives holds the opening, crew gallery, practice chapters, hunts and simulations. Use Settings to turn off Chapter I guidance.

In Selene, open Dispatch to follow a lead, walk to shops, read Field notes or take Lost fare. Move manually to cancel automatic walking. Routes can be interrupted by battles. Open Dispatch again to resume. The Cab licence awards 80 CR once for landing Arc Net on a group and following Vex’s Breach with Orra’s Storm. Trace signal is optional at the relay.

Run qa/shift64.py against a local web build with CHROME and GAME_URL set. It checks both fare outcomes, returning saves, the relay, route tracking, a shop and the two combat stamps at desktop and portrait sizes. qa/marathon57.py covers the main story without requiring the new optional content.

## R37F Aurora

Nine learned spells and sixteen active specialisations now use individual effects. Casting and impacts follow the existing turn clock. The display totals weapon echoes per target, shows actual recovery and shield gains from techniques, and draws numbers over the effects. All sixteen legendary weapons have visual accents and the fourteen existing hunt awakenings add gold seals.

CALL HOME follows the crew voices through the genetic song, the Ark opening above the planet, the strike and dawn. Original call timing, linked Arks, replay, skip, restoration, damage and lockout rules are preserved.

Run qa/aurora63.py against the web build with GAME_URL and CHROME set. It exercises both motion modes and two viewport sizes. Set AURORA_SHOTS to an existing directory for samples. Use qa/mother29.py and qa/kin48.py for Chapter VII progression and save checks.

## R37E Ensemble

All eight crew members have four-frame strikes, casts and damage reactions. Close attacks advance while support abilities stay back. Individual colours and shapes follow each performer into the solo, duet and trio cutaways. Replays still use the original combat clock, including fast playback, and reduced motion bypasses the new animation layers.

Run qa/ensemble62.py with CHROME and GAME_URL set. It checks the 96 WebP cells and exercises eight signatures and fifteen links in normal and reduced motion at desktop and portrait widths. The remaining combat checks are in qa/impact61.py, qa/hostiles60.py and qa/marathon57.py.

## R37D Impact

Enemy attacks now cut from anticipation to a dedicated contact pose. Every damaged target in a group recoils. The 76 R37C bestiary slots have strike and recoil sheets, the 14 hunts and two opening foes have recoil art, and eight mission enemies have new idle, strike and hit poses. Existing bespoke boss and R37B strips take priority.

Encounter and victory wipes use the outgoing frame. Focus lines, impact shards and finishing blows follow the combat clock. Reduced motion skips these effects. Run qa/impact61.py with CHROME and GAME_URL set to check the 200 new cells, 108 attack/recoil pairs and both wipes at desktop and portrait widths.

## R37C Hostile Design

The remaining 76 bestiary slots have new illustrations. Wingbeats, undulation, hover and attack motions use the battle clock. The eight R37B enemies keep their own pose strips. The seven chapter bosses use new ready, anticipation, contact and recoil frames, including a second form for the Interval. All 14 hunts and both early encounters have attack art. The Picker and Bailiff Zero now use transparent cutouts in the hunt gallery, on the map and in combat.

Run qa/hostiles60.py against the web build with CHROME and GAME_URL set. This checks 128 atlas cells, roster coverage, boss phases, hunt renders and reduced motion. Campaign and rules regression tests are in qa/marathon57.py, qa/boss54.py and qa/crucible55.py.

## R37B In Motion

All eight leads have four-frame field cycles. Vex retains her front and back views. Pier Nine mirrors Senna’s gait, the awakened ship uses the same crew sheets and the four Ark maps animate each step. Street crowds gain a squid merchant, an augmented worker, a projected commuter and a cargo bot.

Razor Jackal, Mind Squid, Hex Rotor, Widow Bloom, Wick Spider, Ash Novice, Hour Spider and Empty Coat have new ready, wind-up, attack and recoil poses. The rest of the roster uses the existing illustrations with shared combat cues. The Interval contracts around its core. Reduced motion holds the new effects still.

Run qa/cast59.py with GAME_URL pointing to the served build and CHROME pointing to Chromium. It checks atlas coverage, motion settings and combat rendering at desktop and phone widths.

## R37A The Definitive World

Sable’s four interiors now have illustrated clues, a chef and a medic. Eight counter scenes cover the equipment, item and spell menus and Glass Meridian vendors. Shop controls and prices are unchanged.

The field renderer fits new architecture to solid regions of the tile map and keeps only the current area plan. Watch the two canal districts, the Cathedral aisle and the deck inlays aboard the Peregrine after awakening. Reduced motion holds new light and reflection effects still.

Run qa/world58.py against a local web build with GAME_URL and CHROME. It renders all 41 field zones at desktop and phone viewport sizes, checks facade placement against walkable tiles, exercises the eight shop scenes and visits the seven ship bays. qa/marathon57.py runs an accelerated campaign separately.

# Ghost Circuit • R36B One Long Journey

Six crossings and the ending now use 64 new dialogue cues. The cast for these scenes is Bit, Copy, Kesh, Atlas, Briggs, Orra, Senna and MOTHER. The voice bank includes alternate routes and uses the main voice volume, mute, replay and dialogue animation systems. These are new performances. R38E.1 later added the coda and R39B added the Vex crossing lines.

The Interval now shows Signal Locked at full resonance until the crew has answered. CALL HOME appears when it can actually be used.

With the web build served locally, set GAME_URL and CHROME for the Playwright Python tests. qa/marathon57.py starts a fresh shift, uses the normal navigation and combat systems, rescues Briggs, follows all six crossings and checks the Chapter VII ending autosave. This is one accelerated route with sound off. qa/crossings57.py separately checks each new cue in Chromium with sound enabled.

# Ghost Circuit • R36A One Long Journey

Start **New shift** for the full story. After Selene, travel on or stay to finish local jobs. **Command deck → Quests** separates the campaign from the local signal. Visiting the Ark early no longer advances a fresh campaign. The title screen and save confirmation show your story chapter even when you travel back.

Six animated crossings follow the chipped cup on the dashboard of Cab Seven. Your answer to Bit travels with you to Chapter VII. Quitting during a crossing restarts that conversation on Continue and preserves an answer already given. Quests lets you revisit recorded crossings from the field. These scenes use the dialogue system without new studio recordings.

Existing campaigns continue from their current milestones. Earlier crossings and the first seat decision are never invented for an old save. Chapter practice stays separate.

Browser checks in qa/journey56.py cover interruption, replay, travel and old progress. qa/campaign54.py stages chapter objectives, takes all four Selene departures and follows the campaign handoffs through VII.

# Ghost Circuit • R35D The Crucible

In ordinary patrols and the seven main boss encounters, **L** shows resistances and weaknesses. Strike, Mind Spike, Salvo and Rend share one pressure meter across the entire enemy formation. Five hits trigger Punish in patrols and Chapter I, three in Chapters II–VI and four against the Interval. A multi-target attack counts once.

| Defence | Resists (−35%) | Weaknesses (+20%) |
| --- | --- | --- |
| MECH | Rend | Breach, Storm, Arc Net, Frost Wire |
| BIO | Salvo | Strike, Rend, Breakwater |
| PSI | Strike | Mind Spike, Salvo, Oblivion |

A mark, tactical setup or break bypasses type resistance. After two uses of Salvo or Rend, further uses of that move lose at least 65% of normal damage before rounding. Rend healing falls from 22 to 4. Changing targets or taking a healing turn preserves pressure.

At full pressure, repeated basics and the two specialist attacks deal 32% damage against boss formations and 72% against patrols, before other defences. Incoming direct attacks hit harder. Bosses after Chapter I accelerate as the crew keeps repeating the pattern. The Quorum and First Mouth also gain 25 initiative on entering Punish.

**To recover**, land an offensive tactic, Breach, Storm, Anchor, a damaging spell or another damaging move outside the four listed above. This clears pressure and adaptation. Answer a phase threat to earn two Open attacks with a 35% bonus to direct attacks, Salvo or damage spells. Signature animations and CALL HOME keep their own damage rules. The regional patrol memory still applies independently.

**Practice** via Boss practice or Simulations → Intelligent Opposition. The browser test in qa/crucible55.py compares four strategies across six fixed boss encounters. Chapter VII uses its own story and summon test in qa/mother29.py.

# Ghost Circuit • R35C Breaking Point

Choose **New shift** once, then **Continue** to follow one campaign through all seven chapters. On the field, take the unlocked departure or open **Command deck → Quests**. You can stay to explore. Your latest campaign save keeps your crew, equipment, local patrol memory and decisions. The title’s **Chapter practice** menu groups the separate II–VI saves and VII rehearsal. Existing practice banks stay separate. Older instructions below that refer to a chapter shortcut start in this menu.

Every Pier Nine outcome continues. If the ship is still under corporate control, board Hangar 12, recruit Atlas and Kesh and take the bridge. If you already liberated it, the lounge receiver awaits. The receiver leads to Briggs, the Collector and Deck 12. The Redactor opens the flight to Glass Meridian. After the Tribunal choose the Orchard directly. Subsequent departures lead to the Cathedral, Pier Nine and the awakened ship. Starting over asks before replacing an existing campaign autosave.

**Boss practice** includes all seven encounters. The phase banner shows how many crew commands remain. Open **L** for the penalty. Beat the two-command deadline to push the boss back 32 initiative. Phase thresholds stop excess damage. Save your biggest hit until the threat is resolved.

| Chapter | Threat | Response |
| --- | --- | --- |
| I · Port Authority IX | Toll lock | Break or Breach the loader |
| II · The Redactor | Whiteout | Mark or isolate the core |
| III · The Quorum | Majority | Damage both surviving wings or take them out first |
| IV · First Mouth | Graft | Rend the core or apply Bleed or Blight |
| V · The Vicar | Tithe | Spend three energy or Invoke |
| VI · The Promise | Déjà vu | Change commands or Anchor |
| VII · The Interval | Dead air | Rotate between survivors, then recover the crew’s memories and CALL HOME |

Browser checks in qa/boss54.py and qa/campaign54.py use GAME_URL and CHROME. They exercise practice victories, phase gates, chapter callbacks and save reloads. The handoff fixtures jump between completed objectives. qa/mother29.py covers the final encounter and summon.

# Ghost Circuit • R35B The Art of War

In battle choose **Tactics**. Pick an enemy before opening the menu. The initiative preview estimates the next four actors at current speed. The log (L) shows active effects, crew combinations and combat history. Try **Simulations → The Art of War** for both new lineups, or use the three Intelligent Opposition drills.

Each order takes a turn and one energy. A setup lasts for two actions by the affected enemy. Use the partner’s tactic on the same target while ◆ is visible to consume the setup for 34 extra base damage and the finisher below. A different setup replaces it. The first name in each row acts first.

| Pair | First → second | Reverse order |
| --- | --- | --- |
| Vex + Bit | Clean Room heals 30 and clears poison | Blackout delays all enemies by 30 |
| Orra + Senna | Waking Dream drains 45 initiative and gives allies 18 | Requiem shields each survivor for 24 |
| Kesh + Atlas | Kill Box strips guard and delays all enemies by 20 | Feeding Frenzy heals survivors by 25 |
| Briggs + Nýr | Cambrian Bloom restores one energy per survivor | Demolition strips guard and shields the lowest-HP survivor for 50 |

Vex and Bit can sever a link at either end. Orra weakens hits and removes guard, Senna weakens and slows, Kesh inflicts Bleed, Atlas pins, Briggs amplifies Strike and Mind Spike, and Nýr inflicts Blight. Residual damage leaves one HP for a finishing move.

Use **Relay** to give a standing ally the next action, or **Cover** to cleanse poison and add 45 shield. For three enemy actions, **Rush** gives 25% extra speed at the cost of 20% more direct damage taken. **Bulwark** trades 15% speed for 30% less direct damage taken. These effects reset each fight. Scripted splash damage and special objectives retain their existing rules.

# Ghost Circuit • R35A Intelligent Opposition

Try **Title → Simulations → Intelligent Opposition**. The three repeatable drills put Atlas, Kesh, Vex and Bit up against a fresh Bastion, a Relay prepared for Salvo and a Pincer prepared for Rend. Drills leave campaign saves alone.

| Formation | Watch for | Counterplay |
| --- | --- | --- |
| Bastion | The shield covers allies against Strike. Shield Ram guards the opener. | Mark the shield or its protected target. Rend cuts through cover. |
| Relay | Jam Link costs the victim 24 initiative. | Interrupt the link before a charged ally loses their turn advantage. |
| Pincer | Crossfire hits for 165% base damage. | Breach either end of the link or take one attacker down. |
| Duel | A lone survivor loses linked attacks. | Check for Parry before committing Kesh. |

Look for the gold link and the ring around the intended victim. The finisher waits for a crew command and spends its own turn. If the leader falls, two survivors regroup into a Pincer.

Ordinary patrols track Salvo and Rend separately in six regions. Each use raises the in-fight reading by one. At two, Scatter cuts Salvo damage to wings by 45% and Parry cuts Rend damage to the leader by 45%. Mark the relevant foe to bypass its stance, or have the specialist switch actions to cool their reading by two. Other crew turns won't fool the patrol.

Check **Archive → Patrol reports**. After victory, each regional score rises by one for a single use or two for repeated use, and falls by one for no uses. Scores stay between zero and three. Retreats and simulations teach nothing. Existing saves begin with a clean record. Scripted encounters and legendary hunts keep their own tactics.

# Ghost Circuit • R34C Unfinished Business

Open Command deck → Quests → Unfinished Business, or World → Unfinished Business aboard the Peregrine. Iona, Tavi and Merrin can also point you to their leads in person. Each traveller has two clues, one puzzle at each site, and a final decision. The cases run independently.

| Investigation | First site | Second site |
| --- | --- | --- |
| A Bed for the Dead | Sable City | Cab Terminal |
| The Counterfeit Sun | Hangar 12 | Nave of Wires |
| A God in Lost Property | Ash Shore | Platform Zero |

Walk to evidence from the local case file. Once you have reached a later chapter, Recover recording allows you to solve an earlier clue from anywhere. A wrong answer gives a hint. Confirm closes a case and pays its reward once. Close all three cases and awaken MOTHER to investigate Cab 07. Your answer changes CALL HOME and adds a line to the Chapter VII ending.

R34C also keeps the selected field contact when walking through a crowd, shows the Kio discount in Equipment and counts Peregrine exploration towards the 90-tile galaxy clock. Saves carry partial travel progress. Rehearsal progress is temporary.

Run qa/unfinished51.py with GAME_URL pointing to a served index.html and CHROME pointing to Chromium. Repeat qa/world49.py, qa/galaxy50-run.cjs, qa/kin48.py and qa/mother29.py for continuity checks. The tests use chapter fixtures. The new scenes use text and existing effects.

# Ghost Circuit • R34B.4 The Galaxy Endures

The Living Galaxy adds evolving settlements across all seven chapters, the travelling NPCs Iona, Tavi and Merrin, and fourteen regional incidents. Open Command Deck → World (also available aboard the Peregrine) to track regional developments and respond to incidents. Travel and exploration advance the deterministic world clock; settlement appearances and migrant locations reflect arrival history. Incident receipts, crew memories and Long Fare decisions persist through campaign saves. Rehearsals remain isolated.

The R34B.4 continuity pass fixes migrant labels and interaction routing, advances regional time through exploration, migrates older saves, and guards repeat or stale incident resolutions. Run `node qa/galaxy50-run.cjs` from a fresh web build to exercise the Chromium fixtures. The release run passed 283 checks across seven chapter fixtures and 128 Long Fare reply combinations. Dedicated new voice recordings, full continuous campaign playthrough and measured mobile performance remain outstanding.

# Ghost Circuit • R34A The Persistent World

The Long Fare starts three tiles west of Sable’s south entrance. Find Kio, Ada, Mara Vale and Copy at Sable City, Hangar 12, Cab Terminal, Ash Shore, Nave of Wires and Platform Zero. Look for a gold diamond. The last call reaches the Peregrine in Chapter VII.

Open Command deck → World or select World on the ship. Answer missed calls in order, replay conversations, check the effects of your replies and read the crew’s memories. Existing saves start with no replies and retain the world record derived from their decisions. In Chapter VII rehearsal these replies last only until you leave. Choose Send reply to commit a decision. Replays use the current campaign history and never pay out again.

The crew recalls your answers during the Interval. Completing all seven calls changes MOTHER’s closing words according to your final reply and whether you broadcast or keep watch. After the battle you can also find her message in the seventh World entry.

Run qa/world49.py against a served web build with GAME_URL and CHROME set. It exercises arrival fixtures, both reply paths, campaign restore, permutations, combat effects and rehearsal isolation.

## Ghost Circuit • R33G The Things Between Galaxies

Choose Chapter VII → Skip scene → Awake preview for a rehearsal. Choose Shelter or Listen and open Kin. For permanent progress, continue from Chapter VI and recover the three gold memories aboard the Peregrine. Open the door in the mess. Existing awakened saves can go straight to Kin.

Walk to the four signals or use Kin to route to a gate. Cross and use arrow keys, WASD or tap a direction. Space or R shifts the tide. Find A and B, use their testimony at C and bring the survivor at R home. Records, awakened hearts and rescues persist in campaign saves. Returning to an Ark starts at its gate.

Petitions pair the passengers for bonus resonance and stronger CALL HOME protection. Visit the Family album. After the Interval, return to Deck and open Kin → Graveyard with all four hearts awake. First crossing and Hunt are optional. The Empty Cradle decision is permanent. All four rescues unlock the third choice.

Run qa/kin48.py and qa/mother29.py with Playwright, CHROME pointing to Chromium and GAME_URL pointing at the served index.html.

## Ghost Circuit • R33F The War of Memories

Select Chapter VI, choose Orra’s outcome and Answer. On Platform Zero use Map → Underpass. Each of the six districts has a booth. The original three witness trials open Last Departure and the three payphones open Staff Kitchen.

Listen to Rain and Copper. Record a route to the white X on either side. Every successful step or wait costs one beat. Extra waits on X can give the other self more time. Choose Play and reach the second X on the final beat. Use arrows or WASD, Space to wait, E to play and Z to undo. Tap a direction on the active board or use the D-pad, A to play, X to wait, Y to undo. Recordings reset on exit. Completed synchronisations and discoveries persist.

Collect the gold paper boat in each Rain maze for letters and paired rewards. After each sync check Traces. With Senna leading, follow the signal in Rain and Copper and use R on the street to shift. Find both halves of each passenger. Command Deck → Quests tracks the reunions and letters.

Return to Underpass after all six syncs. Night school responds to the original chapter ending. Six boats unlock the third reply, so collect them before choosing if you want that option. The Inspector hunt is optional. Use Anchor before Punch Out or destroy the two ticket moths. New scenes use text and sound effects.

Run python qa/platform47.py against the web build with GAME_URL and CHROME set. The test exercises the six paired routes, retries, all twelve passenger traces, endings, the hunt, saves and legacy loading.

## Ghost Circuit • R33E The Machine Cathedral

Select Chapter V, choose Kesh’s outcome and dock. From the Nave of Wires use Map → Penny Chapel → Commune. Each of the seven original districts now has a service portal. Ward Zero requires three god encounters. Collect the three black candles to reach the Reliquary, and visit First breath for the High lift.

In Technomancy, rotate pipes to carry current from S to L. Do not power a red cross. Include V for optional testimony and permanent invocation upgrades from paired petitions. Tap a tile or use arrows and E to rotate, Space to test. The controller uses the D-pad, A to rotate and X to test. Reopening a chapel resets loose tiles. Completed lamps, testimony and rewards persist. Reloading returns you to the surface.

Check Roll call in each lit chapel for a hidden parishioner. Lead with Orra to follow the signal and hear them from farther away. The service lift connects lit chapels. Command Deck → Quests tracks progress. Return to Penny Chapel at seven lamps for Orra’s vigil, the Tithe hunt and a decision about the missing second. Seek seven testimonies before choosing to unlock every option. The Vicar’s original ending remains independent. New scenes use text and sound effects.

Run python qa/vespers46.py with GAME_URL and CHROME set to test the browser build.

## Ghost Circuit • R33D The Black Orchard

Select Chapter IV, choose a hearing outcome and land. On Ash Shore, open Map → Cinder Reef. Each of the six groves contains one descent. Kesh can track an unfinished root from anywhere in its grove. The existing lullabies open Still Nursery and the Black stump opens the route to the First Mouth after the three original memories.

Use arrows, WASD or tap a direction to move one cell. Wait with Space to change the tide, use Q to see three future hunter positions, and press E on a landmark to use it again. Controller controls are D-pad, X to wait, Y to sense, A to inspect and B to return. Avoid both the current and next hunter cells. Its path passes through walls. Keep the gold grub safe all the way to the bottom gate. Recordings, completed altars and rescues persist. Surfacing or loading resets the local route and any unsecured cargo.

Read two shell recordings in each chamber. Use the altar to restore a memory. The Quest log tracks three paired salvage quests. With six memories, return to Cinder Reef for Channel 40, a transmission decision and an optional hunt. The third transmission requires all six rescues. The original chapter ending changes Kesh’s reply on a later listen. New story scenes use text and sound effects.

Set CHROME and GAME_URL and run python qa/undertree45.py against the web build. It checks routes, clues, rescues, receiver choices, the Listener fight, reward persistence and save compatibility.

## Ghost Circuit • R33C Glass Meridian

Choose Chapter III → Broadcast or Go dark → Land, or continue the campaign. At Cab Terminal open Map → Last Dispatch. Jobs → Night Census routes you to any of nine venues. Check Command Deck → Quests for evidence and district ownership.

Move with arrows, WASD or the D-pad. Use E to inspect a marker, or tap a label or its matching button. Evidence saves immediately. Reloading places you on the street. Errors increase Crown heat unless an earlier infiltration covers you. Each permanent vote changes local broadcasts, removes patrols, scans and random encounters, and earns a faction reward. At nine seats return to the Mint of Names relay. The largest faction proposes a charter. A three-way tie also offers Nine Voices. The original Tribunal story remains independent.

Run qa/civic44.py against the web build with CHROME and GAME_URL set to test all nine routes, the election and save continuity.

## R33B Beyond the Atmosphere

Select Chapter II → Derelict Ark to enter Hangar 12 at level four in the Chapter II preview slot. Or visit the Peregrine in the existing campaign. Atlas and Kesh still have their original recruitment encounters. Visit the lounge receiver for Bay 13 after departure. Existing ledger shortcuts skip ahead to the Choir.

Open the map on each of the three decks to route to investigation sites. Command Deck → Quests tracks the evidence. Punch Out, One City of Air and Dead Air are optional. The brass tags at Suit 17, Glass lung and Flight spool open Car Seven at Hangar 41,25.

In Car Seven, trip both breakers and reach X. Use the arrows, WASD, controller or on-screen directions. Ring with E, Space or the action button. The porter advances every other move. Leaving or reloading resets the pursuit. The outcome is saved once you choose, with a follow-up in the Choir on either ledger route.

Run qa/derelict43.py with CHROME and GAME_URL set for the browser regression. Use python build.py --web to generate just the Pages entry point.

## Ghost Circuit • R33A Neon Rebirth

### Selene and the last train

Explore the Noodle House (24,34), Night Clinic (49,34), Radio Zero (12,28) and Last Tram (59,39). Open Command Deck → Quests to review discovered clues.

- A Seat for Mum follows a journey across midnight. The punched ticket opens a service line to four regions. Use the South lift at 36,12 to ride back.
- Night Shift begins with a thermos at the Noodle House or a request at the clinic.
- The Weather Band links the Dish, Votive, Nest and Manifest to the Radio Zero mixer. Order the sounds, then choose who gets the recording.

Run `qa/selene33.py` with CHROME and GAME_URL set to exercise room exits, save round trips, the four tram routes and both radio decisions.

Begin The Light Tax at the Sable City meter (39,48). Follow the elevations in Command Deck → Quests. Use Bit’s scan to identify the clinic circuit. Six new Vex lines play during this job. See qa/coverage41.json for the current dialogue audit.

## Phase I • Director’s Cut R32C + R32D

R32C + D adds 259 optional ship readings for logs, transcripts, nine Glass Meridian jobs and changing puzzle hints, and remasters 247 legacy cues. Use Mix to switch the reader off. Bay 13 now stages both participants, with Replay available. Try A Cup for Nobody, The Fourth Beat and Soft Landing in Simulations. The original cast remains audible wherever available. Several NPCs share the ship narrator. Earlier takes can still differ in timbre. See qa/coverage39.json for subtitle-only lines and dynamic prefixes outside the literal dialogue audit.

Choose **Simulations → The Sovereign Tide** to see Nýr aboard the Peregrine. The auction rehearsal is under Crown. R32 adds 230 more voice cues and per-line levels for older direct calls. Some performances remain from previous sessions.
Extract the entire offline ZIP and open index.html in a browser. Keep assets beside the HTML. The web game and local files use different storage. To move a campaign, export a JSON copy from Saves, import it here and save after loading. Keep the exported file.

* **C** opens the Command Deck while exploring on foot. Use Q/E or the controller shoulders for tabs. Escape returns to the field.
* **?** opens contextual assistance. On the title screen it opens the simulation library. Choose Illegal Opening to watch the chess scene or Peregrine to investigate it.
* Choose a teammate in Crew to inspect or change your lead. Swap position selects a second teammate to exchange places. The first four enter combat.
* Equipment and Skills link to the existing forge and skill tree. Inventory handles mist. Quests shows field evidence and chapter guidance. Bonds opens cabin stories and pair scenes. Archive filters the bestiary. System holds saves and sound settings.
* Ten spoiler reels use the actual dialogue and never award progress. They start on Auto and hold on the last line. Replay restarts the performance. Exit reel returns to Simulations.
* Four additional banks replace 137 performances across ATLAS (53), Bit (32), Senna (29) and Kesh (23), including some of the initial 99 cues. Older performances can still differ. Some NPC and generated lines remain text only.
* Run `python qa/screening.py` with GAME_URL and CHROME set to exercise each reel and verify storage isolation.
* Run `python qa/phase1.py` with Playwright and a local server on port 8731. Set GAME_URL to override the test address.

## R30A + R30B • Foundation & Continuity

[Play Chapter VII](https://byron2306.github.io/Ghost-Circuit/)

## Foundation and Continuity

The sprite sheets are prepared ahead of launch. The battle cache keeps up to 96 frames and 2,097,152 pixels. Audio tracks release idle decoders under pressure. The Chapter VII speech bank loads on its first cue.

Save files keep their existing browser keys. Version 16 adds integrity checks. Older records migrate on the next write. Each campaign or preview bank keeps a manual save, a checkpoint and one previous copy of each. Continue picks the newest readable record. Use **Saves** to choose another or export a JSON file before changing browsers, clearing storage or switching between web and offline editions. Backups share the same browser storage. Import loads a run after confirmation. Save it to keep it.

Changed exploration state checkpoints every 15 seconds and when the page goes into the background. A deck checkpoint resumes at your feet with the selected crew member. Disembarking returns to the field. Combat and unfinished puzzles resume from the previous checkpoint. Avoid playing the same bank in multiple tabs. When another tab writes to that bank, export your run or reload the save.

With Playwright installed, run `python -m http.server 8729` and `python qa/foundation30.py` from the repository root. The test uses fresh browser contexts and isolated storage.

## The Things Between Galaxies

Choose **Chapter VII** on the title screen to rehearse with all eight recruits. That session never writes a save. To keep your rewards, use Chapter VII at the Chapter VI epilogue or load a completed VI save and choose Chapter VII while exploring. The autosave records solved memories and the awakening. Disembark to change formation or make a manual save.

Walk freely with WASD, arrows or the controller stick. Hold Shift to run. Tap the deck to walk or tap a console to approach it. E or the first action button approaches and operates the current station. Q cycles recruits. M opens the chart where a destination plots a walk through the ship. Escape leaves the deck. Re-entering starts at the mess with puzzle progress intact.

Chapter VII has a 70-cue voice bank, including branching memories and all eight full-length summon lines. Replay repeats a spoken line. The short summon omits the crew roll call. MOTHER and Vex’s mother use separate voices. The web release streams its game assets and buffers the voice bank for accurate seeking. The offline build embeds its assets and staggers sprite decoding after parsing.

Visit the nursery, orchard and voiceprint in any order. The pressure lock and outer skin are optional. Return to the mess to wake MOTHER. Shelter gives another protected hit. Listen gives 15 starting resonance.

Switch attackers, heal, revive, breach and combine attacks to reach 100 resonance. CALL HOME appears among the active hero’s commands. It pierces defences, revives and restores the field team, fills signature charges and shields against direct hits. Each battle permits one request. Legendary hunt damage is capped at 23% of maximum HP. The Interval requires a memory sequence before the finishing blow. Mark before Unname, then use Remember and Call Home. The first clear awards 1,000 credits and 300 XP. Repeat invocations offer a short version.

Build with `python build.py`. Extract the complete Ghost-Circuit-R35A-Intelligent-Opposition-offline.zip and open its index.html. Leave the assets folder alongside it so voice and music can load from disk on demand. The legacy `--single-file` export requires substantially more browser memory and may crash on constrained devices. Use `GAME_URL=http://localhost:8000/index.html python qa/mother29.py` against a local web server for the chapter test.

# Ghost Circuit R28 • The Long Way Home

[Play on GitHub Pages](https://byron2306.github.io/Ghost-Circuit/)

Tap the title artwork or press T if autoplay is blocked. Meet the crew previews all eight themes, including Nýr. The same tracks follow crew inspection, quarters and personal missions. Complete Vex’s cabin story and return to the deck for The First Lullaby. Leave Music and Voice enabled to hear her occasional synthesized humming in quiet areas. The fourth fragment unlocks after Chapter VI.

Bad Odds, Good Company plays during ordinary encounters. Hostile Takeover covers bosses and legendary hunts. Nobody Takes My Children follows The Promise in Chapter VI, with an extended combat loop and the return of the lullaby at the midpoint transition. The prologue keeps its synchronized score.

Build both the web entry and standalone R28 with `python build.py`. Run `python qa/music28.py URL` against a server supporting HTTP range requests to exercise playback. Set CHROME to a local Chromium executable if needed.

## R27T • The Sovereign Tide

Press R in Glass Meridian and pick Nýr’s auction to recruit him. The title-screen rehearsal does not change saves.

# Ghost Circuit R27A + R27B • Corporate Occupation

Press **R** or choose **Crown** in Glass Meridian to use the resistance network. At the title, R runs a separate rehearsal with all seven operators. The campaign uses the crew you have recruited. No new game required.

Crown watches the streets in six districts. Central Exchange, Night Market and Cab Terminal remain safe. Step on a red tile to risk a scan. Mist conceals your movement. Each liberated district stops reporting. Walk south from the tram to meet your contacts at (36, 36) in Bell Gardens, Halo Foundry, High Court or the Undertow safehouse.

* Choose a lead and solve the checkpoint. A forged pass skips one test. A disguise absorbs one scan. Both are sold through Undertow, where you can also lie low for free.
* Move one tile at a time with WASD, arrows, directional taps or a controller. Space waits. Red shows current sightlines. Amber predicts the next sweep. The W5 hunter adjusts its pursuit to your move.
* Reach the gold diamond and return to OUT. Optional **R** relay squares let a second, different operator copy evidence and contribute their ability. Use Relay or R there. A copy earns 80 extra credits and opens a file under Intel.
* Three unblocked scans force withdrawal. Retry or change lead. Heat, purchases, consumed cover, evidence and completed jobs persist. An unfinished floor restarts at the checkpoint.
* A public extraction earns 200 credits and raises heat twice. A quiet one earns 100 credits, two kits and reduces heat twice. A clean run removes one additional level. Completed jobs cannot pay out again.

| Lead | Entry test | Inside |
|---|---|---|
| Vex | Flip paired relays | Disable cameras |
| Bit | Dispatch by countdown | Absorb two scans |
| Orra | Reverse a machine prayer | Turn the drone beam into shelter |
| Senna | Order a guard’s memories | Freeze and misdirect patrols |
| Kesh | Find heat and a pulse | Cross vent grates |
| Atlas | Sequence three loads | Break interior walls at the cost of one heat on deployment |
| Briggs | Trace the signatories | Pass patrols and gain one block when wanted |

# Ghost Circuit R26C • Service Life

Board the ark at Pier Nine and answer the southwest receiver in the Peregrine lounge. Crown’s bill contains a distress call. Rescue the three workers, beat the press and sign either testimony to recruit Briggs before the Collector fight. Return to the receiver to continue. No Clinic clears are required.

* For a quick start choose **Chapter II → Bay 13 SOS** at the title. It uses the Chapter II preview slot. Broadcast and Go dark still skip ahead to Deck 12.
* Already past the Collector? Press **Shift+B** while exploring to catch up. Previously signed crew and unfinished Bay 13 checkpoints carry over.
* Open **Shift+M → Rig parts** to inspect Bit’s work. Each distinct Clinic rescue earns a permanent mechanical part. Earlier rescues count, even before Briggs joins. Replays and gold ratings never duplicate parts.

| Clinic call | Part | Load retained per use |
|---|---|---|
| Factory rig | Original | 50% |
| Last fare | Bronze bush | 55% |
| Hull breach | Oil wick | 60% |
| Ghost limb | Ratchet pawl | 65% |
| Open season | Piston seal | 70% |
| Bad faith | Thrust race | 75% |
| The twelfth | Split collar | 80% |

The combat rig lasts three Ram or Brace uses at stock settings and seven with every repair, assuming enough energy. Load rounds down to the nearest half tonne. Front-line Pile Driver uses the same wear rate. Rebuild restores 100 T. The original rescue and press duel use pre-repair hardware. The rig never permanently expires.

## Full Metal

**Press J at the title and select 14 • Health and Safety Violation.** Leave combat speed at normal for the full launch and punchline. In a fight, put Briggs and Atlas in the first four using Formation. With two Resonance each, open Teamwork on either partner’s turn. Atlas throws Briggs through the entire enemy line, breaks every guard and resets the selected enemy’s initiative.

* Press U then 7 to preview Industrial Revolution. At three Resonance it smashes guards, delays surviving enemies and restores 100 T.
* Use K for Breaker or Bulwark. Each branch has six nodes and up to five points. Use G to pair Overtime with Union Made for personal shielding or Shop Steward with Picket Line for crew shielding. Both configurations use Third Shift and Deadweight.
* Visit Briggs’s machine shop in Quarters (P) for Nine Minutes. Finish both partners’ stories to unlock each of his six bond scenes. Enable a bond to add 20 shield to both partners when they perform their technique.
* Find The Picker and Bailiff Zero on the fourth page of Hunts (Y). Victory awakens the matching weapon. The title previews do not grant campaign rewards.
* Choose Briggs as field lead to dismantle evidence housings or pull pins before an ambush. Previously recruited saves keep Briggs and gain his equipment slots on load.

## Recruiting Briggs

Press **Shift+B** at the title for an unsaved rehearsal. In Chapter II use the lounge receiver or **Field Files → Bay 13**. Rescue three workers before lockdown, fight the recovery press and decide where Briggs will testify. Each stage autosaves.

* Walk with arrows, WASD or taps. Stand next to a worker to lift. Every lift halves the safe load. Use **U** to undo and Hint for a route. In the duel, watch the next move and save your strongest Ram for the vents.
* Move Briggs into the first four to use the rig on his own turns. In reserve, choose **Briggs** on an ally’s turn to trade that action for Ram, Brace or Rebuild. Take a regular crew action between calls. Every fight starts with 100 T. At less than 25 T rebuild before using force.
* Union testimony strengthens Brace. Open broadcast boosts Ram and bypasses guard. Visit Briggs in Crew or the Peregrine to review his rig and talk in his bunk.

## No Charge

Use **Shift+M** or **Field Files → Clinic**. Rehearse all six calls from the title without affecting saves. Open the clinic while walking to put Bit in charge and start the campaign chain. Each successful call autosaves, adds a medkit once and raises Patch by 1 HP for every standing ally, up to 40. Save all 18 to open Briggs’s private channel.

* Select a bed and clear its sockets from left to right. Each tool costs a turn. A surge takes two ticks instead of one. Complete a bed on its last tick to save it. Attach the free bypass once to protect one bed during the next two turns.
* Operate with arrows, WASD, buttons or adjacent taps. Stitch contacts 1–3 in order and exit at X before charge runs out. A switch (!) swaps which valves you can cross. Thread cannot cross itself.
* Undo with **U**. Hints, rewinds, rewiring and wrong tools cost the gold star for this attempt. Restart triage for a fresh attempt. **Esc** leaves an unfinished call.

## The Last Amen

Press **Shift+R** or choose **Field Files → Rites**. The title screen offers a disposable rehearsal of all six rites. During a campaign recruit Orra at the Temple of Static first. Entering the nave makes her field leader. Each completed seal opens the next relic and autosaves. Leaving a puzzle resets its current moves.

* Hear the prayer, listen to the private memory and choose an answer. Restore a god’s voice before solving its seal to gain a witness. A muted seal can be revisited. Use numbered buttons, **U** to undo or **Hint** for one legal step toward a solution. **Esc** returns to the nave.
* Each seal grants 75 credits once and lets Orra lead you past one random patrol in the corresponding chapter. The Portress also opens a peaceful route through Relay Station if the sentry is still there.
* After six seals, choose a party shield or an opening turn gauge boost in random battles with Orra. Six witnesses let you take both. Change the blessing at Last Amen.

## The Hollow Brood

Press **O** at the title to explore all six chambers in rehearsal. In the campaign, recruit Kesh in the Peregrine’s Seed Vault. Press **O** while walking or select **Field files → Hive**. Kesh leads without changing the battle formation. His green scent trail points toward the nearest unread investigation site in the current area.

* Use **B** to reveal hidden threads and expose mimics. Press it again to predict three hunter moves. Each step advances the hunt. A bite costs one heart if you enter the creature’s current or next position. **Q** sheds a decoy that freezes the hunter for two moves. **U** rewinds. Move with WASD, arrows or a tap on an adjacent sac.
* Solve the organ at **P** to open **G**. Take **H** through the gate for 60 credits once per chamber. Nectar (+) restores three hearts once. A mimic (!) bites. Each extraction autosaves in the campaign. Abandoning the current chamber discards its unfinished run.
* Finish six chambers to make a choice at the eye. Collect six memory husks to unlock a third answer. With Kesh in the active squad, the choice affects random encounters. Revisit the eye to change it.

## Weight of Orders

Press **X** at the title for all six siege simulations. To restore the war record in a campaign, recruit ATLAS and Kesh aboard the Peregrine, then press **X** while walking or use **Field files → Siege**. ATLAS takes the lead without changing the combat formation.

* Each successful command advances one turn. Aim and inspect freely. Red lanes fire on this turn. A tower showing 1 is about to fire. Vent to block incoming damage and cool the reactor. The turn target affects medals only.
* Move with WASD or arrows. **J** aims a rail shot, **L** aims the crane. Follow either with a direction. **K** stomps adjacent guns and barricades. **R** vents, **H** opens intel and **U** rewinds. Touch users can select an action and tap in that direction. The pilot guide includes controller bindings.
* Rescue all amber pods, hold all plates down and reach E. In the last two missions destroy all guns too. Solve the final hydraulic rescue without tilting the frame.
* Extraction autosaves the completed operation. Each one adds 3 shield to ATLAS and Kesh in random battles when deployed. Meeting par earns 75 credits once per operation. The last decision determines the public record. Exiting mid-operation discards that attempt.

## The Third Voice

Press **Z** at the title to rehearse all six mindwalks without touching your saves. In the campaign, recruit Senna at **Sable City (36, 33)**, then press **Z** while walking. On touchscreens, choose **Field files → Mindwalk**. Senna takes the lead and keeps the battle formation intact.

* Use WASD or the arrows. Senna collects 1 and returns to A. His echo collects 2 and returns to B. Both must finish on their doors together. The upper row of arrows shows your move and the lower row predicts the echo. Walls can stop just one mind.
* Press **H** to hold the echo for one step, twice per walk. **U** rewinds a move, including any hold spent. Hint computes a route from the current board. A controller uses directions, A to hold, X to undo and Y for hints.
* Reconstruct the event from both memories. Choosing truth gives allies 12 extra starting action points in that chapter’s random fights. Planting comfort grants one Veil charge instead. The choice saves immediately. Replay to change it. Leaving an unfinished walk discards that attempt.
* After one campaign walk, use **Suggestion** to make one enemy in the next roaming patrol lose its first action. Complete six walks for The Seventh Chair. The witnesses remember your decisions.

## Ghost in the Wire

Press **B** at the title for an isolated six-network simulator with 600 practice credits. Press **B** while walking to put Vex in front and reach the current and earlier networks. On touchscreens use **Field files → Netrun**. The crew stays in formation.

* Move one link with WASD, the arrows, a controller direction or a tap. Solve **K**, recover **A** if you can, then fight **G**. Puzzle mistakes cost no trace. Use Hint or Reset freely.
* Red tiles add trace. At 100 the run ends. Spend 3 RAM to cloak past one patrol or red tile. A repair well (+) restores hull and RAM and clears 50 trace.
* Surge spends RAM. Pulse and Guard bring it back. Jam cancels the incoming attack. Fully blocking a hit also stops its secondary effect.
* First victory pays 100 credits and grants 12 shield per ally in local random battles. Extracting each archive pays another 65 once. Buy and fit rigs between runs. Purchases, completed roots and extracted archives autosave in campaign play. Exiting mid-run discards that attempt.

## Field Operations

Press **V** or tap **Field files** at the title to rehearse a case with all six crew or try Briggs’s rescue drill. These simulations leave your campaign untouched. Briggs is a prospective recruit with a dossier and a mechanical rig simulator.

While exploring, **Q** cycles recruited leads. **V** opens field actions, the local investigation and Briggs’s file. The left and right controller bumpers cycle leads and open the panel. Changing leads keeps combat formation intact. Each map has one shared use of field support. A single ambush preparation can be pending at once. Bit supplies a kit and Kesh grants cover immediately.

Select **Case**, pick a site and choose **Track** in its district. Approach the diamond and interact. Choose either available specialist. Read all three sites to unlock the reconstruction, then decide whether to publish the names for 160 credits or protect the witnesses for two kits. Cases are optional. Decisions, lead, evidence and spent actions are stored with the campaign. A partial answer can be retried without a cost.

| Chapter | Investigation | District |
|---|---|---|
| I | Air on credit | Selene Expanse |
| II | The fourth voice | The Choir |
| III | One heart, twelve debts | Central Exchange |
| IV | Patent pending | Ash Shore |
| V | A god on lease | Nave of Wires |
| VI | Shelter designation | Platform Zero |

Press **Y** at the title, pick a contract and choose **Watch intro**. The White Rook is the third contract on page three. In a hunt, challenge the boss or walk onto its tile. Enter advances, 2 replays the line, 3 skips to battle and Escape returns to the lair. Retries go straight to combat.

[Play Ghost Circuit](https://byron2306.github.io/Ghost-Circuit/)

Choose **New shift** to begin. Use WASD or the arrow keys to move, Enter to interact and F for fullscreen. To continue a downloaded game, export your save from the old copy and import it through **Saves** on the website.

Press P at the title and choose Hear argument for the voiced chess scene. Press I for sound, subtitle settings and conversation history. Choose Deck to visit all six cabins. Press P while walking in a campaign for persistent quests and bond rewards. Read qa/NOTES.md for save transfer and controls.

Open index.html in the extracted folder, keeping assets beside it. Press N on the title screen for the Night Post tour, or while walking in a campaign for your letter log. H opens Boss Practice, J opens Teamwork and U opens Six Signatures. Read qa/NOTES.md for controls, testing and save transfer.

Run `python3 build.py` from this directory. Open Ghost-Circuit-R26B.html in a browser. The game runs offline. Python 3.9+ and its standard library are enough to build it.

For GitHub Pages, commit the regenerated index.html and any changed assets alongside the source. The game is ready to publish from the root of main. The gh-pages branch also contains a runtime-only snapshot of R26B. If publishing from that branch, copy index.html, assets and .nojekyll to its root on each release and update version.json.

The files under src share one browser script scope and load in order.json order. Edit them in place. The build writes each {{assets/filename}} token as a resource reference. src/loader.html unpacks the embedded resources into local object URLs. Use WebP artwork and MP3 sound to keep the same media formats when replacing art or audio. Clip mappings live in roles18.js, systems.js, theatre.js, dialogue.js and voice16.js. Match role and text together when editing dialogue.

## Legendary Hunts

Press **Y** at the title for practice, or during exploration for campaign contracts. Crew → Hunts also opens the board. Switch pages with Previous or Next. Each contract shows the recommended level, the weapon owner, the boss affinity and a counter. Bring the owner in the first four formation slots. Practice supplies a separate level 16 squad with matching gear.

Walk with arrows or WASD, or tap a tile. Touch seals 1, 2 and 3 in order to uncover the story and cut starting boss HP by 20%. Approach the boss or choose Challenge to fight at any time. The second phase starts at half health. Check the intent display before committing your action.

| Owner | First hunt | Second hunt |
|---|---|---|
| Vex | Vesper · Red Rain Roofs | The Switchboard · Chapel of Calls |
| Bit | Collector 07 · Terminus Zero | Roadkill Rex · Mile Minus One |
| Orra | Saint Nobody · Basilica of Dust | The Unmaker · Coil of Origin |
| Senna | Mother Brine · Reservoir of Names | The Sleepless · Room 000 |
| Kesh | Crown of Larvae · The Wax Parliament | The First Mouth · Garden of Teeth |
| Atlas | The White Rook · Castle Endgame | Aphelion · Last Orbit |

Campaign victories unlock the weapon and record its awakening in the current checkpoint. Use **G** to fit it and **K** to learn its matching technique. A star marks the awakened command. The full armour set adds its existing linked bonus independently. Save manually to update your manual slot. Hunts restore medkits and return to the same map position. Rematches and practice award no extra loot.

The field renderer uses six new families of textures for existing dungeon floors, walls, trim, pillars and hazards. Map collision, entrances and story triggers remain unchanged.

## Legendary equipment

Press **G** on the title screen to try any build. Pick a portrait and one of the two paths, choose **Fit matching**, then **Test build**. For custom skill allocation, start with K, edit the tree and choose Legends. The trial uses the selected hero’s gear and a standard supporting squad.

Press **G** while exploring or choose **Menu → Gear → Legends**. The armoury is also available at weapon and armour shops. Fit one weapon, one headpiece and one body piece per recruit. Equipment is free to swap. **Apply all** saves everyone's gear to a checkpoint. Apply skill changes separately in K. Save manually to update a manual slot.

Each weapon modifies a regular move. Helmets grant 9 starting turn gauge and suits grant 14 starting shield. Wear both for a set bonus. Match the weapon with the active specialisation and both armour pieces for a diamond beside the linked technique. The combat log records the weapon by name. Shop damage and defence upgrades remain in force.

| Crew | First path weapon | Second path weapon | Armour set |
|---|---|---|---|
| Vex | Red Shift | Dead Letter | Afterimage |
| Bit | Meter Maid | Tow Away | City Permit |
| Orra | Bell of Ash | Schism | First Liturgy |
| Senna | Stillwater | Pale Moon | Lucid Sea |
| Kesh | Milk Teeth | Root Thread | Old Hunger |
| Atlas | Rook | Long Division | Iron Parish |

Every piece has a named stash location. The same pieces unlock from weapon or armour tiers, enemy type kill counts, or levels 3, 5, 7 and 12. Any one condition is enough. Complete a personal quest in the Peregrine to unlock that character’s entire collection. Existing saves get credit automatically.

## Specialisations

Press K on the title screen to test all six crew members against a three-enemy patrol. Each trial leads with the selected hero and leaves the rest of the squad unspecialised. Escape or Exit test returns to the tree. Simulations award nothing and cannot write campaign saves.

In a campaign press K while exploring or open Menu → Crew → Skills. Each recruit receives one point at level 1 and another at levels 3, 5, 8 and 12, including levels already earned. Each node costs one point. Choose a technique, then follow either branch to tier II to unlock the star. Five points buy five of six nodes. Tap a learned node to refund it after removing dependants. Refund clears the hero. Auto-fill follows a preset. Changing path clears that hero's draft. Apply all equips every draft and creates a checkpoint. Close discards edits. Manual slots remain separate.

Techniques cost two energy. Strike or Mind Spike restores one. Turn bonuses move the readiness gauge on its 0–100 scale. Shields stack up to 90 HP and Veil holds four charges. All bonuses reset between encounters. Boss, Break, Signature and Teamwork demonstrations keep their fixed loadouts.

## Opening

Choose New shift to watch the 36-second prologue and start the story. The Opening button on the cover plays it without starting a game or changing saves. Press Space or P to pause and resume. Escape skips. The Music and Sparks switches control sound and motion. The prologue uses four paintings in film19.webp, the title in logo19.webp, and score19.mp3. All assets are embedded. The separate MP4 is optional.

Ira and Sol now share a blue, tentacled family design. Ira’s 12 recorded lines include the Last Post quest and its ending. Sol remains subtitled. Bit has 42 additional cues covering directions, credit pickups and save receipts. Mother has eight new lines. R23 adds 91 recorded cues, including all eight lines of the chess argument.

## Conversations

Start a New shift to hear Vex and Bit. Use Enter, E, Space or 1 to continue, 2 to replay a line and 3 to toggle Auto for this conversation. Auto pauses on the last line and cannot answer choices. The Sparks control reduces motion.

The six crew members and nine supporting portraits use separate animation frames. Special encounters and other transmissions can use the existing chapter artwork. Embedded performances work offline. Some clips cover part of a subtitle. The voice slider beside Voice adjusts all prerecorded speech and saves the level locally. R20B never hands an unrecorded line to browser speech. TEXT indicates a caption without a voice cue. Some secondary characters, dynamic messages and new Senna and Orra lines remain text-only. Senna’s optional custom introduction still uses its local clip or a link tone. Voice OFF keeps animated subtitles.

The conversation director lives in src/theatre.js. The packed volume tracks in src/levels.js drive the speaking frames at 20 samples per second. Run python3 sync.py with FFmpeg installed only if replacing the dialogue audio, then rebuild. Run tests/theatre.py with Playwright for a browser smoke test.

## Voice checks

The R20B cue bank in src/roles18.js holds 380 recorded lines. Kesh has 59, Senna and his other selves have 69, Vex has 63, Bit has 99, Orra has 52, Atlas has 18, Mother has 8 and Ira has 12. Earlier takes for other lines still play through the same volume control. Some changes of delivery and register remain between sessions.

Use tests/voices.py with Playwright and Chromium to verify the bank against the decoded track durations and animation levels, then exercise rapid replay, speaker changes and volume. See voice-checks.txt for the measured range of per-cue gated loudness estimates in LUFS on each new exported mono track. Peak values are linear sample amplitudes. The measurements cover the original 318 R18 cues. Run tests/opening.py to verify cinematic controls and the new conversations.

## Desktop and mobile

Open the downloaded HTML directly in a modern browser. Press F or select Fullscreen. Escape leaves fullscreen. If the browser blocks the request, use its native fullscreen command. The field, combat and dialogue views expand horizontally while menus and the original title painting retain their framing. Mobile layouts keep touch controls.

Use Meet the crew → Vex → Voice reel for the new performance. The reel includes story dialogue from all six chapters. Voice controls all voices. Calls independently mutes combat and victory lines and remembers that preference in browser storage. Sparks reduces motion and effects.

The desktop layout lives in shell.html and desktop.js. Battle surfaces, shadows, contact positions and sprite frame caching are in battle16.js. Vex uses assets/vex16.mp3 with the timings in voice16.js. The build uses only local resources.

## Saves

Use Saves from the field to save manually or export a JSON file. The campaign and each chapter shortcut have their own records. The most recent manual or automatic record takes priority when resuming. Each new manual save keeps one previous manual backup. Checkpoints record field changes and extended walks, plus the later chapter decisions. Battles resume from the previous checkpoint. Title → Saves → Import lets you inspect an exported snapshot before loading. Choose Save now afterwards to keep it in that browser. Existing R14 exports and R13.1 records can be read when the browser exposes the same local storage. Browsers can isolate local files by path. Back up old game files before changing paths.

## Balance and controls

Use C for the crew menu and G on Gear for modules. Select a module to change a crew member's stats. Grounded resists venom and energy drain from standard enemy traits. Reflex trades health for turn speed. Bulwark does the opposite. Overdrive purchases are limited to eight per run. Earlier boosts remain intact. Stats grow every third level after level 11. Fight adjustments are in balance14 in systems.js. The default first four party members fight. The remaining crew provide assists.

## Optional route checks

Install Python Playwright and its Chromium browser for the scripts in tests. Run each with Python after building. They use a fresh browser context, accelerate battle turns, suppress most random encounters, and inspect internal state. They cover selected routes with prepared party states. They are not a full start-to-finish playthrough or a measure of human difficulty.

## Chapter VI

Start with Chapter VI on the title screen for an isolated save, or import a completed Chapter V JSON save and choose Pier Nine in the Cathedral. R15 reads R14 exports. Keep the R14 copy if you plan to revert. The older game cannot read the new chapter.

Use R or Shift to switch between Rain and Copper. The western clue belongs to Rain and the eastern clue belongs to Copper. Bridges change with the memory. Switch on solid ground. Notes collects testimony, and Map can walk to a selected landmark. There are three investigations, playable in any order. Senna leads when the chapter starts. Anchor costs one energy and targets the central witness while it lives. It cancels that witness’s next special move. It also marks and delays the target.

Chapter VI lives in src/memories.js. Zones 35–40 and enemies 72–83 are appended to the existing tables. The mission names mind1 through mind4 identify the four story fights. The station backdrop, sprite sheet, voice reel and score are embedded from station.webp, anomalies.webp, the voice18S reels and piernine.mp3. The optional CHROME environment variable in the test scripts accepts a custom Chromium executable path. The route test exercises all three choices from one shared pre-decision snapshot.


## Display checks

Run tests/display.py to check screen sizes, fullscreen and sample battles. Run tests/frames.py to check enemy and crew sprite frames, mouse targeting and voice playback. Screenshots are written to the working directory. The tests require Playwright with Chromium. Each script launches a fresh browser.

## R32E • Cast audit

The 12 remaining voice18 banks have revised levels and lip movement. 88 recorded ship readings have individual character processing across 26 roles. These share source performers. The Mix reader toggle now applies to the remaining ship readings. qa/coverage40.json separates direct routes, processed readings and narration. Its 16 missing lines and auction lines 6, 20 and 21 (zero-based) remain subtitled. Dynamic prefixes are outside those counts.
