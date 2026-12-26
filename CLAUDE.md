# Atrain's Games: how this repo works

A static GitHub Pages site with a home screen and one folder per game. No build step. (The repository is `atrains-games`. All links inside the site are relative.)

- Since 21 Nov 2026 the site has only two games, You're the Ref and Call the Play (Aidan removed Draft Room, Trade Desk, Box Score Detective and Beat the Bookie).
- `index.html`: the home screen, "Atrain's Games", with one card per game. Old `?play=1` and `?day=N` links redirect to You're the Ref. To add a game, give it a folder and add a card.
- `engine.js`: shared by every game. Draws the six playing surfaces and plays keyframed scenarios. Do not change it for a routine new day.
- `youre-the-ref/index.html`: the You're the Ref game UI, leaderboard client and day loader (preview any day with `?day=N`).
- `youre-the-ref/slates/day-N.js`: the six plays for day N. Day 2 was 19 Nov 2026 in US Eastern time, and N goes up by one each calendar day. The site loads today's file at midnight Eastern; if it is missing, it falls back to the newest earlier day. So publishing tomorrow's file tonight is safe: it does not appear until midnight.
  Older instructions written before 20 Nov 2026 call these files `slates/day-N.js`, `slates/latest.js` and `index.html`; they mean the ones inside `youre-the-ref/`. There is no `slates/` folder at the root, and none should be created.
