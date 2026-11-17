/* ==================== WORKED EXAMPLES (part 2: webdev, blender, gamedev) ==================== */
LESSON_EXAMPLES.webdev = {
  'What Is a Website?': {
    note: `The smallest possible web page — save it as <b>index.html</b> and double-click it:`,
    code: `<!DOCTYPE html>
<html>
  <head><title>My Page</title></head>
  <body>
    <h1>Hello, world!</h1>
    <p>This is my first website.</p>
  </body>
</html>`,
    lang: 'HTML',
    run: true,
  },
  'HTML: The Skeleton': {
    note: `Tags wrap content and say what it is:`,
    code: `<h1>My Trip</h1>
<p>I visited <strong>Cox's Bazar</strong>.</p>
<img src="beach.jpg" alt="The beach">`,
    lang: 'HTML',
    run: true,
  },
  'Essential HTML Tags': {
    note: `Headings, a link, a list and an image together:`,
    code: `<h2>My Hobbies</h2>
<ul>
  <li>Reading</li>
  <li>Football</li>
  <li>Coding</li>
</ul>
<a href="https://www.wikipedia.org">Visit Wikipedia</a>`,
    lang: 'HTML',
    run: true,
  },
  'CSS: The Style': {
    note: `Change colour, font and spacing:`,
    code: `<style>
  h1 { color: teal; font-family: Georgia; }
  p  { font-size: 18px; line-height: 1.6; }
</style>
<h1>Styled heading</h1>
<p>CSS changes how things look.</p>`,
    lang: 'HTML',
    run: true,
  },
  'The Box Model': {
    note: `Content, padding, border and margin on one box:`,
    code: `<style>
  .box { width: 160px; padding: 20px; border: 5px solid tomato;
         margin: 30px; background: #fde68a; }
</style>
<div class="box">I am a box</div>`,
    lang: 'HTML',
    run: true,
  },
  'Flexbox Layout': {
    note: `Three boxes spread out and centred with two lines of CSS:`,
    code: `<style>
  .row { display: flex; justify-content: space-around; align-items: center; height: 120px; background:#e0f2fe; }
  .row div { background: #0ea5e9; color: white; padding: 16px; border-radius: 8px; }
</style>
<div class="row"><div>One</div><div>Two</div><div>Three</div></div>`,
    lang: 'HTML',
    run: true,
  },
  'Responsive Design': {
    note: `Make the text smaller on narrow screens (resize the preview window):`,
    code: `<style>
  h1 { font-size: 48px; color: purple; }
  @media (max-width: 500px) {
    h1 { font-size: 24px; color: green; }
  }
</style>
<h1>Resize me!</h1>`,
    lang: 'HTML',
    run: true,
  },
  'JavaScript: The Behavior': {
    note: `A button that counts clicks:`,
    code: `<button id="b">Clicked 0 times</button>
<script>
  let n = 0;
  document.getElementById("b").onclick = () => {
    n++;
    document.getElementById("b").textContent = "Clicked " + n + " times";
  };
</script>`,
    lang: 'HTML',
    run: true,
  },
  'The DOM': {
    note: `JavaScript finds an element and changes it:`,
    code: `<p id="msg">Old text</p>
<script>
  const p = document.getElementById("msg");
  p.textContent = "New text from JavaScript!";
  p.style.color = "crimson";
</script>`,
    lang: 'HTML',
    run: true,
  },
  Events: {
    note: `React to typing as it happens:`,
    code: `<input id="name" placeholder="Type your name">
<p id="hi"></p>
<script>
  document.getElementById("name").addEventListener("input", e => {
    document.getElementById("hi").textContent = "Hello, " + e.target.value + "!";
  });
</script>`,
    lang: 'HTML',
    run: true,
  },
  'Forms and Validation': {
    note: `The browser checks the email for you before sending:`,
    code: `<form>
  <input type="email" required placeholder="you@example.com">
  <input type="number" min="1" max="120" placeholder="Age">
  <button>Send</button>
</form>`,
    lang: 'HTML',
    run: true,
  },
  'DevTools and Debugging': {
    note: `Open DevTools (<b>F12</b>) → Console and try:`,
    code: `console.log("Hello from the console");
document.body.style.background = "pink";
2 + 2   // → 4`,
    lang: 'JavaScript',
  },
  'Putting Your Site Online': {
    note: `<b>Netlify Drop in 1 minute:</b> go to app.netlify.com/drop → drag your website folder onto the page → you get a live address like <code>happy-site-123.netlify.app</code>. <b>GitHub Pages:</b> upload files to a repository → Settings → Pages → choose the branch.`,
  },
  'Git and GitHub': {
    note: `The everyday Git commands:`,
    code: `git init                    # start tracking a folder
git add .                   # stage every change
git commit -m "First page"  # save a snapshot
git push                    # upload to GitHub
git log                     # see your history`,
    lang: 'Shell',
  },
  'Frameworks: React and Friends': {
    note: `A React component — a reusable piece of interface:`,
    code: `function Greeting({ name }) {
  return <h1>Hello, {name}!</h1>;
}

<Greeting name="Mugdho" />`,
    lang: 'React (JSX)',
  },
  'Accessibility and Performance': {
    note: `Small habits with big impact:`,
    code: `<img src="cat.jpg" alt="A grey cat sleeping on a sofa">
<button aria-label="Close menu">✕</button>
<img src="big.jpg" loading="lazy" width="800" height="600">`,
    lang: 'HTML',
  },
};

