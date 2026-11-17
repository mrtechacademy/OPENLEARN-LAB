/* ===== ROBLOX STUDIO — build and script your own Roblox games (part 1) ===== */
LIB.roblox = {
  n: 'Roblox Studio',
  i: '🟥',
  tag: 'Build, script and publish your own Roblox games with Luau.',
  L: [],
};

U('roblox', 'Foundations', [
  [
    'What Is Roblox Studio?',
    `<b>Roblox Studio</b> is the free program used to make every game ("experience") on Roblox. You build worlds with 3D parts, write code in the <b>Luau</b> language to make them interactive, and publish them so anyone on Roblox can play — on phones, computers, consoles and VR.`,
    `Every Roblox game is made in Roblox Studio.`,
  ],
  [
    'Installing Studio and Signing In',
    `Download Roblox Studio from the Roblox Creator Hub (create.roblox.com) and sign in with a Roblox account. Studio runs on Windows and Mac. A free account is enough to build and publish games.`,
    `Studio is free — all you need is a Roblox account.`,
  ],
  [
    'Staying Safe as a Creator',
    `Use a strong, unique password and turn on 2-step verification. Never share your password or "cookie", never paste code someone sends you into your browser console, and be careful with free models from strangers — they can hide harmful scripts.`,
    `Protect your account before you start building.`,
  ],
  [
    'Templates: Starting a New Experience',
    `When you open Studio, choose a template: <b>Baseplate</b> (an empty flat world), <b>Classic Baseplate</b>, or themed templates like Obby, Racing or Village. Templates give you a ready-made world to learn from.`,
    `The Baseplate template is the best blank canvas.`,
  ],
  [
    'The Studio Window',
    `The main areas are: the <b>3D viewport</b> (your world), the <b>Explorer</b> (a tree of everything in the game), the <b>Properties</b> window (settings of the selected object), the <b>Toolbox</b> (models and assets) and the <b>Output</b> window (messages and errors). Open any missing window from the View tab.`,
    `Explorer shows WHAT is in your game; Properties shows HOW it looks and behaves.`,
  ],
  [
    'Moving the Camera',
    `Hold the <b>right mouse button</b> and move the mouse to look around. Use <b>W A S D</b> to fly, <b>Q</b> and <b>E</b> to go down and up, the mouse wheel to zoom, and press <b>F</b> to focus on the selected object.`,
    `Right-click + WASD flies the camera.`,
  ],
  [
    'Your First Part',
    `On the Home tab, click <b>Part</b> to add a block to the world. Parts are the building blocks of Roblox: blocks, spheres, cylinders and wedges. Each part has properties such as Size, Color, Material and Position.`,
    `Everything you see is built from parts.`,
  ],
  [
    'Move, Scale and Rotate',
    `Use the Select (Ctrl+1), <b>Move</b> (Ctrl+2), <b>Scale</b> (Ctrl+3) and <b>Rotate</b> (Ctrl+4) tools. Drag the coloured handles to change a part. Turn on snapping (the Move and Rotate increments on the Model tab) to place things neatly.`,
    `Ctrl+2, 3 and 4 switch between move, scale and rotate.`,
  ],
  [
    'Anchoring Parts',
    `A part that is not <b>Anchored</b> obeys physics — it falls or gets pushed. Tick <b>Anchored</b> in Properties (or click Anchor on the Home tab) to fix it in place. Floors, walls and floating platforms should almost always be anchored.`,
    `Unanchored parts fall when you press Play.`,
  ],
  [
    'Playtesting Your Game',
    `Press <b>Play</b> (F5) to test as a player, <b>Run</b> (F8) to watch the game run without a character, and <b>Stop</b> (Shift+F5) to return to editing. Changes made while testing are not kept — always stop first.`,
    `Edits made during Play are lost when you stop.`,
  ],
  [
    'The Explorer Tree',
    `The Explorer shows the game as a tree of <b>services</b>: Workspace (the 3D world), Players, Lighting, ReplicatedStorage, ServerScriptService, StarterGui, StarterPlayer and more. Objects inside others are called <b>children</b>; the container is the <b>parent</b>.`,
    `Workspace holds everything in the 3D world.`,
  ],
  [
    'The Properties Window',
    `Select anything and the Properties window lists its settings: Name, Color, Material, Size, Transparency, CanCollide and many more. Changing a property is the first step before learning to change it with code.`,
    `Scripts change the same properties you can edit by hand.`,
  ],
  [
    'Grouping into Models',
    `Select several parts and press <b>Ctrl+G</b> to group them into a <b>Model</b>. Models keep a house, car or tree together so you can move it as one. Rename models in the Explorer so you can find them later.`,
    `Ctrl+G groups parts into a model.`,
  ],
  [
    'Duplicating and Aligning',
    `<b>Ctrl+D</b> duplicates the selection in the same place — then move the copy. The <b>Align</b> tool on the Model tab lines parts up perfectly. Duplicating is the fastest way to build fences, stairs and floors.`,
    `Ctrl+D duplicates; then move the copy.`,
  ],
  [
    'Saving and Publishing',
    `Save your work to Roblox with File → <b>Publish to Roblox</b> (Alt+P). Studio also auto-saves and keeps version history. Publishing creates the game page, but players can only join once you make the experience public in Game Settings.`,
    `Publish often — it is your cloud backup.`,
  ],
  [
    'Game Settings',
    `File → <b>Game Settings</b> controls the name, description, icon, who can play (private, friends or public), avatar type, devices and permissions. You can also turn on Studio access to API services there (needed for saving data while testing).`,
    `Game Settings decides who can play.`,
  ],
  [
    'The Creator Hub and Documentation',
    `create.roblox.com is the home for creators: your experiences, analytics, the <b>Documentation</b> (every class, property and function explained) and the <b>Creator Store</b>. When you are stuck, search the docs for the class name, such as "Humanoid".`,
    `The official docs explain every Roblox class.`,
  ],
  [
    'Team Create',
    `<b>Team Create</b> lets friends build in the same place at the same time. Turn it on in the View tab (Collaborate), then invite collaborators in Game Settings → Permissions. Scripts can be edited together with collaborative editing.`,
    `Build together with Team Create.`,
  ],
  [
    'Project: A Floating Island',
    `Make a floating island: an anchored grass part, a sand part, some rocks (spheres with the Slate material), a tree (a cylinder trunk and a ball of leaves) and a spawn location. Group the tree into a model and duplicate it.`,
    `Combine parts, materials and models to build a scene.`,
  ],
]);