- `call-the-play/`: the second game (see the last section).
- `tier-maker/index.html`: Tier Maker (added 12 Dec 2026, Aidan's request). A standalone tier-list tool, not a daily game: starts with Las Vegas casinos, visitors make their own lists (saved in their browser) and share them with `?list=` links that open as the visitor's own copy. No slates, no engine. New list has a Topic box (since 12 Dec 2026): it searches Wikipedia's API from the visitor's browser (CORS via `origin=*`), reads the best "List of ..." article and fills the items (tables first, then bullet lists, grouped by section when there are 2 to 8 sections, max 150), plus built-in quick picks (NFL/NBA/MLB/NHL teams, fast food chains, pizza toppings) in `PRESETS`.
- `pip-counter/index.html`: Domino Pip Counter, Best train solver (exact longest-trail search, reads tiles from a photo) and Mexican Train scorecard (added 24 Dec 2026, Aidan's request). Standalone, not a daily game. Counts pips from a photo in the visitor's browser (no AI, no upload). Calibrate tab (added 25 Dec 2026, Aidan's request) learns each number's pip color and the best detection sensitivity from a corrected photo, saved as named setups (tile set + surface, colors carry over by tile set name; dark tiles read as a negative) in localStorage `pip-sets`, chosen one in `pip-set`; both photo readers then flag halves whose count and color disagree. Scorecard keeps a wins tally (since 25 Dec 2026) in localStorage `pip-wins`, one entry per finished or ended game keyed by game id, sets unfinished games aside in `pip-saved`, and copies the whole scoreboard as a `#score=` link. Shared by link only: it has no card on the home screen.
- `history/index.html`: Past Days (added 21 Dec 2026, Aidan's request). Lists every earlier day of both games and links to `?day=N`. It updates itself from each `slates/latest.js`, so a routine new day needs no change here, but never delete or renumber old slate files. Any `?day=N` that isn't today's day is a past game: it saves the first score in `ytr_history` / `ctp_history` (localStorage) and never changes the streak or posts to the leaderboard.
- `leaderboard/Code.gs`: the Google Apps Script behind the You're the Ref leaderboard (already deployed; do not change).
- `tools/check.js`: `node tools/check.js` validates every You're the Ref slate. Must pass before pushing.
- `tools/stills.py`: `python3 tools/stills.py N /tmp/out` screenshots You're the Ref day N in headless Chrome (optional, needs playwright). Add a third argument `call-the-play/` for the other game.

## Adding a day

Create `youre-the-ref/slates/day-N.js` and set `window.YTR_LATEST = N` in `youre-the-ref/slates/latest.js`. The slate has exactly six plays in this order: NFL, NBA, NHL, MLB, PGA, LAX (men's lacrosse). Copy the structure of the newest existing slate. (The site shows day min(today, YTR_LATEST), so raising YTR_LATEST early does not reveal the new day before midnight.)

Rules for every play:
1. Pick a real, counter-intuitive or obscure rule. Never reuse a rule already used in any earlier slate (read the earlier slate files first).
2. Verify the ruling with a web search against the league's official rulebook or official rules site before writing it. `law` must cite the rulebook and rule number you verified. If you cannot verify a ruling, pick a different rule. Never write a ruling from memory.
3. Players are numbered circles: Blue is team `"a"`, Red is team `"b"`, goalie `"gk"`, official `"ref"`. A hockey goalie is drawn yellow; a lacrosse goalie is drawn in the defending team's color (Red by default; set `gkTeam: "a"` on the play if Blue is defending). No real player names, team names or logos in the play itself.
4. Exactly one option is correct. Wrong options must be plausible.
5. Plain wording a casual fan understands. No em dashes.
6. `clip` is optional: only a real https link to the league's own site or official video rulebook showing a real example, found by search. Leave it out otherwise. Never invent a URL.

## Play format

```js
{ id: "nfl-short-unique-id", sport: "nfl", league: "NFL", title: "Short title", dur: 4.6,   // seconds of animation
  view: [x0, y0, x1, y1],            // world rectangle to show (see coordinates)
  good: 1,                           // optional: green ruling stamp (use when the surprising answer is "it's allowed/it counts")
  setup: "One or two short sentences shown before the play.",
  caps: [[0, 1.5, "Caption..."], [1.5, 4.7, "Caption..."]],   // [from, to, text]; must start at 0 and cover dur
  after: "The question, shown when the play ends.",
  actors: [ { team: "a", n: "22", k: [[t, x, y], [t, x, y, 0, "lin"]] }, ... ],  // keyframes; default easing is smooth, "lin" is linear
  ball: [[t, x, y, height], [t, x, y, height, "arc", peak], ...],                // "arc" adds a lob of `peak` height
  marks: [ { t0, t1, type: "label", x, y, text: "FUMBLE!" }, { t0, t1, type: "ringAt", x, y }, { t0, t1, type: "ring" } ],  // t1: 9 = stays until the end; "ring" follows the ball
  options: ["A", "B", "C"], answer: 2, stamp: "TOUCHBACK",
  why: "The ruling in 1 to 3 short sentences.", law: "NFL Rulebook · Rule 8, Section 7, Article 3",
  twist: "One sentence: how a small change flips the call." }
```
Pro lacrosse: a lax play set in the PLL gets `arc: "pll"`, which draws the PLL two-point arc (2024 PLL Rulebook, Section II.G: 13 yards from the centre of the goal line at goal line extended, straight up the field until 15 yards out, then a 15-yard arc across, with straight lines back to the end line). A Championship Series play (13-yard semicircle) gets `arc: 13`. College and high school plays get no arc. Keep a two-point shooter's spot on the correct side of the line.
First-down line (since 17 Dec 2026, Aidan's request): NFL plays draw a yellow line to gain across the field. Call the Play reads it from `sit[2]` ("3rd & 4 · Red 38", or "Red: 2nd & 6 · Blue 7" when Red has the ball; the offense always attacks the top) and shows it only when the ball starts at or up to 8 yards behind that spot; goal-to-go, kicks and coin tosses get none. Any NFL play can set `fd: <world y>` to draw it (You're the Ref plays have no down and distance, so add `fd` when the play is a scrimmage down) or `fd: false` to hide it.
Optional actor objects: `{ shape: "stick" | "glove" | "ball", from: t, k: [...] }` (a thrown hockey stick, a thrown glove, a second golf ball). `sunkAt: t` on a golf play makes the ball drop into the hole at that time. A `{type:"timer"}` mark exists for golf (see day 1).

Length limits (enforced by check.js): option 34 characters, stamp 16, law 60, why 260, twist 120.

## Coordinates (y grows down the screen; the scoring end is at the top)

- **nfl** (yards): field is x 0 to 53.33. End line y=0, goal line y=10, then the N-yard line is y=10+N. Goalposts on the end line at x 23.6 to 29.75.
- **nba** (feet): half court x 0 to 50, baseline y=0, basket at (25, 5.25), three-point arc radius 23.75, half court line y=47.
- **nhl** (feet): rink x 0 to 85, end boards y=0, goal line y=11, net centred at x=42.5, blue line y=75, centre line y=100.
- **mlb** (feet): home plate (100,190), first base (162,126), second (100,63), third (38,126), mound (100,129.5). Foul lines run from home through first and third.
- **pga** (metres): close-up of a green, hole at (1.0, 0.75). Typical view about 1.7 wide.
- **golf** (Call the Play, since 8 Dec 2026, Aidan's request): a whole hole from the golf live page's hole diagrams (23aatrain.github.io/prop-card/golf-live.html), kept in `golf-holes.js`. Set `sport: "golf"` and `hole: "albany-7"` (course id and hole number), or `hole: { id: "albany-2", yds: 148, pin: "R" }` for a different tee length or a flag on the left or right edge. World units are the diagram's: 260 wide, 440 tall, tee at about (130, 404), green at the top around y=64. `node tools/hole-spots.js` lists the holes; `node tools/hole-spots.js albany-7` prints the tee, the flag and fairway points by yards to the green (use `GOLF.spot(id, yards, across)` for points left or right). Views must keep the canvas shape: whole hole `[-63, 0, 323, 440]`, approach (top half) `[-10, 20, 270, 339]`, tee (bottom half) `[-10, 121, 270, 440]`. Use `golf` for any full shot (tee shots, lay-ups, approaches, recovery) and pick the hole whose layout fits the source's situation; set `sit[0]` to that hole number and keep the setup's wording true to the diagram (Albany has waste areas and palms, not tree-lined fairways). Putts and chips stay on the `pga` green close-up. New course on the golf page: clone github.com/23aatrain/prop-card and run `node tools/import-holes.js <clone>/golf-data/courses.json` (old courses stay, so old slates keep working).
- **lax** (yards): field x 0 to 60, end line y=0, goal line y=15 with the goal at x=30 (crease radius 3), restraining line y=35, midfield y=55.

MLB fielders: number them by position (1 pitcher, 2 catcher, 3 first, 4 second, 5 third, 6 short, 7 left, 8 center, 9 right), exactly one of each. Never put an outfielder (7, 8, 9) on the infield dirt at the start of a play, or it looks like a fifth infielder. All three outfielders are always on the field: start them on the outfield grass, for example left (32, 14), center (100, -12), right (168, 14), and use a view wide enough to show them, such as `[-20, -40, 220, 234]`. Infielders (3, 4, 5, 6) must stay in fair territory on the infield dirt the whole play (a first baseman holding a runner stands just behind him, not out past the bag in foul ground). `check.js` and `check-ctp.js` enforce this.

**Full teams (since 1 Dec 2026, Aidan's request).** Every team shows its correct number of players on the field. Both checkers enforce it.
- NFL: 11 Blue and 11 Red on every play, kicks and returns included (full line, backs, receivers; full defense with line, linebackers, corners, safeties). Use a full-width view such as `[-6, -4, 59.33, 52]` or `[6, y0, 50, y0 + 52]` so everyone fits.
- NBA: 5 and 5.
- NHL: 5 skaters a side, plus the defending team's goalie (`gk`) at the net in view. The other goalie is at the far end, out of the picture.
- MLB: the fielding team has all nine (see above). The batting team shows only the batter and any runners.
- Lacrosse (half field): 6 Blue attackers, 6 Red defenders and the goalie (offside rules keep the rest in the other half).
- Golf has no teams.
- If the situation really is short-handed (a pulled goalie, a penalty, a penalty shot, captains at the coin toss), give the play `short: "reason"`; the count check then only stops more than 6 hockey skaters a side.
- Players who are not in the action still stand in realistic spots and may drift a little. Keep them out of the ball's path and off the other players.

Captions: the page now keeps each caption up for at least about 0.27 seconds per word plus 1 second (the play slows to match), so keep captions short; about 20 words is the most a caption should hold.

Keep the ball's path clear of players it is not supposed to touch, keep every actor and label inside `view`, and keep labels away from the top-left corner (league chip) and top-right corner (Watch again button).

## Before pushing

Run `node tools/check.js`. If Chrome and playwright are available, run `tools/stills.py` for the new day and look at the images. Commit and push to `main`. Do not change the leaderboard address in `youre-the-ref/index.html`.

## Call the Play (second game, in `call-the-play/`)

In the `call-the-play/` folder of the site. Same engine (`../engine.js`), same play format and coordinates, but the player is the coach: each play sets up a decision (go for it, punt, kick, go for 2, clock management) and the right answer is the one published win-probability research favors.

- `call-the-play/index.html`: the game page (a copy of the You're the Ref page with a situation strip and no leaderboard). `call-the-play/slates/day-N.js` registers on `window.CTP_SLATES[N]`; `call-the-play/slates/latest.js` sets `window.CTP_LATEST`. Day 1 was 20 Nov 2026 US Eastern; N goes up by one per calendar day, with the same midnight switch and fallback as the main game.
- `node tools/check-ctp.js` validates these slates. Screenshots: `python3 tools/stills.py N /tmp/out call-the-play/`.
- A slate is six plays from any mix of the sports the engine draws (nfl, nba, nhl, mlb, pga, lax). Since 1 Dec 2026 there is no NFL quota (Aidan: "any six sports"); before that it was five NFL then one other. Use whichever six decisions have the best published sources that night, vary the sports when good sources allow, and group plays of the same sport together. `league` is a short tag shown on the progress chips, for example "4TH", "2PT", "CLOCK", "PAT", "GOAL", "NBA", "MLB", "NHL".
- Extra required fields: `sit: [clock, score, down and spot]` (three short strings shown above the field, describing the moment the animation starts) and `clip: { url, label }` linking the source article or study. Also required: `to: [blue, red]`, the timeouts each team has left, shown as a fourth chip. Choose timeouts that fit the source's reasoning (for example, a clock-killing answer needs the defense short on timeouts) and use the source's real numbers when it gives them.
- `law` holds the source name (for example "NFL Next Gen Stats Decision Guide"); `why` gives the numbers from that source; `twist` says what would change the call.

Rules for every Call the Play decision:
1. Only use spots where a published model or study clearly favors one option, and find and read that source by web search before writing. Good sources: NFL Next Gen Stats Decision Guide articles on nfl.com, ESPN Analytics articles, peer-reviewed or arXiv studies. For other sports: MLB.com Statcast and FanGraphs run-expectancy or win-expectancy analysis, hockey and basketball analytics studies with real data. Never state a win probability or percentage from memory.
2. Match the situation to the source (score margin, time left, down, distance, yard line). Quote only numbers the source gives. Skip toss-ups (edges under about 2%).
3. Mix the answers so the bold choice is not always right: include at least one play per slate where the conservative call is correct.
4. Never reuse a decision type with the same situation from an earlier slate. No real player, coach or team names in the play (a "real game behind this one" note without names is fine).
5. Same wording rules as the main game: plain language, no em dashes, the length limits above.
