/* ===========================================================================
   ART ROOM REELS — the library
   ---------------------------------------------------------------------------
   Edit this file to change what plays. Nothing else needs touching.

   Each set:
     name    what shows on the tile
     moment  "wow" | "entry" | "concept" | "exit"   — when you'd play it
     crit    rubric criterion it feeds, or "—"
     medium  one word, used to group by material: clay glass print ink
             drawing mural kinetic illusion mixed
     voice   "none"  = music or ambient only, nobody explaining
             "some"  = there is narration
     prompt  the question that holds on screen after the last clip
     clips   [{ v: youtubeId, t: title, d: seconds, note: what it shows }]

   ADD A CLIP: open it on YouTube. The id is the part after "v=" in the URL,
   or after the last "/" on a youtu.be link. Put the length in seconds.
   =========================================================================== */

/* VERIFIED 2026-12-12: every id below was loaded in a real embedded player
   and plays. These are EMBED-BLOCKED by their owners (error 150) — do not re-add:
     H1QxP209N4Y  nz0zc5TUlAg  KD2VrsyjMwk  d4IkM0Btp6M  _DepTLUvq3A
     BXnKXeUL0a4  PIjWUdmby8A  7W3wgwUfjZA  IA0m4iNcg3A  hTg3OBlnpb4
     sack4xpkGTU  XeFaqls1xtk                                            */

