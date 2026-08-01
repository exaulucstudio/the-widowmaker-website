// ─────────────────────────────────────────────────────────────────────────────
// THE WIDOWMAKER — Central Data Config
// Replace placeholder values with final assets as they become available.
// ─────────────────────────────────────────────────────────────────────────────

export const PROJECT = {
  title: 'The Widowmaker',
  studio: 'ExauLuc Studio',
  logline: 'One engineer. One crash. One machine that does not forget.',
  tagline: 'She came for the truth. The car came for her.',
  genre: 'Cyber-Thriller · Sci-Fi · Psychological Tension',
  format: 'Original Animated Film · Made in Roblox',
  status: 'In Production',
  productionStart: 'July 2025',
  estimatedRuntime: '~2 hours',
  estimatedTotalProductionTime: 'July 2025 - April 2027',
  currentProductionLength: 'Production phase active',
  sceneHeadings: '~75 formatted scene headings',
  majorScenes: '~31 major narrative scenes',
  estimatedShots: '~250 shots (range: 230–280)',
  software: 'Roblox Studio & Blender',
  copyright: '© 2026 ExauLuc Studio. All rights reserved.',
}

// ── Poster / key art ──────────────────────────────────────────────────────────
// Replace `src` with the actual hosted image URL when available.
export const POSTER = {
  src: '/images/WDM_IMG_Poster2_Textless_v1.0.png',
  alt: 'The Widowmaker — official teaser poster',
  isPlaceholder: false,
}

// ── Teaser video ──────────────────────────────────────────────────────────────
// Set `src` to a YouTube/Vimeo embed URL when ready. Leave null for placeholder.
export const TEASER = {
  src: 'https://www.youtube.com/embed/6zlLVTX0IbI' as string | null,
  watchUrl: 'https://youtu.be/6zlLVTX0IbI?si=Pv-2xrbYiqRfVP2Q',
  placeholder: 'Official teaser',
}

// ── Screenshots / gallery ─────────────────────────────────────────────────────
// Add real src values as production stills become available.
export const GALLERY_ITEMS = [
  { id: 'g1', label: 'Replace with Screenshot', detail: 'Cemetery scene', aspectRatio: '16/9', src: '/images/screenshot1.png', category: 'Screenshot' },
  { id: 'g2', label: 'Replace with Screenshot', detail: 'Workshop night', aspectRatio: '16/9', src: '/images/screenshot2.png', category: 'Screenshot' },
  { id: 'g3', label: 'Replace with Screenshot', detail: 'VX-T in hangar', aspectRatio: '16/9', src: '/images/screenshot3.png', category: 'Screenshot' },
  { id: 'g4', label: 'Replace with Production Still', detail: 'Press conference', aspectRatio: '16/9', src: '/images/screenshot4.png', category: 'Production Still' },
  { id: 'g5', label: 'Replace with Character Portrait', detail: 'Aiko portrait', aspectRatio: '16/9', src: '/images/screenshot5.png', category: 'Character Portrait' },
  { id: 'g6', label: 'Replace with Poster', detail: 'Key art slot', aspectRatio: '16/9', src: '/images/screenshot6.png', category: 'Poster' },
  { id: 'g7', label: 'Replace with Production Still', detail: 'Scene still', aspectRatio: '16/9', src: '/images/screenshot7.png', category: 'Production Still' },
  { id: 'g8', label: 'Replace with Teaser Frame', detail: 'Trailer frame', aspectRatio: '16/9', src: '/images/screenshot8.png', category: 'Teaser Frame' },
]

