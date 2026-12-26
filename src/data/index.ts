export type IconNameType = 'pull-request' | 'video' | 'github';

export interface IProject {
  name: string;
  description: string;
  href?: string;
  linkLabel?: string;
  demoHref?: string;
  demoLabel?: string;
  meta?: string;
  tags: string[];
  icon?: IconNameType;
  private?: boolean;
  featured?: boolean;
}

export const projects: IProject[] = [
  {
    name: 'Bayaan',
    description:
      'Open-source CLI and coding-agent skill suite providing deterministic FFmpeg analysis, cut/beat timeline editing, frame-level audits, and Remotion rendering with structured JSON output. Used to produce the launch and explainer videos below.',
    href: 'https://github.com/saqib40/bayaan',
    linkLabel: 'View source',
    demoHref: 'https://saqib40.github.io/nayaab-ads/#bayaan-launch-ad',
    demoLabel: 'Watch 35s demo',
    meta: 'npm 0.5.1 · CI',
    tags: ['TypeScript', 'Node.js', 'FFmpeg', 'Remotion', 'Zod'],
    icon: 'github',
    featured: true,
  },
  {
    name: 'Joona',
    description:
      'Free, open-source voice dictation for Windows and macOS with global hotkeys, Command Mode, an isolated Rust inference sidecar (Metal/Vulkan Whisper, Parakeet, Moonshine), and opt-in Sarvam translation.',
    href: 'https://github.com/saqib40/joona',
    linkLabel: 'View source & releases',
    demoHref: 'https://saqib40.github.io/nayaab-ads/#joona-product-launch',
    demoLabel: 'Watch 60s demo',
    meta: 'v0.2.7 · Win/macOS',
    tags: ['Rust', 'Tauri 2', 'TypeScript', 'Whisper', 'Sarvam AI'],
    icon: 'github',
    featured: true,
  },
  {
    name: 'Bagwan Kai Bandey',
    description:
      'Autonomous codebase migration engine using FalkorDB, Tree-sitter ASTs, and Tarjan’s SCC condensation to turn circular dependencies into callee-first batches exposed over CLI and MCP.',
    href: 'https://github.com/saqib40/bagwan-kai-bandey',
    linkLabel: 'View source',
    meta: 'npm 0.3.7 · 182 tests',
    tags: ['TypeScript', 'Python', 'FalkorDB', 'Tree-sitter', 'MCP'],
    icon: 'github',
    featured: true,
  },
  {
    name: 'Aluva',
    description:
      'Co-built (lead contributor, 46/60 commits) offline-first CNS readiness app combining a 60s/3m PVT worklet, a circadian fatigue model, and a native 478-point MediaPipe eye tracker with zero internet permission.',
    href: 'https://github.com/mahreenaisha/aluva',
    linkLabel: 'View source & APK',
    demoHref: 'https://saqib40.github.io/nayaab-ads/#aluva-explainer',
    demoLabel: 'Watch 2m explainer',
    meta: 'APK v0.2.1 · 100 tests',
    tags: ['Expo', 'TypeScript', 'Kotlin', 'Swift', 'MediaPipe'],
    icon: 'github',
    featured: true,
  },
  {
    name: 'Tiya',
    description:
      'Local, offline-first LaTeX editor with a bundled Tectonic engine, live PDF preview, SyncTeX, and cross-platform installers.',
    href: 'https://github.com/saqib40/tiya',
    linkLabel: 'View source',
    meta: '7★',
    tags: ['Tauri', 'Rust', 'React', 'LaTeX'],
    icon: 'github',
  },
  {
    name: 'Pari',
    description:
      'Ambient voice-first ledger enabling kirana merchants to record and reconcile informal credit (udhar) across 11 Indian languages.',
    href: 'https://github.com/saqib40/pyari-pari',
    linkLabel: 'View source',
    tags: ['React Native', 'Skia', 'Sarvam AI', 'PostgreSQL'],
    icon: 'github',
  },
  {
    name: 'Doraemon',
    description:
      'CI blast-radius test selector using ts-morph and Neo4j to run only affected tests, with fail-safe full-suite fallback.',
    href: 'https://doraemon.nayaab.app/',
    linkLabel: 'See it live',
    demoHref: 'https://saqib40.github.io/nayaab-ads/#doraemon-ad',
    demoLabel: 'Watch demo',
    tags: ['TypeScript', 'Neo4j', 'GitHub Actions', 'ASTs'],
    private: true,
  },
  {
    name: 'Nayaab',
    description:
      'Real-time social events app for discovering, hosting, and talking about local meetups in Bengaluru.',
    href: 'https://nayaab.app/',
    linkLabel: 'Visit nayaab.app',
    demoHref: 'https://saqib40.github.io/nayaab-ads/#nayaab-brand-launch',
    demoLabel: 'Watch demo',
    tags: ['React Native', 'PostGIS', 'Socket.IO', 'AWS'],
    private: true,
  },
];

export interface WorkExperienceItem {
  company: string;
  location: string;
  roles: {
    position: string;
    startDate: string;
    endDate: string;
  }[];
  bullets: string[];
  tags: string[];
}

export const experiences: WorkExperienceItem[] = [
  {
    company: 'Waters Corporation',
    location: 'Bengaluru, India',
    roles: [
      {
        position: 'Software Development Associate Engineer (Cloud)',
        startDate: 'Aug 2026',
        endDate: 'Present',
      },
      {
        position: 'Software Engineering Intern',
        startDate: 'Jul 2025',
        endDate: 'Jul 2026',
      },
    ],
    bullets: [
      'Built and maintained cloud-native tier-2 microservices enforcing Hexagonal Architecture to decouple core domain logic from infrastructure adapters.',
      'Designed multi-tenant security and event-driven messaging workflows using AWS SQS and EventBridge to keep tenant data strictly isolated.',
      'Managed AWS EKS infrastructure as code with Terraform and Terragrunt, and maintained CI/CD quality gates across GitHub Actions, Spinnaker, xUnit, and Gherkin.',
    ],
    tags: ['AWS EKS', 'SQS', 'EventBridge', 'Terraform', 'Terragrunt', 'GitHub Actions', 'Spinnaker'],
  },
];
