import eckhartTolle from '../assets/posters/eckhart-tolle.webp';
import fc3Poster from '../assets/posters/fc3.webp';
import krolBlazen from '../assets/posters/krol-i-blazen.webp';
import paragraphText from '../assets/posters/paragraph-text.webp';
import incidentAppImg from '../assets/projects/incident-app.webp';
import localMeetImg from '../assets/projects/local-meet.webp';
import inkSoulImg from '../assets/projects/inksoul.webp';
import dailyPlImg from '../assets/projects/dailypl.webp';
import uxChecklistImg from '../assets/projects/ux-ui-checklist.webp';
import blenderMcpImg from '../assets/projects/blender-mcp.webp';
import type { ImageMetadata } from 'astro';

// Placeholders to replace before live launch:
// - Email (`hello@demiurge.studio`), Behance & LinkedIn URLs.

export type CaseFrame = {
  heading: string;
  text: string;
};

export type Project = {
  slug: string;
  title: string;
  client: string;
  year: number;
  category: string;
  role: string[];
  stack: string[];
  summary: string;
  repoUrl?: string;
  coverImage: ImageMetadata;
  coverAlt: string;
  coverLabel: string;
  body: CaseFrame[];
  highlights: string[];
};

export type PosterWork = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  year: number;
  medium: string;
  image: ImageMetadata;
  alt: string;
};

export const site = {
  name: 'Demiurge',
  role: 'Graphic & Digital Designer',
  url: 'https://corvusdemon.github.io',
  description:
    'Portfolio of Demiurge: graphic design, poster composition, UI/UX systems, and practical web applications.',
  email: 'hello@demiurge.studio',
  socials: [
    { label: 'GitHub', href: 'https://github.com/CorvusDemon', placeholder: false },
    { label: 'Behance', href: 'https://www.behance.net/demiurge-placeholder', placeholder: true },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/demiurge-placeholder', placeholder: true },
  ],
};

