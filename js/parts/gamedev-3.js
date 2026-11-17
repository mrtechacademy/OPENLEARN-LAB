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
