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
/* ===== BLENDER — complete course (part 2) ===== */
U('blender', 'Sculpting', [
  [
    'The Sculpting Workspace',
    `Switch to the Sculpting workspace (or Sculpt Mode). Brushes push, pull and smooth the surface like digital clay. A drawing tablet with pressure makes sculpting much more natural.`,
    `Sculpting feels like clay modelling, with unlimited undo.`,
  ],
  [
    'Essential Brushes',
    `<strong>Draw</strong> adds, <strong>Clay Strips</strong> builds forms, <strong>Grab</strong> (G) moves large areas, <strong>Smooth</strong> (hold Shift) softens, <strong>Crease</strong> makes sharp lines, <strong>Inflate</strong> puffs up, <strong>Flatten</strong> levels areas.`,
    `Most sculptures use fewer than ten brushes.`,
  ],
  [
    'Brush Size, Strength and Direction',
    `<strong>F</strong> changes size, <strong>Shift+F</strong> strength. Hold <strong>Ctrl</strong> to subtract (carve inward). Enable pressure for size and strength on tablets.`,
    `Big soft strokes first, small sharp details last.`,
  ],
  [
    'Symmetry',
    `Sculpt Mode mirrors strokes on X by default (header axis buttons). Turn it off for asymmetrical details like scars and expressions at the end.`,
    `Perfect symmetry looks artificial — break it slightly at the end.`,
  ],
  [
    'Dynamic Topology (Dyntopo)',
    `<strong>Dyntopo</strong> adds triangles wherever you sculpt, so you can create forms from a simple sphere without worrying about resolution.`,
    `Dyntopo is for exploring shapes; remesh later for clean geometry.`,
  ],
  [
    'Voxel Remesh',
    `<strong>Ctrl+R</strong> in Sculpt Mode remeshes with even polygons at the set voxel size — the quickest way to fix stretched areas while sculpting.`,
    `Remesh often while blocking out, rarely while detailing.`,
  ],
  [
    'Multiresolution Modifier',
    `The <strong>Multires</strong> modifier subdivides a clean mesh into levels; sculpt fine details at high levels while keeping the low-poly base for animation.`,
    `Multires keeps a clean base and fine details together.`,
  ],
  [
    'Masking',
    `Press <strong>M</strong> for the mask brush or Ctrl+drag box masks. Masked areas are protected from brushes. Alt+M clears; Ctrl+I inverts.`,
    `Masking lets you sculpt one area without touching its neighbours.`,
  ],
  [
    'Face Sets',
    `<strong>Face sets</strong> colour regions of a sculpt so you can hide, isolate or mask them quickly — e.g. the head, hands and clothes.`,
    `Face sets act like quick selections for sculptors.`,
  ],
  [
    'Sculpting Workflow',
    `Block out big shapes (primary forms), then secondary forms (muscles, folds), then tertiary details (wrinkles, pores). Check the silhouette from all angles.`,
    `If it doesn't work as a silhouette, details won't save it.`,
  ],
  [
    'Alphas and Textured Brushes',
    `Brushes can use an image texture (alpha) to stamp skin pores, scales, rock patterns and fabric details.`,
    `Alpha brushes add realistic micro-detail quickly.`,
  ],
  [
    'Sculpting a Head',
    `Start from a sphere: block the skull and jaw, place eye sockets, nose and mouth with Grab and Clay Strips, then refine. Study real anatomy references.`,
    `Faces are hard because we're experts at seeing them.`,
  ],
  [
    'Sculpting Stylised Characters',
    `Stylised characters exaggerate proportions — big heads, simple shapes. Build from separate spheres for parts, then join and remesh.`,
    `Strong, simple shapes read better than detailed ones.`,
  ],
  [
    'From Sculpt to Game Asset',
    `Retopologise the sculpt, UV unwrap the low-poly, then <strong>bake</strong> the high-poly details into a normal map so the low-poly looks detailed.`,
    `Baking moves millions of polygons of detail into one texture.`,
  ],
]);
U('blender', 'Materials & Shading', [
  [
    'What Is a Material?',
    `A <strong>material</strong> describes how a surface interacts with light: colour, shine, roughness, transparency. Add one in the Material Properties tab with "New".`,
    `The same shape looks like plastic or gold depending only on its material.`,
  ],
  [
    'Principled BSDF in Depth',
    `The <strong>Principled BSDF</strong> shader covers most real materials: Base Color, Metallic (0 or 1 for real materials), Roughness (shiny 0 to matte 1), IOR, Alpha, Transmission (glass), Subsurface (skin, wax), Coat, Sheen and Emission.`,
    `Metallic is almost always exactly 0 or 1 — things are metal or not.`,
  ],
  [
    'The Shader Editor',
    `The Shading workspace's <strong>Shader Editor</strong> shows materials as nodes connected by wires: textures feed into the shader, which feeds the Material Output.`,
    `Nodes let you build materials like a flowchart.`,
  ],
  [
    'Node Basics',
    `Shift+A adds nodes; drag from sockets to connect; yellow sockets are colours, grey are numbers, purple are vectors, green are shaders. Ctrl+Shift+click (Node Wrangler) previews any node.`,
    `Socket colours tell you what can plug into what.`,
  ],
  [
    'Image Textures',
    `An <strong>Image Texture</strong> node loads a picture (wood, tiles, fabric). Set non-colour maps (roughness, normal) to "Non-Color" colour space.`,
    `Wrong colour space is the commonest cause of washed-out textures.`,
  ],
  [
    'PBR Texture Sets',
    `PBR texture sets include base colour, roughness, metallic, normal and sometimes displacement or ambient occlusion maps. Free sets are available from sites like Poly Haven and ambientCG.`,
    `PBR textures make materials look right under any lighting.`,
  ],
  [
    'Normal and Bump Maps',
    `<strong>Normal maps</strong> and <strong>bump maps</strong> fake small surface detail by changing how light hits the surface, without adding geometry. Use a Normal Map node or Bump node.`,
    `Bricks can look 3D on a perfectly flat plane.`,
  ],
  [
    'Procedural Textures',
    `Procedural textures (Noise, Voronoi, Wave, Musgrave/Noise variants, Brick, Checker) are made by maths, so they never blur or repeat visibly and need no image files.`,
    `Many marble, rust and wood materials are fully procedural.`,
  ],
  [
    'Color Ramp',
    `A <strong>Color Ramp</strong> maps a value (like noise) to colours or contrast — essential for controlling procedural textures and masks.`,
    `Color Ramp is the "levels" tool of Blender materials.`,
  ],
  [
    'Mixing Shaders',
    `<strong>Mix Shader</strong> blends two shaders with a factor — e.g. clean paint and rust using a noise mask.`,
    `Masks decide where each material appears.`,
  ],
  [
    'Glass and Transparent Materials',
    `For glass set Transmission to 1 and Roughness near 0 (IOR 1.45–1.5). For leaves and cut-outs, use an Alpha texture.`,
    `Glass looks best in Cycles, where light really bends.`,
  ],
  [
    'Emission and Glowing Objects',
    `<strong>Emission</strong> makes surfaces glow: screens, neon signs, lava. In Cycles, emissive objects actually light the scene; in EEVEE enable Bloom or use the compositor's Glare.`,
    `Neon looks right only when it lights its surroundings.`,
  ],
  [
    'Subsurface Scattering',
    `<strong>Subsurface</strong> lets light enter and scatter inside — skin, wax, milk, leaves. Raise Subsurface Weight and set the scale to the object's real size.`,
    `Ears glow red against light because of subsurface scattering.`,
  ],
  [
    'Material Slots',
    `One object can have several materials: add slots, assign selected faces in Edit Mode with "Assign". Useful for multi-coloured objects.`,
    `A car body and its windows can share one object with two slots.`,
  ],
  [
    'Vertex Colors and Color Attributes',
    `<strong>Color attributes</strong> store colour per vertex — painted in Vertex Paint mode and used in materials with an Attribute node. Popular for stylised and low-poly art.`,
    `Vertex colours give colour without any textures.`,
  ],
  [
    'Texture Coordinates and Mapping',
    `<strong>Texture Coordinate</strong> and <strong>Mapping</strong> nodes control how a texture is placed: by UV, object or generated coordinates, with scale and rotation.`,
    `Mapping's scale setting fixes textures that look too big or small.`,
  ],
  [
    'Asset Browser Materials',
    `Mark materials as Assets to reuse them across projects; Blender's built-in essentials library also offers ready materials and node groups.`,
    `Reusing good materials saves hours on every project.`,
  ],
  [
    'Material Project: Product Render',
    `Model a bottle, give it glass, a label image on a separate mesh, a metal cap and a studio light setup — then render in Cycles.`,
    `Product shots combine glass, metal and print — a great material workout.`,
  ],
]);
U('blender', 'UV & Texturing', [
  [
    'What Are UVs?',
    `<strong>UV mapping</strong> flattens a 3D surface onto a 2D image space (U and V axes) so textures can be painted or applied without stretching.`,
    `UVs are like unfolding a cardboard box flat.`,
  ],
  [
    'UV Editing Workspace',
    `The UV Editing workspace shows the 3D model next to the UV Editor. Select faces in 3D to see their UVs in 2D.`,
    `Editing in both views at once keeps you oriented.`,
  ],
  [
    'Marking Seams',
    `Select edges where the mesh should be "cut" and <strong>Mark Seam</strong> (Ctrl+E menu). Place seams in hidden areas — under arms, along the back of a sleeve.`,
    `Good seams are invisible in the final render.`,
  ],
  [
    'Unwrap Methods',
    `<strong>U</strong> opens unwrap options: Unwrap (uses seams), Smart UV Project (automatic, good for hard surfaces), Cube/Cylinder/Sphere Projection, and Project from View.`,
    `Smart UV Project is a fast start for mechanical objects.`,
  ],
  [
    'Checking for Stretching',
    `Apply a checker texture (UV Grid image) to see stretching — squares should look square and the same size everywhere. Enable Stretch display in the UV Editor overlay.`,
    `A checker pattern exposes every UV problem.`,
  ],
  [
    'Arranging UV Islands',
    `<strong>Pack Islands</strong> arranges pieces to use the texture space efficiently. Keep consistent texel density so details look equally sharp everywhere.`,
    `Wasted UV space means blurrier textures.`,
  ],
  [
    'Texture Painting',
    `Texture Paint mode lets you paint colour directly on the model into an image. Remember to save the image (Image → Save) — it isn't saved with the .blend automatically unless packed.`,
    `Unsaved painted textures are lost when Blender closes — save them!`,
  ],
  [
    'Stencils and Projection Painting',
    `Use an image as a stencil to project photos or patterns onto the model while painting — great for logos and realistic details.`,
    `Projection painting puts real photo details onto 3D models.`,
  ],
  [
    'Baking Textures',
    `<strong>Baking</strong> (Cycles, Render Properties → Bake) saves lighting, normals, ambient occlusion or procedural materials into images for games and faster rendering.`,
    `Baking turns slow procedural materials into simple image textures.`,
  ],
  [
    'Normal Map Baking',
    `Bake a high-poly sculpt's details onto a low-poly model's normal map using "Selected to Active" with a small cage extrusion.`,
    `This is how game characters look detailed with few polygons.`,
  ],
  [
    'UDIMs',
    `<strong>UDIMs</strong> spread UVs across several image tiles for very high-resolution film characters.`,
    `Film heroes often use dozens of 4K texture tiles.`,
  ],
  [
    'Texturing in Other Apps',
    `Many artists texture in dedicated tools (Substance Painter, ArmorPaint, Krita) and import the maps back into Blender.`,
    `Blender works well as one part of a bigger pipeline.`,
  ],
  [
    'Trim Sheets and Tiling Textures',
    `<strong>Tiling</strong> textures repeat seamlessly; <strong>trim sheets</strong> pack many strip details into one texture shared by many models — efficient for game environments.`,
    `One trim sheet can texture a whole building set.`,
  ],
  [
    'Decals',
    `Decals are small images (stickers, dirt, signs) on separate planes or projected with Shrinkwrap — adding detail without unique textures.`,
    `Decals add story: graffiti, warning signs, scratches.`,
  ],
  [
    'Image Resolution and Formats',
    `Common sizes are powers of two: 1024, 2048, 4096 px. Use PNG for lossless maps and alpha, JPG for large colour images, EXR for high-dynamic-range data.`,
    `Use the smallest texture that still looks sharp at the camera distance.`,
  ],
  [
    'Texturing Project: Wooden Crate',
    `Model a crate, unwrap it, apply PBR wood textures, add dirt with an ambient-occlusion mask and a stencilled label decal.`,
    `A crate teaches the full UV-to-render pipeline.`,
  ],
]);
U('blender', 'Lighting & World', [
  [
    'Light Types',
    `<strong>Point</strong> (bulb in all directions), <strong>Sun</strong> (parallel light from infinitely far), <strong>Spot</strong> (cone) and <strong>Area</strong> (soft rectangular or disc source). Add with Shift+A → Light.`,
    `Area lights give the soft, flattering light of a studio softbox.`,
  ],
  [
    'Light Power and Colour',
    `Power is in watts for point, spot and area lights; sun strength is in irradiance (about 3–5 for a sunny day in Blender units). Use slightly warm or cool colours, or set colour temperature with a Blackbody node.`,
    `Warm key light with cool fill light looks natural and cinematic.`,
  ],
  [
    'Soft and Hard Shadows',
    `Larger light sources make softer shadows; small ones make sharp shadows. Change an area light's size or a sun's angle to control this.`,
    `Shadow softness tells viewers how big the light is.`,
  ],
  [
    'Three-Point Lighting',
    `A <strong>key</strong> light (main), a <strong>fill</strong> (softens shadows) and a <strong>rim/back</strong> light (separates the subject from the background) — the standard portrait and product setup.`,
    `Turn lights on one at a time to see what each adds.`,
  ],
  [
    'World Lighting and HDRIs',
    `The <strong>World</strong> settings light the scene from all around. An <strong>HDRI</strong> environment image (free from Poly Haven) gives realistic light and reflections in one step.`,
    `One HDRI can make a model look as if photographed outdoors.`,
  ],
  [
    'Sun and Sky',
    `The <strong>Sky Texture</strong> (Nishita) node simulates the real sky from the sun's angle and altitude — beautiful sunrises and sunsets with physically based colours.`,
    `Lowering the sun elevation turns noon into golden hour.`,
  ],
  [
    'Light Linking',
    `Light linking (Cycles) lets a light affect only chosen objects — e.g. a rim light that hits only the character.`,
    `Light linking gives photographer-style control over every highlight.`,
  ],
  [
    'Volumetrics and Fog',
    `A <strong>Volume Scatter</strong> or Principled Volume inside a cube (or in the World) creates fog and visible light beams ("god rays"). Volumes slow rendering — keep density low.`,
    `Fog adds depth and mood to any scene.`,
  ],
  [
    'Exposure and Color Management',
    `Render Properties → Color Management sets the view transform (<strong>AgX</strong> is the default in Blender 4.x, replacing Filmic), look (contrast) and exposure.`,
    `AgX handles bright colours more naturally than the old Standard view.`,
  ],
  [
    'Light Probes in EEVEE',
    `EEVEE uses light probes to approximate bounced light and reflections — Volume, Sphere and Plane probes. EEVEE Next (Blender 4.2+) adds better global illumination.`,
    `Probes help a real-time engine fake what Cycles calculates.`,
  ],
  [
    'Interior Lighting',
    `Light interiors with sunlight through windows plus a sky, and use portals or extra area lights at windows to reduce noise in Cycles.`,
    `Most interior realism comes from soft daylight through windows.`,
  ],
  [
    'Night and Neon Scenes',
    `Low ambient light, strong coloured practical lights (signs, lamps) and wet reflective surfaces create atmospheric night scenes.`,
    `Reflections double the light in a night scene.`,
  ],
  [
    'Lighting for Mood',
    `High-key lighting (bright, low contrast) feels cheerful; low-key (dark, high contrast) feels dramatic or mysterious. Light direction and colour tell the story.`,
    `Change only the lighting and a scene's whole mood changes.`,
  ],
  [
    'Lighting Project: Studio Portrait',
    `Place a character or bust, light it with key, fill and rim area lights, add a dark gradient background and render a close-up portrait.`,
    `Every lighting skill starts with a simple portrait setup.`,
  ],
]);
U('blender', 'Cameras & Rendering', [
  [
    'Cameras',
    `Add a camera with Shift+A → Camera. Select it and press <strong>Ctrl+Numpad 0</strong> to make it active; Ctrl+Alt+Numpad 0 snaps it to your current view.`,
    `The camera decides what your audience sees.`,
  ],
  [
    'Focal Length',
    `Short focal lengths (18–24 mm) are wide and dramatic; 35–50 mm feels natural; 85–135 mm flatters portraits and compresses backgrounds.`,
    `Product shots often use long lenses to avoid distortion.`,
  ],
  [
    'Depth of Field',
    `Enable Depth of Field in camera properties, set a focus object or distance and an F-stop. Lower F-stop numbers give stronger background blur.`,
    `Blur guides the eye to what matters.`,
  ],
  [
    'Composition Rules',
    `Use the rule of thirds (camera Composition Guides overlay), leading lines, framing and negative space. Keep horizons straight unless tilting on purpose.`,
    `Good composition makes a simple model look professional.`,
  ],
  [
    'Cycles Render Engine',
    `<strong>Cycles</strong> is a path tracer: it simulates light bouncing for realistic results. More samples mean less noise but longer renders. Use GPU rendering (CUDA, OptiX, HIP, Metal) when available.`,
    `Cycles gives physical realism at the cost of time.`,
  ],
  [
    'EEVEE Render Engine',
    `<strong>EEVEE</strong> renders in real time using game-engine techniques — great for stylised work, previews and animation. EEVEE Next (Blender 4.2+) greatly improved shadows and global illumination.`,
    `EEVEE can render a frame in seconds that Cycles takes minutes for.`,
  ],
  [
    'Workbench Engine',
    `<strong>Workbench</strong> renders the viewport's solid shading look — fast clay renders for checking models and animatics.`,
    `Clay renders show form without material distractions.`,
  ],
  [
    'Samples and Denoising',
    `Set render samples (e.g. 128–512) and enable <strong>Denoise</strong> (OpenImageDenoise or OptiX). Adaptive sampling stops early when an image is clean enough.`,
    `A denoiser lets you use far fewer samples.`,
  ],
  [
    'Render Resolution and Output',
    `Output Properties set resolution (e.g. 1920×1080), percentage scale for test renders, frame rate and file format.`,
    `Render tests at 50% to save time, then 100% for the final.`,
  ],
  [
    'Rendering Stills',
    `Press <strong>F12</strong> to render the current frame; Image → Save As stores it. Use PNG for quality, JPEG for small files.`,
    `Rendered images aren't saved automatically — save them!`,
  ],
  [
    'Rendering Animations',
    `Set an output folder and image sequence format (PNG recommended), then <strong>Ctrl+F12</strong>. Combine frames into a video in the Video Sequencer or another tool.`,
    `Image sequences survive crashes; a video file might not.`,
  ],
  [
    'Render Passes and Layers',
    `Enable passes (diffuse, glossy, shadow, mist, AO) in View Layer properties to adjust them separately in compositing.`,
    `Passes give you control after the render is done.`,
  ],
  [
    'Transparent Backgrounds',
    `Render Properties → Film → <strong>Transparent</strong> renders without a background; save as PNG with alpha (RGBA) for placing objects over other images.`,
    `Transparent renders drop straight into posters and websites.`,
  ],
  [
    'Speeding Up Renders',
    `Lower bounces, use denoising, reduce samples, use GPU, simplify subdivision levels and limit volumes and caustics.`,
    `Most scenes look identical with half the default bounces.`,
  ],
  [
    'Render Farms and Batch Rendering',
    `Long animations can be rendered on several computers or online render farms; Blender can also render from the command line: <code>blender -b file.blend -a</code>.`,
    `Command-line rendering lets you render without opening the interface.`,
  ],
  [
    'Rendering Project: Turntable',
    `Animate a camera (or the object) rotating 360° over 120 frames, light with an HDRI, and render a turntable to present your model.`,
    `Turntables are the standard way to show 3D models in portfolios.`,
  ],
]);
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
