// All portfolio projects live here. The website and the PDF portfolio both read this list.
// To add a project: copy one block, change the text, and put its images in assets/img
// (videos in assets/video). The first media item is the cover image.
//
// category: one of "3d", "character", "games-ui", "vfx", "graphic"
// cover: optional image for the grid tile (defaults to the first media item)
// coverFit: "contain" shows the whole cover (use for slides with text)
// feature: true makes the tile twice as wide on the website
// media: { img: "file.jpg", caption: "..." } or { video: "file.mp4", poster: "poster.jpg", caption: "..." }

window.PROJECTS = [
  {
    id: "frog",
    feature: true,
    title: "Frog – character from blockout to rig",
    short: "Full character pipeline in Blender",
    category: ["character", "3d"],
    tools: ["Blender"],
    text: "A stylised frog character taken through the whole character pipeline: blockout from front and side references, sculpting, retopology for clean topology, UV unwrapping, baking normal and AO maps, hand-painted textures, an armature with IK controls and weight painting.",
    media: [
      { img: "frog-render.jpg", caption: "Final render" },
      { img: "frog-tpose.jpg", caption: "T-pose presentation" },
      { img: "frog-blockout.jpg", caption: "Blockout and modifier stack" },
      { img: "frog-retopo.jpg", caption: "Retopology of hands and feet" },
      { img: "frog-uv.jpg", caption: "UV unwrap" },
      { img: "frog-texture.jpg", caption: "Texture painting" },
      { img: "frog-rig.jpg", caption: "Armature and weight painting" }
    ]
  },  {
    id: "caveman",
    title: "Caveman – from sketch to 3D character",
    short: "Concept, sculpt, textures and rig",
    category: ["character", "3d"],
    tools: ["Sketching", "Blender"],
    text: "A character designed on paper and then built in 3D. I drew the concept, a front and side turnaround and a major-shapes breakdown, then sculpted him, retopologised the sculpt, unwrapped the UVs, baked and hand-painted the textures and rigged him for posing.",
    media: [
      { img: "caveman-3d.jpg", caption: "Final textured and posed character" },
      { img: "caveman-head.jpg", caption: "Head with painted textures" },
      { img: "caveman-sculpt.jpg", caption: "Sculpt" },
      { img: "caveman-sketch.jpg", caption: "Concept sketch" },
      { img: "caveman-front.jpg", caption: "Front and side turnaround" },
      { img: "caveman-shapes.jpg", caption: "Major shapes" }
    ]
  },
  {
    id: "lamp",
    title: "Art Deco table lamp",
    short: "Final 3D project – modelling, materials, render",
    category: ["3d"],
    tools: ["Blender"],
    text: "Final project of the 3D modelling module. I researched Art Deco architecture and lamps, then modelled a table lamp with a geometric shade and a crossed wooden base, unwrapped it, built the materials and lit it for studio renders.",
    media: [
      { img: "lamp-2.jpg", caption: "Front view" },
      { img: "lamp-1.jpg", caption: "Three-quarter view" },
      { img: "lamp-ref.jpg", caption: "Reference board" },
      { img: "lamp-model.jpg", caption: "Modelling the shade" },
      { img: "lamp-uv.jpg", caption: "Modelling the base details" },
      { img: "lamp-shade.jpg", caption: "Materials and texturing" },
      { img: "lamp-3.jpg", caption: "Final render" }
    ]
  },  {
    id: "campsite",
    feature: true,
    title: "Campsite – VFX in Unity",
    short: "Smoke, rain, lightning and day-to-night",
    category: ["vfx", "games-ui"],
    tools: ["Unity", "Particle System"],
    text: "A low-poly island campsite built in Unity to practise real-time effects: campfire smoke, rain, lightning flashes, water ripples, a flying butterfly and a change from day to night.",
    media: [
      { video: "camp-day.mp4", poster: "poster-camp-day.jpg", caption: "Day" },
      { video: "camp-storm.mp4", poster: "poster-camp-storm.jpg", caption: "Rain and lightning" },
      { video: "camp-night.mp4", poster: "poster-camp-night.jpg", caption: "Night" },
      { img: "vfx-smoke.jpg", caption: "Campfire smoke setup" },
      { img: "vfx-water.jpg", caption: "Water circles" },
      { img: "vfx-butterfly.jpg", caption: "Butterfly on a curve" }
    ]
  },  {
    id: "object-find",
    cover: "of-scenes.jpg",
    title: "Object Find – detective game UI",
    short: "Menus, in-game phone and room scenes",
    category: ["games-ui"],
    tools: ["UI design", "Level concept"],
    text: "A hidden-object detective game. The player searches dark rooms for missing items and clues, and uses an in-game phone to call characters, read notes and send evidence to the lab. I designed the main menu, the options and credits screens, the phone interface and the navigation between rooms.",
    media: [
      { img: "of-menu.jpg", caption: "Main menu" },
      { img: "of-room.jpg", caption: "Exploring a room" },
      { img: "of-phone.jpg", caption: "In-game phone" },
      { img: "of-call.jpg", caption: "Calling the butler" },
      { img: "of-bedroom.jpg", caption: "Bedroom scene" },
      { img: "of-desk.jpg", caption: "Study scene" },
      { img: "of-moodboard.jpg", caption: "Mood board" },
      { img: "of-iso.jpg", caption: "Room concept" }
    ]
  },  {
    id: "robots",
    title: "Rusty robot",
    short: "Modelling, PBR texturing, lighting, animation",
    category: ["character", "3d"],
    tools: ["Blender", "Substance Painter"],
    text: "A small worn-out robot taken from model to final shot: hard-surface modelling, rusty PBR textures in Substance Painter, a simple rig, studio and HDRI lighting, and a walk through a sci-fi room. Also included: a playful pink robot with a short idle animation.",
    media: [
      { img: "robot-room.jpg", caption: "Final scene – sci-fi room" },
      { img: "robot-front.jpg", caption: "Studio render" },
      { img: "robot-turn.jpg", caption: "Turnaround" },
      { img: "robot-wire.jpg", caption: "Wireframe" },
      { img: "robot-hdri.jpg", caption: "HDRI lighting test" },
      { img: "robot-wave.jpg", caption: "Animation frame" },
      { video: "robot.mp4", poster: "poster-robot-v.jpg", caption: "Animation" },
      { img: "robot-1.jpg", caption: "Foggy room with headlight" },
      { img: "robot-2.jpg", caption: "Pink robot" },
      { video: "robot-lady.mp4", poster: "poster-robot-lady.jpg", caption: "Pink robot – animation" }
    ]
  },  {
    id: "bust-lighting",
    title: "Lighting study – classical bust",
    short: "One model, nine lighting moods",
    category: ["3d"],
    tools: ["Blender", "Lighting", "Colour"],
    text: "A lighting and colour exercise on a scanned classical bust: the same model lit nine ways, from a single hard key light and black-and-white to complementary colour schemes like orange/teal and red/green, to show how light alone changes the mood of a shot.",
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
  },  {
    id: "monster",
    title: "Fluffy monster",
    short: "Stylised creature with particle hair",
    category: ["character", "vfx", "3d"],
    tools: ["Blender"],
    text: "A small horned creature covered in particle hair, rendered as a still and as a short walk animation.",
    media: [
      { img: "monster.jpg", caption: "Render" },
      { video: "monster.mp4", poster: "poster-monster-v.jpg", caption: "Walk with hair" }
    ]
  },  {
    id: "props",
    title: "Props",
    short: "Axe, sword, knife, stool, mouse",
    category: ["3d"],
    tools: ["Blender"],
    text: "A set of props: a stylised fantasy axe and a long sword with textured materials, a kitchen knife in steel and wood, and clay renders of a bentwood bar stool and an ergonomic vertical mouse modelled from reference.",
    media: [
      { img: "prop-axe.jpg", caption: "Fantasy axe" },
      { img: "prop-sword.jpg", caption: "Long sword" },
      { img: "prop-knife.jpg", caption: "Kitchen knife" },
      { img: "prop-stool.jpg", caption: "Bar stool – clay render" },
      { img: "prop-mouse.jpg", caption: "Vertical mouse – clay render" }
    ]
  },
  {
    id: "camera",
    title: "Compact camera",
    short: "Hard-surface product model",
    category: ["3d"],
    tools: ["Blender"],
    text: "A compact digital camera modelled from reference, with buttons, lens barrel and a working screen texture.",
    media: [
      { img: "camera-2.jpg", caption: "Front" },
      { img: "camera-1.jpg", caption: "Back" }
    ]
  },  {
    id: "environments",
    feature: true,
    title: "3D environments & nature",
    short: "Corridor, interior, desert, house, trees",
    category: ["3d"],
    tools: ["Blender"],
    text: "Environment studies: a sci-fi corridor, a living room interior, a desert at sunset, a half-timbered house, and two trees – one green and one in blossom.",
    media: [
      { img: "hallway.jpg", caption: "Sci-fi corridor" },
      { img: "interior.jpg", caption: "Living room" },
      { img: "desert.jpg", caption: "Desert at sunset" },
      { img: "env-house.jpg", caption: "Half-timbered house" },
      { img: "nature-tree.jpg", caption: "Tree" },
      { img: "nature-blossom.jpg", caption: "Blossoming tree" }
    ]
  },  {
    id: "simulations",
    title: "Simulation studies",
    short: "Cloth, hair, water, rigid and soft body",
    category: ["vfx"],
    tools: ["Blender"],
    text: "Short physics studies in Blender: cloth on an animated character, hair dynamics, fluid, falling rigid bodies and a soft-body gummy bear.",
    media: [
      { video: "cloth.mp4", poster: "poster-cloth.jpg", caption: "Cloth" },
      { video: "hair.mp4", poster: "poster-hair.jpg", caption: "Hair" },
      { video: "water.mp4", poster: "poster-water.jpg", caption: "Fluid" },
      { video: "rigidbody.mp4", poster: "poster-rigidbody.jpg", caption: "Rigid body" },
      { video: "softbody.mp4", poster: "poster-softbody.jpg", caption: "Soft body" }
    ]
  },  {
    id: "greens-journey",
    coverFit: "contain",
    title: "Green's Journey",
    short: "Interactive story game in InDesign",
    category: ["games-ui"],
    tools: ["InDesign"],
    text: "A clickable story game about a little alien called Green who visits four planets looking for a new home. Every choice changes who he befriends. I designed the title screen, buttons and story screens and linked them into an interactive prototype.",
    media: [
      { img: "gj-title.jpg", caption: "Title screen" },
      { img: "gj-play.jpg", caption: "Play button" },
      { img: "gj-planet.jpg", caption: "A choice screen" },
      { img: "gj-end.jpg", caption: "Ending" },
      { img: "space-ui.jpg", caption: "Related exercise: 3D scene with game HUD" }
    ]
  },  {
    id: "flyers",
    coverFit: "contain",
    title: "Posters, flyers & logo",
    short: "Print design and a 3D logo",
    category: ["graphic"],
    tools: ["Photoshop", "Illustrator", "Blender"],
    text: "Print work: a flyer for a club opening night with neon type over a crowd photo, and a two-sided programme for a three-day dog show with illustrated dogs. Also a logo for Zenith, built and lit in 3D.",
    media: [
      { img: "flyer-elixir.jpg", caption: "Opening night flyer" },
      { img: "flyer-dog-1.jpg", caption: "Dog show – front" },
      { img: "flyer-dog-2.jpg", caption: "Dog show – programme" },
      { img: "logo-zenith.jpg", caption: "Zenith – 3D logo" }
    ]
  },  {
    id: "colour",
    cover: "colour-4.jpg",
    coverFit: "contain",
    title: "Colour psychology in games",
    short: "Presentation design",
    category: ["graphic", "games-ui"],
    tools: ["PowerPoint"],
    text: "A presentation on how games use colour: emotion, colour grading, branding, readability and colour as a game mechanic, with examples from well-known games.",
    media: [
      { img: "colour-1.jpg", caption: "Title slide" },
      { img: "colour-2.jpg", caption: "Colour grading" },
      { img: "colour-3.jpg", caption: "Colour and meaning" },
      { img: "colour-4.jpg", caption: "Colour as a mechanic" }
    ]
  },];

window.CATEGORIES = [
  { id: "all", label: "All" },
  { id: "3d", label: "3D" },
  { id: "character", label: "Characters" },
  { id: "games-ui", label: "Games & UI" },
  { id: "vfx", label: "VFX" },
  { id: "graphic", label: "Graphic design" }
];