export const projects: Project[] = [
  {
    slug: 'ux-ui-checklist',
    title: 'UX/UI Checklist',
    client: 'Personal Reference Tooling',
    year: 2026,
    category: 'Design Knowledge Base & Audit Tool',
    role: ['UX Research', 'Knowledge Architecture', 'Automation'],
    stack: ['TypeScript', 'SQLite', 'Playwright', 'WCAG 2.2'],
    summary:
      'A searchable local knowledge base and design checklist structuring 43 usability and accessibility standards into clear, verifiable rules.',
    repoUrl: 'https://github.com/CorvusDemon/Ux-UI-local-base',
    coverImage: uxChecklistImg,
    coverAlt: 'UX/UI Checklist interface banner displaying 43 codified accessibility rules and active verification matrix',
    coverLabel: 'ux-ui-checklist // Knowledge Base & Rulebook',
    highlights: [
      'Structured 43 practical rules covering WCAG 2.2 accessibility, layout hierarchy, and interaction standards',
      'Built fast full-text search so design decisions and contrast limits can be checked in seconds',
      'Paired guidelines with automated Playwright checks to spot spacing, focus, and overflow issues early',
    ],
    body: [
      {
        heading: 'Overview',
        text: 'Design and accessibility guidelines are usually scattered across long specifications that are hard to use while actually designing or building screens. This project brings the key rules together into one structured local reference.',
      },
      {
        heading: 'Approach',
        text: 'Each guideline is written as a clear record with plain rules, measurable pass/fail thresholds, and common visual fixes, backed by a fast searchable database and optional browser inspection checks.',
      },
      {
        heading: 'Result',
        text: 'Created a self-contained UX/UI knowledge base and reusable audit checklist that makes reviewing contrast, keyboard navigation, and mobile layouts systematic and repeatable.',
      },
    ],
  },
  {
    slug: 'dailypl',
    title: 'DailyPL',
    client: 'Product Concept & Build',
    year: 2026,
    category: 'Mobile Utility & Telegram App',
    role: ['Product Design', 'Interface Design', 'Bot Flow'],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Python'],
    summary:
      'Bilingual everyday companion for living in Poland, bringing parcel tracking, bill reminders, grocery lists, and quick answers into a single interface.',
    repoUrl: 'https://github.com/CorvusDemon/DailyPl',
    coverImage: dailyPlImg,
    coverAlt: 'DailyPL branding banner showcasing the bilingual Poland everyday assistant with Parcels, Bills, Shopping, and Ask PL modules',
    coverLabel: 'dailypl // Mobile Mini App & Assistant',
    highlights: [
      'Designed four focused workflows for parcels, bills, shopping, and local practical questions',
      'Combined quick-tap visual cards inside a Telegram Mini App with natural language chat input',
      'Added confirmation steps before saving ambiguous dates or reminders to prevent accidental edits',
    ],
    body: [
      {
        heading: 'Overview',
        text: 'Managing everyday errands in a foreign country often means bouncing between delivery trackers, notes, and banking reminders. DailyPL gathers those routine tasks into one calm, bilingual workspace.',
      },
      {
        heading: 'Approach',
        text: 'Instead of forcing every task through chat messages, the experience pairs a crisp touch interface inside Telegram with plain-language shortcuts so both Russian/English speakers and quick mobile gestures stay effortless.',
      },
      {
        heading: 'Result',
        text: 'A unified daily utility combining visual list management, parcel status cards, and safe conversational input without clutter.',
      },
    ],
  },
  {
    slug: 'incident-app',
    title: 'Incident Management Center',
    client: 'Cybersecurity Dashboard Project',
    year: 2026,
    category: 'Security Operations UI',
    role: ['UI Redesign', 'Visual Hierarchy', 'Frontend Build'],
    stack: ['Flask', 'HTML / CSS', 'JavaScript', 'SQLite'],
    summary:
      'Cybersecurity incident intake and triage interface redesigned for fast scanning, clear severity coding, and comfortable dark and light modes.',
    repoUrl: 'https://github.com/CorvusDemon/incident_app',
    coverImage: incidentAppImg,
    coverAlt: 'Incident Management Center dark mode security triage dashboard showing severity counters, priority breakdown, and intake queue',
    coverLabel: 'incident-app // Cybersecurity Triage Console',
    highlights: [
      'Redesigned the dashboard around an instant Urgency x Impact severity matrix and scannable status pills',
      'Built matching dark and light SOC themes with accessible contrast across charts and filter controls',
      'Translated the full workflow into English and added a one-click local launcher for testing',
    ],
    body: [
      {
        heading: 'Overview',
        text: 'Developed as a cybersecurity course project, this web app helps security operators log incoming incidents, assign severity, filter active queues, and inspect status timelines.',
      },
      {
        heading: 'Approach',
        text: 'Rebuilt the layout so priority breakdowns, intake forms, and active tickets read clearly at a glance. Introduced a dark operations theme tailored for long screen sessions alongside clean mobile responsiveness.',
      },
      {
        heading: 'Result',
        text: 'Transformed a utilitarian prototype into a coherent security operations console with clear hierarchy, consistent English copy, and verified responsive layouts.',
      },
    ],
  },
  {
    slug: 'local-meet',
    title: 'LocalMeet',
    client: 'Community Events Platform',
    year: 2026,
    category: 'Accessible Web Design',
    role: ['UX Audit', 'Accessible UI', 'Responsive Layout'],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'WCAG AA+'],
    summary:
      'Six-page local events and community directory refined with high-contrast themes, keyboard controls, and lightweight responsive photography.',
    repoUrl: 'https://github.com/CorvusDemon/Local-Meet',
    coverImage: localMeetImg,
    coverAlt: 'LocalMeet community events homepage with hero banner, navigation bar, high-contrast switch, and discovery typography',
    coverLabel: 'local-meet // Community Events Directory',
    highlights: [
      'Resolved 14 usability and contrast issues across event listings, group directories, forms, and profile pages',
      'Added clean keyboard focus indicators, carousel playback controls, and live filter feedback chips',
      'Translated all pages to English and compressed large photography by over 90% for fast loading',
    ],
    body: [
      {
        heading: 'Overview',
        text: 'LocalMeet lets people browse neighborhood events, join interest groups, and publish new meetups. The original prototype had low color contrast, heavy unoptimized photos, and awkward mobile controls.',
      },
      {
        heading: 'Approach',
        text: 'Recalibrated the blue and green accent palette for readable contrast, moved the high-contrast toggle cleanly into the top bar, and made forms and image lightboxes work smoothly with both mouse and keyboard.',
      },
      {
        heading: 'Result',
        text: 'A fast, English-localized six-page platform that feels cohesive across desktop and narrow mobile screens with zero accessibility blockers.',
      },
    ],
  },
  {
    slug: 'inksoul',
    title: 'INK SOUL Studio',
    client: 'Tattoo Studio Showcase',
    year: 2026,
    category: 'Editorial Brand Website',
    role: ['UI Refinement', 'Accessibility', 'Asset Optimization'],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'PL / EN Switch'],
    summary:
      'Atmospheric dark-mode tattoo studio landing page polished with keyboard gallery navigation, semantic controls, and optimized artwork.',
    repoUrl: 'https://github.com/CorvusDemon/InkSoul',
    coverImage: inkSoulImg,
    coverAlt: 'INK SOUL dark crimson tattoo studio homepage featuring bold typography, navigation bar, and booking calls to action',
    coverLabel: 'inksoul // Bilingual Studio Experience',
    highlights: [
      'Preserved the dark crimson visual identity while upgrading navigation, FAQ accordions, and forms',
      'Built full keyboard focus management inside the portfolio gallery lightbox',
      'Compressed oversized gallery images and cleaned up embeds for smoother mobile loading',
    ],
    body: [
      {
        heading: 'Overview',
        text: 'INK SOUL needed an editorial website capable of showcasing minimalist and traditional tattoo styles in both Polish and English without losing its moody studio atmosphere.',
      },
      {
        heading: 'Approach',
        text: 'Kept the signature dark composition and bold type intact while smoothing mobile navigation spacing, improving keyboard interaction inside the gallery preview, and optimizing heavy artwork assets.',
      },
      {
        heading: 'Result',
        text: 'A responsive bilingual studio showcase that loads quickly on mobile devices and remains comfortable to browse with any input method.',
      },
    ],
  },
  {
    slug: 'blender-mcp',
    title: 'Blender Diorama Workflow',
    client: '3D & AI Automation Study',
    year: 2026,
    category: '3D Scene Prototyping',
    role: ['3D Scripting', 'Lighting Lookdev', 'Tool Integration'],
    stack: ['Python', 'Blender API', 'EEVEE', 'Socket Bridge'],
    summary:
      'Python scene-building workflow connecting AI prompts directly to Blender for rapid isometric diorama layout, materials, and EEVEE lighting.',
    coverImage: blenderMcpImg,
    coverAlt: 'Blender EEVEE isometric diorama viewport preview with procedural wireframe primitives, desk study lighting, and scene recipes',
    coverLabel: 'blender-mcp // Procedural 3D & Lighting',
    highlights: [
      'Connected local Python scripting over a lightweight socket bridge directly to open Blender viewports',
      'Collected reusable procedural recipes for beveled geometry, stylized shaders, atmosphere, and water',
      'Shortened iteration time between rough isometric room blockouts and lit EEVEE preview renders',
    ],
    body: [
      {
        heading: 'Overview',
        text: 'Setting up stylized 3D dioramas from scratch requires repeating tedious modifier stacks, material graphs, and camera lighting rigs before reaching the creative stage.',
      },
      {
        heading: 'Approach',
        text: 'Structured common Blender modeling and shading steps into modular Python scripts paired with clear visual reference guides, allowing rapid scene generation and tweaking inside the viewport.',
      },
      {
        heading: 'Result',
        text: 'A practical 3D prototyping toolkit that bridges coding workflows and lookdev for faster concept scenes.',
      },
    ],
  },
];