U('roblox', 'Building & Models', [
  [
    'Part Shapes',
    `Parts can be Block, Sphere, Cylinder, Wedge and CornerWedge. Change the shape with the Shape property, or insert a specific part type. Wedges are perfect for ramps and roofs.`,
    `Wedges make ramps and roofs.`,
  ],
  [
    'Materials and Colours',
    `The <b>Material</b> property changes how a part looks and sounds: Plastic, Wood, Brick, Glass, Neon, Grass, Ice, Metal and more. Neon glows; Glass with Transparency looks see-through. Colour comes from Color (any RGB) or BrickColor.`,
    `Neon parts glow in the dark.`,
  ],
  [
    'Transparency and Reflectance',
    `Transparency goes from 0 (solid) to 1 (invisible). Reflectance makes a part shiny like a mirror. Invisible parts (Transparency 1) are useful as hidden walls, triggers and spawn zones.`,
    `Transparency 1 makes a part invisible.`,
  ],
  [
    'CanCollide and CanTouch',
    `<b>CanCollide</b> off lets players walk through a part — great for doors, ghosts and decorations. <b>CanTouch</b> controls whether the part fires Touched events. CanQuery controls whether rays and mouse clicks can hit it.`,
    `CanCollide off lets players pass through.`,
  ],
  [
    'Solid Modeling: Union and Negate',
    `Select parts and use <b>Union</b> (Ctrl+Shift+G) to fuse them into one shape. Mark a part as <b>Negate</b> (Ctrl+Shift+N) and union it to cut a hole — for windows, doors and arches. <b>Separate</b> undoes a union.`,
    `Negate parts cut holes when unioned.`,
  ],
  [
    'Meshes and MeshParts',
    `A <b>MeshPart</b> uses a 3D model made in a program such as Blender. Import it with the 3D Importer (File → Import 3D). Meshes allow detailed shapes like characters, vehicles and furniture that would be hard with blocks.`,
    `Detailed shapes come from imported meshes.`,
  ],
  [
    'Using the Toolbox Safely',
    `The Toolbox has free models, meshes, images and audio. Before using a free model, check its Explorer contents for scripts you did not expect — some contain viruses or backdoors. Prefer verified creators and Roblox-made assets.`,
    `Always inspect free models for hidden scripts.`,
  ],
  [
    'Welds and Constraints',
    `To keep unanchored parts stuck together, use a <b>WeldConstraint</b> (Model tab → Create → Weld). Other constraints include HingeConstraint (doors, wheels), RopeConstraint, SpringConstraint and PrismaticConstraint (sliding parts).`,
    `Constraints connect parts with real physics.`,
  ],
  [
    'Spawn Locations',
    `A <b>SpawnLocation</b> is where players appear. You can have several; set Neutral and TeamColor to give each team its own spawn. Duration controls the force-field time after spawning.`,
    `SpawnLocations decide where players appear.`,
  ],
  [
    'Building to Scale',
    `A Roblox character is about 5 studs tall (the default R15 avatar is roughly 5–6 studs). Doors around 4×7 studs and ceilings 10–12 studs high feel natural. Using a consistent scale makes worlds feel right.`,
    `Build doors and rooms to fit the avatar.`,
  ],
  [
    'Stairs, Ramps and Trusses',
    `Players can walk up gentle ramps and steps; a <b>TrussPart</b> lets players climb straight up like a ladder. Make stairs by duplicating a step and moving it up and forward each time.`,
    `TrussParts are climbable ladders.`,
  ],
  [
    'Decals and Textures',
    `A <b>Decal</b> puts an image on one face of a part (a poster, sign or face). A <b>Texture</b> repeats an image across a face, good for tiles and wallpaper. Upload images through the Asset Manager.`,
    `Decals stick pictures onto parts.`,
  ],
  [
    'SurfaceAppearance and PBR',
    `For realistic materials, MeshParts can use <b>SurfaceAppearance</b> with colour, normal, roughness and metalness maps — the same physically based rendering (PBR) used in modern games.`,
    `PBR maps make surfaces look realistic.`,
  ],
  [
    'Organising Your World',
    `Use Folders and Models with clear names (Map, Obstacles, Checkpoints). A tidy Explorer makes scripting easier because scripts find objects by name.`,
    `Good names make scripts easier to write.`,
  ],
  [
    'Collision Fidelity and Performance',
    `Complex meshes can use simpler collision shapes (CollisionFidelity = Box or Hull) to run faster. Fewer, larger parts perform better than thousands of tiny ones. Turn off CastShadow on small details.`,
    `Simpler collisions make games run faster.`,
  ],
  [
    'Building a House',
    `Build a floor, four walls, a door hole (a negated part unioned with the wall), windows with Glass, a sloped roof from wedges, and furniture models. Anchor everything and group it as "House".`,
    `Big builds are many small, simple steps.`,
  ],
  [
    'Packages and Reusable Assets',
    `Convert a model to a <b>Package</b> to reuse it across places — update the package once and every copy can update. Great for lamps, trees or buttons used everywhere.`,
    `Packages update everywhere at once.`,
  ],
  [
    'Project: Build a Park',
    `Build a small park: paths, benches, trees, a fountain made of cylinders with a blue Glass water part, lamp posts with Neon bulbs and a fence. Keep it organised in folders.`,
    `Practise building, naming and organising.`,
  ],
]);

