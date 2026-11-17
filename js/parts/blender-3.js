/* ===== BLENDER — complete course (part 3) ===== */
U('blender', 'Animation', [
  [
    'Frames and Frame Rate',
    `Animation is a series of still frames. The Timeline sets start and end frames; Output Properties sets frame rate — 24 fps for film, 25 for PAL video, 30 or 60 for online and games.`,
    `At 24 fps, a 10-second shot is 240 frames.`,
  ],
  [
    'Inserting Keyframes',
    `Hover over a property and press <strong>I</strong> to keyframe it, or press I in the viewport to key location, rotation and scale. Keyed properties turn yellow (on the current frame) or green.`,
    `Blender fills in every frame between two keyframes.`,
  ],
  [
    'Auto Keying',
    `The record button in the Timeline turns on <strong>auto keying</strong>: any change you make adds a keyframe automatically. Handy, but remember to switch it off.`,
    `Forgetting auto-key on is a classic way to ruin an animation.`,
  ],
  [
    'The Timeline and Playback',
    `Space plays/pauses, Shift+Left/Right jumps to start/end, Up/Down jumps between keyframes. Drag keyframes in the Timeline to retime them.`,
    `Watch animations at full speed often — timing feels different in motion.`,
  ],
  [
    'The Dope Sheet',
    `The <strong>Dope Sheet</strong> shows all keyframes for all objects. Select, move (G), scale (S) and duplicate (Shift+D) keyframes to adjust timing.`,
    `Scaling keyframes in the Dope Sheet speeds up or slows down a whole action.`,
  ],
  [
    'The Graph Editor',
    `The <strong>Graph Editor</strong> shows how values change over time as curves. Edit handles to control speed — flat tangents ease in and out; steep curves move fast.`,
    `The shape of the curve is the feeling of the motion.`,
  ],
  [
    'Interpolation and Easing',
    `Keyframes default to Bezier (smooth ease in/out). Press T in the Graph Editor to choose Linear (constant speed), Constant (instant jumps) or easing types like Bounce and Elastic.`,
    `Linear motion feels robotic; easing feels natural.`,
  ],
  [
    'The 12 Principles of Animation',
    `Disney's classic principles include squash and stretch, anticipation, staging, follow-through, slow in and slow out, arcs, secondary action, timing, exaggeration and appeal. They apply to 3D just as to drawings.`,
    `A ball that squashes when it lands instantly feels alive.`,
  ],
  [
    'Bouncing Ball Exercise',
    `Animate a ball bouncing and losing height each time: fast at the bottom, slow at the top, squash on impact, stretch while falling. The classic first animation.`,
    `Every animator's first lesson is the bouncing ball.`,
  ],
  [
    'Animating Along a Path',
    `Add a <strong>Follow Path</strong> constraint so an object travels along a curve — cars on roads, planes in the sky. Animate the path's evaluation time or offset.`,
    `A curve is the road; the constraint is the driver.`,
  ],
  [
    'Constraints',
    `Constraints link object behaviour: <strong>Track To</strong> (always face a target — great for cameras), <strong>Copy Location/Rotation</strong>, <strong>Child Of</strong>, <strong>Limit</strong> constraints and more.`,
    `A Track To constraint keeps the camera pointed at the hero automatically.`,
  ],
  [
    'Drivers',
    `<strong>Drivers</strong> make one property control another with an expression — e.g. a wheel's rotation driven by the car's distance travelled.`,
    `Drivers turn manual animation into automatic behaviour.`,
  ],
  [
    'Shape Keys',
    `<strong>Shape keys</strong> store different versions of a mesh's shape (smile, blink) and blend between them with sliders you can animate — used for facial animation.`,
    `Shape keys are how many characters talk and blink.`,
  ],
  [
    'The NLA Editor',
    `The <strong>Non-Linear Animation</strong> editor stacks and blends actions (walk, wave, jump) as strips — reuse and mix animation like clips in a video editor.`,
    `Animate a walk once, then reuse it everywhere.`,
  ],
  [
    'Camera Animation',
    `Keyframe camera moves for dolly, pan and orbit shots. Keep moves slow and smooth with eased curves, and use a Track To target for steady framing.`,
    `Smooth camera motion feels cinematic; jerky motion feels amateur.`,
  ],
  [
    'Motion Paths',
    `Object or bone <strong>motion paths</strong> draw the route of movement in the viewport, helping you create clean arcs.`,
    `Natural movement follows arcs, not straight lines.`,
  ],
  [
    'Animating Materials and Lights',
    `Almost any property can be keyed: light strength for flicker, emission for blinking screens, colour changes, texture offsets for flowing water.`,
    `If it has a value, Blender can animate it.`,
  ],
  [
    'Animation Project: Logo Reveal',
    `Animate a 3D logo flying in with easing, a camera move and a light sweep across the letters, then render a short video.`,
    `Logo reveals combine keyframes, cameras and lighting in a few seconds of footage.`,
  ],
]);
U('blender', 'Rigging & Characters', [
  [
    'What Is Rigging?',
    `<strong>Rigging</strong> gives a model a skeleton (an <strong>armature</strong> of bones) and controls so animators can pose it. The mesh deforms with the bones.`,
    `A good rig makes animation easy; a bad one makes it painful.`,
  ],
  [
    'Creating an Armature',
    `Shift+A → Armature adds a bone. In Edit Mode, <strong>E</strong> extrudes new bones; name them clearly (e.g. upper_arm.L). Use X-axis mirror to build symmetrical rigs.`,
    `Bone names ending in .L and .R let Blender mirror poses.`,
  ],
  [
    'Parenting Mesh to Armature',
    `Select the mesh, then Shift-select the armature, press Ctrl+P → <strong>With Automatic Weights</strong>. Blender guesses which bones move which vertices.`,
    `Automatic weights is a great start that usually needs small fixes.`,
  ],
  [
    'Weight Painting',
    `In Weight Paint mode, red means fully controlled by the selected bone, blue means not at all. Paint to fix areas that bend wrongly.`,
    `Most rigging time is spent perfecting weights around joints.`,
  ],
  [
    'Pose Mode',
    `Select the armature and press Ctrl+Tab for Pose Mode. Rotate bones to pose the character; key poses with I. Alt+G/R/S resets bones.`,
    `Edit Mode builds the skeleton; Pose Mode animates it.`,
  ],
  [
    'Inverse Kinematics (IK)',
    `<strong>IK</strong> lets you move a hand or foot and have the arm or leg bend automatically. Add an IK constraint with a target bone and a pole target to control the knee or elbow direction.`,
    `IK keeps feet planted on the ground while the body moves.`,
  ],
  [
    'Forward Kinematics (FK)',
    `<strong>FK</strong> rotates each bone in order from the shoulder down — better for swinging arms and smooth arcs. Many rigs switch between IK and FK.`,
    `Use FK for arcs, IK for contact.`,
  ],
  [
    'Rigify',
    `<strong>Rigify</strong> (built-in add-on) generates a full professional character rig from a meta-rig you fit to your character — with IK/FK, face controls and more.`,
    `Rigify saves days of rigging work.`,
  ],
  [
    'Bone Constraints and Controls',
    `Custom control bones with shapes (circles, arrows) make rigs friendlier. Constraints like Copy Rotation and Stretch To create mechanical behaviour.`,
    `Animators touch controls, not raw bones.`,
  ],
  [
    'Mechanical Rigs',
    `Robots, doors and machines are rigged by parenting parts to bones without deformation, often with constraints for pistons and gears.`,
    `Mechanical rigs move rigid parts — no weight painting needed.`,
  ],
  [
    'Walk Cycles',
    `A walk cycle has key poses: contact, down, passing and up for each step, looped seamlessly. Typical timing: 12–16 frames per step at 24 fps.`,
    `A believable walk shows weight shifting from foot to foot.`,
  ],
  [
    'Facial Rigging',
    `Faces use shape keys, bones or both for blinks, brows and mouth shapes. Phoneme shapes (A, E, O, M, F…) make lip-sync possible.`,
    `About ten mouth shapes can lip-sync most speech.`,
  ],
  [
    'Mixamo and Motion Capture',
    `Adobe's free Mixamo service auto-rigs humanoid characters and offers ready animations; motion capture data (BVH/FBX) can be retargeted to rigs.`,
    `Mocap captures real actors' movement for 3D characters.`,
  ],
  [
    'Character Project: Simple Animated Robot',
    `Model a blocky robot, rig it with a simple armature, add IK legs, and animate a short walk and wave.`,
    `Blocky robots teach rigging without hard weight painting.`,
  ],
]);
U('blender', 'Physics & Particles', [
  [
    'Rigid Body Physics',
    `<strong>Rigid bodies</strong> fall and collide realistically: set objects to Active (moved by physics) or Passive (static floors and walls), then press play.`,
    `Toppling dominoes is the classic rigid-body test.`,
  ],
  [
    'Cell Fracture and Destruction',
    `The Cell Fracture add-on breaks objects into pieces; rigid bodies then shatter them on impact.`,
    `Destruction scenes start with pre-broken pieces.`,
  ],
  [
    'Cloth Simulation',
    `Give a subdivided plane Cloth physics and collide it with objects marked Collision — flags, tablecloths, curtains. Presets set cotton, silk, leather and denim.`,
    `Cloth needs enough geometry to fold nicely.`,
  ],
  [
    'Soft Bodies',
    `<strong>Soft body</strong> physics makes jelly-like wobbling objects that squash and bounce.`,
    `Soft bodies give cartoon objects a playful wobble.`,
  ],
  [
    'Fluid Simulation (Mantaflow)',
    `Mantaflow simulates liquids and smoke. Create a Domain (the simulation box), a Flow object (source) and Effector objects (obstacles); higher resolution looks better but takes much longer.`,
    `Fluid sims are slow — test at low resolution first.`,
  ],
  [
    'Smoke and Fire',
    `Set the flow type to Smoke, Fire or both. Render with the Principled Volume shader; fire uses the flame/temperature attribute for glowing colour.`,
    `Fire is mostly a glowing volume shaped by simulated heat.`,
  ],
  [
    'Particle Systems',
    `A particle system emits many small items from an object — sparks, dust, rain, snow. Set count, lifetime, velocity and gravity; render as halos or as objects.`,
    `Thousands of tiny particles create rain, sparks and magic effects.`,
  ],
  [
    'Hair and Fur',
    `Blender's hair curves system grows and grooms strands for hair, fur and grass, with combing, cutting and physics.`,
    `Hair is millions of curves styled like a hairdresser would.`,
  ],
  [
    'Scattering Objects with Particles',
    `Use a Hair particle system rendering objects or a collection to scatter rocks, trees and flowers across terrain with random size and rotation.`,
    `Scattering is how one tree becomes a forest.`,
  ],
  [
    'Force Fields',
    `Force fields (wind, turbulence, vortex, magnetic) push particles, cloth and rigid bodies — e.g. wind blowing a flag.`,
    `A turbulence field makes particles swirl naturally.`,
  ],
  [
    'Collisions',
    `Objects need the Collision physics setting to interact with cloth, particles and soft bodies. Thickness settings prevent passing through.`,
    `Most "cloth passes through the body" problems are collision thickness.`,
  ],
  [
    'Baking Simulations',
    `Bake simulations to cache them so playback and rendering are fast and consistent. Free the bake before changing settings.`,
    `Always bake before rendering an animation with physics.`,
  ],
  [
    'Dynamic Paint',
    `Dynamic Paint lets objects leave marks: footprints in snow, wet trails, ripples on water.`,
    `Dynamic Paint makes surfaces remember what touched them.`,
  ],
  [
    'Physics Project: Domino Run',
    `Set up a curving line of dominoes with an array along a curve, make them rigid bodies, knock the first one and render the chain reaction.`,
    `Arrays plus physics turn one domino into a spectacle.`,
  ],
]);
U('blender', 'Geometry Nodes', [
  [
    'What Are Geometry Nodes?',
    `<strong>Geometry Nodes</strong> build and change geometry with node trees — procedural modelling. Add a Geometry Nodes modifier and edit in the Geometry Node Editor.`,
    `Geometry Nodes are like programming with boxes and wires.`,
  ],
  [
    'Group Input and Output',
    `Every tree has Group Input (the original geometry) and Group Output (the result). Nodes between them transform the geometry.`,
    `Data flows left to right, from input to output.`,
  ],
  [
    'Distributing Points',
    `<strong>Distribute Points on Faces</strong> scatters points over a surface by density. Combine with Instance on Points to place objects at each point.`,
    `Points are invisible placeholders for anything you want to scatter.`,
  ],
  [
    'Instancing Objects',
    `<strong>Instance on Points</strong> places an object or a whole collection at each point, with random rotation and scale from Random Value nodes.`,
    `Instances are lightweight — millions are possible.`,
  ],
  [
    'Fields and Attributes',
    `<strong>Fields</strong> are values evaluated per point or face, like position or a random value. Diamond-shaped sockets accept fields. Attributes store data on geometry.`,
    `Fields let one node give every point a different value.`,
  ],
  [
    'Math and Random Values',
    `Math, Vector Math and Random Value nodes calculate sizes, rotations and offsets. Seeds change the random pattern.`,
    `Changing a seed gives a whole new variation in one click.`,
  ],
  [
    'Exposing Parameters',
    `Connect sockets to Group Input to show them as sliders in the modifier panel — so others can adjust density or size without opening the nodes.`,
    `Exposed inputs turn a node tree into a reusable tool.`,
  ],
  [
    'Curves in Geometry Nodes',
    `Curve nodes create fences, cables, roads and vines: Curve to Mesh with a profile, Resample Curve, and instances along curves.`,
    `A path plus a profile makes any pipe or rail.`,
  ],
  [
    'Procedural Buildings',
    `Build a facade generator: grid of windows from instances, random variations, and parameters for floors and width.`,
    `Procedural buildings let you change a whole city with a slider.`,
  ],
  [
    'Simulation Zones',
    `<strong>Simulation zones</strong> (Blender 3.6+) let geometry change frame by frame using its previous state — growing plants, particle effects and custom physics.`,
    `Simulation zones turn geometry nodes into a physics engine.`,
  ],
  [
    'Node Groups and Assets',
    `Collapse nodes into reusable <strong>node groups</strong> (Ctrl+G) and mark them as assets. Blender also ships essentials assets like hair node groups.`,
    `Good node groups become your personal tool library.`,
  ],
  [
    'Geometry Nodes Project: Scattered Forest',
    `Scatter trees and rocks on a terrain with density controlled by a painted vertex group, random scale and rotation, and exposed controls.`,
    `One node tree can populate an entire landscape.`,
  ],
]);
U('blender', 'Compositing, Video & Grease Pencil', [
  [
    'The Compositor',
    `The <strong>Compositor</strong> edits rendered images with nodes — colour correction, glow, blur, vignette, combining passes. Enable "Use Nodes" in the Compositing workspace.`,
    `Compositing is the final polish after rendering.`,
  ],
  [
    'Glare and Bloom',
    `The <strong>Glare</strong> node adds glow, streaks and star effects to bright areas — great for lights, neon and sci-fi scenes.`,
    `A little glow makes bright things feel bright.`,
  ],
  [
    'Colour Grading',
    `Use Color Balance, RGB Curves and Hue/Saturation nodes to set a mood — teal shadows and warm highlights are a popular cinematic look.`,
    `Colour grading can change a scene's emotion completely.`,
  ],
  [
    'Mist and Depth Effects',
    `The Mist pass and Z-depth let you add fog by distance or blur backgrounds in compositing.`,
    `Atmospheric haze makes distant objects feel far away.`,
  ],
  [
    'Combining Renders and Backgrounds',
    `Use Alpha Over to place rendered objects over photos or video. Matching lighting and camera angle makes it believable.`,
    `Matching the light is the secret of good compositing.`,
  ],
  [
    'Motion Tracking',
    `Blender's Movie Clip Editor can track camera movement in real footage, so 3D objects can be placed into filmed scenes.`,
    `Camera tracking puts 3D creatures into real streets.`,
  ],
  [
    'The Video Sequence Editor',
    `The <strong>VSE</strong> edits video: add clips, images, sound and text strips; cut (K), arrange, add transitions and render the final video.`,
    `Blender can edit your whole film, not just make the 3D parts.`,
  ],
  [
    'Adding Sound and Music',
    `Add audio strips to the VSE, set volume and fades with keyframes, and enable audio scrubbing to sync animation to sound.`,
    `Sound sells half the story.`,
  ],
  [
    'Exporting Video',
    `Output Properties → FFmpeg Video, container MPEG-4, codec H.264, then Render Animation. Set a sensible quality (e.g. Medium or High) and include audio (AAC).`,
    `MP4 with H.264 plays almost everywhere.`,
  ],
  [
    'Grease Pencil Basics',
    `<strong>Grease Pencil</strong> draws 2D strokes in 3D space — for 2D animation, storyboards and annotations. Start a 2D Animation file to try it.`,
    `Grease Pencil lets 2D drawings live inside 3D scenes.`,
  ],
  [
    '2D Animation with Grease Pencil',
    `Draw frame by frame with onion skinning to see neighbouring frames, use layers for characters and backgrounds, and add fills and modifiers.`,
    `Entire award-winning short films have been animated with Grease Pencil.`,
  ],
  [
    'Storyboarding and Animatics',
    `Sketch shots with Grease Pencil or simple shapes, time them in the VSE with temporary audio — an <strong>animatic</strong> plans a film before full production.`,
    `Fixing a story in an animatic is far cheaper than in final renders.`,
  ],
  [
    'Exporting Models',
    `File → Export supports FBX and glTF (games and web), OBJ, STL (3D printing), USD (film pipelines). Apply scale and check axes for the target app.`,
    `glTF is the "JPEG of 3D" for the web.`,
  ],
  [
    'Blender for Games',
    `Model low-poly assets, bake textures, export glTF or FBX to Godot, Unity or Unreal. Keep scale in metres and apply transforms before export.`,
    `Most indie game art pipelines run through Blender.`,
  ],
  [
    'Python Scripting',
    `The Scripting workspace runs Python: <code>bpy</code> controls everything in Blender — automate repeated tasks or build add-ons. Hover over buttons with Python tooltips enabled to see their commands.`,
    `Anything you click in Blender can be done with a line of Python.`,
    `import bpy
for i in range(5):
    bpy.ops.mesh.primitive_cube_add(location=(i * 3, 0, 0))`,
  ],
  [
    'Your Blender Learning Path',
    `You've covered the interface, modelling, modifiers, sculpting, materials, UVs, lighting, rendering, animation, rigging, physics, geometry nodes and compositing. Next: finish small projects regularly, join the Blender community and study real-world references.`,
    `Finishing many small projects teaches more than starting one huge one.`,
  ],
]);