export const posters: PosterWork[] = [
  {
    slug: 'the-king-and-the-jester',
    title: 'The King and the Jester',
    subtitle: 'Concert Poster',
    description:
      'Concert poster composition pairing ornate gothic manuscript borders with central jester and skeleton illustrations and warm vintage lettering.',
    year: 2026,
    medium: 'Graphic Print (990 x 1400 px)',
    image: krolBlazen,
    alt: 'Concert poster featuring gothic ornamental framing, skulls, a jester centerpiece, and warm ochre display lettering',
  },
  {
    slug: 'fear-leaves-in-action',
    title: 'Fear Leaves in Action',
    subtitle: 'Conceptual Quote Poster',
    description:
      'Conceptual poster inspired by an Eckhart Tolle quote, contrasting tall condensed display typography against a dark surreal corridor and stark red gaze.',
    year: 2026,
    medium: 'Graphic Print (990 x 1400 px)',
    image: eckhartTolle,
    alt: 'Dark conceptual poster pairing condensed display quote typography with a glowing sphere inside a shadowed corridor',
  },
  {
    slug: 'fight-class-3',
    title: 'Fight Class 3: I’m Free',
    subtitle: 'Editorial Manga Poster',
    description:
      'High-contrast manga poster arranged around asymmetric panel rhythm, stark ink silhouettes, and crisp condensed headline weight.',
    year: 2026,
    medium: 'Editorial Poster (990 x 1400 px)',
    image: fc3Poster,
    alt: 'Black-and-white manga panel collage poster titled I’m Free with bold condensed display lettering',
  },
  {
    slug: 'wroclaw-1970',
    title: 'Wrocław 1970',
    subtitle: 'Architectural Print',
    description:
      'Minimalist graphic tribute to Wrocław’s 1970s modernist concrete architecture, balancing rhythmic elevation geometry with a clean cyan-grey swatch grid.',
    year: 2026,
    medium: 'Architectural Poster (990 x 1400 px)',
    image: paragraphText,
    alt: 'Cyan and grey minimalist poster depicting brutalist Wrocław 1970 facade rhythms and its hex color grid',
  },
];
