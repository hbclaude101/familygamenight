# Family Game Night

A Jackbox-style party game for family in different homes. Everyone joins one room code.
Each home opens its own synced board on a laptop or TV, and each person plays on their phone.
Use a group FaceTime for the talking.

## The games
Pick one in the lobby. Each game keeps its own score; "Pick another game" at the end goes back to the lobby.

| Game | Type | How it works |
|---|---|---|
| Fill the Blank | Comedy writing | Everyone answers a silly prompt, then votes for the funniest. |
| Family Poll | Surveys | Vote privately, then guess what most of the family picked. |
| Fake Out | Bluffing | Write a believable fake answer to a strange true fact, then find the real one. |
| Odd One Out | Social deduction | One player secretly gets a different question. Argue it out on the call, then vote. |
| Quiz Showdown | Trivia | Multiple choice, 20 seconds each, with streak bonuses. |
| Slide Ambush | Improv | Present a silly talk while someone else clicks through slides you've never seen. |

By default the last round of every game counts double. Each game has a "Double points in the last round" checkbox in the lobby to turn that off.

## Players
Up to 12 players per room (phones). Displays and the host screen don't count. Most games need at least 3.

## Hosting
- **Host on this screen:** a laptop or TV becomes the board with host controls. Everyone plays on phones.
- **Host & play from this phone:** you play like everyone else, with a host panel under your game (pick a game, Family/Adult,
  rounds, timers, remove players). During a game it shrinks to a Next / Skip / End bar at the bottom. Keep your screen on,
  since the host phone moves the game along. Other homes (and yours) can still "Open a display" for the shared board.

## Timers
Each game has its own timer settings in the lobby: Off, or 10 to 180 seconds in 10-second steps (plus 4 and 5 minutes).
Games with two timed stages (like answer + vote) get a picker for each. A stage also ends early once everyone is in.

## Quiz Showdown options
- **Difficulty:** Mixed (default), Easy, Medium or Hard. Questions in `content/trivia.js` are grouped into `easy`, `medium` and `hard` blocks.
- **Speed bonus:** up to +100 extra per correct answer, dropping 10 points for each tenth of the timer used.
  Timing is measured on each player's own phone, so a slow connection or a clock difference between homes doesn't count against anyone.

## Family vs. Adult mode
In the lobby, each game has a **Family | Adult** toggle. Family mode only uses family content.
Adult mode mixes in edgier content (drinking, marriage, in-laws, mild innuendo; nothing raunchy),
which comes up about 60% of the time. The board and phones show an "Adult" badge when it's on.

## Adding content
Everything lives in `content/` as plain text, one item per line. Put new lines in the `family:` or `adult:` block.
No quotes or commas needed; `|` separates the parts.

| File | Game | Line format |
|---|---|---|
| `prompts.js` | Fill the Blank | `The worst thing to say at Thanksgiving` |
| `polls.js` | Family Poll | `cry at a dog movie` or `Pick one: cake or pie? \| Cake \| Pie` |
| `facts.js` | Fake Out | `A group of crows is called a ____. \| murder` (extra parts = other accepted spellings) |
| `trivia.js` | Quiz Showdown | `Capital of Texas? \| Austin \| Houston \| Dallas \| Waco` (correct answer first; put it in the easy, medium or hard block) |
| `oddpairs.js` | Odd One Out | `Name a smell you love \| Name a smell you hate` |
| `slides.js` | Slide Ambush | talk titles and slide pieces, one per line |

`{player}` and `{player2}` get replaced with random player names. Lines starting with `#` are ignored.

## Try it now (no setup)
Open `index.html` through any local web server. With no Firebase config it runs in
local test mode, which syncs tabs in the same browser so you can click around.

## Set up for real (about 15 minutes, free)
1. **Firebase:** go to console.firebase.google.com, create a project (Analytics off is fine).
2. Build > **Realtime Database** > Create database > pick a US location > start in **locked mode**.
3. On the database's **Rules** tab, paste the contents of `database.rules.json` and Publish.
4. Project settings (gear) > Your apps > **Web** (`</>`) > register an app. Copy the config values
   into `config.js`. Make sure `databaseURL` is filled in.
5. **Netlify:** app.netlify.com > Add new site > Deploy manually > drag this whole folder in.
   Optionally rename the site (e.g. `busbee-game-night.netlify.app`).

## Game night
- Host: open the site on your laptop, click **Host a game**. Your screen is the board plus controls.
- Other homes: open the site on a laptop/TV, **Open a display**, enter the code.
- Everyone: on your phone, **Join as a player** with the code and your name.
- Lost your tab or switched phones? Join again with the same name and you pick up where you left off.
- The host's laptop runs the game, so keep it open until the end.