U('roblox', 'Terrain, Lighting & Atmosphere', [
  [
    'The Terrain Editor',
    `Open the <b>Terrain Editor</b> (Home tab) to sculpt real landscapes. Tools include Generate, Add, Subtract, Grow, Erode, Smooth, Flatten, Paint and Sea Level. Terrain is made of voxels — tiny 3D cells of materials.`,
    `Terrain makes natural landscapes.`,
  ],
  [
    'Generating Terrain',
    `The <b>Generate</b> tool creates a whole landscape with mountains, hills, plains, canyons and water. Choose biomes and a size, then shape the result with the other tools.`,
    `Generate first, then sculpt by hand.`,
  ],
  [
    'Painting Terrain Materials',
    `<b>Paint</b> changes terrain material: Grass, Sand, Rock, Snow, Mud, Ground, Water and more. Mix materials so mountains have rock at the top, grass on the slopes and sand by the water.`,
    `Paint different materials for realism.`,
  ],
  [
    'Water and Sea Level',
    `Use the Sea Level tool or paint the Water material to make lakes and oceans. Players can swim in terrain water. Water colour, transparency and waves are set on the Terrain object's properties.`,
    `Terrain water is swimmable.`,
  ],
  [
    'The Lighting Service',
    `<b>Lighting</b> controls the sun and sky: ClockTime (time of day), Brightness, Ambient colour, OutdoorAmbient and the lighting Technology (Future gives the best shadows and lights).`,
    `ClockTime sets the time of day.`,
  ],
  [
    'Day and Night with Code',
    `A tiny server script can move ClockTime forward to make a day–night cycle.`,
    `Change ClockTime slowly in a loop for a day–night cycle.`,
    `local Lighting = game:GetService("Lighting")

while true do
	-- one in-game hour every 10 seconds
	Lighting.ClockTime = (Lighting.ClockTime + 0.1) % 24
	task.wait(1)
end`,
  ],
  [
    'Atmosphere and Fog',
    `Add an <b>Atmosphere</b> object to Lighting to create haze, fog and colourful skies. Density, Haze, Glare and Color control the mood — thick grey fog for horror, golden haze for sunsets.`,
    `Atmosphere sets the mood of a world.`,
  ],
  [
    'Skyboxes and Clouds',
    `A <b>Sky</b> object changes the sky images, sun and moon. A <b>Clouds</b> object inside Terrain adds moving 3D clouds with Cover and Density settings.`,
    `Sky and Clouds objects change the sky.`,
  ],
  [
    'Light Sources',
    `Put a <b>PointLight</b> (glows in all directions), <b>SpotLight</b> (a cone, like a torch) or <b>SurfaceLight</b> (from one face) inside a part. Brightness, Range and Color control the light.`,
    `Lights live inside parts.`,
  ],
  [
    'Post-Processing Effects',
    `Add effects to Lighting: <b>Bloom</b> (glow), <b>ColorCorrection</b> (contrast and tint), <b>DepthOfField</b> (blurry background), <b>SunRays</b> and <b>Blur</b>. Use them gently — too much hurts readability.`,
    `Post-processing makes scenes cinematic.`,
  ],
  [
    'Ambient Sounds',
    `Put a <b>Sound</b> in a part to make it play from that place, or in Workspace/SoundService to play everywhere. Set Looped for background music and adjust RollOffMaxDistance for how far it can be heard.`,
    `Sounds inside parts come from that spot.`,
  ],
  [
    'Particle Effects',
    `A <b>ParticleEmitter</b> inside a part creates fire, smoke, sparkles, rain or magic. Change Texture, Rate, Lifetime, Speed, Size and Color. Fire, Smoke and Sparkles are simpler built-in effects.`,
    `ParticleEmitters make fire, smoke and magic.`,
  ],
  [
    'Beams and Trails',
    `A <b>Beam</b> draws a texture between two Attachments — great for lasers and ropes. A <b>Trail</b> leaves a streak behind a moving object, such as a sword swing or speed lines.`,
    `Trails follow moving objects.`,
  ],
  [
    'Creating a Spooky Night',
    `Set ClockTime to 0, add thick dark fog with Atmosphere, a PointLight in a lantern, a gentle wind sound and floating particles. Lighting and sound change a whole game's feeling.`,
    `Mood comes from light, fog and sound.`,
  ],
  [
    'Biome Design',
    `Plan biomes (forest, desert, snow) with different terrain materials, colours, sounds and plants. Clear changes help players know where they are.`,
    `Each area should look and sound different.`,
  ],
  [
    'Performance: Streaming',
    `For big worlds, turn on <b>StreamingEnabled</b> in Workspace so players only load the area near them. This makes huge maps playable on phones. Scripts must then wait for parts that may not be loaded yet.`,
    `StreamingEnabled loads only nearby parts.`,
  ],
  [
    'Project: A Day–Night Island',
    `Generate an island, paint beaches and grass, add water, and write the day–night script from earlier. Add PointLights in street lamps that you notice at night.`,
    `Combine terrain, lighting and a script.`,
  ],
]);

