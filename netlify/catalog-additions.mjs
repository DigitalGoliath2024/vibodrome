// Editorial additions. Load before requests so the Worker routes and SEO share one catalog.
import { catalog } from '../worker/index.js';

export const additions = [
  {
    "id": "papercut-io",
    "title": "Papercut.io",
    "category": "Arcade",
    "genres": [
      "Action",
      "Strategy"
    ],
    "creator": "blackwidowink",
    "description": "Claim territory in a fast 3D arena by steering your block around loops while avoiding opponents' trails.",
    "url": "https://www.astrocade.com/games/papercut-io/01KTPEAC926G5Q2A3HMXAFW7WN",
    "imageUrl": "https://d16qq0o35va7kz.cloudfront.net/images/Google_116089529532852572437/1793815362782_01M6KVMF6Y1R58K1SMYBNSXP1M.png",
    "popularity": {
      "plays": 13647034,
      "label": "13.6M",
      "asOf": "2026-12-18",
      "source": "https://arcadar.com/game/01KTPEAC926G5Q2A3HMXAFW7WN-papercut-io"
    },
    "tool": "Astrocade",
    "recognition": "Astrocade top three by lifetime plays · December 2026 snapshot",
    "editorial": true,
    "approved": true,
    "icon": "✳",
    "color": "#e79c45",
    "sourceUrl": "https://www.astrocade.com/games/papercut-io/01KTPEAC926G5Q2A3HMXAFW7WN"
  },
  {
    "id": "smash-the-dummy",
    "title": "Smash the Dummy",
    "category": "Physics",
    "genres": [
      "Arcade",
      "Simulation"
    ],
    "creator": "zhenhua.qi",
    "description": "Drag, drop and fling a ragdoll in a 3D physics playground built around playful destruction and experimenting with movement.",
    "url": "https://www.astrocade.com/games/smash-the-dummy/01KN6Y14MCRCQR9M11GM1BETNF",
    "imageUrl": "https://d2oir5eh8rty2e.cloudfront.net/assets/images/thumbnail_e9fb15a8-6b2d-4a9a-bdf2-715586c46e67.webp",
    "popularity": {
      "plays": 12680163,
      "label": "12.7M",
      "asOf": "2026-12-18",
      "source": "https://arcadar.com/game/01KN6Y14MCRCQR9M11GM1BETNF-smash-the-dummy"
    },
    "tool": "Astrocade",
    "recognition": "Astrocade top three by lifetime plays · December 2026 snapshot",
    "editorial": true,
    "approved": true,
    "icon": "✳",
    "color": "#e79c45",
    "sourceUrl": "https://www.astrocade.com/games/smash-the-dummy/01KN6Y14MCRCQR9M11GM1BETNF"
  },
  {
    "id": "astroman",
    "title": "Astroman",
    "category": "Action",
    "genres": [
      "Arcade"
    ],
    "creator": "Djam",
    "description": "A community-remixed game created with Astrocade by Djam, and one of the platform's most-played free browser games.",
    "url": "https://www.astrocade.com/games/astroman/01KAGEYQKN10YFQNN0GTGXK0RR",
    "imageUrl": "https://d2oir5eh8rty2e.cloudfront.net/assets/images/be43ca6c-1962-43ce-992a-f0d10c8e27e4.webp",
    "popularity": {
      "plays": 10071721,
      "label": "10.1M",
      "asOf": "2026-12-18",
      "source": "https://arcadar.com/game/01KAGEYQKN10YFQNN0GTGXK0RR-astroman"
    },
    "tool": "Astrocade",
    "recognition": "Astrocade top three by lifetime plays · December 2026 snapshot",
    "editorial": true,
    "approved": true,
    "icon": "✳",
    "color": "#e79c45",
    "sourceUrl": "https://www.astrocade.com/games/astroman/01KAGEYQKN10YFQNN0GTGXK0RR"
  },
  {
    "id": "beacon-bounties",
    "title": "Beacon Bounties",
    "category": "Action",
    "genres": [
      "Arcade",
      "Physics"
    ],
    "url": "https://r0b0t0s.itch.io/beacon-bounties",
    "creator": "r0b0t0s",
    "description": "Take emergency contracts aboard damaged spacecraft, propel yourself through zero gravity with swipes, reach the objective and escape before time runs out. Made for mobile browsers.",
    "imageUrl": "https://img.itch.zone/aW1nLzMzMTA0MjUzLnBuZw%3D%3D/original/BLmBPJ.png",
    "tool": "Godot; AI use not publicly confirmed",
    "recognition": "Community pick",
    "editorial": true,
    "approved": true,
    "featured": true,
    "icon": "✳",
    "color": "#e79c45",
    "sourceUrl": "https://r0b0t0s.itch.io/beacon-bounties"
  },
  {
    "id": "lint",
    "title": "LINT",
    "category": "Horror",
    "genres": [
      "Puzzle",
      "Platformer"
    ],
    "url": "https://lintlife.netlify.app/",
    "creator": "Flying Vee Studios",
    "description": "You're a living ball of lint in a house being cleaned. Roll through six atmospheric levels from beneath the sofa to the attic, solve puzzles and survive with just two controls.",
    "imageUrl": "https://lintlife.netlify.app/og-image.jpg",
    "tool": "AI-assisted development",
    "approved": true,
    "featured": true,
    "icon": "✳",
    "color": "#b59f88",
    "sourceUrl": "https://lintlife.netlify.app/"
  },
  {
    "id": "shoot-down-santa",
    "title": "Shoot Down Santa",
    "category": "Action",
    "genres": [
      "Arcade",
      "Shooters"
    ],
    "url": "https://shootsantadown.netlify.app/",
    "creator": "Flying Vee Studios",
    "description": "Aim a flak cannon at Santa's flying sleigh in this absurd holiday arcade shooter. Dodge his retaliatory present bombs and other festive hazards as the fight heats up.",
    "imageUrl": "https://shootsantadown.netlify.app/og-image.jpg",
    "tool": "AI-assisted development",
    "approved": true,
    "featured": true,
    "icon": "✳",
    "color": "#c54848",
    "sourceUrl": "https://shootsantadown.netlify.app/"
  },
  {
    "id": "the-last-elevator",
    "title": "The Last Elevator",
    "category": "Horror",
    "genres": [
      "Survival",
      "Adventure"
    ],
    "url": "https://tesaguridesu.com/games/fiftieth-floor/?lang=en",
    "creator": "Hirako",
    "description": "Descend from the fiftieth floor, bring human survivors aboard, and shut the elevator doors before monsters reach you. A short, tense horror game with a single control.",
    "imageUrl": "https://tesaguridesu.com/assets/images/game-guides/fiftieth-floor-en.webp",
    "tool": "AI-assisted Unity development",
    "recognition": "Vibodrome featured pick · Released December 13, 2026",
    "sourceUrl": "https://tesaguridesu.com/guide/en/fiftieth-floor",
    "editorial": true,
    "approved": true,
    "featured": true,
    "icon": "✳",
    "color": "#e79c45"
  },
  {
    "id": "streamer-brawl",
    "title": "Streamer Brawl",
    "category": "Action",
    "genres": [
      "Platformer",
      "Arcade"
    ],
    "url": "https://www.spawn.co/@hitbox/streamer-brawl",
    "creator": "hitbox",
    "description": "Choose a fighter inspired by an online streamer and battle on platforms in a fast-paced multiplayer arena. Challenge friends, play solo, or enter online matches.",
    "imageUrl": "https://www.spawn.co/_next/image?q=75&url=https%3A%2F%2Fspawnfile.io%2Fdev%2Fcharacter-assets%2F1797118781317-box-art-1627a538-1c68-4ec7-ac21-acb418735870-boxed-1797118781317-x1536.webp%3Fv%3D2&w=3840",
    "tool": "Savi on Spawn",
    "recognition": "Vibodrome featured pick · Released December 16, 2026",
    "sourceUrl": "https://www.spawn.co/@hitbox/streamer-brawl",
    "editorial": true,
    "approved": true,
    "featured": true,
    "icon": "✳",
    "color": "#e79c45"
  },
  {
    "id": "koharu-village",
    "title": "Koharu Village",
    "category": "Cozy & Relaxing",
    "genres": [
      "Adventure",
      "Simulation"
    ],
    "url": "https://playkoharu.online/",
    "creator": "Paarangat",
    "description": "Explore a peaceful Japanese village at your own pace, stroll beside the river, meet villagers and discover quiet places to rest. A free 3D browser experience.",
    "imageUrl": "https://playkoharu.online/river.webp",
    "tool": "GPT-6.3 Astra",
    "recognition": "Vibodrome featured pick · December 2026",
    "sourceUrl": "https://playkoharu.online/",
    "editorial": true,
    "approved": true,
    "featured": true,
    "icon": "✳",
    "color": "#e79c45"
  },
  {
    "id": "shuto-edenfall",
    "title": "SHUTO / EDENFALL",
    "category": "Racing",
    "genres": [
      "Simulation"
    ],
    "url": "https://shuto-edenfall.tokengremlin.chatgpt.site/",
    "creator": "Token Gremlin",
    "description": "Drive through a rain-soaked futuristic city, drift around corners, explore neon streets and start racing events beneath enormous robotic dragons. Desktop recommended.",
    "imageUrl": "https://aigame.news/covers/shuto-edenfall.jpg",
    "tool": "GPT-6.3 Astra, Three.js and Blender",
    "recognition": "Vibodrome featured pick · Released December 13, 2026",
    "sourceUrl": "https://x.com/TokenGremlin/status/2132062028676112460",
    "imageCredit": "Creator gameplay video, as archived by AI Game News",
    "imageSourceUrl": "https://aigame.news/en/games/shuto-edenfall",
    "editorial": true,
    "approved": true,
    "featured": true,
    "icon": "✳",
    "color": "#e79c45"
  },
  {
    "id": "duskward-cinder-warden",
    "title": "Duskward: Cinder Warden",
    "category": "Action",
    "genres": [
      "Arcade",
      "Adventure"
    ],
    "url": "https://duskward-3js.vercel.app/",
    "creator": "Mohammed Ashraf",
    "description": "Face a towering armored boss in a dark fantasy arena, switch between weapons and chain evasive moves, counters and powerful finishing attacks in a 3D combat encounter.",
    "imageUrl": "https://cdn.vibegamer.io/submissions/9a6457c1-1eec-4d8e-ad08-a728cd83a290-duskward-shot-1.webp",
    "tool": "GPT-6.3 Astra and Three.js",
    "recognition": "Vibodrome featured pick · Released December 11, 2026",
    "sourceUrl": "https://x.com/MohammedAshraf/status/2131510340601233874",
    "imageCredit": "Gameplay screenshot listed by VibeGamer",
    "imageSourceUrl": "https://vibegamer.io/game/duskward",
    "editorial": true,
    "approved": true,
    "featured": true,
    "icon": "✳",
    "color": "#e79c45"
  },
  {
    "id": "aftershock",
    "title": "Aftershock",
    "category": "Action",
    "genres": [
      "Adventure",
      "Physics"
    ],
    "url": "https://www.spawn.co/@mattshumer/aftershock",
    "creator": "Matt Shumer",
    "description": "Tear down a city in a physics-driven destruction sandbox, explore missions in the DEAD AIR campaign, or enjoy unlimited demolition in Free Time. Free to play in your browser.",
    "imageUrl": "https://spawnfile.io/dev/spawn-clips/v1/59e98665-b6a5-4cfd-aff9-7622d4ad136e/seo-preview/seo-thumbnail/value.a88b103243ea2b30f0deedf469ac7452dc08602e9296fe7b8403827bb3b8bf20.jpg",
    "tool": "Savi on Spawn",
    "recognition": "Vibodrome featured pick · Released December 11, 2026",
    "editorial": true,
    "approved": true,
    "featured": true,
    "icon": "✳",
    "color": "#e79c45",
    "sourceUrl": "https://www.spawn.co/@mattshumer/aftershock"
  },
  {
    "id": "sunset-city",
    "title": "Sunset City: The Dark Tower",
    "category": "Adventure",
    "url": "https://sunset-city.didof.dev/",
    "creator": "Francesco Di Donato",
    "description": "Climb rooftops, ride ziplines, and slip past guards through a sunset port city on your way to the mysterious Dark Tower.",
    "imageUrl": "https://sunset-city.didof.dev/og.jpg",
    "tool": "Claude Code",
    "recognition": "Vibe Jam 2026 entrant",
    "editorial": true,
    "approved": true,
    "icon": "✳",
    "color": "#e79c45",
    "sourceUrl": "https://vibejam.com/"
  },
  {
    "id": "eyrie",
    "title": "Eyrie",
    "category": "Action",
    "url": "https://playeyrie.com/",
    "creator": "slowchaz",
    "description": "Join a shared-world roguelike, catch spirits, and defend a shrine against waves of enemies with drop-in co-op.",
    "imageUrl": "https://lh3.googleusercontent.com/d/1RH6M61BT0NFItHUm8LLKH7UBsNrCIcB0",
    "tool": "Claude Code",
    "recognition": "Vibe Jam 2026 · Most Atmospheric",
    "editorial": true,
    "approved": true,
    "icon": "✳",
    "color": "#e79c45",
    "sourceUrl": "https://vibejam.com/"
  },
  {
    "id": "swingers",
    "title": "Swingers",
    "category": "Action",
    "url": "https://swing.offmylawn.com/",
    "creator": "_offmylawn",
    "description": "Grapple across a city with friends and compete to rack up the biggest bill for smashed buildings and infrastructure.",
    "imageUrl": "https://r2.vibej.am/screenshots/2026/1R4TuBpw8sncYNcOdIcJQaXR1jueQLVEL.jpg",
    "tool": "Claude Code",
    "recognition": "Vibe Jam 2026 · Most Unhinged",
    "editorial": true,
    "approved": true,
    "icon": "✳",
    "color": "#e79c45",
    "sourceUrl": "https://vibejam.com/"
  },
  {
    "id": "vector-tango-classic",
    "title": "Vector Tango Classic",
    "category": "Simulation",
    "url": "https://www.vector-tango.com/play/",
    "creator": "Matt Scobel",
    "description": "Draw flight paths, adjust aircraft altitude, and guide planes to their runways without a collision in this browser air-traffic-control game.",
    "imageUrl": "https://r2.vibej.am/screenshots/2025/vector-tango-com.jpg",
    "tool": "AI coding agents",
    "recognition": "Vibe Jam 2025 · Bronze winner; original browser edition",
    "editorial": true,
    "approved": true,
    "icon": "✳",
    "color": "#e79c45",
    "sourceUrl": "https://vibejam.com/2025/"
  },
  {
    "id": "kanso",
    "title": "Kansō",
    "category": "Simulation",
    "url": "https://www.kansogame.com/",
    "creator": "mrsukeruton",
    "description": "Cultivate living digital bonsai trees in peaceful scenes. A slower browser game centered on growing a garden at your own pace.",
    "imageUrl": "https://www.kansogame.com/kanso_snippet.png",
    "tool": "Codex, GPT, Claude and Suno",
    "recognition": "Vibe Jam 2026 · Most Zen",
    "editorial": true,
    "approved": true,
    "icon": "✳",
    "color": "#e79c45",
    "sourceUrl": "https://vibejam.com/"
  },
  {
    "id": "finger-haunt",
    "title": "Finger Haunt",
    "category": "Action",
    "url": "https://rosebud.ai/play/finger-haunt-haunted-hotel-survival-fps",
    "creator": "Jason",
    "description": "Clear a haunted hotel with finger guns, choose upgrades, and survive 20 waves of unruly ghosts and bosses. Mouse and keyboard recommended.",
    "imageUrl": "https://storage.googleapis.com/rosebud_assets_storage/project_preview_images/39c5183f-eac0-4738-b255-12c3d48cc1c0.png?v=1790926808.995331",
    "tool": "Rosebud AI",
    "recognition": "AI-assisted browser game",
    "editorial": true,
    "approved": true,
    "icon": "✳",
    "color": "#e79c45",
    "sourceUrl": "https://lab.rosebud.ai/game-jam-winners"
  },
  {
    "id": "midnight-rider",
    "title": "Midnight Rider",
    "category": "Racing",
    "url": "https://rosebud.ai/play/midnight-rider",
    "creator": "ShawnBuilds",
    "description": "Weave a motorcycle through cyberpunk highway traffic and chase high-speed near misses. Play on mobile or desktop.",
    "imageUrl": "https://storage.googleapis.com/rosebud_assets_storage/project_preview_images/88726010-46f3-419c-867a-486f1388e9c2.png?v=1779727663.366574",
    "tool": "Rosebud AI",
    "recognition": "Rosebud Mobile Game Loop jam · Second place",
    "editorial": true,
    "approved": true,
    "icon": "✳",
    "color": "#e79c45",
    "sourceUrl": "https://lab.rosebud.ai/game-jam-winners"
  },
  {
    "id": "all-4-sides",
    "title": "All 4 Sides",
    "category": "Arcade",
    "url": "https://rosebud.ai/play/all-4-sides",
    "creator": "oskari.olli",
    "description": "Rotate a glowing block so each landing changes your speed or launches you upward. Tackle campaign levels, endless runs, and a level editor.",
    "imageUrl": "https://storage.googleapis.com/rosebud_assets_storage/project_preview_images/aa5f4f7a-1d0b-4e05-a387-2205042a0268.png?v=1784136934.024629",
    "tool": "Rosebud AI",
    "recognition": "Rosebud SPEED jam · First place",
    "editorial": true,
    "approved": true,
    "icon": "✳",
    "color": "#e79c45",
    "sourceUrl": "https://lab.rosebud.ai/game-jam-winners"
  },
  {
    "id": "totoy-bato",
    "title": "Totoy Bato",
    "category": "Action",
    "url": "https://rosebud.ai/play/totoy-bato",
    "creator": "willow408",
    "description": "Fight your way through Filipino street boxing, earn upgrades, and build a career in a lively neighborhood. Mobile recommended for full functionality.",
    "imageUrl": "https://storage.googleapis.com/rosebud_assets_storage/project_preview_images/ba71183d-44af-4639-b237-07066d8eaddc.png?v=1780093075.832417",
    "tool": "Rosebud AI",
    "recognition": "Rosebud Mobile Game Loop jam · First place",
    "editorial": true,
    "approved": true,
    "icon": "✳",
    "color": "#e79c45",
    "sourceUrl": "https://lab.rosebud.ai/game-jam-winners"
  },
  {
    "id": "almost-surgery",
    "title": "Almost Surgery",
    "category": "Simulation",
    "url": "https://almostsurgery.ragim.dev/",
    "creator": "Ragim Musakaev",
    "description": "Saw, cut, and zap your way through an absurd surgery simulator. Dark comedy and surgical content; a WebGL2-capable browser is required.",
    "imageUrl": "https://almostsurgery.ragim.dev/social-image-v2.jpg",
    "tool": "AI-assisted Godot development",
    "recognition": "Vibe Jam 2026 · Most Cursed",
    "editorial": true,
    "approved": true,
    "icon": "✳",
    "color": "#e79c45",
    "sourceUrl": "https://vibejam.com/"
  }
];

// Preserve previous featured slots and editorial order, but distribute the
// studio's own titles among independent creators in both homepage groups.
function spaceStudioGames(games) {
  const studio = games.filter(game => game.creator === 'Flying Vee Studios');
  const independent = games.filter(game => game.creator !== 'Flying Vee Studios');
  if (!studio.length || !independent.length) return games;
  const gaps = new Map();
  studio.forEach((game,index) => {
    const gap = Math.floor((index+1)*(independent.length+1)/(studio.length+1));
    if (!gaps.has(gap)) gaps.set(gap,[]);
    gaps.get(gap).push(game);
  });
  return [...(gaps.get(0)||[]),...independent.flatMap((game,index)=>[game,...(gaps.get(index+1)||[])])];
}
const newGames = additions.filter(game => !catalog.some(existing => existing.id === game.id));
const featured = [...newGames.filter(game => game.featured), ...catalog.slice(0,10)];
const more = [...catalog.slice(10), ...newGames.filter(game => !game.featured)];
catalog.splice(0,catalog.length,...spaceStudioGames(featured),...spaceStudioGames(more));