const SETS = [

/* ============================ WOW ============================
   Pure spectacle. No lesson attached. Use these to buy silence. */
{
  name:"15,000 Dominoes", moment:"wow", crit:"—", medium:"mixed", voice:"none",
  prompt:"One piece out of place and none of it works. Where's the art in that?",
  clips:[
    { v:"lo6x4eulY9g", t:"The Amazing Triple Spiral — 15,000 dominoes", d:148,
      note:"156M views. The most-watched thing in this library." },
    { v:"da6oeeSSmsg", t:"The most hypnotizing domino art", d:116,
      note:"Pattern and color, falling." }
  ]
},
{
  name:"Impossible Perspective", moment:"wow", crit:"Proportion & Scale", medium:"illusion", voice:"none",
  prompt:"It only works from one spot in the room. Why?",
  clips:[
    { v:"I_1nQBOh_oA", t:"3D steps optical illusion", d:44,
      note:"12M views. Instant hook." },
    { v:"tBNHPk-Lnkk", t:"Amazing anamorphic illusions", d:115,
      note:"30M views. Several in a row." },
    { v:"3SNYtd0Ayt0", t:"The Crevasse — making of 3D street art", d:136,
      note:"9.4M. Shows the grid they draw on to fake the depth." }
  ]
},
{
  name:"Machines That Make Art", moment:"wow", crit:"—", medium:"kinetic", voice:"none",
  prompt:"Twenty steps to do one small thing. Is the machine the art, or the thing it made?",
  clips:[
    { v:"GOMIBdM6N7Q", t:"The Page Turner — Rube Goldberg", d:128,
      note:"12M views. Joseph Herscher. Perfect comic timing." },
    { v:"2U0BmR6B8fI", t:"The Ultimate Snooze Machine", d:75,
      note:"3.2M." },
    { v:"vn-g1Mn2_3g", t:"Easy Rube Goldberg machine", d:37,
      note:"Short, and looks buildable — good if you ever assign one." }
  ]
},
{
  name:"Spin & Pour", moment:"wow", crit:"Elements & Principles of Design", medium:"ink", voice:"none",
  prompt:"Nobody chose where the colors went. Is it still a composition?",
  clips:[
    { v:"edCgBIdXI6w", t:"Spin art on a blank canvas", d:56,
      note:"25M views." },
    { v:"OBzGW629VeU", t:"DIY spin art machine", d:75,
      note:"Shows the rig, then the result." },
    { v:"DN1KpS7VNgc", t:"Acrylic pouring with Floetrol", d:135,
      note:"The cells forming is the payoff. Has narration." }
  ]
},

/* ============================ ENTRY ============================
   High energy, gets them into the seats. */
{
  name:"Portraits in Public", moment:"entry", crit:"Proportion & Scale", medium:"drawing", voice:"some",
  prompt:"Four minutes, no eraser, stranger won't hold still. What would you get down FIRST?",
  clips:[
    { v:"pCoHYzezTCY", t:"Drawing a stranger on the NYC subway", d:32,
      note:"50M views. They may already know him." },
    { v:"O9lXhuVb9fk", t:"Painting a stranger's portrait on the subway", d:30,
      note:"Paint instead of pencil, same problem." },
    { v:"5Aa7mXlAriQ", t:"Drawing celebrities on the NYC subway", d:47,
      note:"48M views. Different hook — they'll know the faces." },
    { v:"dv8kNTH-KDY", t:"Super fast spray paint artist", d:58,
      note:"Scale jump — whole arm, whole board." },
    { v:"Yp2CaJtDGzQ", t:"Chien Chung-Wei — watercolor portrait", d:66,
      note:"A master, slowly. Deliberate contrast after the fast ones." }
  ]
},
{
  name:"Drawn Fast", moment:"entry", crit:"3D Value Rendering", medium:"drawing", voice:"none",
  prompt:"Which marks went down first — the dark ones or the light ones?",
  clips:[
    { v:"yBY7ZAf2tYY", t:"60 second charcoal drawing", d:59,
      note:"12M views. Pure timelapse." },
    { v:"NcJN-JVEBgk", t:"Charcoal drawing — time lapse", d:28,
      note:"Short." },
    { v:"_kOzEkvuaHU", t:"Minimal one-line drawings of faces", d:18,
      note:"Snap." },
    { v:"8Z38jh2eeIU", t:"Artist draws with one line", d:100,
      note:"2.4M. The whole figure, never lifting the pen." },
    { v:"y4vtDHn1SjE", t:"Hyperrealist drawing timelapse", d:59,
      note:"The payoff is how real it gets." }
  ]
},
{
  name:"Walls", moment:"entry", crit:"Proportion & Scale", medium:"mural", voice:"none",
  prompt:"Same picture, one inch or one building. What has to change?",
  clips:[
    { v:"Zu7MfPI3mKE", t:"Street artist paints a 3D wall mural", d:62,
      note:"1M views." },
    { v:"3NkdcteQFW0", t:"Forest wall mural timelapse", d:98,
      note:"Whole wall, start to finish. A building as a picture plane." },
    { v:"3owI8KRRwaI", t:"Our Game — Kim Jung Gi", d:70,
      note:"A legendary draftsman. Enormous, freehand, no pencil underneath." }
  ]
},

/* ======================= PROCESS, BY MEDIUM =======================
   Themed sets. Wordless. These are the backbone. */
{
  name:"Made With Fire", moment:"concept", crit:"Craftsmanship & control of medium", medium:"glass", voice:"none",
  prompt:"It can't be put down and it can't be undone. How does that change how you work?",
  clips:[
    { v:"dtxrtKd-Vao", t:"The birth of a hand blown glass pitcher", d:115,
      note:"51M views. No narration needed." },
    { v:"jNedyU3xIts", t:"Glass butane torch", d:45,
      note:"Close-up heat." },
    { v:"gmIb2zkMtjQ", t:"Casting an ant colony in molten metal", d:134,
      note:"2.7M views. Found sculpture — the mold was already there." }
  ]
},
{
  name:"Clay & Flame", moment:"concept", crit:"Craftsmanship & control of medium", medium:"clay", voice:"some",
  prompt:"The wheel does the turning. What is the potter actually doing?",
  clips:[
    { v:"9pUN9bLmHMc", t:"Making a pottery bowl in under 3 minutes", d:138,
      note:"Whole arc: lump to bowl." },
    { v:"uYDqKLcaT2E", t:"Raku firing process", d:71,
      note:"Red-hot pots pulled out with tongs." },
    { v:"utw_kU4rIVc", t:"Raku firing", d:132,
      note:"The long version. The fire does the glazing." }
  ]
},
{
  name:"The Print Reveal", moment:"concept", crit:"Craftsmanship & control of medium", medium:"print", voice:"none",
  prompt:"Printmaking is backwards and permanent. What has to happen before any ink?",
  clips:[
    { v:"ofIh4EtGVno", t:"Risograph printing", d:77,
      note:"Machine doing it fast, color by color." },
    { v:"BsQMnXiMK2k", t:"How to use a gelli plate", d:64,
      note:"The pull is the moment." },
    { v:"YnweMvsoFNY", t:"How to use a letterpress", d:81,
      note:"Banff Centre. Hands and heavy machinery." }
  ]
},
{
  name:"Ink in Water", moment:"concept", crit:"Elements & Principles of Design", medium:"ink", voice:"none",
  prompt:"Name the one principle of design you can see in all three.",
  clips:[
    { v:"guW-_Bt4m3w", t:"Ink in water, slow motion", d:60,
      note:"Pure color and movement." },
    { v:"vOxmsqd8f58", t:"4K ink drop in water", d:78,
      note:"Macro. Looks like weather." },
    { v:"qArb6Z-gUZc", t:"Suminagashi — Japanese water marbling", d:114,
      note:"A whole craft, calmly. Ends on finished paper." }
  ]
},

/* ============================ CONCEPT ============================
   Keyed to the rubric. These do have narration — that is the trade. */
{
  name:"Value & Shadow", moment:"concept", crit:"3D Value Rendering", medium:"drawing", voice:"some",
  prompt:"Where is the light coming from? Point at it.",
  clips:[
    { v:"BbfJhOAwNPk", t:"How artists use values", d:39,
      note:"Proko. The whole idea in 39 seconds." },
    { v:"-Z7_NulZ2HU", t:"Making a value scale", d:18,
      note:"The exercise you can assign straight after." },
    { v:"PxrVUzjfYS8", t:"Cube, cone, cylinder", d:31,
      note:"The three forms every still life is built from." },
    { v:"-G47JVuO1O8", t:"Drawing and shading a cylinder", d:49,
      note:"Curved form — the one they get wrong." },
    { v:"ovgBoXqwc_Q", t:"What is chiaroscuro?", d:73,
      note:"The Getty. Names it, then shows it in masterworks." }
  ]
},
{
  name:"Composition & Negative Space", moment:"concept", crit:"Creative Arrangement · Composition & Coverage", medium:"drawing", voice:"some",
  prompt:"Name one thing you would MOVE in your own setup.",
  clips:[
    { v:"LM56UZkdDBQ", t:"Everything about negative space", d:52,
      note:"11M views. Clearest explanation on YouTube." },
    { v:"Klye1AbDBlU", t:"Drawing with negative space", d:59,
      note:"7.3M views. Turns the idea into a drill." },
    { v:"ffcWL81d6fI", t:"Art teacher hack — still life", d:59,
      note:"A teacher setting one up. Shows the thinking." },
    { v:"R1FbvppFJuI", t:"What is a still life painting?", d:61,
      note:"The Getty. Gives the genre a history." }
  ]
},
{
  name:"Line & Contour", moment:"concept", crit:"Elements & Principles of Design", medium:"drawing", voice:"some",
  prompt:"Blind contour, 60 seconds, your own hand. Eyes on the hand, not the paper.",
  clips:[
    { v:"KJMjacEh7no", t:"A face in one continuous line", d:18,
      note:"Fastest possible demo." },
    { v:"KoGAXg6m4Gc", t:"Blind contour line drawing", d:125,
      note:"The full exercise, start to finish." },
    { v:"3ZTxcyiq3uw", t:"Drawing people with a continuous line", d:86,
      note:"Harder subject." },
    { v:"RNFzzhihskE", t:"How to cross hatch", d:50,
      note:"Bridges line into value — good lead-in to Value & Shadow." }
  ]
},
{
  name:"Color Mixing", moment:"concept", crit:"Elements & Principles of Design", medium:"ink", voice:"some",
  prompt:"Two colors only. Make the dullest brown you can, then the richest.",
  clips:[
    { v:"qv70Y9X-wZM", t:"Complementary colors", d:43, note:"The pairs, plainly." },
    { v:"OiB0WYSNvRk", t:"Mixing turquoise and orange", d:24,
      note:"Complements in action — mud, then grey, then life." },
    { v:"5inTryUaQyg", t:"Subtractive color mixing with filters", d:35,
      note:"Why paint behaves differently than light." },
    { v:"CSvP44quNdk", t:"Loose watercolour florals", d:118,
      note:"Control of the medium, then deliberately letting go of it." }
  ]
},
{
  name:"Printmaking, Start to Finish", moment:"concept", crit:"Craftsmanship & control of medium", medium:"print", voice:"some",
  prompt:"What did they have to decide before the first cut?",
  clips:[
    { v:"Le9KuZOu0PQ", t:"Woodblock carving kit overview", d:60, note:"The tools, named." },
    { v:"soVrto5reI0", t:"Linoleum block printing — getting started", d:109,
      note:"Full process, clean camera work." },
    { v:"a-hy_opPMvI", t:"Lino printing — how to", d:127,
      note:"Second pass, different voice." }
  ]
},
{
  name:"Tiny & Enormous", moment:"concept", crit:"Proportion & Scale", medium:"mixed", voice:"some",
  prompt:"Which was harder — the tiny one or the giant one? Defend it.",
  clips:[
    { v:"mbSaZCKZFAw", t:"My first ever tiny painting", d:24, note:"The small end." },
    { v:"VDDmc6tj99I", t:"Cleaning and restoring a miniature", d:53, note:"Detail at scale." },
    { v:"5yyJuHoNUtw", t:"3D chalk art — the impossible fence", d:116,
      note:"Giant, and only correct from one angle." }
  ]
},
{
  name:"Months of Work", moment:"concept", crit:"Craftsmanship & control of medium", medium:"mixed", voice:"some",
  prompt:"Craft at this scale isn't skill, it's something else. What?",
  clips:[
    { v:"qXfrVGUjdvA", t:"The art of making mosaic art", d:71, note:"Craft as patience." },
    { v:"PQ21qZcv04I", t:"What is a tapestry?", d:103, note:"Craft measured in months." },
    { v:"cJXg8wevq1U", t:"Intaglio printing in the studio", d:136, note:"A real studio, working." }
  ]
},

/* ============================ EXIT ============================
   Winds them down, paces the cleanup. */
{
  name:"Things That Move", moment:"exit", crit:"—", medium:"kinetic", voice:"none",
  prompt:"Tables wiped. Chairs under. Hands clean.",
  clips:[
    { v:"MC0s2m80Gco", t:"Winding the Infinity kinetic sculpture", d:52,
      note:"11M views. Mesmerizing, zero narration." },
    { v:"sAxXUYuL80s", t:"Collector's zoetrope", d:18, note:"2.4M. Short beat." },
    { v:"_rQrkaExnt4", t:"Zoetrope 3D — The Rooster March", d:87,
      note:"4.3M. Sculpture that animates when it spins." },
    { v:"Kp4AVausZ10", t:"Kinetic sculpture that moves like a flock", d:59, note:"Ends quiet." }
  ]
},
{
  name:"Walls That Move", moment:"exit", crit:"—", medium:"kinetic", voice:"none",
  prompt:"Tables wiped. Chairs under. Hands clean.",
  clips:[
    { v:"NiFSnoJQU7I", t:"Flip-disc kinetic art — Jumeirah Tide", d:53, note:"1.8M." },
    { v:"NXuQnDeIyY8", t:"Kinetic Rain at Changi Airport", d:66, note:"Rain made of brass." },
    { v:"SJU2-1X8kHQ", t:"Giant flip-dot display, 74,088 pixels", d:112, note:"Pixels you can hear." }
  ]
},
{
  name:"Automata", moment:"exit", crit:"—", medium:"kinetic", voice:"some",
  prompt:"Tables wiped. Chairs under. Hands clean.",
  clips:[
    { v:"uwrQh1amrVM", t:"Intricate manta ray wood automaton", d:16,
      note:"Snap open." },
    { v:"S4MwTNb1BZg", t:"Marble automata wooden toy", d:26,
      note:"Looks buildable with cardboard and dowels." },
    { v:"dv7BdD6EaJc", t:"Cardboard ship automaton", d:16,
      note:"Actually buildable. Cardboard." },
    { v:"mAflS_s_aqo", t:"The first 3D printed zoetrope", d:64, note:"587K." },
    { v:"PIbk4AKFMTc", t:"These kinetic sculptures hypnotize you", d:147, note:"2.6M. Long and slow." }
  ]
},
{
  name:"Slow Hands", moment:"exit", crit:"—", medium:"mixed", voice:"none",
  prompt:"Tables wiped. Chairs under. Hands clean.",
  clips:[
    { v:"9Ba-KNFEdfY", t:"Sand pendulum", d:75, note:"Pattern out of physics." },
    { v:"1scj5sotD-E", t:"Colibri — an organic motion sculpture", d:81, note:"990K." },
    { v:"wN_DFEPSBSM", t:"Japanese zen garden raking", d:124,
      note:"The slowest thing here. Save it for a rough day." }
  ]
},
{
  name:"Light in the Dark", moment:"exit", crit:"—", medium:"mixed", voice:"none",
  prompt:"Tables wiped. Chairs under. Hands clean.",
  clips:[
    { v:"6MVS-3fIcu4", t:"ATORMENTA — sand animation", d:74,
      note:"One image becomes the next without a cut." },
    { v:"zhdMwgvU2EI", t:"Long exposure photography in polar night", d:142,
      note:"Drawing with light on a landscape." }
  ]
}

];