U('roblox', 'Luau Basics', [
  [
    'What Is Luau?',
    `<b>Luau</b> is Roblox's programming language, based on Lua. It is easy to read, fast, and adds optional type checking. Code goes inside <b>Script</b>, <b>LocalScript</b> and <b>ModuleScript</b> objects.`,
    `Luau is Lua made faster and safer for Roblox.`,
  ],
  [
    'Your First Script',
    `Insert a <b>Script</b> into ServerScriptService (hover → + → Script). The <b>print</b> function writes to the Output window. Press Play and look in Output.`,
    `print() shows messages in the Output window.`,
    `print("Hello, Roblox!")
print(2 + 3)`,
  ],
  [
    'Comments',
    `Two dashes start a comment that Luau ignores. Use comments to explain WHY the code does something. A block comment starts with --[[ and ends with ]].`,
    `-- starts a comment.`,
    `-- This is a comment
print("Comments are ignored")
--[[ This is a
longer comment ]]`,
  ],
  [
    'Variables with local',
    `A variable stores a value with a name. Always use <b>local</b> so the variable belongs only to the current script or block.`,
    `Use local for every variable.`,
    `local playerName = "Rina"
local coins = 10
coins = coins + 5
print(playerName, "has", coins, "coins")`,
  ],
  [
    'Data Types',
    `The main types are numbers (10, 3.5), strings ("text"), booleans (true/false), nil (nothing), tables and Roblox types like Vector3 and Color3. Use typeof() to check a value's type.`,
    `typeof() tells you what a value is.`,
    `print(typeof(42))        --> number
print(typeof("hi"))      --> string
print(typeof(true))      --> boolean
print(typeof(nil))       --> nil
print(typeof(Vector3.new(1,2,3)))  --> Vector3`,
  ],
  [
    'Maths in Luau',
    `Luau has + - * / for maths, % for remainder, ^ for power and // for floor division. The math library has math.random, math.floor, math.clamp, math.abs and more.`,
    `math.random(1, 6) rolls a dice.`,
    `print(7 % 3)            --> 1
print(2 ^ 5)            --> 32
print(math.floor(4.7))  --> 4
print(math.random(1, 6))
print(math.clamp(15, 0, 10))  --> 10`,
  ],
  [
    'Strings',
    `Join strings with <b>..</b> (two dots). Useful functions: string.upper, string.lower, string.len (or #text), string.sub and string.format.`,
    `.. joins two strings.`,
    `local name = "Builder"
print("Welcome, " .. name .. "!")
print(string.upper(name))
print(#name)                         --> 7
print(string.format("%d coins", 25))`,
  ],
  [
    'If, Elseif, Else',
    `if runs code only when a condition is true. Comparisons: == (equal), ~= (not equal), <, >, <=, >=. Combine with and, or, not.`,
    `~= means "not equal" in Luau.`,
    `local score = 75
if score >= 90 then
	print("Gold medal!")
elseif score >= 50 then
	print("Silver medal")
else
	print("Keep practising")
end`,
  ],
  [
    'Numeric For Loops',
    `A numeric for loop counts from a start to an end, optionally with a step.`,
    `for i = 1, 10 do counts to 10.`,
    `for i = 1, 5 do
	print("Countdown:", 6 - i)
end

for i = 10, 0, -2 do
	print(i)   --> 10 8 6 4 2 0
end`,
  ],
  [
    'While and Repeat Loops',
    `while repeats while a condition is true; repeat ... until repeats until a condition becomes true. In Roblox, always include <b>task.wait()</b> in long loops or the game will freeze.`,
    `Put task.wait() inside loops that run forever.`,
    `local timeLeft = 5
while timeLeft > 0 do
	print(timeLeft)
	timeLeft -= 1
	task.wait(1)
end
print("Go!")`,
  ],
  [
    'task.wait and Timing',
    `<b>task.wait(seconds)</b> pauses the script. task.delay runs a function later, and task.spawn runs one immediately in parallel. These replace the old wait(), delay() and spawn().`,
    `Use task.wait, not the old wait().`,
    `print("Ready...")
task.wait(2)
print("Go!")

task.delay(3, function()
	print("Three seconds later")
end)`,
  ],
  [
    'Functions',
    `A function is a named, reusable block of code. It can take parameters and return a value.`,
    `Functions avoid repeating code.`,
    `local function area(width, height)
	return width * height
end

print(area(4, 6))   --> 24`,
  ],
  [
    'Tables as Lists (Arrays)',
    `A table can be a list. Lists start at index <b>1</b> in Luau (not 0!). Use table.insert to add, # to count, and ipairs to loop.`,
    `Luau lists start at 1.`,
    `local fruits = {"Mango", "Banana", "Jackfruit"}
table.insert(fruits, "Lychee")
print(#fruits)        --> 4
for index, fruit in ipairs(fruits) do
	print(index, fruit)
end`,
  ],
  [
    'Tables as Dictionaries',
    `A dictionary stores values by key. Loop with pairs.`,
    `Dictionaries use keys instead of numbers.`,
    `local prices = { Sword = 100, Shield = 75, Potion = 20 }
print(prices.Sword)          --> 100
prices.Bow = 120
for item, price in pairs(prices) do
	print(item, "costs", price)
end`,
  ],
  [
    'Scope: local vs Global',
    `A local variable only exists in the block where it was created (inside a function, loop or if). Globals (without local) are slower and can clash — avoid them.`,
    `Keep variables local and close to where you use them.`,
  ],
  [
    'nil and Checking for Values',
    `nil means "nothing". Checking for nil prevents many errors, especially when looking for objects that may not exist.`,
    `if thing then ... end skips nil.`,
    `local hat = nil
if hat then
	print("Wearing a hat")
else
	print("No hat")   --> runs
end`,
  ],
  [
    'Luau Types (Optional)',
    `Luau lets you add type annotations to catch mistakes early. Add --!strict at the top for stricter checking.`,
    `Types catch mistakes before you play.`,
    `--!strict
local function heal(amount: number): number
	return math.clamp(amount, 0, 100)
end
local hp: number = heal(150)
print(hp)   --> 100`,
  ],
  [
    'String Interpolation',
    `Luau supports interpolated strings written with backtick quotes, where values go inside curly braces. You can always use .. or string.format instead, which work everywhere.`,
    `string.format is a safe way to build text.`,
    `local name, coins = "Mugdho", 50
print(string.format("%s has %d coins", name, coins))
print(name .. " has " .. coins .. " coins")`,
  ],
  [
    'Errors and the Output Window',
    `Red text in Output is an error with the script name and line number. Click it to jump to the line. Common errors: misspelled names, a missing "end", and using something that is nil.`,
    `Click an error in Output to jump to the line.`,
  ],
  [
    'pcall: Handling Errors Safely',
    `<b>pcall</b> runs a function and catches errors instead of stopping the whole script. It is essential for things that can fail, like saving data.`,
    `pcall stops one error from crashing everything.`,
    `local ok, result = pcall(function()
	return 10 / 2
end)
print(ok, result)   --> true 5

local ok2, err = pcall(function()
	error("Something went wrong")
end)
print(ok2, err)     --> false ...Something went wrong`,
  ],
  [
    'ModuleScripts',
    `A <b>ModuleScript</b> holds code that other scripts can reuse with require(). Put shared modules in ReplicatedStorage (for both sides) or ServerScriptService (server only).`,
    `require() loads a ModuleScript.`,
    `-- ModuleScript named "MathUtils" in ReplicatedStorage
local MathUtils = {}
function MathUtils.double(n)
	return n * 2
end
return MathUtils

-- In another script:
-- local MathUtils = require(game.ReplicatedStorage.MathUtils)
-- print(MathUtils.double(21))  --> 42`,
  ],
  [
    'Project: Number Guessing in Output',
    `Write a script that picks math.random(1, 100), then uses a loop with fixed "guesses" to print "higher" or "lower". It practises variables, loops, ifs and functions before you start changing the 3D world.`,
    `Practise logic before 3D.`,
  ],
]);