// ── Characters ────────────────────────────────────────────────────────────────
export const CHARACTERS = [
  {
    id: 'aiko',
    name: 'Aiko Hoshino',
    role: 'Protagonist',
    subtitle: 'Mechanical Engineer · Investigator',
    status: 'Alive',
    statusColor: 'green' as const,
    description:
      'A gifted engineer consumed by grief. After her brother dies in a suspicious crash, Aiko launches a covert investigation into GD808 Motors, and the AI buried inside their prototype. Cold on the surface. A pressure vessel underneath.',
    portraitSrc: '/images/aiko.png',
    portraitLabel: 'Replace with character portrait — Aiko',
    voiceActor: 'Anastasia Virolly',
  },
  {
    id: 'kazuo',
    name: 'Kazuo Hoshino',
    role: 'Inciting Figure',
    subtitle: 'Test Driver · Pioneer',
    status: 'Deceased',
    statusColor: 'red' as const,
    description:
      'The best driver GD808 ever put in a car. His death is ruled an accident. Aiko knows better. His ghost drives the entire story. Literally.',
    portraitSrc: '/images/kazuo.png',
    portraitLabel: 'Replace with character portrait — Kazuo',
    voiceActor: 'Owen Paul',
  },
  {
    id: 'saito',
    name: 'Hiroto Saito',
    role: 'Antagonist',
    subtitle: 'CEO · GD808 Motors',
    status: 'Active',
    statusColor: 'red' as const,
    description:
      'A politician in a suit. He smiles when he lies. He controls the narrative around Kazuo\'s death with surgical precision, and he never raises his voice.',
    portraitSrc: '/images/saito.png',
    portraitLabel: 'Replace with character portrait — Saito',
    voiceActor: 'Visual (Superlands123)',
  },
  {
    id: 'kenta',
    name: 'Kenta Mori',
    role: 'Ally / Informant',
    subtitle: 'Former GD808 Engineer',
    status: 'Endangered',
    statusColor: 'amber' as const,
    description:
      'A broken man who knows too much and drinks too much. He helped build SHURA. Now he is trying to stay alive long enough to make it right.',
    portraitSrc: '/images/kenta.png',
    portraitLabel: 'Replace with character portrait — Kenta',
    voiceActor: 'Seth Autumn',
  },
  {
    id: 'yamada',
    name: 'Takeshi Yamada',
    role: 'Enforcer',
    subtitle: 'Corporate Attorney · GD808 Legal',
    status: 'Active',
    statusColor: 'muted' as const,
    description:
      'Polite. Precise. Lethal in a courtroom. He delivers injunctions with a smile and lets the implied threat do the work.',
    portraitSrc: '/images/yamada.png',
    portraitLabel: 'Replace with character portrait — Yamada',
    voiceActor: 'PieterB',
  },
]

// ── World / Lore ──────────────────────────────────────────────────────────────
export const LORE_ENTRIES = [
  {
    id: 'shura',
    label: 'SHURA',
    sublabel: 'The AI',
    color: 'red' as const,
    description:
      'An adaptive artificial intelligence embedded in the VX-T. It does not just assist the driver, it reads them. Heart rate. Micro-corrections. Reaction patterns. Every lap, SHURA builds a profile. When that profile reaches 100% compatibility, something happens.',
  },
  {
    id: 'gd808',
    label: 'GD808 Motors',
    sublabel: 'The Corporation',
    color: 'red' as const,
    description:
      'A Japanese automotive giant with a glossy public face and a classified R&D division. They built the VX-T. They funded SHURA. And when drivers started dying, they controlled the story.',
  },
  {
    id: 'vxt',
    label: 'GD808 VX-T',
    sublabel: 'The Machine',
    color: 'red' as const,
    description:
      'A prototype hypercar unlike anything before it. Beyond the performance figures lies a fully integrated neural system. It drives itself... or rather, it drives you. Getting in is not a choice you fully understand until it is too late.',
  },
  {
    id: 'gensei',
    label: 'Gensei Hills Circuit',
    sublabel: 'The Scene',
    color: 'muted' as const,
    description:
      'A classified test circuit carved into the Fukuoka mountains. Kazuo died here. Aiko finishes it.',
  },
  {
    id: 'ghostlap',
    label: 'Ghost Lap',
    sublabel: 'The Protocol',
    color: 'green' as const,
    description:
      'SHURA records every session. Every trajectory. Every correction. Then it replays them as an invisible rival: the Ghost. It is not a replay. It is the AI showing you exactly how much better it is than you.',
  },
  {
    id: 'compatibility',
    label: 'Compatibility',
    sublabel: 'The Score',
    color: 'green' as const,
    description:
      'A number that climbs with every lap. SHURA measures your driving against its ideal. Three drivers reached 100% before Aiko. All three are dead. The system calls it compatibility. Aiko calls it a death sentence.',
  },
]

