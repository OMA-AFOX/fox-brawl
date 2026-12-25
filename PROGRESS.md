# Progress

**Now (25 December 2026):** the second version is live. It's built from what Arthur said after playing the first: a phenomenal start, but the camera sat too high, side hits didn't send people sideways, stages were too short, and the fighters looked and felt alike. He's played this one too, and says it's a lot of fun now and an improvement. **He's happy to leave it as it is for now,** so don't start on the list below until he asks.

## Next, when Arthur wants more

What he asked for on 25 December 2026, in this order:

1. **More variety between the characters:** in fighting style, skills and size. He called this the main thing.
2. **Then more stages and more characters.**

It all has to feel balanced and different from each other, and it mustn't make the game less fun.

Suggestions for the first part. He hasn't agreed to any of these:
- **Give each fighter something only they can do,** not just different numbers. Everyone still has the same 14 or so moves in the same places, with the same shield, roll and dodge, so this is probably why they still feel related. For example, Mortimer could pick people up and throw them, or Juno's hits could build up over a run of beats.
- **Stretch the sizes a little further.** Bodies are 18 to 28 pixels tall and 11 to 20 wide. Mortimer is the widest but not the tallest, so he has room to grow. Arthur doesn't want sizes so different that they spoil the fight.
- **Make movement more different:** how people run, jump, fall and get back to the stage.

Suggestions for the second part:
- **Decide a new fighter's one idea before drawing them.** If it sounds like one of the five at the top of `moves.js`, pick another.
- **Add one fighter and their home stage at a time,** and check the balance before the next.
- **Give each new stage a different shape as well as a different trick.** All five now have one main floor with smaller platforms above.

Known weak spot: when Normal computers play each other, the Tailwind fox wins only 29% and Mortimer 62%. On Hard she wins 58%, so it's how the computer plays her and not her numbers. Look in `brain.js`.

## The second version

**What changed**
- Everyone is a different size and shape, from the Tailwind fox (18 pixels tall) to Juno and the Crow King (28), and the three foxes no longer share a body.
- Side hits fly flatter and further, upward ones are weaker, stages are about a fifth wider with more air around them, and the camera keeps the ground in view.
- A hit stops you catching the edge for 50 frames, and gives back the move you get home with. The computer comes out after you, rarely on Easy and often on Hard.
- Each fighter has one idea, written at the top of `moves.js`. Keep to it when changing numbers.

## Everything so far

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