U('roblox', 'Scripting the World', [
  [
    'The game Object and Services',
    `<b>game</b> is the root of everything. Get services with <b>game:GetService("Name")</b> — Players, Workspace, ReplicatedStorage, TweenService, RunService and many more.`,
    `game:GetService() is the safe way to get a service.`,
    `local Players = game:GetService("Players")
local TweenService = game:GetService("TweenService")
print(workspace)  -- workspace is a shortcut to game.Workspace`,
  ],
  [
    'Finding Objects',
    `Reach objects with dots (workspace.Door), <b>FindFirstChild</b> (returns nil if missing) or <b>WaitForChild</b> (waits until it exists — important in LocalScripts).`,
    `WaitForChild waits for things that load later.`,
    `local door = workspace:FindFirstChild("Door")
if door then
	print("Found the door")
end

local lava = workspace:WaitForChild("Lava")`,
  ],
  [
    'Changing Properties with Code',
    `Anything you can change in Properties, a script can change.`,
    `Scripts set properties exactly like the Properties window.`,
    `local part = workspace.Baseplate
part.Color = Color3.fromRGB(0, 106, 78)
part.Material = Enum.Material.Grass
part.Transparency = 0.2`,
  ],
  [
    'Creating Parts with Instance.new',
    `<b>Instance.new("Part")</b> creates a new object. Set its properties, then set its Parent last so it appears in the world.`,
    `Set Parent last when creating objects.`,
    `for i = 1, 10 do
	local block = Instance.new("Part")
	block.Size = Vector3.new(4, 1, 4)
	block.Position = Vector3.new(0, i * 3, i * 5)
	block.Anchored = true
	block.BrickColor = BrickColor.random()
	block.Parent = workspace
end`,
  ],
  [
    'Destroying Objects',
    `Call <b>:Destroy()</b> to remove an object and everything inside it. The Debris service removes an object after a delay.`,
    `:Destroy() removes an object for good.`,
    `local Debris = game:GetService("Debris")
local coin = workspace.Coin
coin:Destroy()

local spark = Instance.new("Part")
spark.Parent = workspace
Debris:AddItem(spark, 5)  -- removed after 5 seconds`,
  ],
  [
    'Vector3: Positions and Sizes',
    `A <b>Vector3</b> holds X, Y and Z. Positions and sizes are Vector3s. Y is up. You can add vectors and multiply them by numbers.`,
    `Y is up in Roblox.`,
    `local part = workspace.Part
part.Position = Vector3.new(0, 10, 0)
part.Size = Vector3.new(6, 2, 6)
part.Position = part.Position + Vector3.new(0, 5, 0)  -- move up 5 studs`,
  ],
  [
    'CFrame: Position and Rotation',
    `A <b>CFrame</b> stores position AND rotation. CFrame.new(x, y, z) sets a position; multiplying by CFrame.Angles rotates (angles in radians — use math.rad).`,
    `CFrame = position + rotation.`,
    `local part = workspace.Part
part.CFrame = CFrame.new(0, 10, 0) * CFrame.Angles(0, math.rad(45), 0)
-- move 5 studs forward from where it faces:
part.CFrame = part.CFrame * CFrame.new(0, 0, -5)`,
  ],
  [
    'Color3 and BrickColor',
    `Color3.fromRGB(r, g, b) uses 0–255 values; Color3.new uses 0–1. BrickColor uses named colours like BrickColor.new("Bright red").`,
    `Color3.fromRGB uses the familiar 0–255 numbers.`,
    `workspace.Part.Color = Color3.fromRGB(255, 200, 0)
workspace.Part.BrickColor = BrickColor.new("Bright blue")`,
  ],
  [
    'Events and :Connect',
    `Events fire when something happens. Connect a function to run your code each time.`,
    `:Connect runs your function whenever the event fires.`,
    `local part = workspace.TouchPart
part.Touched:Connect(function(otherPart)
	print(otherPart.Name .. " touched me!")
end)`,
  ],
  [
    'The Touched Event and Debounce',
    `Touched can fire many times a second. A <b>debounce</b> variable stops the code running again until it is ready.`,
    `A debounce prevents repeated triggers.`,
    `local part = workspace.Button
local ready = true
part.Touched:Connect(function(hit)
	if not ready then return end
	ready = false
	part.Color = Color3.fromRGB(0, 255, 0)
	task.wait(2)
	part.Color = Color3.fromRGB(255, 0, 0)
	ready = true
end)`,
  ],
  [
    'ClickDetector',
    `Put a <b>ClickDetector</b> in a part to make it clickable. MouseClick gives you the player who clicked.`,
    `ClickDetectors make parts clickable.`,
    `local button = workspace.ClickButton
button.ClickDetector.MouseClick:Connect(function(player)
	print(player.Name .. " clicked the button")
	button.Color = Color3.new(math.random(), math.random(), math.random())
end)`,
  ],
  [
    'ProximityPrompt',
    `A <b>ProximityPrompt</b> shows "Press E" (or a tap button on mobile) when a player is near. Perfect for doors, chests and shops.`,
    `ProximityPrompts work on every device.`,
    `local chest = workspace.Chest
local prompt = chest.ProximityPrompt
prompt.ActionText = "Open"
prompt.Triggered:Connect(function(player)
	print(player.Name .. " opened the chest!")
end)`,
  ],
  [
    'TweenService: Smooth Animation',
    `<b>TweenService</b> smoothly changes properties over time — doors sliding, platforms moving, colours fading.`,
    `Tweens animate any property smoothly.`,
    `local TweenService = game:GetService("TweenService")
local door = workspace.Door
local info = TweenInfo.new(2, Enum.EasingStyle.Quad, Enum.EasingDirection.Out)
local tween = TweenService:Create(door, info, { Position = door.Position + Vector3.new(0, 10, 0) })
tween:Play()`,
  ],
  [
    'Looping Tweens',
    `TweenInfo can repeat and reverse — great for floating coins and moving platforms. A RepeatCount of -1 repeats forever.`,
    `RepeatCount -1 loops forever.`,
    `local TweenService = game:GetService("TweenService")
local platform = workspace.MovingPlatform
local info = TweenInfo.new(3, Enum.EasingStyle.Sine, Enum.EasingDirection.InOut, -1, true)
TweenService:Create(platform, info, { Position = platform.Position + Vector3.new(20, 0, 0) }):Play()`,
  ],
  [
    'RunService and Heartbeat',
    `<b>RunService.Heartbeat</b> fires every frame with the time since the last frame (dt). Use it for smooth continuous movement like spinning objects.`,
    `Multiply movement by dt for smooth speed.`,
    `local RunService = game:GetService("RunService")
local coin = workspace.Coin
RunService.Heartbeat:Connect(function(dt)
	coin.CFrame = coin.CFrame * CFrame.Angles(0, math.rad(90) * dt, 0)
end)`,
  ],
  [
    'Looping Through Children',
    `:GetChildren() returns a list of an object's children; :GetDescendants() returns everything inside. Loop through them to change many parts at once.`,
    `GetChildren lets one script control many parts.`,
    `for _, part in ipairs(workspace.Lights:GetChildren()) do
	if part:IsA("BasePart") then
		part.Material = Enum.Material.Neon
	end
end`,
  ],
  [
    'Attributes',
    `Attributes are custom properties you add to any object (in Properties → Add Attribute, or with code). They are a clean way to store settings like damage or price.`,
    `Attributes store your own custom settings.`,
    `local sword = workspace.Sword
sword:SetAttribute("Damage", 25)
print(sword:GetAttribute("Damage"))  --> 25`,
  ],
  [
    'CollectionService Tags',
    `Tag many objects (for example "Lava") with the Tag Editor or CollectionService:AddTag. One script can then handle every tagged object.`,
    `Tags let one script handle many objects.`,
    `local CollectionService = game:GetService("CollectionService")
for _, lava in ipairs(CollectionService:GetTagged("Lava")) do
	lava.Touched:Connect(function(hit)
		local humanoid = hit.Parent:FindFirstChildOfClass("Humanoid")
		if humanoid then humanoid.Health = 0 end
	end)
end`,
  ],
  [
    'Raycasting',
    `<b>workspace:Raycast(origin, direction, params)</b> shoots an invisible line and tells you what it hits — used for guns, line of sight and ground checks.`,
    `Raycasts detect what is in a direction.`,
    `local origin = Vector3.new(0, 50, 0)
local direction = Vector3.new(0, -100, 0)
local result = workspace:Raycast(origin, direction)
if result then
	print("Hit", result.Instance.Name, "at", result.Position)
end`,
  ],
  [
    'Collision Groups',
    `Collision groups decide which parts can collide — for example, players can walk through team doors of their own colour. Set them in the Collision Groups editor or with PhysicsService.`,
    `Collision groups control who collides with what.`,
    `local PhysicsService = game:GetService("PhysicsService")
PhysicsService:RegisterCollisionGroup("Ghosts")
PhysicsService:CollisionGroupSetCollidable("Ghosts", "Default", false)
workspace.GhostWall.CollisionGroup = "Ghosts"`,
  ],
  [
    'Project: A Secret Door',
    `Make a bookcase with a ProximityPrompt. When triggered, tween the bookcase sideways to reveal a hidden room, wait 5 seconds, then tween it back. Use a debounce so it cannot be triggered twice.`,
    `Prompts + tweens + debounce = interactive worlds.`,
  ],
]);