LESSON_EXAMPLES.blender = {
  'What Is Blender?': {
    note: `<b>Get started:</b> download free from <b>blender.org</b> → open it → you'll see the default scene: a <b>cube</b>, a <b>camera</b> and a <b>light</b>. Press <b>F12</b> to render your first image.`,
  },
  'The Interface': {
    note: `<b>The main areas:</b> 3D Viewport (centre), Outliner (top-right list of objects), Properties (bottom-right settings), Timeline (bottom). Workspace tabs across the top: Layout, Modeling, Sculpting, Shading, Animation.`,
  },
  'Navigating 3D Space': {
    note: `Keys to remember:`,
    code: `Middle mouse drag      orbit around
Shift + middle mouse   pan
Scroll wheel           zoom
Numpad 1 / 3 / 7       front / side / top view
Numpad 0               look through camera
Numpad .               focus on selected object`,
  },
  'Objects and Transforms': {
    note: `Move, rotate and scale precisely by typing numbers:`,
    code: `G  Z  2   Enter   → move up 2 metres
R  X  90  Enter   → rotate 90° around X
S  0.5    Enter   → half the size
Shift + A         → add a new object
X                 → delete`,
  },
  'Edit Mode: Vertices, Edges, Faces': {
    note: `Turn a cube into a simple house:`,
    code: `Tab          enter Edit Mode
3            face select
click top face
E  1  Enter  extrude it up 1 m
S  0.1 Enter scale it to a point → roof
Tab          back to Object Mode`,
  },
  Modifiers: {
    note: `Make a smooth, symmetrical object: select it → Properties → 🔧 Modifiers → <b>Add Modifier</b> → <b>Mirror</b> (axis X) → then <b>Subdivision Surface</b> (Levels 2). Right-click → <b>Shade Smooth</b>.`,
  },
  Sculpting: {
    note: `Switch to the <b>Sculpting</b> workspace. Useful brushes: <b>Draw</b> (add clay), <b>Clay Strips</b> (build forms), <b>Smooth</b> (hold Shift), <b>Grab</b> (G). Press <b>F</b> to change brush size, <b>Shift + F</b> for strength, <b>Ctrl</b> to subtract.`,
  },
  'Materials: Principled BSDF': {
    note: `Recipes in the Shading tab (Principled BSDF settings):`,
    code: `Gold   : Base Color yellow-orange, Metallic 1.0, Roughness 0.2
Rubber : Base Color dark grey,      Metallic 0.0, Roughness 0.9
Glass  : Transmission 1.0, Roughness 0.0, IOR 1.45
Plastic: any colour,                Metallic 0.0, Roughness 0.4`,
  },
  'UV Unwrapping': {
    note: `Tab into Edit Mode → select edges where the "seams" should be → right-click → <b>Mark Seam</b> → press <b>A</b> to select all → <b>U</b> → <b>Unwrap</b>. Open the <b>UV Editing</b> workspace to see the flattened map.`,
  },
  Lighting: {
    note: `A simple three-point setup (Shift + A → Light → Area):`,
    code: `Key light  : front-left, 45° up, strongest (1000 W)
Fill light : front-right, softer (300 W)
Rim light  : behind the subject, outlines its edges (500 W)`,
  },
  'Camera and Composition': {
    note: `Select the camera → <b>Ctrl + Alt + Numpad 0</b> snaps it to your current view. In Camera properties try Focal Length <b>50 mm</b> (natural) or <b>85 mm</b> (portrait), and enable <b>Depth of Field</b> for a blurred background.`,
  },
  'Rendering: Cycles vs Eevee': {
    note: `Render Properties → Render Engine:`,
    code: `Eevee  → seconds per frame, game-like, great for previews & stylised films
Cycles → minutes per frame, physically accurate light, photo-real
F12    → render image     Ctrl+F12 → render animation`,
  },
  'Animation and Keyframes': {
    note: `A bouncing ball in 30 seconds:`,
    code: `Frame 1  : ball at Z = 5   → hover location field, press I
Frame 12 : ball at Z = 0   → press I
Frame 24 : ball at Z = 5   → press I
Space    : play the animation`,
  },
  'Rigging and Armatures': {
    note: `Shift + A → <b>Armature</b> → Tab → <b>E</b> to extrude new bones (spine, arm, leg). Back in Object Mode select the mesh, then Shift-select the armature → <b>Ctrl + P</b> → <b>With Automatic Weights</b>. Now pose bones in <b>Pose Mode</b> (Ctrl + Tab).`,
  },
  'Physics Simulations': {
    note: `Drop a cloth on a cube: add a <b>Plane</b> above a cube → subdivide it (Edit Mode → right-click → Subdivide, 20 cuts) → Physics tab → <b>Cloth</b>. Select the cube → Physics → <b>Collision</b>. Press <b>Space</b>.`,
  },
  'Geometry Nodes': {
    note: `Scatter trees on a plane: select a plane → <b>Geometry Nodes</b> workspace → New → add <b>Distribute Points on Faces</b> → <b>Instance on Points</b> → plug a tree (or cone) into Instance. Change Density and watch the forest grow.`,
  },
};