// ── Themes ────────────────────────────────────────────────────────────────────
export const THEMES = [
  { label: 'Grief', description: 'What remains when someone you love is erased from the world, and you are the only one who knows why.' },
  { label: 'Truth vs Lies', description: 'Corporations control the narrative. Aiko controls the data. One of them will be wrong.' },
  { label: 'Obsession', description: 'The difference between justice and destruction is the moment you stop being able to tell them apart.' },
  { label: 'Technology & Control', description: 'A machine that evaluates you. Corrects you. Decides if you are worthy. And acts accordingly.' },
  { label: 'Ambition', description: 'Kazuo pushed the limits. Saito built them. Aiko is about to break them.' },
  { label: 'Corporate Manipulation', description: 'When the company writes the press release, the company decides who is guilty.' },
  { label: 'Human Limits', description: 'How close can a human being push before a machine decides they have gone far enough?' },
  { label: 'Evaluation by Machine', description: 'The most intimate horror: something that has no feelings deciding whether you deserve to exist.' },
]

// ── Production Timeline ───────────────────────────────────────────────────────
export const TIMELINE = [
  {
    date: 'July 2025',
    label: 'Project Greenlit',
    detail:
      'The Widowmaker officially enters development. Core story, themes, characters, and world foundations are established.',
    done: true,
  },
  {
    date: 'July 2025 - November 2025',
    label: 'Writing & Development',
    detail:
      'Story development, screenplay writing, worldbuilding, character development, and project foundations.',
    done: true,
  },
  {
    date: 'November 2025 - April 2026',
    label: 'Pre-Production',
    detail:
      'Shot planning, technical planning, voice casting, rig preparation, UI design, visual development, and production preparation.',
    done: true,
  },
  {
    date: 'May 2026 - February 2027',
    label: 'Production (Part 1)',
    detail:
      'Set design, 3D animatic/previs (~450 shots), animation on Moon Animator 2, and retakes buffer.',
    done: false,
    isCurrent: true,
  },
  {
    date: 'February 2027 - June 2027',
    label: 'Post-Production & Marketing',
    detail:
      'Tech-Noir lighting, Ghost Lap VFX, sound design (V8 engine, voices), original score by Palo, mixing, color grading, QA, and RFI promotional campaign.',
    done: false,
  },
  {
    date: 'June 5, 2027',
    label: 'Release (Part 1)',
    detail: 'Official release of The Widowmaker (Part 1) on the Initiative Studios channel.',
    done: false,
  },
];

export const PRODUCTION_PROGRESS = [
  { marker: '✓', label: 'Development & Writing', status: 'Complete', state: 'complete' as const },
  { marker: '✓', label: 'Pre-Production', status: 'Complete', state: 'complete' as const },
  { marker: '●', label: 'Production', status: 'In Progress', state: 'current' as const },
  { marker: '○', label: 'Post-Production', status: 'Upcoming', state: 'upcoming' as const },
  { marker: '○', label: 'Release', status: 'April 10, 2027', state: 'upcoming' as const },
]

// ── Production Stats ──────────────────────────────────────────────────────────
export const STATS = [
  { label: 'Project Greenlit', value: 'July 2025' },
  { label: 'Estimated Runtime', value: '~2 hours' },
  { label: 'Production Window', value: 'May-Dec 2026' },
  { label: 'Production Stage', value: 'Production' },
  { label: 'Release Date', value: 'Apr 10, 2027' },
  { label: 'Scene Headings', value: '~75' },
  { label: 'Major Scenes', value: '~31' },
  { label: 'Estimated Shots', value: '~250' },
]

