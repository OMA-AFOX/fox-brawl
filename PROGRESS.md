# Progress

**Now (25 December 2026):** the second version is live. It's built from what Arthur said after playing the first: a phenomenal start, but the camera sat too high, side hits didn't send people sideways, stages were too short, and the fighters looked and felt alike. He hasn't played this one yet.

**What changed in the second version**
- Everyone is a different size and shape, from the Tailwind fox (18 pixels tall) to Juno and the Crow King (28), and the three foxes no longer share a body.
- Side hits fly flatter and further, upward ones are weaker, stages are about a fifth wider with more air around them, and the camera keeps the ground in view.
- A hit stops you catching the edge for 50 frames, and gives back the move you get home with. The computer comes out after you, rarely on Easy and often on Hard.
- Each fighter has one idea, written at the top of `moves.js`. Keep to it when changing numbers.

**Done**
- Five fighters, each with 14 moves or more, a shield, rolls, air dodges and ledges to catch.
- Five stages, each with its own trick, which can be turned off.
- One to four fighters. Two people on one keyboard or with controllers. Three levels of computer opponent, and a punchbag to practise on.
- The Gauntlet: the other four, then the Crow King with five lives.
- A theme, a tune for each stage, and a victory fanfare. Beats last a whole number of frames, because Juno hits harder on them.
- Touch controls.

**What only a person can judge**
- Whether hits feel good: the freeze, the shake and how far people fly.
- Running and jumping speed. It's all in the first line of each fighter in `moves.js`.
- Whether each fighter is fun, and whether the computer is a good opponent.

**Balance so far:** with the hardest computer on both sides, everyone wins between 40% and 58% of 240 matches. 43% of knockouts go off the side, 21% off the top and 36% are falls. In the first version it was 27%, 50% and 23%. That says nobody is broken. It doesn't say it's fair between people.

**Waiting for Arthur**
- Should Tam join as the sixth? Should the Souldier be hidden in here?
- Is online play wanted? The rules are ready for it, but it needs a server.

**Ideas**
- Items to throw. Grabs. Teams. A home-run contest.