LESSON_EXAMPLES.gamedev = {
  'What Is Game Development?': {
    note: `<b>A tiny game's parts:</b> a player (input) · a goal (score / reach the exit) · an obstacle (enemy / timer) · feedback (sound, score, effects) · a lose condition and a restart. Open the 🕹️ <b>Game Lab</b> to see these parts in real code.`,
  },
  'Game Engines': {
    note: `Which engine for what:`,
    code: `Godot   → free, light, great for 2D and first games (GDScript)
Unity   → huge community, mobile & indie games (C#)
Unreal  → top-tier 3D graphics (C++ / Blueprints)
Scratch → learn logic with blocks
p5.js   → code games in the browser (JavaScript)`,
  },
  'The Game Loop': {
    note: `Every game in the Game Lab follows this pattern:`,
    code: `function loop() {
  readInput();      // what keys are pressed?
  update();         // move things, check collisions
  draw();           // paint the new frame
  requestAnimationFrame(loop);   // ~60 times a second
}
loop();`,
    lang: 'JavaScript',
  },
  'Sprites and 2D Graphics': {
    note: `Draw a sprite image at the player's position each frame:`,
    code: `const img = new Image();
img.src = "hero.png";
ctx.drawImage(img, player.x, player.y, 32, 32);`,
    lang: 'JavaScript',
  },
  'Physics: Gravity and Collision': {
    note: `Gravity in three lines, plus a box-overlap collision test:`,
    code: `vy += GRAVITY;        // speed up while falling
y  += vy;             // move
if (y > ground) { y = ground; vy = 0; }

function hit(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x &&
         a.y < b.y + b.h && a.y + a.h > b.y;
}`,
    lang: 'JavaScript',
  },
  'Player Input and Feel': {
    note: `"Coyote time": still allow a jump a few frames after walking off a ledge — players feel it's fair:`,
    code: `if (onGround) coyote = 6;      // frames of grace
else coyote--;

if (jumpPressed && coyote > 0) {
  vy = JUMP; coyote = 0;
}`,
    lang: 'JavaScript',
  },
  'Game States': {
    note: `A simple state machine:`,
    code: `let state = "menu";
function update() {
  if (state === "menu"     && keys[" "]) state = "playing";
  if (state === "playing"  && lives <= 0) state = "gameover";
  if (state === "gameover" && keys[" "]) { reset(); state = "menu"; }
}`,
    lang: 'JavaScript',
  },
  'Scoring and Progression': {
    note: `Make each level a little harder:`,
    code: `score += 10;
if (score % 100 === 0) {
  level++;
  enemySpeed *= 1.15;     // 15% faster each level
}`,
    lang: 'JavaScript',
  },
  'Sound and Music': {
    note: `Play a sound effect in the browser:`,
    code: `const jump = new Audio("jump.wav");
function onJump() {
  jump.currentTime = 0;   // restart if already playing
  jump.play();
}`,
    lang: 'JavaScript',
  },
  'Level Design Basics': {
    note: `Levels as text maps — easy to draw and edit:`,
    code: `const level = [
  "....................",
  "...........C........",
  "........#####.......",
  "..P.................",
  "####################",
];   // P = player, C = coin, # = wall`,
    lang: 'JavaScript',
  },
  'Storytelling in Games': {
    note: `<b>Environmental storytelling examples:</b> a broken bridge tells you a battle happened; a child's drawing on a wall tells you someone lived here; a trail of footprints leads you to the next goal — no dialogue needed.`,
  },
  'Difficulty and Balance': {
    note: `Try it in the 🕹️ Game Lab: open <b>Flappy Bird</b>, change <code>GAP = 110</code> to <code>GAP = 160</code> (easier) or <code>80</code> (much harder) and play each version. Notice how one number changes the whole feel.`,
  },
  'Saving and Persistence': {
    note: `Save a high score in the browser:`,
    code: `let best = Number(localStorage.getItem("best") || 0);
if (score > best) {
  best = score;
  localStorage.setItem("best", best);
}`,
    lang: 'JavaScript',
  },
  'Multiplayer Basics': {
    note: `<b>Client prediction:</b> your character moves instantly when you press a key; the server confirms a moment later and gently corrects the position if the two disagree. That's why online games feel responsive even with lag.`,
  },
  'Publishing Your Game': {
    note: `<b>itch.io in 5 steps:</b> create a free account → "Upload new project" → choose "HTML" as the kind of project → upload a .zip of your game folder (with index.html) → tick "Play in browser" → Save. Share the link with friends!`,
  },
  'Beginner-Friendly Tools': {
    note: `<b>A learning path:</b> Scratch (logic with blocks) → p5.js / the ⚡ Coding Academy (code with instant visuals) → 🕹️ Game Lab (edit real games) → Godot (full game engine).`,
  },
};

// Attach examples to their lessons.
Object.entries(LESSON_EXAMPLES).forEach(([k, map]) => {
  (LIB[k] ? LIB[k].L : []).forEach((L) => {
    if (map[L.t]) L.x = map[L.t];
  });
});
