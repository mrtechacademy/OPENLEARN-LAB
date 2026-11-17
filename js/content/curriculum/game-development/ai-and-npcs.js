/* ===== GAME DEVELOPMENT — Improving Games: Tuning, Playtesting & AI (hands-on with the Game AI Studio in the Game Lab) ===== */
const GAI_BTN = (id, tab, label) =>
  `<br><br><button onclick="openGameAI('${id}','${tab}')" class="bg-violet-600 hover:bg-violet-700 text-white text-sm font-bold px-4 py-2 rounded-xl">🤖 ${label}</button>`;
U('gamedev', 'Improving Games: Tuning, Playtesting & AI', [
  [
    'What Makes a Game Better?',
    `A game gets better through small changes tested again and again: a little faster, a fairer jump, a clearer goal. Professionals call this <b>iteration</b>. The Game Lab's 🤖 Game AI Studio gives you four tools for it: ✨ Improve, 🐞 Find bugs, 💬 Ask the AI and 🕘 Versions.` +
      GAI_BTN('snake', 'improve', 'Open the Game AI Studio'),
    `Great games are made by improving them many times.`,
  ],
  [
    'Game Feel and Tuning',
    `<b>Game feel</b> is how a game feels in your hands — snappy, floaty, heavy, fair. It comes mostly from a few numbers: speed, gravity, jump strength, how fast enemies spawn. Changing these is called <b>tuning</b>. In the 🎚️ Game Tuner, every setting at the top of the code becomes a slider.` +
      GAI_BTN('flappy', 'improve', 'Tune Flappy with sliders'),
    `A few numbers decide how a game feels.`,
  ],
  [
    'One Change at a Time',
    `When you tune, change <b>one setting</b>, play, then decide. If you change three things at once you won't know which one helped. Write down what you tried: "GRAVITY 900 → 700: easier, but too floaty". The 🕘 Versions tab remembers every change so you can always go back.`,
    `Change one thing, test, then decide.`,
  ],
  [
    'Pacing Difficulty in Arcade Games',
    `A good game starts easy and gets harder slowly — a <b>difficulty curve</b>. Common tricks: raise the speed a little each time the score goes up, add enemies every level, or shrink gaps over time. Too steep feels unfair; too flat feels boring.`,
    `Start easy, then ramp up slowly.`,
  ],
  [
    'Juice: Sound, Particles and Shake',
    `<b>Juice</b> is the extra feedback that makes actions feel great: a beep when you score, a burst of particles when something breaks, a tiny screen shake when you're hit. It doesn't change the rules, but players love it. Try the ✨ upgrade buttons for sound and particles.` +
      GAI_BTN('breakout', 'improve', 'Add juice to Breakout'),
    `Feedback makes actions feel satisfying.`,
  ],
  [
    'The Playtest Checklist',
    `<b>Playtesting</b> means watching other people play your game without helping them. Where do they get stuck? What do they misunderstand? Use the Playtest checklist under each game: do the controls respond, is the goal clear, does losing feel fair, do they want "one more go"?`,
    `Watch players — don't explain.`,
  ],
  [
    'Automated Testing: The Robot Playtester',
    `Big studios use <b>automated tests</b>: programs that play the game thousands of times to find crashes. The Game Lab's 🤖 robot playtester does the same in 5 seconds: it presses random keys and taps, records every error and measures the frame rate (fps).` +
      GAI_BTN('invaders', 'test', 'Send the robot to play Invaders'),
    `Robots can find crashes humans miss.`,
  ],
  [
    'Frame Rate and Performance',
    `Games draw about <b>60 frames per second</b>. If the fps drops, the game feels laggy. Causes: drawing too many things, creating new objects every frame, or never removing old ones (bullets that fly off-screen forever). Fix: remove things you no longer need and reuse objects.`,
    `Remove what you don't need, every frame.`,
  ],
  [
    'Reading a Bug Report',
    `A good bug report says <b>what you did</b>, <b>what you expected</b>, <b>what happened</b>, and the error message. "I pressed space twice quickly; I expected one jump; the player flew off the screen; no error." That makes bugs easy to reproduce and fix. The 🐞 button in the Game Lab sends one to the site team.`,
    `Did, expected, happened, error.`,
  ],
  [
    'Working with an AI Helper',
    `An AI coding helper can explain code, suggest improvements and write changes. Use it well: <b>ask clear, specific questions</b> ("make enemies speed up after 20 points"), <b>read what it changed</b> (👀 See the code), and <b>test the result</b>. You're still the game designer — the AI is your assistant.` +
      GAI_BTN('snake', 'chat', 'Ask the AI about Snake'),
    `You design; the AI assists.`,
  ],
  [
    'Checking AI Code',
    `AI can make mistakes too. After applying an AI change, the robot playtester tests it automatically. Then play it yourself: did it do what you asked? Did anything else break? If you don't like it, 🕘 Versions → ↺ Restore puts the old version back.`,
    `Always test code you didn't write.`,
  ],
  [
    'Version History and Undo',
    `Professional developers use <b>version control</b> (like Git) to save every step of their work, so mistakes can always be undone. The 🕘 Versions tab is a simple version history: every tuning, AI change and restore is saved with a label and time.` +
      GAI_BTN('pong', 'versions', 'See versions for Pong'),
    `Save every step so you can go back.`,
  ],
  [
    'Fixing Bugs with the Bug Doctor',
    `When the console shows a red ❌ error, open 🛠 <b>Bug Doctor</b>: it explains the error in plain words, offers quick fixes (restart, restore, Fast mode) and — with Gemini connected — can rewrite the broken part. Then run the robot playtester again to confirm the fix.`,
    `Explain, fix, then test again.`,
  ],
  [
    'Design Challenge: Make It Yours',
    `Pick any game in the Game Lab and make it truly yours: tune three settings, add one ✨ upgrade, change the colours, and ask a friend to playtest it. Then run the robot playtester. When everything passes, you've done the full cycle real game developers follow: <b>design → build → test → improve</b>.` +
      GAI_BTN('platformer', 'improve', 'Start the challenge'),
    `Design, build, test, improve — repeat.`,
  ],
]);
