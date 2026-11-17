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