U('roblox', 'Players & Characters', [
  [
    'The Players Service',
    `<b>Players</b> contains a Player object for each person in the server. Player is not the 3D body — that is the <b>Character</b> model in Workspace.`,
    `A Player is the person; the Character is their body.`,
  ],
  [
    'PlayerAdded',
    `Run code when someone joins with Players.PlayerAdded.`,
    `PlayerAdded runs once per joining player.`,
    `local Players = game:GetService("Players")
Players.PlayerAdded:Connect(function(player)
	print(player.Name .. " joined the game")
end)
Players.PlayerRemoving:Connect(function(player)
	print(player.Name .. " left")
end)`,
  ],
  [
    'CharacterAdded',
    `The character is created after joining and again every respawn. Use player.CharacterAdded to set things up each time.`,
    `CharacterAdded fires on every respawn.`,
    `local Players = game:GetService("Players")
Players.PlayerAdded:Connect(function(player)
	player.CharacterAdded:Connect(function(character)
		print(player.Name .. " spawned")
	end)
end)`,
  ],
  [
    'The Humanoid',
    `Every character has a <b>Humanoid</b> that controls Health, MaxHealth, WalkSpeed (default 16), JumpPower or JumpHeight, and states such as jumping and swimming.`,
    `The Humanoid controls health and movement.`,
  ],
  [
    'Changing WalkSpeed and Jump',
    `Speed boosts and jump pads change the Humanoid's properties.`,
    `WalkSpeed 16 is normal; higher is faster.`,
    `local pad = workspace.SpeedPad
pad.Touched:Connect(function(hit)
	local humanoid = hit.Parent:FindFirstChildOfClass("Humanoid")
	if humanoid then
		humanoid.WalkSpeed = 32
		task.wait(5)
		humanoid.WalkSpeed = 16
	end
end)`,
  ],
  [
    'Kill Bricks',
    `The classic lava block: set the touching character's Health to 0.`,
    `Check for a Humanoid before changing health.`,
    `local lava = workspace.Lava
lava.Touched:Connect(function(hit)
	local humanoid = hit.Parent:FindFirstChildOfClass("Humanoid")
	if humanoid then
		humanoid.Health = 0
	end
end)`,
  ],
  [
    'Damage and Healing',
    `Use humanoid:TakeDamage(amount) to hurt (it respects force fields) and add to Health to heal (it cannot go above MaxHealth).`,
    `TakeDamage respects force fields.`,
    `local function heal(humanoid, amount)
	humanoid.Health = math.min(humanoid.Health + amount, humanoid.MaxHealth)
end`,
  ],
  [
    'Getting the Player from a Character',
    `When a part is touched, find out which player it was with Players:GetPlayerFromCharacter(character).`,
    `GetPlayerFromCharacter links bodies to players.`,
    `local Players = game:GetService("Players")
workspace.Trophy.Touched:Connect(function(hit)
	local player = Players:GetPlayerFromCharacter(hit.Parent)
	if player then
		print(player.Name .. " reached the trophy!")
	end
end)`,
  ],
  [
    'Leaderstats',
    `A folder named exactly <b>leaderstats</b> inside a player shows its values on the in-game leaderboard.`,
    `Name the folder "leaderstats" exactly.`,
    `local Players = game:GetService("Players")
Players.PlayerAdded:Connect(function(player)
	local leaderstats = Instance.new("Folder")
	leaderstats.Name = "leaderstats"
	leaderstats.Parent = player

	local coins = Instance.new("IntValue")
	coins.Name = "Coins"
	coins.Value = 0
	coins.Parent = leaderstats
end)`,
  ],
  [
    'Collecting Coins',
    `Combine Touched, GetPlayerFromCharacter and leaderstats to make collectible coins that respawn.`,
    `Hide and re-show coins instead of destroying them.`,
    `local Players = game:GetService("Players")
local coin = workspace.Coin
local active = true
coin.Touched:Connect(function(hit)
	local player = Players:GetPlayerFromCharacter(hit.Parent)
	if player and active then
		active = false
		player.leaderstats.Coins.Value += 1
		coin.Transparency = 1
		task.wait(5)
		coin.Transparency = 0
		active = true
	end
end)`,
  ],
  [
    'Teams',
    `Add Team objects to the <b>Teams</b> service. Each team has a TeamColor; SpawnLocations with the same TeamColor spawn that team. Set player.Team to move someone.`,
    `TeamColor links teams and spawns.`,
    `local Teams = game:GetService("Teams")
local Players = game:GetService("Players")
Players.PlayerAdded:Connect(function(player)
	if #Teams.Red:GetPlayers() <= #Teams.Blue:GetPlayers() then
		player.Team = Teams.Red
	else
		player.Team = Teams.Blue
	end
end)`,
  ],
  [
    'Respawning and LoadCharacter',
    `Players.RespawnTime sets the wait before respawning. player:LoadCharacter() respawns a player immediately (useful for round-based games).`,
    `LoadCharacter respawns a player on demand.`,
  ],
  [
    'Tools',
    `A <b>Tool</b> is an item players hold, such as a sword or flashlight. Put a part called <b>Handle</b> inside it, and place it in StarterPack so everyone gets it. The Activated event fires when the player clicks.`,
    `A Tool needs a part named Handle.`,
    `local tool = script.Parent
tool.Activated:Connect(function()
	print("Tool used by " .. tool.Parent.Name)
end)`,
  ],
  [
    'Animations',
    `Create animations with the Animation Editor (Avatar tab), publish them, then play them through the character's Animator.`,
    `Play animations through the Animator.`,
    `local humanoid = character:WaitForChild("Humanoid")
local animator = humanoid:WaitForChild("Animator")
local anim = Instance.new("Animation")
anim.AnimationId = "rbxassetid://YOUR_ANIMATION_ID"
local track = animator:LoadAnimation(anim)
track:Play()`,
  ],
  [
    'R6 and R15 Avatars',
    `R6 avatars have 6 body parts (simple, classic); R15 have 15 parts (smoother animation and more detail). Choose in Game Settings → Avatar. Scripts that use body part names must match the rig type.`,
    `R15 has more joints than R6.`,
  ],
  [
    'Customising the Starter Character',
    `Put a model named <b>StarterCharacter</b> in StarterPlayer to make everyone spawn as it — a robot, an animal or a custom hero. It needs a Humanoid and HumanoidRootPart.`,
    `StarterCharacter replaces every avatar.`,
  ],
  [
    'The Camera',
    `Each player's camera is workspace.CurrentCamera (controlled in LocalScripts). Change CameraType to Scriptable to move it yourself for cutscenes, or change FieldOfView for speed effects.`,
    `Cameras are controlled from LocalScripts.`,
  ],
  [
    'First-Person Games',
    `Set StarterPlayer.CameraMode to LockFirstPerson for first-person games, or change CameraMaxZoomDistance and CameraMinZoomDistance to control zoom.`,
    `CameraMode LockFirstPerson forces first person.`,
  ],
  [
    'Player Input',
    `LocalScripts use <b>UserInputService</b> or <b>ContextActionService</b> to read keys, taps and gamepads. ContextActionService can also add on-screen mobile buttons.`,
    `ContextActionService supports every device.`,
    `local UserInputService = game:GetService("UserInputService")
UserInputService.InputBegan:Connect(function(input, gameProcessed)
	if gameProcessed then return end
	if input.KeyCode == Enum.KeyCode.F then
		print("F pressed")
	end
end)`,
  ],
  [
    'Project: A Speed Run Course',
    `Build a course with speed pads, jump pads (raise JumpPower briefly) and a finish line that prints the player's time using os.clock().`,
    `Combine humanoid properties into a fun course.`,
  ],
]);

