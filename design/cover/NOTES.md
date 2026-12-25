# The cover

**The picture on the site is `arena.html`,** photographed by `cover.py`. Arthur chose it on 25 December 2026. The close-up of all five fighters described below was up for a few hours first, but next to the other Core games it looked like more of the same. It's kept in `cover.html`.

**For any new Core cover:** look at it in a row with the others. Each should be seen from a different distance and have its own light, not just its own art style.

The Experiments page's picture, made 25 December 2026. Arthur agreed the idea: all five fighters big and crashing together, with the Tailwind fox knocked out of the picture towards you, and the floating islands small behind them. The older one is `design/thumbnail.html`.

It's drawn in the game's own pixels: 400 x 267, shown three times the size. The fighters are sculpted in 3D, then `pixel.py` turns the sculpture into pixel art with eight shades to a colour.

**Hidden on it:** something from each fighter's own game. A golden feather (Tailwind), a teaspoon and the windmill (Foxglove), Mercy the goose (The Borrowed Crown), and Juno's notes.

**Making it again** (Python 3.13 with `bpy scipy scikit-image pillow`, from this folder)
1. `python cast.py .6` for a quick look, or `python cast.py 1`: 8 minutes. The working file goes in `/tmp/s`, so make that folder first. Then `python ink.py figures.png`.
2. `cover.html` adds the background, and `cover.py` photographs it.

`clay`, `stage`, `pixel` and `folk` are the same files as in The Borrowed Crown's `design/cover`.
