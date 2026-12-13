export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  url: string;
  domainLabel: string;
  category: string;
  year: string;
  role: string;
  summary: string;
  highlights: string[];
  stack: string[];
  accent: string;
  accentSoft: string;
  previewType: 'evhub' | 'electrocart' | 'edukit';
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  highlightMetric: string;
}

export interface SkillItem {
  name: string;
  category: 'Frontend & UI' | 'Backend & Runtime' | 'Design & Workflow';
  level: string;
  note: string;
  featured?: boolean;
}

export const PROFILE = {
  name: 'Anurag Yadav',
  monogram: 'AY',
  role: 'Full-Stack Web Developer & UI/UX Designer',
  tagline: 'Designing interfaces that feel alive. Engineering backends that never blink.',
  subBio:
    'I bridge expressive visual craft with resilient full-stack engineering—turning ambitious ideas into fast, memorable web products from wireframe to production.',
  location: 'India • Remote Worldwide',
  availability: 'Available for Freelance & Product Roles',
  email: 'buildanurag@gmail.com',
  instagram: 'https://www.instagram.com/oye_anuragg',
  instagramHandle: '@oye_anuragg',
  linkedin: 'https://www.linkedin.com/in/buildanurag',
  linkedinHandle: 'in/buildanurag',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'evhub',
    number: '01',
    title: 'EVHub',
    subtitle: 'EV Charging Discovery & Smart Route Planner',
    url: 'https://evhu.me',
    domainLabel: 'evhu.me',
    category: 'Full-Stack + Mapping UI',
    year: '2026',
    role: 'Full-Stack Developer & UI/UX Designer',
    summary:
      'A high-fidelity electric vehicle charging discovery platform featuring live station exploration, community verification workflows, and interactive route planning tailored for real-world EV drivers.',
    highlights: [
      'Interactive map discovery with clear connector, availability, and station verification states',
      'Clean mobile-first UI architecture designed for quick on-the-road decisions',
      'Full-stack backend integration for community updates and persistent route data',
    ],
    stack: ['HTML5', 'CSS3', 'Tailwind CSS', 'Node.js', 'React', 'Interactive Maps'],
    accent: '#2dd4bf',
    accentSoft: 'rgba(45, 212, 191, 0.14)',
    previewType: 'evhub',
  },
  {
    id: 'electrocart',
    number: '02',
    title: 'ElectroCart',
    subtitle: 'Next-Gen Electronics Storefront & Commerce Engine',
    url: 'https://electrocart-five.vercel.app/',
    domainLabel: 'electrocart-five.vercel.app',
    category: 'E-Commerce Full-Stack',
    year: '2026',
    role: 'End-to-End Architecture & UI/UX',
    summary:
      'A feature-complete online electronics store offering curated smartphones, laptops, 4K TVs, and audio gear—complete with dynamic catalog filtering, wishlist, cart, checkout, order tracking, and an integrated shopping assistant.',
    highlights: [
      'Multi-page commerce flow covering catalog discovery, product specs, cart, and checkout',
      'Built-in conversational shopping assistant for instant product recommendations',
      'Node.js API routes & structured data layer deployed seamlessly on Vercel',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'REST APIs', 'Vercel'],
    accent: '#60a5fa',
    accentSoft: 'rgba(96, 165, 250, 0.14)',
    previewType: 'electrocart',
  },
  {
    id: 'edukit',
    number: '03',
    title: 'EduKit AI Studio',
    subtitle: 'AI-Powered Learning & Creation Workspace',
    url: 'https://edukit.ai.studio',
    domainLabel: 'edukit.ai.studio',
    category: 'AI Product & Interface',
    year: '2026',
    role: 'Product Design & Frontend Engineering',
    summary:
      'An intelligent educational studio built to streamline study workflows, interactive learning kits, and AI-assisted content generation inside a distraction-free, modern workspace.',
    highlights: [
      'Focused editorial workspace balancing dense AI tools with calm visual hierarchy',
      'Responsive component system engineered with modular CSS and utility styling',
      'Interactive studio controls built for fast student and educator workflows',
    ],
    stack: ['UI/UX Design', 'HTML5', 'Tailwind CSS', 'Node.js', 'AI Workflows'],
    accent: '#c8ff2e',
    accentSoft: 'rgba(200, 255, 46, 0.14)',
    previewType: 'edukit',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'fullstack',
    number: '01',
    title: 'Full-Stack Web Development',
    tagline: 'From clean semantic markup to production Node.js APIs.',
    description:
      'I build complete, reliable web applications that feel effortless on the surface and stay rock-solid underneath—combining responsive frontends with fast server logic, clean databases, and modern cloud deployment.',
    deliverables: [
      'Custom Web Apps & Landing Experiences',
      'Node.js & Express REST APIs',
      'Responsive HTML5, CSS3 & Tailwind Builds',
      'Database Integration, Auth & Deployment',
    ],
    highlightMetric: 'End-to-End Delivery',
  },
  {
    id: 'uiux',
    number: '02',
    title: 'UI & UX Designing',
    tagline: 'Interfaces engineered for clarity, delight, and conversion.',
    description:
      'Great software starts with how it feels in the first 3 seconds. I craft intuitive user journeys, scalable design systems, and distinctive visual identities that make your product stand out in a crowded web.',
    deliverables: [
      'High-Craft Web & App Interface Design',
      'Design Systems & Reusable UI Kits',
      'User Flows, Wireframes & Prototypes',
      'Micro-Interactions & Motion Direction',
    ],
    highlightMetric: 'Pixel + Purpose',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover',
    desc: 'Clarify user goals, product edge, and technical scope before writing a single line.',
  },
  {
    step: '02',
    title: 'Design',
    desc: 'Shape bold visual hierarchy, responsive layouts, and tactile interaction patterns.',
  },
  {
    step: '03',
    title: 'Engineer',
    desc: 'Build clean frontend components paired with dependable Node.js & API architecture.',
  },
  {
    step: '04',
    title: 'Ship',
    desc: 'Polish performance, responsiveness, and deploy live for real users to experience.',
  },
];