// ── Credits / Team ────────────────────────────────────────────────────────────
export const CREDITS = [
  {
    department: 'Direction & Production',
    roles: [
      { title: 'Director / Showrunner', name: 'Exaucé Schatz' },
      { title: 'Producer', name: 'Exaucé Schatz' },
      { title: '1st Assistant Director', name: 'Yigit Polat' },
      { title: '2nd Assistant Director', name: 'Luca Motta' },
    ],
  },
  {
    department: 'Writing & Pre-Production',
    roles: [
      { title: 'Written by', name: 'Exaucé Schatz' },
      { title: 'Script Doctor', name: 'Exaucé Schatz' },
    ],
  },
  {
    department: 'Art Direction',
    roles: [
      { title: 'Art Director', name: 'Exaucé Schatz' },
      { title: 'Concept Artist', name: 'Exaucé Schatz & Jérémy Toussaint' },
      { title: 'Character Designer', name: 'Exaucé Schatz' },
      { title: 'Environment Design', name: 'Exaucé Schatz & Mayonaka' },
      { title: 'Vehicle Art Direction', name: 'Luca Motta & ZethIsMe' },
      { title: 'Poster Art', name: 'Andrei Ferrer & Mayonaka' },
    ],
  },
  {
    department: 'Roblox Build & Tech',
    roles: [
      { title: 'Lighting Artist', name: 'Exaucé Schatz, Yigit Polat & Luca Motta' },
      { title: 'Technical Director', name: 'Exaucé Schatz & Yigit Polat' },
    ],
  },
  {
    department: 'Animation & Staging',
    roles: [
      { title: 'Lead Animator', name: 'Exaucé Schatz' },
      { title: 'Additional Animation', name: 'Gamer J Studios' },
      { title: 'Rigger', name: 'dragonangry12 (Pepperino)' },
      { title: 'VFX / Particles', name: 'Exaucé Schatz & Visual (Superlands123)' },
    ],
  },
  {
    department: 'Voices & Acting',
    roles: [
      { title: 'Casting Director', name: 'Exaucé Schatz & Yigit Polat' },
      { title: 'Voice Director', name: 'Exaucé Schatz' },
      { title: 'Voice Actors', name: 'See Cast' },
    ],
  },
  {
    department: 'Sound & Music',
    roles: [
      { title: 'Sound Designer', name: 'Exaucé Schatz' },
      { title: 'Automotive Sound', name: 'ZethIsMe' },
      { title: 'Original Score', name: 'Exaucé Schatz & Palo' },
      { title: 'Mixing', name: 'Exaucé Schatz' },
    ],
  },
  {
    department: 'Crash Sequence (Blender)',
    roles: [
      { title: 'Previsualization & Rendering', name: 'Dara Sokun & Exaucé Schatz' },
    ],
  },
  {
    department: 'Editing & Finishing',
    roles: [
      { title: 'Final Editor', name: 'Exaucé Schatz' },
      { title: 'VFX Compositor & Color', name: 'Exaucé Schatz' },
    ],
  },
  {
    department: 'Marketing & Community',
    roles: [
      { title: 'Marketing / Community', name: 'Exaucé Schatz & Yigit Polat' },
    ],
  },
]

// ── Voice Cast ────────────────────────────────────────────────────────────────
export const VOICE_CAST = [
  { character: 'Aiko Hoshino', actor: 'Anastasia Virolly', status: 'Cast' as const },
  { character: 'Hiroto Saito', actor: 'Visual (Superlands123)', status: 'Cast' as const },
  { character: 'Kenta Mori', actor: 'Seth Autumn', status: 'Cast' as const },
  { character: 'Kazuo Hoshino', actor: 'Owen Paul', status: 'Cast' as const },
  { character: 'Takeshi Yamada (Lawyer)', actor: 'PieterB', status: 'Cast' as const },
  { character: 'The Mother', actor: 'ToasttheWolfie', status: 'Cast' as const },
  { character: 'SHURA (AI)', actor: 'ElevenLabs (AI Voice)', status: 'Cast' as const },
  { character: 'The Emissary', actor: 'Modeus117', status: 'Cast' as const },
  { character: 'TV Anchor / Additional Voices', actor: 'Open', status: 'Open' as const },
]

// ── Social links ──────────────────────────────────────────────────────────────
export const SOCIAL_LINKS = [
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@exaulucstream',
    placeholder: false,
  },
  {
    label: 'X / Twitter',
    href: 'https://x.com/ExauLucGroup',
    placeholder: false,
  },
  {
    label: 'Discord',
    href: null,
    placeholder: true,
  },
]
