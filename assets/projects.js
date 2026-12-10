// All portfolio projects live here. The website and the PDF portfolio both read this list.
// To add a project: copy one block, change the text, and put its images in assets/img
// (videos in assets/video). The first media item is the cover image.
//
// category: one of "3d", "character", "games-ui", "vfx", "graphic"
// cover: optional image for the grid tile (defaults to the first media item)
// coverFit: "contain" shows the whole cover (use for slides with text)
// feature: true makes the tile twice as wide on the website
// labelled: true when the images already have their name written on them (hides PDF captions)
// pdfBg: optional colour behind whole images in the PDF, e.g. "#FFF9F5"
// pdf: optional list of media numbers (from 0) to show in the PDF instead of the first four
// media: { img: "file.jpg", caption: "..." } or { video: "file.mp4", poster: "poster.jpg", caption: "..." }

window.PROJECTS = [
  {
    id: "frog",
    feature: true,
    title: "Frog – character from blockout to rig",
    short: "Full character pipeline in Blender",
    category: ["character", "3d"],
    tools: ["Blender"],
    pdf: [0, 3, 6],
    labelled: true,
    text: "A stylised frog character taken through the whole character pipeline: blockout from front and side references, sculpting, retopology for clean topology, UV unwrapping, baking normal and AO maps, hand-painted textures, an armature with IK controls and weight painting.",
    media: [
      { img: "frog-render.jpg", caption: "Final render" },
      { img: "frog-blockout.jpg", caption: "Blockout built from simple shapes" },
      { img: "frog-sculpt.jpg", caption: "Sculpt" },
      { img: "frog-topology.jpg", caption: "Retopology – head, hand and full body" },
      { img: "frog-uv.jpg", caption: "UV unwrap and checker test" },
      { img: "frog-texture.jpg", caption: "Hand-painted textures with baked normal and AO maps" },
      { img: "frog-weights.jpg", caption: "Weight painting" },
      { img: "frog-rig.jpg", caption: "Armature with IK controls" }
    ]
  },
  {
    id: "campsite",
    feature: true,
    title: "Campsite – VFX in Unity",
    short: "Low-poly island, smoke, rain, lightning and day-to-night",
    category: ["vfx", "games-ui", "3d"],
    tools: ["Blender", "Unity", "Particle System"],
    labelled: true,
    pdf: [0, 3, 4],
    text: "A low-poly island campsite. I modelled every asset in Blender – tent, campfire, trees, boat, fish, butterfly and props – then built the scene in Unity to practise real-time effects: campfire smoke, rain, lightning flashes, water ripples, a butterfly flying along a curve and a change from day to night. The skybox and water shader come from free Unity asset packs, and the butterfly path uses the BG Curve plugin.",
    media: [
      { video: "camp-day.mp4", poster: "poster-camp-day.jpg", caption: "Day" },
      { video: "camp-storm.mp4", poster: "poster-camp-storm.jpg", caption: "Rain and lightning" },
      { video: "camp-night.mp4", poster: "poster-camp-night.jpg", caption: "Night" },
      { img: "camp-assets.jpg", caption: "Low-poly assets, all modelled in Blender" },
      { img: "camp-smoke.jpg", caption: "Campfire smoke particle system" },
      { img: "camp-water.jpg", caption: "Water ripples from an animated texture sheet" },
      { img: "camp-butterfly.jpg", caption: "Butterfly following a curve path" }
    ]
  },
  {
    id: "robots",
    title: "Rusty robot",
    short: "High/low poly, PBR textures, rig and animation",
    category: ["character", "3d"],
    tools: ["Blender", "Substance Painter"],
    labelled: true,
    pdf: [0, 5, 8],
    text: "A small worn-out robot that I modelled, textured, rigged and animated, together with the sci-fi room he walks through. I modelled high-poly and low-poly versions in Blender, unwrapped the low poly into one texture set, baked and painted rusty PBR textures in Substance Painter, rigged him with 58 bones and animated a walk and a wave. I also modelled and textured the whole room; a few of its materials come from BlenderKit.",
    media: [
      { img: "robot-room.jpg", caption: "Final scene – sci-fi room" },
      { video: "robot-walk.mp4", poster: "poster-robot-walk.jpg", caption: "Walk through the room" },
      { video: "robot.mp4", poster: "poster-robot-v.jpg", caption: "Wave animation" },
      { img: "robot-turn.jpg", caption: "Turnaround" },
      { img: "robot-1.jpg", caption: "Foggy room with headlight" },
      { img: "robot-hplp.jpg", caption: "High poly vs low poly" },
      { img: "robot-topology.jpg", caption: "Low-poly topology" },
      { img: "robot-uv.jpg", caption: "UV unwrap" },
      { img: "robot-texture.jpg", caption: "PBR texture maps from Substance Painter" },
      { img: "robot-rig.jpg", caption: "Rig" }
    ]
  },
  {
    id: "untilus",
    cover: "uu-tile.jpg",
    title: "UntilUs – app concept",
    short: "App concept, user stories, brand and clickable prototype",
    category: ["games-ui"],
    tools: ["UX design", "User stories", "HTML prototype", "AI tools"],
    labelled: true,
    pdfBg: "#FFF9F5",
    pdf: [0, 1, 3],
    text: "My own app idea: a private shared space for couples in a long distance relationship. I wrote the requirements and 13 detailed user stories and made all the product decisions. The brand and clickable prototype were made with AI tools from my brief and stories.",
    media: [
      { img: "uu-cover.jpg", caption: "UntilUs" },
      { img: "uu-screens.jpg", caption: "App screens" },
      { img: "uu-dark.jpg", caption: "Night mode" },
      { img: "uu-brand.jpg", caption: "Logo, colours and type" }
    ]
  },
  {
    id: "caveman",
    title: "Caveman – 3D character",
    short: "Sculpt, retopology, textures and rig",
    category: ["character", "3d"],
    tools: ["Blender"],
    labelled: true,
    pdf: [0, 1, 4],
    text: "A stylised caveman built in 3D from concept drawings by my professor. I blocked him out from simple shapes, sculpted the details, retopologised the sculpt for clean topology, unwrapped the UVs, baked normal and AO maps, hand-painted the textures and rigged him with IK controls so he can be posed.",
    media: [
      { img: "caveman-final.jpg", caption: "Final render, posed" },
      { img: "caveman-texture.jpg", caption: "Hand-painted textures with baked normal and AO maps" },
      { img: "caveman-blockout.jpg", caption: "Blockout built from simple shapes" },
      { img: "caveman-sculpt.jpg", caption: "Sculpt" },
      { img: "caveman-topology.jpg", caption: "Retopology – head, hand and full body" },
      { img: "caveman-uv.jpg", caption: "UV unwrap and checker test" },
      { img: "caveman-weights.jpg", caption: "Weight painting" },
      { img: "caveman-rig.jpg", caption: "Armature with IK controls" }
    ]
  },
  {
    id: "lamp",
    title: "3D modelled Art Deco lamp",
    short: "Sketch, modelling, UVs, materials and render",
    category: ["3d"],
    tools: ["Blender"],
    labelled: true,
    pdf: [0, 3, 4],
    text: "My final project for the 3D modelling module. Inspired by Art Deco architecture and lamps, I sketched the shade, then modelled a table lamp with a geometric stained-glass shade and a crossed metal base, unwrapped the UVs, set up the glass and metal materials and lit it for studio renders.",
    media: [
      { img: "lamp-render-1.jpg", caption: "Final render" },
      { img: "lamp-render-2.jpg", caption: "Three-quarter view" },
      { img: "lamp-material.jpg", caption: "Stained-glass shade, lit from inside" },
      { img: "lamp-sketch.jpg", caption: "My sketch of the shade design" },
      { img: "lamp-model.jpg", caption: "Modelling and topology – full lamp, shade and bulb socket" },
      { img: "lamp-uv.jpg", caption: "UV unwrap and checker test" },
      { img: "lamp-render-3.jpg", caption: "Final render from below" }
    ]
  },
  {
    id: "object-find",
    title: "Object Find – detective game concept",
    short: "Clickable Keynote prototype: rooms, menus and in-game phone",
    category: ["games-ui"],
    tools: ["Floorplanner", "Photoshop", "InDesign", "Keynote"],
    labelled: true,
    pdf: [0, 1, 3],
    text: "A concept for a hidden-object detective game, presented as a clickable Keynote prototype: you click through it to move between rooms, open the phone, read notes, call characters and get back to the menu. I built every room in Floorplanner, took screenshots and edited them in Photoshop to make them dark, add blood and clues, then designed the game UI on top – main menu, options, credits, pause menu, room navigation and a full in-game phone.",
    media: [
      { img: "of-cover.jpg", caption: "Crime scene room with the game UI" },
      { img: "of-before-after.jpg", caption: "Room built in Floorplanner, then edited in Photoshop" },
      { img: "of-rooms.jpg", caption: "All six rooms" },
      { img: "of-menus.jpg", caption: "Main menu, options, credits and pause menu" },
      { img: "of-phone.jpg", caption: "In-game phone screens" },
      { img: "of-flow.jpg", caption: "How the prototype screens link" }
    ]
  },
  {
    id: "bust-lighting",
    title: "Lighting study – classical bust",
    short: "Recreating nine reference lighting setups",
    category: ["3d"],
    tools: ["Blender", "Lighting", "Colour"],
    text: "A lighting exercise: our professor gave us a set of reference photos, and the task was to recreate the lighting of each one in Blender on a classical bust. I matched nine of them, from a single hard light and black-and-white to colour schemes like orange/teal and red/green, setting up every light, colour and the background myself.",
    media: [
      { img: "bust-pinktealyellow.jpg", caption: "Pink, teal and yellow" },
      { img: "bust-orangeteal.jpg", caption: "Orange and teal" },
      { img: "bust-rby.jpg", caption: "Red, blue and yellow" },
      { img: "bust-redgreen.jpg", caption: "Red and green" },
      { img: "bust-red.jpg", caption: "Red key light" },
      { img: "bust-redline.jpg", caption: "Light strip across the eyes" },
      { img: "bust-orangeteal2.jpg", caption: "Orange and teal, side light" },
      { img: "bust-bw.jpg", caption: "Black and white" },
      { img: "bust-black.jpg", caption: "Single hard light" }
    ]
  },
  {
    id: "monster",
    title: "Fluffy monster",
    short: "Particle fur, IK rig and a jump animation",
    category: ["character", "vfx", "3d"],
    tools: ["Blender", "Particle hair", "Hair dynamics"],
    labelled: true, pdf: [0, 4, 6],
    text: "A small horned creature that I modelled, covered in fur, rigged and animated in Blender. The fur is a particle hair system: a weight-painted density map keeps it off the face, horns and legs, 100 guide hairs drive about 10,000 interpolated child strands, and hair dynamics make it bounce as he jumps. The legs use an IK rig with knee poles.",
    media: [
      { img: "mon-cover.jpg", caption: "Fluffy monster" },
      { video: "monster.mp4", poster: "poster-monster-v.jpg", caption: "Jump animation with hair dynamics" },
      { img: "mon-turn.jpg", caption: "Turnaround" },
      { img: "mon-model.jpg", caption: "Model under the hair" },
      { img: "mon-hair.jpg", caption: "Particle hair" },
      { img: "mon-rig.jpg", caption: "Rig" },
      { img: "mon-jump.jpg", caption: "Jump key poses" }
    ]
  },
  {
    id: "props",
    title: "Props",
    short: "Axe, sword, knife, stool, mouse and clock",
    category: ["3d"],
    tools: ["Blender", "Sculpting", "Baking", "UV unwrapping"],
    labelled: true, pdf: [0, 1, 7],
    text: "Six props from my 3D modelling classes, all modelled by me in Blender. The fantasy axe was sculpted in high poly, then baked (AO and normal map) onto a 494-face low-poly version and painted. The rest: a sword with a ringed grip, a kitchen knife, a bentwood bar stool, a vertical mouse built step by step from reference photos, and a retro table clock unwrapped and checked with a UV grid. The knife handle uses a free wood texture from Poly Haven.",
    media: [
      { img: "prop-cover.jpg", caption: "Props" },
      { img: "prop-axe.jpg", caption: "Axe – high to low poly bake" },
      { img: "prop-axe-maps.jpg", caption: "Axe – texture maps" },
      { img: "prop-sword.jpg", caption: "Sword" },
      { img: "prop-knife.jpg", caption: "Kitchen knife" },
      { img: "prop-stool.jpg", caption: "Bentwood bar stool" },
      { img: "prop-mouse.jpg", caption: "Vertical mouse – modelling steps" },
      { img: "prop-clock.jpg", caption: "Retro table clock – UV unwrap" }
    ]
  },
  {
    id: "camera",
    title: "Compact camera",
    short: "Hard-surface model: boolean blockout to subdivision",
    category: ["3d"],
    tools: ["Blender", "Hard surface", "Booleans", "Subdivision"],
    labelled: true, pdf: [0, 1, 3],
    text: "A compact Sony camera that I modelled in Blender from reference photos. I started with a low-poly blockout cut with boolean cutters, then rebuilt it as a clean subdivision model, added the lettering as text decals shrinkwrapped onto the body, and set up metal, plastic and glass materials. The metal textures come from free PBR texture packs and the screen overlay is a stock viewfinder graphic; here the screen shows my own campsite render.",
    media: [
      { img: "camera-cover.jpg", caption: "Compact camera" },
      { img: "camera-views.jpg", caption: "Front, back and top" },
      { img: "camera-low.jpg", caption: "Low-poly blockout" },
      { img: "camera-high.jpg", caption: "Low poly to high poly" }
    ]
  },
  {
    id: "environments",
    feature: true,
    title: "3D environments & nature",
    short: "Corridor, living room, desert, house and trees",
    category: ["3d"],
    tools: ["Blender", "Trim sheets", "Modular"],
    labelled: true, pdf: [0, 1, 4],
    text: "Class assignments, each made to a brief from our professor: a sci-fi corridor of simple modular pieces (198 faces) with all detail from a trim sheet, a living room with an armchair I modelled, a displaced desert terrain, a modular half-timbered house and two trees. Textures are from free PBR sites, Textures.com and Poly Haven; the capybara picture is from Pixabay.",
    media: [
      { img: "hallway.jpg", caption: "Sci-fi corridor" },
      { img: "env-corridor.jpg", caption: "Corridor – low poly and trim sheet" },
      { img: "env-interior.jpg", caption: "Living room" },
      { img: "env-sofa.jpg", caption: "Armchair" },
      { img: "env-desert.jpg", caption: "Desert at sunset" },
      { img: "env-house2.jpg", caption: "Half-timbered house" },
      { img: "env-trees.jpg", caption: "Trees" }
    ]
  },
  {
    id: "simulations",
    title: "Simulation studies",
    short: "Cloth, hair, fluid, rigid and soft body",
    category: ["vfx"],
    tools: ["Blender", "Cloth", "Fluid", "Rigid & soft body"],
    labelled: true, pdf: [0, 1, 3],
    text: "Physics exercises from my VFX class, each one set up and baked in Blender: cloth on a walking stick-figure character, a hair groom settling with hair dynamics, water poured into a cup with the fluid solver, a rigid-body tower knocked down by a ball, and soft-body gummies dropped into a funnel and down a flight of stairs.",
    media: [
      { img: "sim-sheet.jpg", caption: "Simulation studies" },
      { video: "cloth.mp4", poster: "poster-cloth.jpg", caption: "Cloth on a walking character" },
      { video: "hair.mp4", poster: "poster-hair.jpg", caption: "Hair dynamics" },
      { video: "water.mp4", poster: "poster-water.jpg", caption: "Fluid – water filling a cup" },
      { video: "rigidbody.mp4", poster: "poster-rigidbody.jpg", caption: "Rigid body – tower knocked down" },
      { video: "softbody.mp4", poster: "poster-softbody.jpg", caption: "Soft body – gummy bear" },
      { video: "stairs.mp4", poster: "poster-stairs.jpg", caption: "Soft body – down the stairs" }
    ]
  },
  {
    id: "flyers",
    coverFit: "contain",
    title: "Posters, flyers & logo",
    short: "Print design and an animated 3D logo",
    category: ["graphic"],
    tools: ["Photoshop", "Illustrator", "InDesign", "Blender"],
    text: "Print work: a flyer for a club opening night, where I designed the Happy Elixir logo and the neon type and edited the crowd photo, and a two-sided programme for a three-day dog show in Zagreb. The photo and the dog illustration are downloaded images and the round logo belongs to the Croatian Kennel Club (HKS); the layout, type and editing are mine. Also Zenith, a logo I designed, built and animated in Blender.",
    media: [
      { img: "flyer-elixir.jpg", caption: "Opening night flyer" },
      { img: "flyer-dog-1.jpg", caption: "Dog show – front" },
      { img: "flyer-dog-2.jpg", caption: "Dog show – programme" },
      { img: "logo-zenith.jpg", caption: "Zenith – 3D logo" },
      { video: "logo-zenith.mp4", poster: "poster-logo.jpg", caption: "Zenith – logo animation" }
    ]
  }
];

window.CATEGORIES = [
  { id: "all", label: "All" },
  { id: "3d", label: "3D" },
  { id: "character", label: "Characters" },
  { id: "games-ui", label: "Games & UI" },
  { id: "vfx", label: "VFX" },
  { id: "graphic", label: "Graphic design" }
];