export const SKILLS: SkillItem[] = [
  {
    name: 'HTML5',
    category: 'Frontend & UI',
    level: 'Core',
    note: 'Semantic architecture, accessibility & SEO-first markup',
    featured: true,
  },
  {
    name: 'CSS3',
    category: 'Frontend & UI',
    level: 'Core',
    note: 'Custom layouts, fluid grids, keyframe motion & glass surfaces',
    featured: true,
  },
  {
    name: 'Tailwind CSS',
    category: 'Frontend & UI',
    level: 'Core',
    note: 'Rapid design systems, custom tokens & responsive precision',
    featured: true,
  },
  {
    name: 'Node.js',
    category: 'Backend & Runtime',
    level: 'Core',
    note: 'Scalable backends, REST APIs, server workflows & tooling',
    featured: true,
  },
  {
    name: 'JavaScript (ES6+)',
    category: 'Frontend & UI',
    level: 'Daily Driver',
    note: 'Interactive DOM logic, async flows & modular client state',
  },
  {
    name: 'React & TypeScript',
    category: 'Frontend & UI',
    level: 'Production',
    note: 'Component-driven interfaces with strict type safety',
  },
  {
    name: 'Express.js & APIs',
    category: 'Backend & Runtime',
    level: 'Production',
    note: 'Routing, middleware, auth flows & third-party integrations',
  },
  {
    name: 'UI/UX Architecture',
    category: 'Design & Workflow',
    level: 'Core',
    note: 'Wireframing, typography systems, user flows & prototyping',
  },
  {
    name: 'Responsive & Motion UI',
    category: 'Design & Workflow',
    level: 'Craft',
    note: 'Mobile-first polish & purposeful micro-interactions',
  },
  {
    name: 'Git & Vercel Deploy',
    category: 'Backend & Runtime',
    level: 'Workflow',
    note: 'Version control, CI/CD previews & edge/cloud hosting',
  },
];
