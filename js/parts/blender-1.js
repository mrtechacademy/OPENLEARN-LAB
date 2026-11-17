/* ===== BLENDER — complete course (part 1) ===== */
U('blender', 'Interface & Navigation', [
  [
    'Installing Blender',
    `Download Blender free from <strong>blender.org</strong> for Windows, macOS or Linux; it's also on Steam. Blender is made by the Blender Foundation and volunteers worldwide and is open-source (GPL licence).`,
    `Blender is used for films, games, architecture and science — and costs nothing.`,
  ],
  [
    'The Splash Screen and Startup File',
    `The splash screen offers new file types (General, 2D Animation, Sculpting, VFX, Video Editing) and recent files. The default General scene has a cube, a camera and a light.`,
    `Every Blender journey starts with the famous default cube.`,
  ],
  [
    'Areas and Editors',
    `The window is split into <strong>areas</strong>, each showing an <strong>editor</strong>: 3D Viewport, Outliner, Properties, Timeline, Shader Editor and more. Change an area's editor with the menu in its top-left corner.`,
    `Any area can become any editor — Blender's layout is fully customisable.`,
  ],
  [
    'Resizing and Splitting Areas',
    `Drag area borders to resize them. Right-click a border for Split/Join options. <strong>Ctrl+Space</strong> maximises the area under your mouse; press again to restore.`,
    `Ctrl+Space is the quickest way to get a big view of your work.`,
  ],
  [
    'Workspaces',
    `Tabs across the top — Layout, Modeling, Sculpting, UV Editing, Texture Paint, Shading, Animation, Rendering, Compositing, Scripting — each arrange areas for one kind of task.`,
    `Switching workspace is like moving to a different workbench.`,
  ],
  [
    'The 3D Viewport Header',
    `The viewport header has mode selection (Object, Edit, Sculpt…), view and add menus, transform options, snapping, proportional editing and the four shading buttons.`,
    `Most tools you need are one click away in the header.`,
  ],
  [
    'Toolbar and Sidebar',
    `Press <strong>T</strong> to show the toolbar (select, move, rotate, scale and mode-specific tools) and <strong>N</strong> for the sidebar with exact location, rotation, scale and dimensions.`,
    `The N panel lets you type exact numbers instead of dragging.`,
  ],
  [
    'Navigating with the Mouse',
    `Middle-mouse drag orbits; Shift+middle drag pans; scrolling zooms. On a laptop, enable <strong>Emulate 3 Button Mouse</strong> (Edit → Preferences → Input) to use Alt+left-drag, or use the navigation gizmo in the corner.`,
    `Comfortable navigation is the first real Blender skill.`,
  ],
  [
    'View Shortcuts',
    `Numpad 1 front, 3 right, 7 top (Ctrl for opposite sides), 5 toggles perspective/orthographic, 0 camera view, . (period) frames the selected object, Home frames everything. Press <strong>~</strong> (tilde) for a pie menu of views.`,
    `Orthographic front and side views make precise modelling much easier.`,
  ],
  [
    'Viewport Shading Modes',
    `Press <strong>Z</strong> or use the header buttons: Wireframe, Solid, Material Preview (quick materials with a test light) and Rendered (real render engine). Alt+Z toggles X-ray to see through objects.`,
    `Use Solid for modelling and Rendered only when checking final looks.`,
  ],
  [
    'The Outliner',
    `The <strong>Outliner</strong> lists every object in a tree. Click to select, double-click to rename, use the eye to hide, the camera to exclude from renders, and drag objects into collections.`,
    `Naming objects well makes big scenes manageable.`,
  ],
  [
    'Collections',
    `<strong>Collections</strong> are folders for objects. Press <strong>M</strong> to move selected objects into a collection. Hide or exclude whole collections at once.`,
    `Collections keep props, lights and characters organised.`,
  ],
  [
    'The Properties Editor',
    `The Properties editor has tabs for Render, Output, View Layer, Scene, World, Object, Modifiers, Particles, Physics, Constraints, Data and Material settings — for whatever is selected.`,
    `If you can't find a setting, check the tabs in Properties.`,
  ],
  [
    'Searching with F3',
    `Press <strong>F3</strong> to search any command by name — perfect when you forget where a tool lives.`,
    `F3 is the "I know what I want, not where it is" key.`,
  ],
  [
    'Preferences and Add-ons',
    `Edit → Preferences sets theme, input, auto-save and add-ons. Built-in extensions (like Node Wrangler) and the online extensions platform add features.`,
    `Node Wrangler is one of the most useful extras for material work.`,
  ],
  [
    'Saving, Auto-Save and Recovery',
    `Ctrl+S saves a .blend file. Blender auto-saves temporary copies; File → Recover → Auto Save restores them after a crash. Use File → External Data → Pack Resources to keep textures inside the .blend.`,
    `Save often, and save numbered versions before big changes.`,
  ],
]);
U('blender', 'Selection & Transforms', [
  [
    'Selecting Objects',
    `Left-click selects; Shift+click adds or removes; <strong>A</strong> selects all; Alt+A deselects; Ctrl+I inverts. The last-clicked object is the <strong>active</strong> object (brighter outline).`,
    `Many tools act on the active object — watch which one is brighter.`,
  ],
  [
    'Box, Circle and Lasso Select',
    `<strong>B</strong> box select, <strong>C</strong> circle select (scroll to resize, right-click to finish), Ctrl+right-drag lasso. The toolbar's select tool changes what left-drag does.`,
    `Circle select is like painting a selection.`,
  ],
  [
    'Moving (G)',
    `Press <strong>G</strong> to grab/move, then X, Y or Z to lock to an axis, Shift+X to exclude an axis, and type a number for an exact distance. Right-click or Esc cancels.`,
    `G, Z, 2, Enter moves an object exactly 2 metres up.`,
  ],
  [
    'Rotating (R)',
    `Press <strong>R</strong> to rotate; add an axis and degrees: R X 90. Pressing R twice gives free trackball rotation.`,
    `Typed numbers make rotations precise.`,
  ],
  [
    'Scaling (S)',
    `Press <strong>S</strong> to scale; S Z 0 flattens along Z; S 2 doubles size. Hold Shift while dragging for finer control and Ctrl to snap to increments.`,
    `Scaling to 0 on an axis lines points up perfectly.`,
  ],
  [
    'Transform Gizmos',
    `The move, rotate and scale tools in the toolbar show draggable arrows and rings — handy for beginners and tablets. Gizmo visibility is set in the viewport header.`,
    `Shortcuts are faster; gizmos are easier to discover.`,
  ],
  [
    'Pivot Points',
    `The <strong>pivot point</strong> (period key pie menu) sets the centre for rotating and scaling: median point, individual origins, 3D cursor, active element or bounding box centre.`,
    `Individual origins rotates many objects each around its own centre.`,
  ],
  [
    'The 3D Cursor',
    `The 3D cursor marks where new objects appear and can be a pivot. Shift+right-click places it; <strong>Shift+S</strong> opens snap options like Cursor to Selected or Cursor to World Origin.`,
    `Put the cursor first, then add — new objects land exactly there.`,
  ],
  [
    'Object Origins',
    `Each object has an <strong>origin</strong> (orange dot) — its pivot for transforms. Right-click → Set Origin → Origin to Geometry (or to 3D Cursor) moves it.`,
    `A door rotates correctly only when its origin sits at the hinge.`,
  ],
  [
    'Snapping',
    `Enable snapping (magnet icon or hold Ctrl while moving) to snap to increments, vertices, edges, faces or volumes. Choose snap targets in the header menu.`,
    `Snapping turns rough placement into perfect alignment.`,
  ],
  [
    'Duplicating and Linked Duplicates',
    `<strong>Shift+D</strong> makes an independent copy. <strong>Alt+D</strong> makes a linked duplicate that shares mesh data — edit one and all copies change.`,
    `Use linked duplicates for repeated items like chairs or trees.`,
  ],
  [
    'Applying Transforms',
    `<strong>Ctrl+A</strong> → Apply Scale (or All Transforms) resets scale to 1 while keeping the shape. Unapplied scale causes uneven bevels, modifiers and physics.`,
    `Apply scale before bevelling or adding modifiers.`,
  ],
  [
    'Clearing Transforms',
    `Alt+G clears location, Alt+R clears rotation, Alt+S clears scale — returning objects to defaults.`,
    `Alt+G is the quick "send it back to the centre".`,
  ],
  [
    'Parenting',
    `Select the child, then the parent last (active), press <strong>Ctrl+P</strong> → Object. Children follow the parent's moves. Alt+P clears the parent.`,
    `Parenting lets a whole car move when you move its body.`,
  ],
]);
U('blender', 'Modeling Basics', [
  [
    'Mesh Basics',
    `A <strong>mesh</strong> is made of <strong>vertices</strong> (points), <strong>edges</strong> (lines between vertices) and <strong>faces</strong> (filled surfaces). Faces with 4 sides (quads) are preferred for smooth, clean models.`,
    `Almost every 3D model in games and films is a mesh of polygons.`,
  ],
  [
    'Adding Primitives',
    `<strong>Shift+A</strong> → Mesh adds cube, UV sphere, ico sphere, cylinder, cone, torus, plane and more. The "Adjust Last Operation" panel (bottom left) changes segments and size right after adding.`,
    `Change segment counts immediately — you can't easily later.`,
  ],
  [
    'Edit Mode',
    `Press <strong>Tab</strong> to switch between Object Mode and Edit Mode. In Edit Mode press 1, 2, 3 for vertex, edge and face selection.`,
    `Object Mode moves whole things; Edit Mode reshapes them.`,
  ],
  [
    'Extrude (E)',
    `<strong>E</strong> extrudes selected faces, edges or vertices, creating new geometry you can move. Alt+E offers extrude along normals and individual faces.`,
    `Extrude is how you grow arms, legs and buildings from a cube.`,
  ],
  [
    'Inset (I)',
    `<strong>I</strong> insets selected faces, creating a smaller face inside with a border — great before extruding windows, panels and buttons. Press I twice for individual insets.`,
    `Inset + extrude makes clean details in seconds.`,
  ],
  [
    'Bevel (Ctrl+B)',
    `<strong>Ctrl+B</strong> bevels edges, rounding sharp corners; scroll to add segments. Ctrl+Shift+B bevels vertices. Real objects rarely have perfectly sharp edges.`,
    `Bevels catch light — they make models look real.`,
  ],
  [
    'Loop Cut (Ctrl+R)',
    `<strong>Ctrl+R</strong> adds a loop of edges around a mesh; scroll for more cuts, click to confirm, then slide or right-click to centre. Loop cuts add detail where you need it.`,
    `Loop cuts are the main way to add resolution to a model.`,
  ],
  [
    'Loop and Ring Selection',
    `<strong>Alt+click</strong> selects an edge loop; Ctrl+Alt+click selects an edge ring. Hold Shift to add more loops.`,
    `Loop selection makes editing whole rings of a model easy.`,
  ],
  [
    'Knife Tool (K)',
    `<strong>K</strong> lets you draw new cuts across faces; Enter confirms. Press C for straight-angle constraints and Z to cut through the whole mesh.`,
    `The knife is for custom cuts loop cuts can't make.`,
  ],
  [
    'Merging and Fill',
    `<strong>M</strong> merges selected vertices (at centre, at last, by distance). <strong>F</strong> fills a face between selected edges or vertices.`,
    `Merge by Distance cleans up duplicate vertices from imported models.`,
  ],
  [
    'Deleting and Dissolving',
    `<strong>X</strong> deletes vertices, edges or faces (holes remain). Dissolve removes elements but keeps the surface closed — cleaner for simplifying meshes.`,
    `Dissolve edges to remove detail without making holes.`,
  ],
  [
    'Proportional Editing (O)',
    `Press <strong>O</strong> to toggle proportional editing: moving one vertex smoothly drags nearby ones. Scroll to change the influence radius.`,
    `Proportional editing turns a flat plane into hills in seconds.`,
  ],
  [
    'Mirror Symmetry in Edit Mode',
    `Turn on X-mirror in the Edit Mode header (butterfly icon) to edit both sides of a symmetrical model at once — or use a Mirror modifier.`,
    `Model half a face; Blender makes the other half.`,
  ],
  [
    'Normals',
    `Every face has a <strong>normal</strong> — the direction it faces. Flipped normals cause dark faces and rendering problems. Shift+N recalculates outside normals; the Face Orientation overlay shows blue (correct) and red (flipped).`,
    `Turn on Face Orientation when something looks oddly dark.`,
  ],
  [
    'Shade Smooth and Auto Smooth',
    `Right-click → <strong>Shade Smooth</strong> makes a mesh look smooth; "Shade Auto Smooth" keeps sharp edges above an angle sharp. Shading doesn't change the geometry, only how light is interpolated.`,
    `Smooth shading hides polygons; the silhouette still shows them.`,
  ],
  [
    'Modeling a Table',
    `Scale a cube into a tabletop, add a leg cylinder, place it at a corner with snapping, then use a Mirror modifier on X and Y (or duplicates) for four legs. Bevel the top edges.`,
    `Simple furniture teaches scaling, snapping and mirroring.`,
  ],
  [
    'Modeling a Mug',
    `Start with a cylinder, inset the top face and extrude down for the inside, bevel the rim, add a handle by extruding a face along a curved path, then add Subdivision Surface.`,
    `A mug is the classic exercise in inset, extrude and bevel.`,
  ],
  [
    'Low-Poly Modeling',
    `Low-poly models use few faces with flat shading and bold colours — popular in games and illustrations. Keep shapes simple and silhouettes strong.`,
    `Low-poly is a style, not a shortcut — composition matters most.`,
  ],
]);
U('blender', 'Advanced Modeling', [
  [
    'Topology',
    `<strong>Topology</strong> is how edges flow across a model. Good topology uses mostly quads, even spacing and loops that follow the shape — essential for smooth subdivision and clean animation.`,
    `Good topology bends nicely; bad topology pinches.`,
  ],
  [
    'Edge Flow for Characters',
    `On faces and bodies, edge loops should circle the eyes and mouth and follow muscles, so the mesh deforms naturally when animated.`,
    `Animators can tell a good character model by how it smiles.`,
  ],
  [
    'Poles and Triangles',
    `A <strong>pole</strong> is a vertex with 3 or 5+ edges. Some are unavoidable — place them in flat areas. Triangles are fine on flat, non-deforming surfaces and in game models.`,
    `Hide poles where they won't be seen or bend.`,
  ],
  [
    'Subdivision Surface Modeling',
    `Model a simple "cage" and let the Subdivision Surface modifier smooth it. Add <strong>supporting edge loops</strong> near edges to keep them crisp.`,
    `Most smooth product renders start as a rough box.`,
  ],
  [
    'Hard-Surface Modeling',
    `Hard-surface models (machines, weapons, gadgets) use bevels, boolean cuts, weighted normals and careful supporting loops for crisp mechanical shapes.`,
    `Clean bevels are the secret of believable hard-surface models.`,
  ],
  [
    'Boolean Operations',
    `The <strong>Boolean</strong> modifier cuts, joins or intersects meshes. Use a "cutter" object (often hidden) to make holes and slots, then apply when finished.`,
    `Booleans are fast, but check the resulting topology before subdividing.`,
  ],
  [
    'Spin, Screw and Lathe Shapes',
    `The <strong>Spin</strong> tool rotates a profile around the 3D cursor to make vases, bottles and wheels. The Screw modifier does the same non-destructively and can make springs.`,
    `Draw half a vase's outline; Spin makes the whole vase.`,
  ],
  [
    'Curves',
    `<strong>Bezier curves</strong> make smooth paths for cables, pipes and text outlines. Give curves thickness with Geometry → Bevel → Depth, and convert to mesh when needed.`,
    `A curve with a bevel depth becomes a perfect cable.`,
  ],
  [
    '3D Text',
    `Shift+A → Text adds editable text. Tab to type, then add Extrude and Bevel in the Data properties. Convert to mesh for detailed editing.`,
    `Logos and titles start as Blender text objects.`,
  ],
  [
    'Modeling with References',
    `Load reference images (Shift+A → Image → Reference) in front and side views, and model on top of them for accurate proportions.`,
    `Good references make good models.`,
  ],
  [
    'Retopology',
    `<strong>Retopology</strong> rebuilds a clean, low-poly mesh over a detailed sculpt using snapping to the surface (face snapping) and the Shrinkwrap modifier.`,
    `Sculpt freely first, then retopologise for animation and games.`,
  ],
  [
    'Separating and Joining',
    `In Edit Mode, <strong>P</strong> separates selected parts into a new object. In Object Mode, <strong>Ctrl+J</strong> joins selected objects into the active one.`,
    `Separate parts that need different materials or animation.`,
  ],
  [
    'Hiding and Isolating',
    `<strong>H</strong> hides selection, Alt+H reveals all, Shift+H hides everything else. <strong>Numpad /</strong> enters local view showing only the selected object.`,
    `Local view clears clutter while you focus on one part.`,
  ],
  [
    'Measuring and Units',
    `Scene properties → Units sets metres, centimetres or imperial. The Measure tool and the Edge Length overlay show real dimensions — important for 3D printing and architecture.`,
    `Modelling at real-world scale makes lighting and physics behave correctly.`,
  ],
  [
    'Modeling for 3D Printing',
    `3D-printable models must be <strong>manifold</strong> (watertight, no holes or loose edges) with a minimum wall thickness. The 3D-Print Toolbox add-on checks for problems. Export as STL or 3MF.`,
    `A model that looks fine on screen may still have holes a printer can't handle.`,
  ],
  [
    'Modeling a Simple House',
    `Start with a cube, loop-cut walls, inset and extrude windows and doors, extrude a roof, add a chimney with a boolean, and arrange in collections.`,
    `A house combines nearly every basic modelling tool.`,
  ],
]);
U('blender', 'Modifiers', [
  [
    'What Modifiers Do',
    `<strong>Modifiers</strong> change an object non-destructively: the original mesh stays editable underneath. Add them in the wrench (Modifier) properties tab; they stack and run top to bottom.`,
    `Modifiers are reversible edits — experiment freely.`,
  ],
  [
    'Modifier Order',
    `Order matters: Mirror then Subdivision gives a smooth joined result; Subdivision then Mirror can leave a seam. Drag modifiers to reorder them.`,
    `If a result looks wrong, try changing the modifier order.`,
  ],
  [
    'Applying Modifiers',
    `Applying (Ctrl+A over the modifier, or its menu) makes the modifier's result real geometry. Keep modifiers live as long as possible; apply only when needed (export, sculpting).`,
    `Applied changes can't be tweaked later — save a copy first.`,
  ],
  [
    'Subdivision Surface',
    `Smooths a mesh by subdividing faces; Ctrl+1/2/3 sets levels quickly. Use a low "Levels Viewport" and higher "Render" level to keep the viewport fast.`,
    `Viewport level 1, render level 2–3 is a common setting.`,
  ],
  [
    'Mirror',
    `Mirrors geometry across an axis; enable <strong>Clipping</strong> so centre vertices can't cross the mirror line, and <strong>Bisect</strong> to cut off the other side.`,
    `With Mirror + Clipping, symmetrical models stay perfectly joined.`,
  ],
  [
    'Array',
    `Repeats an object in a line, grid or curve — fences, stairs, chains. Combine with an empty for rotations (radial arrays) or with a Curve modifier.`,
    `One fence post plus Array equals a whole fence.`,
  ],
  [
    'Bevel Modifier',
    `Bevels edges non-destructively by angle, weight or vertex group. Segments and profile control roundness; "Harden Normals" improves shading.`,
    `The Bevel modifier keeps edges adjustable until the end.`,
  ],
  [
    'Solidify',
    `Gives thin surfaces thickness — walls, cloth, leaves, bottles. Adjust thickness and offset; "Even Thickness" keeps it uniform.`,
    `Model a surface, then Solidify gives it real depth.`,
  ],
  [
    'Boolean Modifier',
    `Union, Difference or Intersect with another object, live. Exact solver is more reliable; Fast is quicker for simple cases.`,
    `Keep the cutter as a separate object so you can move the hole.`,
  ],
  [
    'Screw',
    `Rotates a profile around an axis, optionally moving along it — springs, screws, spiral stairs.`,
    `Screw with an offset turns a circle into a spring.`,
  ],
  [
    'Curve Modifier',
    `Bends an object along a curve — snakes, roads, pipes, text along a path. Usually combined with Array to fill the curve's length.`,
    `Array + Curve makes a chain follow any path.`,
  ],
  [
    'Shrinkwrap',
    `Projects a mesh onto another object's surface — used for retopology, labels on bottles and clothing that hugs a body.`,
    `Shrinkwrap makes stickers that follow curved surfaces.`,
  ],
  [
    'Displace',
    `Moves vertices using a texture (noise, image) — terrain, rough surfaces, water ripples. Needs enough geometry (subdivide first).`,
    `A noise texture plus Displace on a plane makes instant mountains.`,
  ],
  [
    'Decimate',
    `Reduces polygon count automatically — useful for game assets, 3D scans and faster viewports. Collapse mode keeps the shape well.`,
    `Decimate turns a heavy 3D scan into a usable model.`,
  ],
  [
    'Weighted Normal',
    `Adjusts shading normals so large flat faces stay flat and smooth shading looks clean on hard-surface models.`,
    `Weighted Normal fixes odd shading on bevelled objects.`,
  ],
  [
    'Lattice and Simple Deform',
    `A <strong>Lattice</strong> deforms objects with a simple cage — squash, stretch, bend cartoon shapes. <strong>Simple Deform</strong> twists, bends, tapers or stretches along an axis.`,
    `A lattice lets you reshape a complex model with eight points.`,
  ],
  [
    'Remesh',
    `Rebuilds the mesh with even polygons (Voxel mode) — great before sculpting or after booleans. Set voxel size for detail.`,
    `Remesh gives sculptors a clean, even canvas.`,
  ],
  [
    'Weld, Triangulate and Others',
    `<strong>Weld</strong> merges nearby vertices; <strong>Triangulate</strong> converts faces to triangles for game export; <strong>Wireframe</strong> turns edges into tubes; <strong>Skin</strong> builds a body from a skeleton of vertices.`,
    `The Skin modifier can block out a creature from a stick figure.`,
  ],
]);
