# Fox Brawl

A platform fighter in the style of the 16-bit classics. Five fighters from five other experiments, on one small stage.

**Under construction.** For now there's a title screen at [afox.im/experiments/fox-brawl](https://afox.im/experiments/fox-brawl/).

[IDEA.md](IDEA.md) says what the game is, who's in it and what's still to decide.

## Files

Plain HTML, CSS and JavaScript, with nothing to install or build. Run it with `npx serve .`

- `sprites.js`: the fighters and their poses, drawn as rows of letters.
- `scene.js`: the title picture: sky, stage, the five worlds and the fight.
- `window.js`: the text window, from [The Borrowed Crown](https://github.com/OMA-AFOX/the-borrowed-crown).
- `main.js`: the portraits and what's said about each fighter.
- `design/logo.py`: makes the title lettering.
- `design/sheet.html`: every pose on one page.
- `design/thumbnail.html`: the picture for the experiments page.

This repo has no website of its own. [arthur-fox-consulting](https://github.com/OMA-AFOX/arthur-fox-consulting) copies the `main` branch when it's deployed.

Fonts: [Jersey 10](https://fonts.google.com/specimen/Jersey+10), and [Bowlby One](https://fonts.google.com/specimen/Bowlby+One) for the title. Both use the SIL Open Font License.
