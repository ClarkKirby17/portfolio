import type { Project } from '@/types';

/**
 * Case-study content. Every project answers the same six questions so a
 * recruiter can compare them without re-learning the format each time:
 * what was broken, what I built, what it does, what went wrong, what I learned,
 * and how it is put together.
 *
 * Ordering here is the display order everywhere on the site.
 */
export const projects: Project[] = [

  {
    slug: 'netquest',
    name: 'NETQUEST',
    tagline: 'Turns computer networking coursework into something you play.',
    summary:
      'A learning platform for networking fundamentals (subnetting, routing, the OSI layers) built around interactive exercises rather than slides. Ships with separate student and instructor experiences.',
    category: 'Full Stack',
    status: 'Shipped',
    year: '2025',
    stack: ['React', 'TypeScript', 'TailwindCSS', 'PHP', 'MySQL', 'REST API'],
    thumbnail: '/projects/netquest.png',
    thumbnailAlt:
      'NETQUEST dashboard showing a subnetting exercise, a progress track, and the instructor analytics panel.',
    role: 'Lead frontend developer and API designer',
    context: 'Coursework project, 3-person team',
    problem:
      'Networking is taught with static diagrams, but the skill being assessed is procedural. You either can subnet a network under time pressure or you cannot. Students memorise slide decks, fail the practical, and never find out where their understanding broke. Instructors, meanwhile, see a final grade and nothing about which step lost the class.',
    solution:
      'NETQUEST replaces reading with doing. Each topic is a track of generated exercises that are checked step by step, so a wrong subnet mask is caught at the mask, not at the final answer. Progress, streaks and unlocked topics give students a reason to return; the instructor dashboard aggregates where attempts fail so a lecturer can see that half the class is losing the same step and re-teach exactly that.',
    features: [
      'Procedurally generated subnetting and addressing exercises, so the answer key is never memorisable',
      'Step-level validation with targeted hints instead of a single pass/fail at the end',
      'Topic tracks that unlock as prerequisites are cleared',
      'Student dashboard: progress, streaks, weakest topics',
      'Instructor dashboard: cohort completion, per-question failure rates, exportable CSV',
      'Role-based access with session-backed PHP authentication',
      'Fully responsive, a genuine requirement since most students opened it on a phone',
    ],
    challenges: [
      {
        title: 'Generated questions had to be provably solvable',
        body: 'Random values produced exercises with no valid answer or with several. I wrote the generator to build the answer first and derive the question from it, then added a test suite that generates thousands of exercises per run and asserts exactly one valid solution exists.',
      },
      {
        title: 'Gamification quietly punished the students who needed help',
        body: 'The first scoring model rewarded speed, so struggling students lost streaks and stopped opening the app. I moved rewards onto completion and improvement rather than raw speed, and streaks now survive a wrong answer. Engagement among the lowest-scoring group recovered in the next round of testing.',
      },
      {
        title: 'A React frontend against a PHP backend I did not control',
        body: 'The API returned inconsistent shapes across endpoints. Rather than scatter defensive checks through the components, I added a typed API layer that validates and normalises every response at the boundary, so the UI only ever handles one known shape.',
      },
    ],
    lessons: [
      'Feedback timing is the whole product. Catching a mistake at the step beats grading it at the end.',
      'Gamification is a design choice with winners and losers. Check who your scoring rule is punishing.',
      'A typed boundary between frontend and an unpredictable API pays for itself within a week.',
    ],
    architecture: [
      { layer: 'Client', detail: 'React + TypeScript SPA, TailwindCSS, typed API client at the boundary' },
      { layer: 'API', detail: 'PHP REST endpoints, session auth, role middleware for student vs instructor' },
      { layer: 'Data', detail: 'MySQL: users, attempts, per-step results, topic progress' },
      { layer: 'Exercise engine', detail: 'Deterministic generator that constructs the answer first, then the prompt' },
    ],
    links: { github: 'https://github.com/ClarkKirby17/netquest', demo: 'https://netquest-flame.vercel.app/', caseStudy: true },
    featured: true,
  },

  {
    slug: 'ar-history-explorer',
    name: 'AR History Explorer',
    tagline: 'Points a phone at a historical marker and puts the past back on the site.',
    summary:
      'A mobile AR application that reconstructs historical scenes in place. Scan a QR marker at a landmark and a 3D reconstruction, narration, and guided route appear anchored to the real location.',
    category: 'AR / Game',
    status: 'Shipped',
    year: '2025',
    stack: ['Unity', 'C#', 'AR Foundation', 'Firebase', 'Blender'],
    thumbnail: '/projects/ar-history-explorer.png',
    thumbnailAlt:
      'A phone held up at a historical marker with a 3D reconstruction of the original structure overlaid on the scene.',
    role: 'Unity developer: AR interaction, content pipeline, Firebase integration',
    context: 'Solo project',
    problem:
      'Historical markers give you a plaque and a paragraph. Standing where something happened is powerful, but a bronze sign asks you to imagine everything that made it matter. Museums solve this with reconstructions; the sites themselves usually cannot.',
    solution:
      'AR History Explorer moves the reconstruction to the location. A QR marker at each site identifies the place, the app pulls that site\'s model and narration from Firebase, and AR Foundation anchors the reconstruction to the ground plane so you can walk around it. Content is fetched rather than bundled, so new sites are added without shipping an app update.',
    features: [
      'QR-based site identification with graceful fallback to a manual site picker',
      'Plane-anchored 3D reconstructions you can circle on foot',
      'Narrated audio with synced captions, for accessibility rather than decoration',
      'AR waypoint navigation between nearby sites',
      'Remote content: models, audio, and text stream from Firebase Storage',
      'Quality tiers that drop model detail on lower-end devices instead of crashing',
      'Offline caching so a downloaded site works without signal',
    ],
    challenges: [
      {
        title: 'Models were built for a desktop GPU, not a mid-range phone',
        body: 'The first reconstruction dropped the device to single-digit frame rates. I rebuilt the content pipeline in Blender around explicit polygon budgets, baked lighting into textures instead of computing it live, and added LOD tiers selected from a device capability check at launch.',
      },
      {
        title: 'AR anchors drifted the moment anyone walked',
        body: 'Objects placed on a detected plane slid several metres as tracking updated. Re-anchoring content to a persistent AR anchor rather than a world-space transform, and re-validating the plane before placement, made positions hold well enough to walk a full circle around a model.',
      },
      {
        title: 'Outdoor lighting broke plane detection',
        body: 'Bright sun on flat pavement gave the tracker nothing to lock onto. I added an onboarding step that guides the user to sweep the camera across textured ground first, with a live tracking-quality indicator. It was a UX fix for what looked like a hardware problem.',
      },
    ],
    lessons: [
      'On mobile AR, the performance budget is a design constraint you set before modelling, not a problem you optimise afterwards.',
      'When tracking fails, users blame the app. Explaining what the camera needs turns a failure into an instruction.',
      'Separating content from the binary changed the project from an app that ships once to a platform that grows.',
    ],
    architecture: [
      { layer: 'Client', detail: 'Unity + AR Foundation (ARCore/ARKit), C# interaction and state machines' },
      { layer: 'Content', detail: 'Firebase Storage for models, audio and captions; Firestore for site metadata' },
      { layer: 'Assets', detail: 'Blender pipeline with polygon budgets, baked lighting, and three LOD tiers' },
      { layer: 'Caching', detail: 'Local persistence layer so downloaded sites survive loss of signal' },
    ],
    links: { github: 'https://github.com/clarknormor/ar-history-explorer', caseStudy: false },
    featured: false,
  },

  
];

/** Filter chips on /projects, derived so the list never drifts from the data. */
export const projectCategories = [
  'All',
  ...Array.from(new Set(projects.map((p) => p.category))),
] as const;

export const getProjectBySlug = (slug: string): Project | undefined =>
  projects.find((project) => project.slug === slug);

export const featuredProjects = projects.filter((project) => project.featured);