U('roblox', 'Making an Obby', [
  [
    'What Is an Obby?',
    `An <b>obby</b> (obstacle course) is one of Roblox's most popular game types: players jump across platforms, avoid lava and reach checkpoints. Obbies are a perfect first game because each stage teaches one idea.`,
    `Obbies are the perfect first Roblox game.`,
  ],
  [
    'Planning Stages',
    `Sketch stages from easy to hard: simple jumps, then moving platforms, then kill bricks, then timing puzzles. Introduce one new idea per stage and give players a checkpoint after each.`,
    `Teach one new obstacle at a time.`,
  ],
  [
    'Jump Distances',
    `With default settings a character can jump about 7 studs high and cross gaps of roughly 10–12 studs while running. Test every jump yourself — and make early jumps easier than the maximum.`,
    `Test every jump — never guess.`,
  ],
  [
    'Checkpoints with SpawnLocations',
    `Use numbered SpawnLocations as checkpoints. When a player touches one, set player.RespawnLocation so they respawn there.`,
    `RespawnLocation makes checkpoints work.`,
    `local Players = game:GetService("Players")
for _, checkpoint in ipairs(workspace.Checkpoints:GetChildren()) do
	checkpoint.Touched:Connect(function(hit)
		local player = Players:GetPlayerFromCharacter(hit.Parent)
		if player then
			player.RespawnLocation = checkpoint
		end
	end)
end`,
  ],
  [
    'Stage Counter',
    `Show progress with a leaderstats value called Stage that only goes up.`,
    `Only increase the stage, never decrease it.`,
    `-- checkpoint parts are named "1", "2", "3" ...
local stageNumber = tonumber(checkpoint.Name)
if player.leaderstats.Stage.Value < stageNumber then
	player.leaderstats.Stage.Value = stageNumber
end`,
  ],
  [
    'Kill Brick Variations',
    `Make lava pulse with a looping colour tween, spinning kill bars with RunService, or lasers that switch on and off with task.wait. Variety keeps obbies exciting.`,
    `Vary hazards to keep players interested.`,
  ],
  [
    'Moving Platforms',
    `Unanchored platforms with an AlignPosition, or anchored ones moved by TweenService, can carry players. Anchored tweened platforms may not carry players smoothly, so many creators use physics constraints for moving floors.`,
    `Test that moving platforms carry the player.`,
  ],
  [
    'Disappearing Platforms',
    `A platform that fades away a moment after being touched creates tension.`,
    `Fade, wait, then reset the platform.`,
    `local platform = script.Parent
local busy = false
platform.Touched:Connect(function(hit)
	if busy or not hit.Parent:FindFirstChildOfClass("Humanoid") then return end
	busy = true
	for t = 0, 1, 0.1 do
		platform.Transparency = t
		task.wait(0.05)
	end
	platform.CanCollide = false
	task.wait(3)
	platform.Transparency = 0
	platform.CanCollide = true
	busy = false
end)`,
  ],
  [
    'Conveyor Belts',
    `Set a part's AssemblyLinearVelocity (while anchored) to push anything standing on it — a conveyor belt.`,
    `AssemblyLinearVelocity makes conveyors.`,
    `local belt = workspace.Conveyor
belt.Anchored = true
belt.AssemblyLinearVelocity = belt.CFrame.LookVector * 20`,
  ],
  [
    'Spinning Obstacles',
    `Spin a bar with a HingeConstraint motor or by updating its CFrame every frame with RunService.Heartbeat.`,
    `Spinning bars test timing.`,
  ],
  [
    'Wall Jumps and Trusses',
    `Trusses let players climb; narrow ledges and wall-hops test skill. Use them later in the course when players are confident.`,
    `Save hard moves for later stages.`,
  ],
  [
    'Signposting',
    `Use colour consistently: red = danger, green = safe, yellow = checkpoint. Players should understand a stage at a glance.`,
    `Consistent colours teach players without words.`,
  ],
  [
    'Adding a Timer',
    `Record when a player starts with os.clock() and show their finishing time.`,
    `os.clock() measures elapsed time.`,
    `local startTimes = {}
workspace.StartLine.Touched:Connect(function(hit)
	local player = game.Players:GetPlayerFromCharacter(hit.Parent)
	if player then startTimes[player] = os.clock() end
end)
workspace.FinishLine.Touched:Connect(function(hit)
	local player = game.Players:GetPlayerFromCharacter(hit.Parent)
	if player and startTimes[player] then
		print(player.Name, string.format("finished in %.2f s", os.clock() - startTimes[player]))
		startTimes[player] = nil
	end
end)`,
  ],
  [
    'Difficulty Curve',
    `Players quit if a game is too hard too soon, or too easy for too long. Alternate harder stages with short "rest" stages and make the final stages the hardest.`,
    `Rise in difficulty with small rests.`,
  ],
  [
    'Skip Stage and Accessibility',
    `Many obbies offer an optional way to skip a hard stage. Also make sure jumps are possible on mobile and that colour isn't the only clue for colour-blind players.`,
    `Make your obby fair on every device.`,
  ],
  [
    'Testing with Friends',
    `Watch friends play without helping them. Where do they fall most? Which stage confuses them? Fix those first.`,
    `Watching players reveals real problems.`,
  ],
  [
    'Project: A 10-Stage Obby',
    `Build 10 stages with checkpoints, a Stage leaderstat, at least four kinds of obstacles and a finish platform with confetti particles.`,
    `Your first complete Roblox game!`,
  ],
]);
