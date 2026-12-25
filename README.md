# Fox Brawl

A platform fighter in the style of the 16-bit classics. Five fighters from five other experiments, five stages, and one to four at once.

**Play it:** https://afox.im/experiments/fox-brawl/

[IDEA.md](IDEA.md) says what the game is meant to be. [PROGRESS.md](PROGRESS.md) says what's done, what's next and what nobody has checked by playing.

## Files

Plain HTML, CSS and JavaScript, with nothing to install or build. Run it with `npx serve .`

**The rules** (no pictures, sound or real time in any of these)
- `moves.js`: every number for every fighter. The key is at the top.
- `fight.js`: how a match works. The same buttons and seed always give the same fight.
- `stages.js`: the floors, and the trick each stage plays.
- `brain.js`: the computer opponent.

**What you see and hear**
- `sprites.js`: the fighters and all their poses, built from rows of letters, with arms, legs and tails drawn from points, so everyone can be a different size.
- `arena.js`: the five stages. `scene.js`: the title picture, and shared drawing tools.
- `play.js`: draws a match, with the camera and effects. `window.js`: the blue windows.
- `sound.js`: effects, and keeping the music in time. `music/tunes.py` holds the tunes, and needs [Tailwind](https://github.com/OMA-AFOX/tailwind) beside this repo to play them.
- `input.js`: keyboards, controllers and touch. `main.js`: the menus, the Gauntlet and the clock.

**Checking your work**
- `node --test`: every move and rule.
- `node design/simulate.mjs 60 hard`: plays 600 matches and prints who wins, how and when. It also tells you what each fighter's knockouts come from. Run it after changing a number.
- `design/moves.html`: every move with the part that hits in red. `design/sheet.html`: every pose. `design/stages.html`: every stage.
- `design/cover/`: the picture for the experiments page. `design/thumbnail.html`: the one before it. `design/logo.py`: the lettering.

This repo has no website of its own. [arthur-fox-consulting](https://github.com/OMA-AFOX/arthur-fox-consulting) copies the `main` branch when it's deployed.

Fonts: [Jersey 10](https://fonts.google.com/specimen/Jersey+10), and [Bowlby One](https://fonts.google.com/specimen/Bowlby+One) for the title. Both use the SIL Open Font License.
