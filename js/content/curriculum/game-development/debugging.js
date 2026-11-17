/* ===== GAME DEVELOPMENT — Debugging & Bug Hunts (practice fixing real broken games in the Game Lab) ===== */
const BH_BTN = (id, label) =>
  `<br><br><button onclick="openBugHunt('${id}')" class="bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold px-4 py-2 rounded-xl">🐞 ${label || 'Open this Bug Hunt'}</button>`;
U('gamedev', 'Debugging & Bug Hunts', [
  [
    'How Game Developers Debug',
    `Every game has bugs while it is being made. Professionals follow a loop: <b>1. Reproduce</b> the bug (make it happen again), <b>2. Isolate</b> it (find the smallest piece of code that causes it), <b>3. Fix</b> it, <b>4. Test</b> again — and check you did not break something else. Writing down the exact steps that cause a bug ("press jump twice in the air") is half of fixing it.`,
    `Reproduce → isolate → fix → test.`,
  ],
  [
    'Reading Error Messages',
    `When code crashes, the browser gives an error message with a <b>line number</b>. "x is not defined" means a name is spelled wrong or never created. "Cannot read properties of undefined" means you used something that does not exist yet. "Unexpected token" means a typing mistake such as a missing bracket. In the Game Lab, errors appear in red in the Test console, and the 🛠 Bug Doctor explains them.`,
    `The line number tells you where to look first.`,
  ],
  [
    'Bugs Without Error Messages',
    `The hardest bugs don't crash anything: the game runs, but it behaves wrongly — the score never goes up, the player falls through the floor. These are <b>logic bugs</b>. To find them, compare what you SEE with what the code SAYS. Read the code that controls the broken thing line by line and ask: "what does this line really do?"`,
    `Logic bugs give no error — you must read the code.`,
  ],
  [
    'Sign Errors: Up Is Down',
    `On a canvas, <b>y grows downwards</b>. So gravity must be positive and a jump must be negative. Mixing up + and − is one of the most common game bugs: bullets fly the wrong way, enemies run away, gravity pulls up. When something moves in exactly the opposite direction, look for a + that should be − (or the other way round).`,
    `If it moves backwards, check the sign.`,
  ],
  [
    'Comparison Bugs: < vs <= and === vs ==',
    `<b>time === 0</b> may never be true because time goes 0.016, −0.001…; use <b>time &lt;= 0</b>. Comparing a number with text ('0') is always false with ===. And using < instead of <= gives "off-by-one" bugs — one extra knife, one missing life.`,
    `Use <= 0 for timers that count down.`,
  ],
  [
    'Collision Bugs',
    `Collision bugs happen when the hit box does not match what is drawn: the bottom pipe is checked in the wrong place, or the landing check only works while moving up. Fix them by drawing the hit box (for example a red outline) so you can SEE it, then make it match the picture.`,
    `Draw your hit boxes while debugging.`,
  ],
  [
    'State Bugs: Forgetting to Reset',
    `A "state" is something the game remembers: the score, a timer, whether a card is face up. Many bugs come from forgetting to reset it — a spawn timer that never goes back to 0, cards that never turn back over, a ball that is never put back in the middle. When something happens "forever", look for a missing reset.`,
    `If something never stops, look for a missing reset.`,
  ],
  [
    'Debugging with log() and the Console',
    `Add <b>log('speed', speed)</b> to print values into the Game Lab's Test console while the game runs. Seeing the numbers change (or not change!) quickly shows where the problem is. Remove the extra logs when you are done.`,
    `Print values to see what the code is really doing.`,
  ],
  [
    'Bug Hunt 1: Broken Bird',
    `A Flappy-style game where the bird falls upwards, the score is stuck at 0 and you can fly through the lower pipes. Practise sign errors, missing score++ and collision boxes.` +
      BH_BTN('bug-flappy'),
    `Three bugs: gravity, scoring, collision.`,
  ],
  [
    'Bug Hunt 2: Slippery Snake',
    `Apples appear off the screen, the snake can turn back into itself and it never grows. Practise grid maths, input checks and conditions.` +
      BH_BTN('bug-snake'),
    `Grid units are not pixels.`,
  ],
  [
    'Bug Hunt 3: Leaky Breakout',
    `The ball goes through the paddle, the bricks never break and you lose two lives at once.` +
      BH_BTN('bug-breakout'),
    `Set the flag that marks a brick as broken.`,
  ],
  [
    'Bug Hunt 4: Bouncy Platformer',
    `You can jump forever, fall through every platform and run off the screen.` +
      BH_BTN('bug-platform'),
    `Only jump from the ground.`,
  ],
  [
    'Bug Hunt 5: Upside-Down Shooter',
    `Bullets fall down, rocks flood the screen and the game never ends.` + BH_BTN('bug-shooter'),
    `Reset timers after they fire.`,
  ],
  [
    'Bug Hunt 6: Backwards Pong',
    `The computer runs away from the ball, points go to the wrong player and the ball disappears after a point.` +
      BH_BTN('bug-pong'),
    `Who really scored?`,
  ],
  [
    'Bug Hunt 7: Dino Glitch',
    `Jumping only works in mid-air, obstacles form an impossible wall and the score counts backwards.` +
      BH_BTN('bug-runner'),
    `Spacing makes a game fair.`,
  ],
  [
    'Bug Hunt 8: Lazy Moles',
    `Moles never hide, clicking the grass scores and the timer never ends.` + BH_BTN('bug-whack'),
    `Check where the player clicked.`,
  ],
  [
    'Bug Hunt 9: Forgetful Memory',
    `Cards never turn back, matching pictures never match and you can never win.` +
      BH_BTN('bug-memory'),
    `Compare the pictures, not the cards.`,
  ],
  [
    'Bug Hunt 10: Slippery Knives',
    `Knives jump to the wrong place, crashes are never detected and every stage needs one knife too many.` +
      BH_BTN('bug-knife'),
    `An angle difference is never below 0.`,
  ],
  [
    'Bug Hunt 11: Wobbly Slope 3D',
    `A Three.js game with a camera looking backwards, a ball that slows down and a track you cannot fall off.` +
      BH_BTN('bug-slope3d'),
    `In 3D, forward is often negative z.`,
  ],
  [
    'Project: Make Your Own Bug Hunt',
    `Pick any game in the Game Lab, add two small bugs on purpose, write down the symptoms, and ask a friend to find them. Explaining a bug clearly is a real developer skill — and finding someone else's bugs is great practice.` +
      BH_BTN('bug-flappy', 'Start with Broken Bird'),
    `Teaching bugs is a way to learn them.`,
  ],
]);
