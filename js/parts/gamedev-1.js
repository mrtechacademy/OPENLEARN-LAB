/* ===== GAME DEVELOPMENT — complete course (part 1) ===== */
U('gamedev', 'Game Design Fundamentals', [
  [
    'What Makes a Game?',
    `Most games share four elements: <strong>goals</strong> (what to achieve), <strong>rules</strong> (what's allowed), <strong>feedback</strong> (how you know you're doing well) and <strong>voluntary participation</strong> (players choose to play).`,
    `Take away any one element and it stops feeling like a game.`,
  ],
  [
    'Core Gameplay Loop',
    `The <strong>core loop</strong> is what the player does again and again — e.g. explore → fight → collect loot → upgrade → explore. A strong core loop is fun on its own.`,
    `If the core loop isn't fun, no amount of content will save the game.`,
  ],
  [
    'Game Mechanics',
    `<strong>Mechanics</strong> are the actions and rules: jumping, shooting, trading, matching tiles. Great games often have few mechanics that combine in many ways.`,
    `Simple mechanics, deep combinations — that's elegant design.`,
  ],
  [
    'Player Motivation',
    `Players are motivated by mastery (getting better), autonomy (choices), relatedness (playing with others), discovery, collection and story. Different players value different things.`,
    `Design for why people play, not just what they do.`,
  ],
  [
    'Flow',
    `<strong>Flow</strong> is the focused, absorbed state when challenge matches skill. Too easy is boring; too hard is frustrating. Good difficulty curves keep players in flow.`,
    `The best games make hours disappear.`,
  ],
  [
    'Risk and Reward',
    `Interesting choices balance risk and reward: take the dangerous shortcut for a bonus, or play safe? Meaningful risks make decisions exciting.`,
    `No risk, no excitement.`,
  ],
  [
    'Feedback and Juice',
    `<strong>Juice</strong> is extra feedback that makes actions feel great: screen shake, particles, sounds, squash and stretch, hit-pause. It turns correct into satisfying.`,
    `A coin pickup with a sparkle and a "ding" feels twice as rewarding.`,
  ],
  [
    'Game Genres',
    `Major genres: platformer, puzzle, shooter, RPG, strategy, racing, sports, simulation, adventure, rhythm, roguelike, sandbox. Many games blend genres.`,
    `Genres are starting points, not rules.`,
  ],
  [
    'The Game Design Document',
    `A <strong>GDD</strong> describes the game: concept, core loop, mechanics, controls, levels, art style, audio and scope. Keep it short and update it as the game changes.`,
    `A one-page design doc beats a 100-page one nobody reads.`,
  ],
  [
    'Paper Prototyping',
    `Test ideas with paper, cards, dice and tokens before coding — rules can be changed in seconds.`,
    `Many digital games start as paper prototypes.`,
  ],
  [
    'Scope and the Minimum Viable Game',
    `<strong>Scope</strong> is how much you plan to build. Beginners should make tiny games: one mechanic, one level, finished. Expand only after it's fun.`,
    `Unfinished big games teach less than finished small ones.`,
  ],
  [
    'Game Jams',
    `Game jams (like Ludum Dare, Global Game Jam, GMTK Jam) challenge you to make a game around a theme in 48–72 hours — a great way to learn and finish projects.`,
    `Many successful indie games began as jam games.`,
  ],
  [
    'Playtesting',
    `Watch people play without helping them. Note where they get stuck, bored or confused. Their actions tell you more than their opinions.`,
    `If players miss something, the design — not the player — needs fixing.`,
  ],
  [
    'Iteration',
    `Game development is a cycle: build → test → learn → change. Each iteration should make the game more fun, not just bigger.`,
    `Most great games were rebuilt many times before release.`,
  ],
  [
    'Balancing',
    `<strong>Balance</strong> makes choices fair: no weapon, character or strategy should be always best. Use spreadsheets, playtests and data to tune numbers.`,
    `If everyone picks the same option, it's probably overpowered.`,
  ],
  [
    'Progression Systems',
    `Progression keeps players moving forward: levels, experience points, unlocks, skill trees, new areas. Pace rewards so there's always a next goal.`,
    `A visible next goal keeps players playing "just one more".`,
  ],
  [
    'Narrative Design',
    `Story can be told through cutscenes, dialogue, environment details, item descriptions and gameplay itself. Let players discover story through play when possible.`,
    `The best game stories are ones only a game could tell.`,
  ],
  [
    'Ethics in Game Design',
    `Avoid manipulative designs like pay-to-win, gambling-like loot boxes for children and endless grinding meant to push purchases. Respect players' time and money.`,
    `Players remember games that respected them.`,
  ],
  [
    'Accessibility in Games',
    `Offer remappable controls, subtitles, colour-blind-friendly palettes, difficulty options and the ability to pause. Accessibility options help everyone.`,
    `Subtitles are used by most players — not only deaf players.`,
  ],
  [
    'Analysing Games You Love',
    `Study a favourite game: what is its core loop? How does it teach mechanics? How does difficulty rise? What makes it feel good? Write down your answers.`,
    `Every game you play can be a lesson.`,
  ],
]);
U('gamedev', 'Math for Games', [
  [
    'Coordinates',
    `Games place objects with coordinates. In most 2D engines and canvas, x increases to the right and y increases <strong>downward</strong>; in maths class and many 3D engines, y goes up.`,
    `Check which way y points before writing movement code.`,
  ],
  [
    'Vectors',
    `A <strong>vector</strong> has a direction and a length: position, velocity, force. Add vectors to move (position += velocity). Engines provide Vector2 and Vector3 types.`,
    `Almost all game movement is vector addition.`,
  ],
  [
    'Vector Length and Normalising',
    `Length = √(x² + y²). A <strong>normalised</strong> vector has length 1 — it keeps direction only. Normalise input so diagonal movement isn't faster.`,
    `Without normalising, moving diagonally is about 41% faster.`,
  ],
  [
    'Distance Between Objects',
    `Distance = √((x2−x1)² + (y2−y1)²). Compare squared distances to skip the square root when you only need "is it closer than…".`,
    `Circle collision is just "distance < radius1 + radius2".`,
  ],
  [
    'Angles and Trigonometry',
    `<code>Math.atan2(dy, dx)</code> gives the angle from one point to another; <code>cos(angle)</code> and <code>sin(angle)</code> turn an angle back into a direction — essential for aiming and rotation.`,
    `atan2 is the game developer's favourite trig function.`,
    `<canvas id="c" width="300" height="160" style="background:#0f172a"></canvas>
<script>
  const x = c.getContext('2d'); let a = 0;
  (function loop(){ x.clearRect(0,0,300,160); a += 0.03;
    const px = 150 + Math.cos(a)*60, py = 80 + Math.sin(a)*60;
    x.fillStyle='#22c55e'; x.beginPath(); x.arc(px,py,10,0,7); x.fill();
    requestAnimationFrame(loop); })();
</script>`,
  ],
  [
    'Radians and Degrees',
    `Code usually uses radians: 360° = 2π radians, 180° = π. Convert: radians = degrees × π / 180.`,
    `Math.PI is half a turn.`,
  ],
  [
    'Dot Product',
    `The <strong>dot product</strong> of two normalised vectors tells how much they point the same way: 1 = same direction, 0 = perpendicular, −1 = opposite. Used for field-of-view checks and lighting.`,
    `"Is the enemy in front of me?" is a dot product.`,
  ],
  [
    'Cross Product',
    `In 3D, the <strong>cross product</strong> gives a vector perpendicular to two others — used for surface normals. In 2D its sign tells whether a point is to the left or right.`,
    `The cross product's sign tells you which way to turn.`,
  ],
  [
    'Linear Interpolation (Lerp)',
    `<code>lerp(a, b, t) = a + (b − a) × t</code> blends between two values. Used for smooth camera following, fading and animation.`,
    `Lerping a camera towards the player makes it feel smooth.`,
  ],
  [
    'Easing Functions',
    `Easing changes the speed of a transition: ease-in (slow start), ease-out (slow end), ease-in-out. Easing makes UI and motion feel natural.`,
    `Linear motion feels mechanical; eased motion feels alive.`,
  ],
  [
    'Randomness',
    `Random numbers create variety: spawn points, loot, damage. Use seeded random generators for repeatable results (useful for testing and level generation).`,
    `Seeds make "random" worlds reproducible.`,
  ],
  [
    'Probability and Loot Tables',
    `A loot table assigns weights: common 70%, rare 25%, epic 5%. Pick a random number and walk the table. Tune with real play data.`,
    `Weighted random is how most loot systems work.`,
  ],
  [
    'Delta Time',
    `Frame rates vary, so multiply movement by <strong>delta time</strong> (seconds since the last frame): position += speed × dt. The game then runs at the same speed on fast and slow computers.`,
    `Without delta time, your game runs faster on better computers.`,
  ],
  [
    'Grids and Tiles',
    `Tile-based games convert between pixels and grid cells: col = floor(x / tileSize). Grids simplify collision, pathfinding and level design.`,
    `Chess, Minecraft and Pac-Man all live on grids.`,
  ],
  [
    'Matrices and Transforms',
    `3D engines use <strong>matrices</strong> to combine position, rotation and scale into one transform, and to convert between local and world space. Engines handle the maths for you.`,
    `Every 3D object's place in the world is stored as a matrix.`,
  ],
  [
    'Quaternions',
    `3D engines store rotations as <strong>quaternions</strong>, which avoid "gimbal lock" and interpolate smoothly. You rarely write them by hand — use engine helpers like LookAt and Slerp.`,
    `Quaternions prevent the camera-flipping bugs of angle-based rotation.`,
  ],
  [
    'Noise Functions',
    `<strong>Perlin</strong> and <strong>simplex noise</strong> produce smooth randomness — used for terrain, clouds, camera shake and natural-looking variation.`,
    `Minecraft-style terrain comes from layered noise.`,
  ],
  [
    'Math Project: Aim and Shoot',
    `Make a turret that rotates to face the mouse with atan2 and fires bullets with velocity (cos, sin) × speed.`,
    `Aiming teaches vectors, angles and velocity together.`,
  ],
]);
U('gamedev', '2D Graphics & Animation', [
  [
    'Pixels, Resolution and Aspect Ratio',
    `Screens are grids of pixels. Games pick a base resolution (e.g. 320×180 for pixel art, 1920×1080 for HD) and scale it to fit, keeping the aspect ratio (16:9 is common).`,
    `Pixel-art games render small, then scale up crisply.`,
  ],
  [
    'Sprites',
    `A <strong>sprite</strong> is a 2D image of a character or object. Sprites have a position, size, rotation and often an origin (pivot) at their centre or feet.`,
    `Mario, Pac-Man and Sonic are all sprites.`,
  ],
  [
    'Sprite Sheets and Atlases',
    `A <strong>sprite sheet</strong> packs many frames into one image; the game draws one rectangle at a time. Atlases reduce loading and draw calls.`,
    `One big image draws faster than a hundred small ones.`,
  ],
  [
    'Frame-by-Frame Animation',
    `Animate by switching frames over time: idle, run, jump, attack. Typical rates are 8–12 animation frames per second, independent of the game's frame rate.`,
    `Animation frame rate and game frame rate are separate settings.`,
  ],
  [
    'Animation State Machines',
    `Characters switch animations based on state: idle → run when moving, → jump when in the air. Engines offer animation trees and state machines for this.`,
    `Animation states mirror gameplay states.`,
  ],
  [
    'Tilemaps',
    `A <strong>tilemap</strong> builds levels from small reusable tiles (16×16 or 32×32 pixels). Editors like Tiled, Godot's TileMap and Unity's Tilemap paint levels quickly.`,
    `Tilemaps let a few dozen tiles make hundreds of levels.`,
  ],
  [
    'Parallax Backgrounds',
    `Layers move at different speeds — far mountains slowly, near trees quickly — creating depth in 2D.`,
    `Parallax gives a flat game a sense of distance.`,
  ],
  [
    'Cameras in 2D',
    `A 2D camera follows the player with smoothing (lerp), limits to level edges, a "dead zone" before moving, and sometimes look-ahead in the movement direction.`,
    `A good camera is invisible — a bad one makes players sick.`,
  ],
  [
    'Drawing Order and Layers',
    `Objects are drawn back to front; later draws cover earlier ones. Use layers or z-index, and sort top-down games by y position so characters overlap correctly.`,
    `Sorting by y makes characters walk behind and in front of trees.`,
  ],
  [
    'Particles',
    `Particle systems emit many small sprites for effects: dust, sparks, smoke, magic, rain. Control count, lifetime, speed, colour and size over time.`,
    `A few particles can make a simple jump feel powerful.`,
    `<canvas id="c" width="300" height="160" style="background:#0f172a"></canvas>
<script>
  const x = c.getContext('2d'), P = [];
  (function loop(){
    P.push({x:150,y:150,vx:Math.random()*4-2,vy:-Math.random()*4-2,l:60});
    x.clearRect(0,0,300,160);
    for (const p of P){ p.x+=p.vx; p.y+=p.vy; p.vy+=0.08; p.l--; x.fillStyle='rgba(250,204,21,'+p.l/60+')'; x.fillRect(p.x,p.y,4,4); }
    while (P.length && P[0].l<=0) P.shift();
    requestAnimationFrame(loop); })();
</script>`,
  ],
  [
    'Screen Shake and Hit Effects',
    `Briefly offset the camera randomly on impacts, flash the hit enemy white and pause the game for a few frames (hit-stop) to make attacks feel strong.`,
    `Two frames of hit-stop make punches feel heavy.`,
  ],
  [
    'Shaders in 2D',
    `<strong>Shaders</strong> are small GPU programs that change how pixels are drawn: outlines, glows, water, dissolves, colour flashes.`,
    `One shader can make every enemy flash red when hit.`,
  ],
  [
    'Lighting in 2D',
    `2D lights and normal maps add dynamic lighting to sprites — torches, flickering lamps and shadows — for atmosphere.`,
    `Lighting can make a simple pixel-art game look stunning.`,
  ],
  [
    'Pixel Art Basics',
    `Pixel art uses limited palettes, clean lines without stray pixels, and readable silhouettes. Tools: Aseprite, LibreSprite, Piskel (free, online).`,
    `Limiting your palette makes pixel art look more professional.`,
  ],
  [
    'UI Scaling and Resolution Independence',
    `Anchor UI elements to screen edges and scale them with the window so menus work on phones, monitors and TVs.`,
    `Test your game at several window sizes early.`,
  ],
  [
    'Frame Rate and V-Sync',
    `Most games target 60 frames per second (16.7 ms per frame). V-Sync matches the monitor's refresh rate to prevent tearing.`,
    `Smooth 60 fps often matters more than fancy effects.`,
  ],
  [
    'Optimising 2D Rendering',
    `Reduce draw calls with atlases, avoid drawing off-screen objects (culling), pool objects instead of creating them each frame, and profile to find slow spots.`,
    `Object pooling prevents stutters caused by memory clean-up.`,
  ],
  [
    '2D Project: Animated Character',
    `Create a character with idle, run and jump animations from a sprite sheet, controlled by the keyboard, with a following camera and parallax background.`,
    `One animated character teaches most of 2D graphics.`,
  ],
]);
U('gamedev', 'Physics & Collision', [
  [
    'Velocity and Acceleration',
    `<strong>Velocity</strong> is speed with direction; <strong>acceleration</strong> changes velocity. Each frame: velocity += acceleration × dt; position += velocity × dt.`,
    `Acceleration makes movement feel weighty instead of instant.`,
  ],
  [
    'Gravity',
    `Gravity is constant downward acceleration. Games usually use much stronger gravity than real life, and often stronger gravity when falling than rising for snappy jumps.`,
    `Real-life gravity feels floaty in games — designers exaggerate it.`,
    `<canvas id="c" width="300" height="160" style="background:#0f172a"></canvas>
<script>
  const x = c.getContext('2d'); let y = 10, vy = 0;
  (function loop(){ vy += 0.4; y += vy; if (y > 140){ y = 140; vy = -vy * 0.75; }
    x.clearRect(0,0,300,160); x.fillStyle='#38bdf8'; x.beginPath(); x.arc(150,y,10,0,7); x.fill();
    requestAnimationFrame(loop); })();
</script>`,
  ],
  [
    'Friction and Drag',
    `Friction slows objects on the ground; drag slows them in the air or water. Multiply velocity by a factor slightly below 1 each frame (e.g. 0.9) for simple friction.`,
    `Ice levels just use less friction.`,
  ],
  [
    'Jumping',
    `A jump sets an upward velocity; gravity brings the player down. Variable jump height (cut velocity when the button is released) gives players control.`,
    `Short tap = small hop, long press = big jump — players love that control.`,
  ],
  [
    'AABB Collision',
    `<strong>Axis-Aligned Bounding Boxes</strong> are the simplest collision: two rectangles overlap if they overlap on both x and y. Fast and good enough for most 2D games.`,
    `Most 2D games use simple boxes, not exact shapes.`,
  ],
  [
    'Circle Collision',
    `Two circles collide when the distance between centres is less than the sum of their radii — perfect for balls, bullets and round enemies.`,
    `Circle collision needs just one distance check.`,
  ],
  [
    'Collision Response',
    `After detecting a collision, resolve it: push objects apart along the smallest overlap, then adjust velocity (stop, slide or bounce).`,
    `Detection asks "did they touch?"; response decides "what happens now?".`,
  ],
  [
    'Bouncing and Restitution',
    `<strong>Restitution</strong> controls bounciness: 0 = no bounce, 1 = perfect bounce. Reflect velocity across the surface normal for angled bounces.`,
    `Breakout's whole game is about reflection angles.`,
  ],
  [
    'Tile Collision',
    `In tile games, check the tiles around the player: move along x and resolve, then move along y and resolve. Handling axes separately prevents getting stuck.`,
    `Resolve x and y separately for smooth tile collision.`,
  ],
  [
    'Physics Engines',
    `Engines like Box2D (2D), Godot Physics, Unity's PhysX and Jolt simulate rigid bodies, joints and collisions so you don't write physics by hand.`,
    `Use a physics engine for realistic objects, custom code for tight platformer controls.`,
  ],
  [
    'Rigid Bodies, Kinematic and Static',
    `<strong>Rigid</strong> bodies are moved by physics, <strong>kinematic</strong> bodies by your code (players, moving platforms), <strong>static</strong> bodies never move (walls, floors).`,
    `Choosing the right body type prevents strange physics glitches.`,
  ],
  [
    'Collision Layers and Masks',
    `Layers decide what collides with what: player bullets hit enemies but not the player; pickups detect only the player.`,
    `Layers prevent friendly fire and wasted collision checks.`,
  ],
  [
    'Triggers and Areas',
    `Trigger areas detect when something enters without blocking it — checkpoints, coins, damage zones, doors.`,
    `Most game events start with "player entered area".`,
  ],
  [
    'Raycasting',
    `A <strong>raycast</strong> shoots an invisible line to see what it hits — for line of sight, ground checks, lasers and instant-hit weapons.`,
    `Enemies "see" you with raycasts.`,
  ],
  [
    'Continuous Collision Detection',
    `Very fast objects can pass through thin walls between frames ("tunnelling"). Continuous collision detection or raycasts along the movement path prevent it.`,
    `Tunnelling is why fast bullets sometimes go through walls.`,
  ],
  [
    'Joints and Ragdolls',
    `Joints connect bodies: hinges (doors), springs, ropes and chains. Ragdolls connect body parts with joints for realistic falls.`,
    `Ragdoll physics made many games accidentally hilarious.`,
  ],
  [
    'Fixed Time Step',
    `Physics usually runs at a fixed rate (e.g. 60 times per second) for stable, repeatable results, separate from the rendering frame rate.`,
    `Fixed physics steps stop objects behaving differently on fast computers.`,
  ],
  [
    'Physics Project: Mini Golf',
    `Build a top-down mini golf: drag to shoot the ball, friction to slow it, bouncy walls, a hole trigger and a stroke counter.`,
    `Mini golf teaches velocity, friction, bouncing and triggers.`,
  ],
]);
