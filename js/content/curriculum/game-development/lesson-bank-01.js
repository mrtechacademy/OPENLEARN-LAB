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
/* ===== GAME DEVELOPMENT — complete course (part 2) ===== */
U('gamedev', 'Input & Controls', [
  [
    'Reading Keyboard Input',
    `Games either check whether a key is <strong>held</strong> each frame (for movement) or react to key <strong>press events</strong> (for jumping, menus). Most engines provide both.`,
    `Held keys move; pressed keys trigger.`,
    `<p>Use arrow keys (click here first)</p><canvas id="c" width="300" height="140" style="background:#0f172a" tabindex="0"></canvas>
<script>
  const x = c.getContext('2d'), k = {}; let px = 150, py = 70;
  onkeydown = e => k[e.key] = true; onkeyup = e => k[e.key] = false;
  (function loop(){ if(k.ArrowLeft)px-=3; if(k.ArrowRight)px+=3; if(k.ArrowUp)py-=3; if(k.ArrowDown)py+=3;
    x.clearRect(0,0,300,140); x.fillStyle='#f472b6'; x.fillRect(px-10,py-10,20,20); requestAnimationFrame(loop); })();
</script>`,
  ],
  [
    'Mouse and Touch Input',
    `Mouse position, clicks and drags drive aiming and menus. Touch screens add taps, swipes, pinches and virtual joysticks. Design touch targets at least about 44 px.`,
    `Fingers are bigger and less precise than mouse pointers.`,
  ],
  [
    'Gamepads',
    `Gamepads have analog sticks (values −1 to 1), triggers and buttons. Add a <strong>dead zone</strong> so tiny stick drift doesn't move the character. Browsers support the Gamepad API.`,
    `Without a dead zone, characters slowly drift by themselves.`,
  ],
  [
    'Input Mapping',
    `Map physical keys to <strong>actions</strong> ("jump", "attack") rather than checking keys directly. Then players can rebind controls and you support keyboard and gamepad together.`,
    `Actions instead of keys make remapping almost free.`,
  ],
  [
    'Coyote Time',
    `Allow a jump for a few frames (about 0.1 s) after walking off a ledge. Players feel the game is fair even when they were technically too late.`,
    `Players never notice coyote time — they only notice its absence.`,
  ],
  [
    'Input Buffering',
    `Remember a jump press for a few frames before landing and perform it when the player lands. This makes controls feel responsive.`,
    `Buffering forgives presses that come slightly early.`,
  ],
  [
    'Acceleration and Deceleration',
    `Instant full speed feels stiff; long acceleration feels slippery. Tune separate acceleration, deceleration and turnaround speeds for the right feel.`,
    `Tiny numbers make the difference between tight and floaty controls.`,
  ],
  [
    'Variable Jump Height',
    `Cut upward velocity when the jump button is released early, so taps give small hops and holds give full jumps.`,
    `Variable jumps give players fine control with one button.`,
  ],
  [
    'Wall Jumps and Dashes',
    `Advanced moves add expression: wall slides and jumps, air dashes with short invincibility, double jumps. Each needs clear rules and feedback.`,
    `New movement abilities can change how a whole level plays.`,
  ],
  [
    'Camera Controls for 3D',
    `Third-person cameras orbit the player with the right stick or mouse, avoid walls with raycasts and offer sensitivity and invert options.`,
    `Always offer "invert Y" — players feel strongly about it.`,
  ],
  [
    'Haptics and Rumble',
    `Controller vibration adds feel to hits, explosions and engines. Use it sparingly and let players turn it off.`,
    `Good rumble is felt more than noticed.`,
  ],
  [
    'Input Latency',
    `Delay between pressing and seeing a reaction should be as low as possible. Avoid extra frames of processing and update player movement first.`,
    `Even 100 ms of delay makes controls feel sluggish.`,
  ],
  [
    'Accessibility Controls',
    `Offer remapping, hold-to-toggle options, adjustable sensitivity, one-handed layouts and slower game speed modes.`,
    `Flexible controls let more people play your game.`,
  ],
  [
    'Controls Project: Tight Platformer',
    `Build a platformer character with acceleration, variable jump, coyote time and jump buffering — then compare it with the version without them.`,
    `Feeling the difference teaches "game feel" better than any explanation.`,
  ],
]);
U('gamedev', 'Game AI', [
  [
    'What Is Game AI?',
    `<strong>Game AI</strong> makes non-player characters seem smart and fun to play against. Unlike research AI, its goal is entertainment, not perfect play.`,
    `A perfect enemy isn't fun — a believable one is.`,
  ],
  [
    'Finite State Machines',
    `An FSM gives an enemy states — patrol, chase, attack, flee — and rules for switching between them. Simple, readable and used in countless games.`,
    `Most game enemies are state machines with good animations.`,
  ],
  [
    'Patrolling',
    `Enemies walk between waypoints, pause, and turn around. Add small random delays so patrols feel natural.`,
    `Predictable patrols let players plan sneaky routes.`,
  ],
  [
    'Chasing and Fleeing',
    `Chase: move towards the player's position. Flee: move away. Add speed limits and turning so movement looks believable.`,
    `Ghosts in Pac-Man each chase in a slightly different way.`,
  ],
  [
    'Line of Sight',
    `Enemies "see" the player if they're within view distance, within the view angle (dot product) and a raycast isn't blocked by walls.`,
    `Line of sight makes stealth games possible.`,
  ],
  [
    'Pathfinding with A*',
    `<strong>A*</strong> finds the shortest path through a grid or graph using a cost so far plus a distance estimate. It's the standard pathfinding algorithm in games.`,
    `A* is fast because it always explores the most promising path first.`,
  ],
  [
    'Navigation Meshes',
    `A <strong>navmesh</strong> describes walkable areas in 3D levels as polygons. Engines generate navmeshes and move agents along paths automatically.`,
    `Godot, Unity and Unreal all have built-in navmesh systems.`,
  ],
  [
    'Steering Behaviours',
    `Craig Reynolds' steering behaviours — seek, flee, arrive, wander, avoid — combine into smooth movement for vehicles, animals and crowds.`,
    `Flocking birds come from three simple rules: separation, alignment, cohesion.`,
  ],
  [
    'Behaviour Trees',
    `<strong>Behaviour trees</strong> organise AI decisions as a tree of tasks and conditions — easier to extend than large state machines. Common in modern action games.`,
    `Behaviour trees are the professional upgrade to state machines.`,
  ],
  [
    'Utility AI',
    `Utility AI scores each possible action (attack, heal, take cover) and picks the highest — producing flexible, situation-aware behaviour.`,
    `Utility AI makes characters weigh options like people do.`,
  ],
  [
    'Difficulty and Fairness',
    `Make AI beatable: slower reactions, telegraphed attacks, misses, and limited awareness. Players should lose because of mistakes, not unfair AI.`,
    `Telegraphing attacks turns frustration into learning.`,
  ],
  [
    'Group and Squad AI',
    `Enemies can coordinate: one flanks, one covers, one retreats when hurt. Even simple coordination looks impressively smart.`,
    `A little teamwork makes enemies feel alive.`,
  ],
  [
    'Procedural Generation',
    `Algorithms build content: random dungeons (rooms and corridors), terrain from noise, loot and quests. Combine randomness with design rules so results are always playable.`,
    `Procedural generation gives endless replay value.`,
  ],
  [
    'Cellular Automata Caves',
    `Start with random wall/floor cells, then repeatedly turn cells into walls if most neighbours are walls. A few steps create natural-looking caves.`,
    `A tiny rule creates organic cave systems.`,
  ],
  [
    'Machine Learning in Games',
    `Machine learning is used for testing bots, animation, upscaling graphics and some opponents. Most gameplay AI is still hand-designed for control and fun.`,
    `Designers prefer AI they can control and tune.`,
  ],
  [
    'Turn-Based AI and Minimax',
    `Board-game AI uses <strong>minimax</strong>: look ahead at moves and assume the opponent plays well. Alpha-beta pruning skips hopeless branches.`,
    `Tic-tac-toe can be solved perfectly with minimax.`,
  ],
  [
    'AI Debugging',
    `Draw AI state, paths, view cones and targets on screen during development — seeing what the AI thinks makes bugs obvious.`,
    `Debug drawing turns invisible logic into something you can see.`,
  ],
  [
    'AI Project: Stealth Guard',
    `Create a guard that patrols waypoints, sees the player with a view cone and raycast, chases when spotted, searches the last known position, then returns to patrol.`,
    `One guard demonstrates states, vision and pathfinding.`,
  ],
]);
U('gamedev', 'Audio', [
  [
    'Why Sound Matters',
    `Sound gives feedback (hits, pickups), sets mood (music, ambience) and gives information (footsteps behind you). Players notice bad audio immediately.`,
    `Turn the sound off in a great game — it instantly feels worse.`,
  ],
  [
    'Sound Effects',
    `Short sounds for actions: jumps, hits, UI clicks, pickups. Vary pitch slightly each time so repeated sounds don't get annoying.`,
    `Random pitch variation makes repetition invisible.`,
  ],
  [
    'Making Sound Effects',
    `Free tools like <strong>sfxr/jsfxr</strong> and <strong>ChipTone</strong> generate retro effects; record real sounds with a phone; edit with Audacity.`,
    `Many famous sound effects come from everyday objects.`,
  ],
  [
    'Music and Loops',
    `Background music should loop seamlessly and match the game's mood. Free tools include LMMS and BeepBox; check licences carefully when using others' music.`,
    `A good loop has no noticeable "start".`,
  ],
  [
    'Adaptive Music',
    `Music can change with gameplay: layers fade in during combat, tempo rises when time runs low, themes shift between areas.`,
    `Adaptive music makes players feel the tension rise.`,
  ],
  [
    'Ambience',
    `Background sounds — wind, birds, rain, machinery — make places feel real even when nothing is happening.`,
    `Silence feels empty; ambience feels like a place.`,
  ],
  [
    '3D and Positional Audio',
    `3D audio makes sounds louder when close and places them left or right. Players can locate enemies by sound alone.`,
    `Good headphones make positional audio a gameplay advantage.`,
  ],
  [
    'Mixing and Volume',
    `Balance volumes so important sounds stand out. Use audio buses for music, effects and voices, and give players separate volume sliders.`,
    `Always provide separate music and effects volume controls.`,
  ],
  [
    'Audio Formats',
    `Use compressed formats (OGG Vorbis, MP3) for music and WAV or OGG for short effects. Keep file sizes small for web and mobile games.`,
    `OGG is the standard format in Godot and many games.`,
  ],
  [
    'Voice and Dialogue',
    `Voice acting adds character but costs time and money; many games use text with short voice barks or gibberish voices instead.`,
    `Animal Crossing's "voices" are sped-up gibberish syllables.`,
  ],
  [
    'Licensing Audio',
    `Only use sounds you made, bought or that have clear licences (CC0, CC-BY with credit). Sites like freesound.org and OpenGameArt list licences for each file.`,
    `Using unlicensed music can get a game removed from stores.`,
  ],
  [
    'Audio Project: Juicy Feedback',
    `Add sounds to a simple game: varied jump, pickup and hit sounds, a looping music track with a volume slider, and ambience.`,
    `Watch how much better the same game feels with sound.`,
  ],
]);
U('gamedev', 'UI & UX', [
  [
    'What Is Game UI?',
    `<strong>UI</strong> is everything on screen that isn't the game world: menus, health bars, inventories, dialogue boxes. <strong>UX</strong> is how easy and pleasant the game is to understand and use.`,
    `Good UI is clear at a glance, even in a hectic moment.`,
  ],
  [
    'HUD Design',
    `The <strong>HUD</strong> shows essential information during play — health, ammo, score, minimap. Keep it minimal, place it at screen edges, and hide what isn't needed.`,
    `If players have to search the HUD, it's too busy.`,
  ],
  [
    'Diegetic UI',
    `<strong>Diegetic</strong> UI exists inside the game world — a health meter on the character's back, an ammo counter on the gun. It increases immersion.`,
    `Dead Space famously put health on the character's spine.`,
  ],
  [
    'Menus',
    `Main menu, pause menu, settings and game-over screens should be quick to navigate with keyboard, mouse, gamepad and touch.`,
    `Players should reach "Play" in one click.`,
  ],
  [
    'Settings Players Expect',
    `Volume sliders, controls remapping, graphics quality, resolution, fullscreen, language, subtitles and accessibility options.`,
    `A good settings menu shows respect for players.`,
  ],
  [
    'Fonts and Readability',
    `Use clear fonts at sizes readable from a couch (TV games) or on small phones. Add outlines or shadows so text is readable over busy backgrounds.`,
    `Text that looks fine on a monitor may be unreadable on a TV.`,
  ],
  [
    'Icons and Visual Language',
    `Consistent icons and colours teach players meaning: red for danger, green for health, gold for rare items. Keep the language consistent.`,
    `Consistent colours become a silent language.`,
  ],
  [
    'Onboarding and Tutorials',
    `Teach by doing: introduce one mechanic at a time in a safe space, show prompts only when needed, and let experienced players skip.`,
    `The best tutorials don't feel like tutorials.`,
  ],
  [
    'Feedback for Every Action',
    `Every input should get a response — a sound, animation or UI change — so players never wonder if something worked.`,
    `No feedback feels like a broken game.`,
  ],
  [
    'Inventory Systems',
    `Inventories need clear item icons, stacking, sorting, tooltips with stats, and quick comparison with equipped items.`,
    `Comparison tooltips save players from doing maths.`,
  ],
  [
    'Dialogue Systems',
    `Dialogue boxes show the speaker, text that can be skipped or sped up, and choices. Store dialogue in data files (JSON, CSV) for easy editing and translation.`,
    `Data-driven dialogue makes translation possible.`,
  ],
  [
    'Localisation',
    `Prepare for translation: keep text out of code, allow for longer words (German can be 30% longer), support right-to-left languages and non-Latin fonts.`,
    `Translating a game can open it to millions more players.`,
  ],
  [
    'Game Juice for UI',
    `Animate UI: buttons that scale on hover, numbers that count up, bars that slide smoothly. Small motion makes menus feel polished.`,
    `Animated numbers make a score feel earned.`,
  ],
  [
    'UI Project: Complete Menu System',
    `Build main menu, pause menu, settings (volume, fullscreen, controls) and a game-over screen with a score summary — fully keyboard and gamepad navigable.`,
    `A polished menu system makes even small games feel professional.`,
  ],
]);
U('gamedev', 'Godot Engine', [
  [
    'What Is Godot?',
    `<strong>Godot</strong> is a free, open-source game engine (MIT licence) for 2D and 3D games. It's lightweight (a small download), runs on Windows, macOS and Linux, and exports to desktop, mobile and web.`,
    `Godot has no royalties or fees — the game is fully yours.`,
  ],
  [
    'Installing Godot',
    `Download from godotengine.org (standard version uses GDScript; the .NET version adds C#). No installer needed — unzip and run. Create a new project in the Project Manager.`,
    `The whole engine is smaller than many single games.`,
  ],
  [
    'The Godot Editor',
    `Key panels: the <strong>Scene</strong> tree (nodes in the current scene), <strong>FileSystem</strong> (project files), <strong>Inspector</strong> (properties of the selected node), and the 2D/3D/Script workspaces.`,
    `Learn four panels and you can find almost anything in Godot.`,
  ],
  [
    'Nodes and Scenes',
    `Everything in Godot is a <strong>node</strong> (Sprite2D, CharacterBody2D, Camera2D, Label…). Nodes form trees saved as <strong>scenes</strong>. Scenes can be reused inside other scenes — a player scene, an enemy scene, a level scene.`,
    `In Godot, a whole level and a single coin are both scenes.`,
  ],
  [
    'GDScript Basics',
    `<strong>GDScript</strong> is Godot's Python-like language. <code>_ready()</code> runs once when a node enters the scene; <code>_process(delta)</code> runs every frame; <code>_physics_process(delta)</code> runs at a fixed physics rate.`,
    `GDScript reads almost like plain English.`,
    `extends Sprite2D

var speed = 200

func _process(delta):
    position.x += speed * delta`,
  ],
  [
    'Variables and Types in GDScript',
    `Declare with <code>var</code>, constants with <code>const</code>. Optional types catch errors: <code>var health: int = 100</code>. <code>@export</code> shows a variable in the Inspector for easy tuning.`,
    `@export lets designers tweak values without touching code.`,
    `@export var speed: float = 300.0
@export var max_health: int = 5`,
  ],
  [
    'CharacterBody2D Movement',
    `<code>CharacterBody2D</code> is for player-controlled characters: set <code>velocity</code>, call <code>move_and_slide()</code>, and check <code>is_on_floor()</code> for jumping.`,
    `move_and_slide handles walls, floors and slopes for you.`,
    `extends CharacterBody2D
const SPEED = 250.0
const JUMP = -420.0
var gravity = 980.0

func _physics_process(delta):
    if not is_on_floor():
        velocity.y += gravity * delta
    if Input.is_action_just_pressed("ui_accept") and is_on_floor():
        velocity.y = JUMP
    velocity.x = Input.get_axis("ui_left", "ui_right") * SPEED
    move_and_slide()`,
  ],
  [
    'The Input Map',
    `Project Settings → Input Map defines actions ("jump", "shoot") bound to keys, mouse buttons and gamepad buttons. Check them with <code>Input.is_action_pressed("jump")</code>.`,
    `Define actions once; support every controller.`,
  ],
  [
    'Signals',
    `<strong>Signals</strong> are Godot's events: a node emits a signal (button pressed, body entered, timer timeout) and connected functions run. Connect in the Node panel or in code.`,
    `Signals keep nodes independent — they announce, others listen.`,
    `func _ready():
    $Area2D.body_entered.connect(_on_body_entered)

func _on_body_entered(body):
    if body.name == "Player":
        queue_free()   # collect the coin`,
  ],
  [
    'Instancing Scenes',
    `Load a scene and create copies at runtime — bullets, enemies, particles: <code>var b = bullet_scene.instantiate()</code>, set its position, then <code>add_child(b)</code>.`,
    `Instancing is how one bullet scene becomes a thousand bullets.`,
    `@export var bullet_scene: PackedScene

func shoot():
    var b = bullet_scene.instantiate()
    b.position = global_position
    get_parent().add_child(b)`,
  ],
  [
    'Areas and Collision Shapes',
    `<code>Area2D</code> detects overlaps (coins, damage zones); bodies (StaticBody2D, RigidBody2D, CharacterBody2D) collide physically. All need a CollisionShape2D child.`,
    `No collision shape, no collision — the most common Godot beginner bug.`,
  ],
  [
    'TileMaps in Godot',
    `Create a TileSet from a tile image, paint levels with the TileMap (TileMapLayer) node, and add collision and terrain auto-tiling to tiles.`,
    `Terrain auto-tiling picks the right edge and corner tiles automatically.`,
  ],
  [
    'AnimatedSprite2D and AnimationPlayer',
    `<code>AnimatedSprite2D</code> plays sprite-sheet animations. <code>AnimationPlayer</code> can animate any property — positions, colours, UI, even call functions — on a timeline.`,
    `AnimationPlayer can animate almost anything in Godot.`,
  ],
  [
    'Camera2D',
    `Add a <code>Camera2D</code> as a child of the player to follow them; enable position smoothing and set limits to the level's edges.`,
    `One checkbox gives you a smooth-following camera.`,
  ],
  [
    'UI with Control Nodes',
    `Control nodes (Label, Button, ProgressBar, containers like VBoxContainer and MarginContainer) build menus and HUDs. Put the HUD in a CanvasLayer so it stays fixed on screen.`,
    `Containers arrange UI automatically for any screen size.`,
  ],
  [
    'Changing Scenes',
    `<code>get_tree().change_scene_to_file("res://levels/level2.tscn")</code> switches levels. Use an autoload (singleton) to keep data like score between scenes.`,
    `Autoloads are Godot's global managers.`,
  ],
  [
    'Autoloads and Global State',
    `Project Settings → Globals (Autoload) adds a script that exists in every scene — ideal for game state, settings, save data and audio managers.`,
    `A GameState autoload keeps score while scenes change.`,
  ],
  [
    'Saving and Loading in Godot',
    `Save data with <code>FileAccess</code> to <code>user://save.json</code> (a safe per-user folder) using JSON, or use ConfigFile for settings.`,
    `user:// works on every platform, including phones and web.`,
    `var f = FileAccess.open("user://save.json", FileAccess.WRITE)
f.store_string(JSON.stringify({"level": 3, "coins": 42}))`,
  ],
  [
    'Godot 3D Basics',
    `3D uses Node3D, MeshInstance3D, Camera3D, DirectionalLight3D and WorldEnvironment. Import models as glTF from Blender; CharacterBody3D works like its 2D version.`,
    `Blender → glTF → Godot is a smooth free 3D pipeline.`,
  ],
  [
    'Shaders in Godot',
    `Godot's shader language (similar to GLSL) and the visual shader editor create effects like outlines, dissolves, water and flashing hits.`,
    `Visual shaders let you build effects without writing shader code.`,
  ],
  [
    'Exporting Godot Games',
    `Project → Export: download export templates, then export for Windows, macOS, Linux, Android, iOS or Web (HTML5). Web exports can be uploaded to itch.io.`,
    `A Godot web export lets anyone play your game in a browser.`,
  ],
  [
    'Godot Project: Coin Collector',
    `Make a 2D platformer level: a CharacterBody2D player, a TileMap level, coin scenes with Area2D and signals, a score label in a CanvasLayer, and a win screen when all coins are collected.`,
    `This small game uses nearly every core Godot concept.`,
  ],
]);
/* ===== GAME DEVELOPMENT — complete course (part 3) ===== */
U('gamedev', 'Unity Engine', [
  [
    'What Is Unity?',
    `<strong>Unity</strong> is a widely used game engine for 2D, 3D, mobile and VR games, scripted in <strong>C#</strong>. Games like Hollow Knight, Cuphead and Among Us were made with Unity. A free Personal plan is available within revenue limits.`,
    `Unity is especially popular for mobile and indie games.`,
  ],
  [
    'Unity Hub and Projects',
    `Install <strong>Unity Hub</strong>, then an editor version (LTS versions are most stable). Create a project from a 2D or 3D template.`,
    `Use an LTS (long-term support) version for real projects.`,
  ],
  [
    'The Unity Editor',
    `Main windows: <strong>Scene</strong> (edit the world), <strong>Game</strong> (what the player sees), <strong>Hierarchy</strong> (objects in the scene), <strong>Project</strong> (assets), <strong>Inspector</strong> (components of the selected object), <strong>Console</strong> (messages and errors).`,
    `The Inspector is where most tweaking happens.`,
  ],
  [
    'GameObjects and Components',
    `Everything in a scene is a <strong>GameObject</strong>; behaviour comes from <strong>components</strong> attached to it: Transform, SpriteRenderer, Rigidbody, Collider, and your own scripts.`,
    `GameObjects are empty containers — components give them abilities.`,
  ],
  [
    'C# Scripts and MonoBehaviour',
    `Scripts inherit from <code>MonoBehaviour</code>. <code>Start()</code> runs once; <code>Update()</code> runs every frame; <code>FixedUpdate()</code> runs at the physics rate. Public or <code>[SerializeField]</code> fields appear in the Inspector.`,
    `[SerializeField] keeps fields private but editable in the Inspector.`,
    `using UnityEngine;

public class Mover : MonoBehaviour {
    [SerializeField] float speed = 5f;
    void Update() {
        float h = Input.GetAxis("Horizontal");
        transform.Translate(h * speed * Time.deltaTime, 0, 0);
    }
}`,
  ],
  [
    'Prefabs',
    `A <strong>prefab</strong> is a reusable GameObject template saved as an asset — enemies, bullets, pickups. Change the prefab and every copy updates. Spawn copies with <code>Instantiate()</code>.`,
    `Prefabs are Unity's version of Godot's reusable scenes.`,
  ],
  [
    'Physics in Unity',
    `Add <code>Rigidbody2D</code>/<code>Rigidbody</code> for physics and Collider components for shapes. React with <code>OnCollisionEnter2D</code> or, for triggers, <code>OnTriggerEnter2D</code>.`,
    `Move rigidbodies with forces or velocity, not by setting transform.position.`,
    `void OnTriggerEnter2D(Collider2D other) {
    if (other.CompareTag("Coin")) {
        score++;
        Destroy(other.gameObject);
    }
}`,
  ],
  [
    'The Input System',
    `Unity's newer <strong>Input System</strong> package maps actions to keyboard, gamepad and touch through an Input Actions asset — supporting rebinding and multiple devices.`,
    `Action-based input supports every controller with one setup.`,
  ],
  [
    'Animation in Unity',
    `The <strong>Animator</strong> uses an Animator Controller (a state machine) with animation clips and transitions driven by parameters like Speed and IsJumping.`,
    `Animator parameters connect gameplay code to animation states.`,
  ],
  [
    'UI in Unity',
    `UI lives on a <strong>Canvas</strong> with elements like Text (TextMeshPro), Image, Button and Slider. Anchors keep elements in place on different screen sizes.`,
    `TextMeshPro gives crisp text at any size.`,
  ],
  [
    'Scenes and Scene Management',
    `Each level is a scene. Add scenes to Build Settings and load them with <code>SceneManager.LoadScene("Level2")</code>.`,
    `Forgetting to add a scene to Build Settings is a classic error.`,
  ],
  [
    'ScriptableObjects',
    `<strong>ScriptableObjects</strong> store data as assets — item stats, enemy settings, dialogue — separate from scenes. Designers edit them without touching code.`,
    `Data in ScriptableObjects makes balancing much easier.`,
  ],
  [
    'Coroutines',
    `Coroutines run over several frames using <code>yield return new WaitForSeconds(1)</code> — for timed events, flashing effects and sequences.`,
    `Coroutines make "wait, then do this" easy.`,
  ],
  [
    'Saving Data in Unity',
    `<code>PlayerPrefs</code> stores simple settings; for game saves, serialise data to JSON (<code>JsonUtility</code>) and write it to <code>Application.persistentDataPath</code>.`,
    `PlayerPrefs is for settings, not full save games.`,
  ],
  [
    'Lighting and Rendering in Unity',
    `Render pipelines: <strong>URP</strong> (Universal, good for most games and mobile) and <strong>HDRP</strong> (high-end visuals). Use baked lighting for performance and post-processing for polish.`,
    `URP is the usual choice for new projects.`,
  ],
  [
    'The Asset Store and Packages',
    `The Package Manager adds official features (Cinemachine cameras, ProBuilder, Input System); the Asset Store sells and gives away models, tools and sounds.`,
    `Cinemachine gives professional cameras with no code.`,
  ],
  [
    'Debugging in Unity',
    `Use <code>Debug.Log()</code>, the Console, the Inspector's live values, Gizmos for drawing in the Scene view, and the Profiler for performance.`,
    `Debug.DrawRay makes raycasts visible while testing.`,
  ],
  [
    'Building and Publishing',
    `File → Build Settings: choose platform (Windows, Mac, Android, iOS, WebGL) and build. Mobile builds need Android Studio SDK or Xcode.`,
    `WebGL builds let people play Unity games in a browser.`,
  ],
  [
    'Unity, Godot or Unreal?',
    `<strong>Godot</strong>: free, light, great for 2D and learning. <strong>Unity</strong>: huge community and mobile support. <strong>Unreal</strong>: top-tier 3D graphics with C++ and Blueprints. All are capable — pick one and finish games.`,
    `The best engine is the one you finish games in.`,
  ],
  [
    'Unity Project: Endless Runner',
    `A player that auto-runs and jumps, obstacles spawned from prefabs at increasing speed, a distance score in the UI and a restart button.`,
    `Endless runners teach spawning, difficulty ramps and UI.`,
  ],
]);
U('gamedev', 'Level & World Design', [
  [
    'What Is Level Design?',
    `<strong>Level design</strong> shapes the spaces players move through: layout, challenges, pacing, secrets and story. It turns mechanics into experiences.`,
    `Mechanics are the words; levels are the sentences.`,
  ],
  [
    'Teaching Through Levels',
    `Introduce a mechanic safely, test it, then combine it with others — "introduce, develop, twist, conclude". World 1-1 of Super Mario Bros. teaches without any text.`,
    `The first screen of a game is its best teacher.`,
  ],
  [
    'Pacing',
    `Alternate intense moments with calm ones. Rest areas, story beats and exploration give players time to breathe before the next challenge.`,
    `Without rest, even exciting games become exhausting.`,
  ],
  [
    'Guiding the Player',
    `Lead players with light, colour, landmarks, paths, motion and sound — not arrows everywhere. Bright doors and open paths say "go here".`,
    `Players follow light like moths.`,
  ],
  [
    'Sightlines and Landmarks',
    `Let players see goals before reaching them, and place unique landmarks so they always know where they are.`,
    `A tall tower in the distance is a built-in compass.`,
  ],
  [
    'Blockouts (Greyboxing)',
    `Build levels first with simple grey shapes to test layout and fun before spending time on art.`,
    `If a grey box level is fun, the final level will be too.`,
  ],
  [
    'Difficulty Curves',
    `Difficulty should rise overall with dips after big challenges. Checkpoints before hard sections reduce frustration.`,
    `Good checkpoints make hard games fair.`,
  ],
  [
    'Secrets and Rewards',
    `Hidden areas, optional challenges and collectibles reward curious players and encourage exploration.`,
    `A secret found feels like a gift from the designer.`,
  ],
  [
    'Level Flow Types',
    `Linear levels tell focused stories; hub levels connect several paths; open worlds let players choose; metroidvanias gate areas behind abilities.`,
    `The structure of a level shapes how free players feel.`,
  ],
  [
    'Environmental Storytelling',
    `Objects in the world tell stories: overturned furniture, notes, bloodstains, abandoned camps. Players piece events together themselves.`,
    `Let the room tell what happened in it.`,
  ],
  [
    'Lighting and Mood in Levels',
    `Light shapes mood and guides attention: warm safe areas, dark dangerous ones, bright exits.`,
    `Players feel safe in warm light and tense in darkness.`,
  ],
  [
    'Puzzle Design',
    `Good puzzles have clear rules, one key insight and a satisfying "aha!". Show all pieces, avoid pixel hunting, and give hints after time.`,
    `A great puzzle feels obvious — after you've solved it.`,
  ],
  [
    'Boss Fights',
    `Bosses test skills learned in the level, use readable attack patterns with tells, and have phases that change things up.`,
    `A boss is a final exam disguised as a fight.`,
  ],
  [
    'Open World Design',
    `Open worlds need points of interest at regular distances, varied activities, clear navigation and reasons to explore — not just space.`,
    `Empty space is boring; meaningful space is exciting.`,
  ],
  [
    'Procedural vs Hand-Crafted Levels',
    `Hand-crafted levels are carefully tuned; procedural levels offer endless variety. Many games mix both: hand-made rooms assembled procedurally.`,
    `Spelunky combines hand-made room templates with random layouts.`,
  ],
  [
    'Level Project: Three-Level Platformer',
    `Design three levels: one that teaches the jump, one that adds moving platforms, one that combines both with an enemy — and playtest each with a friend.`,
    `Watching a friend play your level is the best teacher.`,
  ],
]);
U('gamedev', 'Game Art & Style', [
  [
    'Choosing an Art Style',
    `Pick a style you can finish: pixel art, low-poly 3D, flat vector, hand-drawn or realistic. Consistency matters more than detail.`,
    `A consistent simple style beats an inconsistent detailed one.`,
  ],
  [
    'Colour Palettes',
    `Limited palettes create cohesion. Sites like Lospec offer pixel-art palettes; use contrast so players and enemies stand out from backgrounds.`,
    `Players must spot the important things instantly.`,
  ],
  [
    'Readability and Silhouettes',
    `Characters and hazards should be recognisable by silhouette and colour alone. Test by viewing your game in black and white.`,
    `If you can't tell what something is in silhouette, players can't either.`,
  ],
  [
    'Character Design',
    `Strong characters have clear shapes (circles feel friendly, triangles dangerous, squares sturdy), memorable colours and expressive animation.`,
    `Shape language tells players who is friend or foe.`,
  ],
  [
    'Environment Art',
    `Environments use tilesets, props and backgrounds with depth layers. Reuse assets cleverly with colour variations and rotations.`,
    `Reusing assets well is a professional skill, not a shortcut.`,
  ],
  [
    'Low-Poly 3D for Games',
    `Model simple shapes in Blender, use flat colours or small textures, keep polygon counts low and export as glTF or FBX.`,
    `Low-poly games can look beautiful with good lighting.`,
  ],
  [
    'Animation for Games',
    `Game animations must be readable and responsive: short anticipation, clear action, quick recovery. Cut frames to keep controls snappy.`,
    `In games, responsiveness beats realism.`,
  ],
  [
    'Visual Effects (VFX)',
    `Effects like explosions, magic and impacts combine particles, sprite flipbooks, shaders and screen shake.`,
    `Great VFX often last less than half a second.`,
  ],
  [
    'User Interface Art',
    `UI art should match the game's style while staying clear: readable fonts, consistent icons and contrast.`,
    `Stylish UI is useless if it's hard to read.`,
  ],
  [
    'Free Game Assets',
    `Free assets: Kenney.nl (CC0 art and sounds), OpenGameArt, itch.io asset packs, Poly Haven (3D/HDRIs). Always check licences and credit authors when required.`,
    `Kenney's free assets have helped thousands of first games.`,
  ],
  [
    'Art Pipelines',
    `A pipeline is the path from idea to in-game asset: sketch → model or draw → texture → export → import → test in game. Agree on sizes, names and formats early.`,
    `Consistent file names save hours later.`,
  ],
  [
    'Optimising Art',
    `Use texture atlases, compress textures, reduce polygon counts, and use level-of-detail (LOD) models for distant objects.`,
    `Distant objects can use much simpler models without anyone noticing.`,
  ],
  [
    'Programmer Art',
    `Simple placeholder art lets you build and test gameplay before final art. Make sure the game is fun first.`,
    `Many hit games were fun long before they looked good.`,
  ],
  [
    'Art Project: Mini Asset Pack',
    `Create a small consistent asset set: a character with three animations, a tileset of 16 tiles, two enemies and a coin — using one limited palette.`,
    `A tiny complete asset pack beats a huge unfinished one.`,
  ],
]);
U('gamedev', 'Production & Publishing', [
  [
    'Planning a Game Project',
    `Break the game into milestones: prototype → vertical slice (one polished level) → content → polish → release. Use a task board like Trello or GitHub Projects.`,
    `Small milestones keep motivation high.`,
  ],
  [
    'Version Control for Games',
    `Use Git (with Git LFS for large art and audio files) to back up and track changes — essential when working in teams.`,
    `One corrupted project file can lose months of work without version control.`,
  ],
  [
    'Teams and Roles',
    `Game teams include designers, programmers, artists, animators, sound designers, writers, producers and QA testers. Solo developers wear every hat.`,
    `Indie developers often do the work of a whole studio.`,
  ],
  [
    'Testing and QA',
    `Test every feature, try to break the game (walls, edges, spamming buttons), log bugs with steps to reproduce, and fix the worst first.`,
    `A bug report should let anyone reproduce the bug.`,
  ],
  [
    'Performance Optimisation',
    `Profile to find slow code, pool objects, reduce draw calls, compress assets, and test on the weakest device you want to support.`,
    `Optimise what the profiler shows, not what you guess.`,
  ],
  [
    'Polish',
    `Polish is the last 10% that makes a game feel finished: menus, transitions, sound, juice, bug fixing and onboarding. It often takes as long as the first 90%.`,
    `Polish is why finished games feel different from prototypes.`,
  ],
  [
    'Publishing on itch.io',
    `itch.io hosts free and paid indie games, including browser games. Upload a build, add screenshots, a description and tags.`,
    `itch.io is the easiest place to publish a first game.`,
  ],
  [
    'Publishing on Steam',
    `Steam requires a one-time app fee per game, store page assets, a build uploaded with SteamPipe and review. Build a store page and wishlists early.`,
    `Wishlists before launch strongly affect a Steam game's success.`,
  ],
  [
    'Mobile Publishing',
    `Google Play and the Apple App Store require developer accounts, store listings, privacy policies, screenshots and builds for their platforms.`,
    `Mobile stores require a privacy policy even for simple games.`,
  ],
  [
    'Web Games',
    `HTML5 games run in browsers with no install — share a link and anyone can play. Godot, Unity WebGL, Phaser and plain canvas all export to the web.`,
    `A web link is the lowest-friction way to get players.`,
  ],
  [
    'Marketing Your Game',
    `Share development progress (GIFs, devlogs) on social media, make a trailer showing gameplay in the first seconds, and contact streamers and press.`,
    `Show gameplay in the first three seconds of a trailer.`,
  ],
  [
    'Monetisation Models',
    `Premium (pay once), free with ads, free with in-app purchases, subscriptions or donations. Choose a model that respects players and fits the game.`,
    `Fair monetisation builds long-term trust.`,
  ],
  [
    'Community and Feedback',
    `Build a community on Discord or forums, listen to feedback, and communicate updates honestly.`,
    `Players who feel heard become a game's best marketers.`,
  ],
  [
    'Post-Launch Updates',
    `Fix bugs quickly after launch, add quality-of-life improvements, and consider content updates. Track crash reports and reviews.`,
    `Launch day is the start of a game's life, not the end.`,
  ],
  [
    'Legal Basics',
    `Use only assets you have rights to, check engine licences, write a privacy policy if you collect data, and follow age-rating rules for stores.`,
    `Asset licences matter as soon as a game is public.`,
  ],
  [
    'Careers in Games',
    `Paths include programmer, designer, artist, animator, audio, producer and QA. Build a portfolio of small finished games and join game jams to meet people.`,
    `A playable portfolio speaks louder than a CV.`,
  ],
]);
U('gamedev', 'Multiplayer & Advanced Topics', [
  [
    'Types of Multiplayer',
    `Local multiplayer (same screen or device), online co-operative, competitive and massively multiplayer (MMO) games each need different technology.`,
    `Couch co-op needs no networking at all.`,
  ],
  [
    'Client–Server Architecture',
    `In <strong>client–server</strong> games, a server holds the true game state and clients send inputs. It prevents most cheating and is standard for competitive games.`,
    `The server is the referee everyone trusts.`,
  ],
  [
    'Peer-to-Peer',
    `In <strong>peer-to-peer</strong>, players' computers talk directly. It's cheaper (no server) but harder to secure and sync.`,
    `Fighting games often use peer-to-peer with rollback.`,
  ],
  [
    'Latency and Lag',
    `Messages take time to travel — 20 to 200+ milliseconds. Games hide lag with client prediction, interpolation and lag compensation.`,
    `Good netcode makes 100 ms feel like nothing.`,
  ],
  [
    'Client Prediction and Reconciliation',
    `The client moves the player immediately (prediction); when the server's answer arrives, it corrects any difference (reconciliation).`,
    `Prediction makes your own character feel instant online.`,
  ],
  [
    'Rollback Netcode',
    `Rollback predicts the opponent's input, and if wrong, rewinds and re-simulates a few frames — now the standard for fighting games.`,
    `Rollback netcode transformed online fighting games.`,
  ],
  [
    'Networking in Godot and Unity',
    `Godot has high-level multiplayer APIs (MultiplayerSpawner, RPCs); Unity offers Netcode for GameObjects; services like Photon, Steam networking and Nakama help with matchmaking.`,
    `Start with an engine's built-in networking before writing your own.`,
  ],
  [
    'Cheating and Security',
    `Never trust the client: validate actions on the server, limit speeds and damage, and protect against modified clients.`,
    `Anything decided on the player's computer can be faked.`,
  ],
  [
    'Saving Progress in the Cloud',
    `Cloud saves sync progress across devices using services like Steam Cloud, Google Play Games or your own backend.`,
    `Cloud saves let players continue anywhere.`,
  ],
  [
    'Procedural Animation and IK',
    `Procedural animation uses code and inverse kinematics to place feet on uneven ground or make creatures react to their environment.`,
    `Procedural legs let spiders walk on any surface.`,
  ],
  [
    'Virtual and Augmented Reality',
    `VR games need high frame rates (72–120 fps), comfortable movement options and hand interaction. AR places virtual objects in the real world through phones or headsets.`,
    `Low frame rates in VR can cause motion sickness.`,
  ],
  [
    'Shaders and Advanced Graphics',
    `Advanced graphics include custom shaders, post-processing, global illumination and compute shaders. Learn the basics in Godot's shader language or Unity's Shader Graph.`,
    `Shaders turn simple scenes into striking art styles.`,
  ],
  [
    'Data-Driven Design',
    `Store game content — items, enemies, levels, dialogue — in data files (JSON, CSV, resources) so designers can add content without code changes.`,
    `Data-driven games grow faster and are easier to balance.`,
  ],
  [
    'Your Game Development Path',
    `You've learned design, maths, graphics, physics, input, AI, audio, UI, Godot, Unity, level design, art, production and multiplayer. Next: make one small game per month and share each one.`,
    `Twelve small finished games teach more than one unfinished dream game.`,
  ],
]);
