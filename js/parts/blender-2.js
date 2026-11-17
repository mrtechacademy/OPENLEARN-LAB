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
