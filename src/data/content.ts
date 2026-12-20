export interface StatItem {
  id: string;
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  detail: string;
}

export interface ProjectLink {
  label: string;
  url: string;
  kind: 'pubdev' | 'live' | 'store' | 'demo' | 'docs' | 'download';
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  summary: string;
  role: string;
  category: 'Package' | 'Mobile App' | 'Placeholder';
  featured?: boolean;
  isPlaceholder?: boolean;
  techTags: string[];
  highlights: string[];
  architectureNote?: string;
  links: ProjectLink[];
  image?: string;
  accentColor?: 'teal' | 'warm';
  crashDemo?: {
    rawError: string;
    sanitizedNote: string;
    plainExplanation: string;
    suggestedFix: string;
  };
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  illustration: 'mobile-ship' | 'figma-code';
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface SkillGroup {
  id: string;
  category: string;
  description: string;
  items: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  rotation: number;
}

export const siteContent = {
  flags: {
    showTestimonials: false,
  },
  seo: {
    title: 'Chanpreet Singh | Flutter & Android Developer',
    description:
      'Flutter & Android Developer building cross-platform apps that ship cleanly. 4 client apps live, zero major post-launch defects. Creator of flutter_crash_explainer.',
  },
  nav: {
    brand: 'Chanpreet.',
    links: [
      { label: 'About', href: '/#about' },
      { label: 'Projects', href: '/projects' },
      { label: 'Experience', href: '/#experience' },
      { label: 'Skills', href: '/#skills' },
      { label: 'Contact', href: '/#contact' },
    ],
  },
  preloader: {
    label: 'booting the debugger...',
    skipLabel: 'Skip intro',
  },
  hero: {
    eyebrow: 'Available for impactful mobile engineering roles',
    name: 'Chanpreet Singh',
    subtitle: 'Flutter & Android Developer',
    oneLiner:
      'I build cross-platform apps that ship cleanly: 4 client apps live, zero major post-launch defects.',
    primaryCta: {
      label: 'Say hi',
      href: 'mailto:singhchanpreet883@gmail.com?subject=Hello%20Chanpreet%20%E2%80%94%20Portfolio%20Inquiry',
    },
    secondaryCta: {
      label: 'View work',
      href: '#projects',
    },
    orbitChips: ['Flutter', 'Dart', 'Kotlin', 'Firebase', 'BLoC', 'REST', 'Figma'],
    mobileNote: 'Best experienced on desktop for extra fun',
  },
  bot: {
    name: 'Debug Bot',
    statuses: {
      hero: 'Bot: idle',
      projects: 'Bot: reading code',
      experience: 'Bot: fixing bugs',
      contact: 'Bot: waiting for your email',
    },
    jokes: [
      'Null check passed. Coffee check pending.',
      'Sanitizing JWTs before the LLM ever sees them.',
      'Works on my emulator. Ship it!',
      'Float drift? Not in this paisa-integer economy.',
      'Zero jank, 60fps or bust.',
      'I explain crashes so your PM stops asking "why red screen?"',
    ],
  },
  about: {
    heading: 'Engineering mobile products that hold up in production.',
    paragraph:
      'I am a Flutter & Android developer focused on clean architecture, predictable state management, and fast release cycles. Over the past 2 years, I have taken 4 client applications from Figma handoff through REST APIs, Firebase integration, and Google Play release with zero major post-launch defects—while building developer tools like flutter_crash_explainer to turn cryptic stack traces into actionable fixes.',
    stats: [
      {
        id: 'exp',
        value: 2,
        suffix: ' yrs',
        label: 'Experience',
        detail: 'Production Flutter, Dart & Android delivery',
      },
      {
        id: 'apps',
        value: 4,
        suffix: '',
        label: 'Client apps shipped',
        detail: 'Owned end-to-end with zero major post-launch defects',
      },
      {
        id: 'speed',
        value: 40,
        suffix: '%',
        label: 'Faster vs native',
        detail: 'Single Flutter/Dart codebase shipping Android & iOS',
      },
      {
        id: 'ui-code',
        value: 30,
        suffix: '%',
        label: 'Less repeated UI code',
        detail: 'Achieved through reusable widget & theme patterns',
      },
      {
        id: 'bugs',
        value: 10,
        suffix: '+',
        label: 'Critical bugs fixed',
        detail: 'Squashed via unit/widget tests & disciplined code review',
      },
    ] as StatItem[],
  },
  projectsSection: {
    eyebrow: 'Selected Projects',
    heading: 'Shipped packages & production-grade apps.',
    subheading:
      'From an open-source debugging package on pub.dev to real-time fleet telemetry, high-frequency trading UI, and tested REST architecture.',
    viewAllLabel: 'Explore all projects',
  },
  projects: [
    {
      id: 'flutter-crash-explainer',
      number: '01',
      title: 'flutter_crash_explainer',
      tagline: 'Open-source pub.dev package turning debug crashes into plain-English fixes.',
      summary:
        'Uses LLM APIs in debug mode to explain Flutter runtime crashes and API failures in plain language—automatically stripping API keys, JWTs, and auth headers before anything leaves your machine.',
      role: 'Author & Maintainer · Open Source (MIT)',
      category: 'Package',
      featured: true,
      isPlaceholder: false,
      techTags: ['Flutter', 'Dart', 'LLM APIs', 'Security Sanitisation', 'Debug-Only', 'MIT'],
      highlights: [
        'Debug-only execution guard ensures zero bundle bloat or runtime overhead in release builds.',
        'Automatic redaction of Bearer tokens, JWTs, API keys, and sensitive auth headers.',
        'Supports Android, iOS, Web, and Desktop targets out of the box.',
        'Published on pub.dev under the MIT license.',
      ],
      architectureNote:
        'Hooks into FlutterError.onError and Zone/Dio error streams exclusively under kDebugMode, runs regex/token scrubbing, and formats concise root-cause + fix steps.',
      links: [
        {
          label: 'View on pub.dev',
          url: 'https://pub.dev/packages/flutter_crash_explainer',
          kind: 'pubdev',
        },
      ],
      accentColor: 'teal',
      crashDemo: {
        rawError: `══╡ EXCEPTION CAUGHT BY WIDGETS LIBRARY ╞══
RangeError (index): Invalid value: Not in inclusive range 0..2: 4
Header: Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
#0 List.[] (dart:core-patch/growable_array.dart:264)
#1 OrderBookList.build (order_book.dart:84:27)`,
        sanitizedNote: 'Sanitised: Bearer JWT & API tokens redacted before LLM call',
        plainExplanation:
          'OrderBookList tried to read index 4 from a list with only 3 items—usually happens when live stream updates shrink the list before ListView.builder rebuilds.',
        suggestedFix:
          'Guard itemCount with orders.length and add a bounds check or ValueKey per row in order_book.dart:84.',
      },
    },
    {
      id: 'field-ops-tracker',
      number: '02',
      title: 'Field-Ops Tracker',
      tagline: 'Real-time driver & fleet telemetry dashboard with adaptive battery GPS.',
      summary:
        'Replaces manual phone-call dispatch with one Flutter + BLoC app featuring a Driver mode that streams live GPS to Firebase RTDB and a Dispatcher mode rendering status-colored markers on Google Maps.',
      role: 'Sole Mobile Developer · Flutter & Firebase',
      category: 'Mobile App',
      featured: false,
      isPlaceholder: false,
      techTags: ['Flutter', 'BLoC', 'Firebase RTDB', 'Google Maps', 'Geolocator', 'Sensors+'],
      highlights: [
        'AdaptiveLocationController balances battery and precision: ~5s high-accuracy updates while moving, ~30s low-power polling when idle.',
        'Detects motion transitions via GPS speed thresholds + accelerometer magnitude with streak confirmation to prevent mode thrashing.',
        'Isolated DriverRepository streams directly to Firebase RTDB (.update() / .onValue) with no intermediate backend needed.',
        'Guided foreground & background location permission flows with clear user rationale dialogs.',
      ],
      architectureNote:
        'Repository -> BLoC (role, driver, dispatcher) -> UI separation; clean flutter analyze pass across Android targets.',
      links: [
        {
          label: 'Download App',
          url: 'https://drive.google.com/uc?export=download&confirm=t&id=1M88vpZkKFtyySeQxn048arBUIdXh64zN',
          kind: 'download',
        },
      ],
      accentColor: 'teal',
    },
    {
      id: 'trade-application',
      number: '03',
      title: '021 Trade App',
      tagline: 'High-frequency simulated stock trading app with zero float-drift math.',
      summary:
        'Cross-platform trading app built on Feature-First Clean Architecture and flutter_bloc—handling 50+ simulated market price ticks per second without UI jank.',
      role: 'Flutter Engineer · Clean Architecture & BLoC',
      category: 'Mobile App',
      featured: false,
      isPlaceholder: false,
      techTags: ['Flutter', 'Clean Architecture', 'flutter_bloc', 'get_it', 'Equatable', 'SharedPrefs'],
      highlights: [
        'Stores all balances and stock prices as integer paisa to eliminate IEEE-754 floating-point drift.',
        'Sustains 50+ ticks/sec across 10 instruments using localized BlocBuilders and green/red AnimatedBuilder price flashes.',
        'Drag-and-drop multi-watchlist management persisted locally via SharedPreferences.',
        'Real-time Buy/Sell order ticket validation against ₹10,00,000 wallet balance and live P&L portfolio sorting.',
      ],
      architectureNote:
        'Domain / Data / Presentation layers wired with get_it lazy singletons and Equatable state diffing.',
      links: [
        {
          label: 'Download App',
          url: 'https://drive.google.com/uc?export=download&confirm=t&id=14-Du3bJJoZ5Q7eJxVJTQq-Ool2UOBsWn',
          kind: 'download',
        },
      ],
      accentColor: 'warm',
    },
    {
      id: 'saas-finance-tracker',
      number: '04',
      title: 'SaaS Finance Tracker',
      tagline: 'Tested multi-user expense SaaS with GoTrue auth, raw Dio REST & CI pyramid.',
      summary:
        'Built to showcase disciplined HTTP integration and automated testing: Supabase GoTrue handles identity while an explicit Dio client drives RLS-protected Postgres endpoints.',
      role: 'Flutter Engineer · REST, RLS & Automated Testing',
      category: 'Mobile App',
      featured: false,
      isPlaceholder: false,
      techTags: ['Flutter', 'Supabase Auth', 'Dio REST', 'PostgreSQL RLS', 'bloc_test', 'Mocktail'],
      highlights: [
        'Explicit ExpensesApiClient over raw Dio HTTP verbs (GET, POST, PATCH, DELETE) with typed Unauthorized, Network, Validation & Parse failures.',
        'PostgreSQL Row-Level Security (RLS) policies enforcing auth.uid() = user_id isolation per user.',
        'Full testing pyramid: unit tests (http_mock_adapter), bloc_test state transitions, widget validation tests, and live integration_test.',
        'Automated CI pipeline enforcing flutter analyze + coverage checks on every push.',
      ],
      architectureNote:
        'Auth handled by Supabase GoTrue for secure token refresh; expense CRUD intentionally raw REST to prove HTTP mastery.',
      links: [
        {
          label: 'Download App',
          url: 'https://drive.google.com/uc?export=download&confirm=t&id=1Kst-rTYLh7VtHgwc0pnNvBX315J78v04',
          kind: 'download',
        },
      ],
      accentColor: 'teal',
    },
  ] as ProjectItem[],
  experience: [
    {
      id: 'strong-moments',
      company: 'Strong Moments Pvt. Ltd.',
      role: 'Mobile Application Developer (Flutter / Android)',
      period: 'Sep 2024 – Present',
      location: 'Faridabad, India',
      illustration: 'mobile-ship',
      summary:
        'Owning cross-platform Android and iOS product delivery from design handoff to Google Play release.',
      highlights: [
        'Ships cross-platform Android + iOS apps from a single Flutter/Dart codebase.',
        'Owned 4 client projects end to end (Figma handoff -> REST APIs + Firebase -> Google Play) with zero major post-launch defects.',
        'Reached independent feature ownership within 60 days of joining.',
        'Cut repetitive UI code by 30% through reusable widget and component patterns.',
        'Resolved 10+ critical bugs using unit/widget tests and thorough code reviews.',
      ],
      tags: ['Flutter', 'Dart', 'Android', 'iOS', 'REST APIs', 'Firebase', 'Google Play'],
    },
    {
      id: 'basil-infotech',
      company: 'Basil Infotech Limited',
      role: 'Frontend Developer (Intern)',
      period: 'Jan 2022 – Apr 2022',
      location: 'India',
      illustration: 'figma-code',
      summary:
        'Translated product designs into responsive production interfaces for a live customer relationship platform.',
      highlights: [
        'Sole designer and frontend developer on a live CRM project.',
        'Converted Figma prototypes directly into clean, production HTML5, CSS3, and JavaScript.',
      ],
      tags: ['Figma', 'HTML5', 'CSS3', 'JavaScript', 'CRM'],
    },
  ] as ExperienceItem[],
  skills: [
    {
      id: 'mobile',
      category: 'Mobile',
      description: 'Cross-platform & native Android craft',
      items: ['Flutter', 'Dart', 'Kotlin', 'Android SDK'],
    },
    {
      id: 'architecture',
      category: 'Architecture',
      description: 'Predictable, testable state & layers',
      items: ['MVVM', 'Provider', 'BLoC', 'Clean Architecture'],
    },
    {
      id: 'backend',
      category: 'Backend & Data',
      description: 'Real-time sync & API integration',
      items: ['REST APIs', 'Firebase', 'Supabase', 'Dio'],
    },
    {
      id: 'quality',
      category: 'Quality',
      description: 'Confidence before every release',
      items: ['Unit Tests', 'Widget Tests', 'Integration Tests', 'Code Review'],
    },
    {
      id: 'web-design',
      category: 'Web & Design',
      description: 'Pixel-accurate handoff & UI systems',
      items: ['HTML5', 'CSS3', 'JavaScript', 'Figma'],
    },
    {
      id: 'ai-tooling',
      category: 'AI Tooling',
      description: 'Modern developer velocity & LLM workflows',
      items: ['Claude Code', 'Cursor', 'Antigravity', 'Python', 'LLM APIs', 'Prompt Engineering'],
    },
  ] as SkillGroup[],
  education: {
    degree: 'B.Tech in Computer Science',
    institution: 'Guru Gobind Singh Indraprastha University',
    graduated: 'Jul 2024',
    highlights: [
      'Data Structures & Algorithms',
      'Operating Systems & DBMS',
      'Mobile & Software Engineering',
    ],
  },
  // Set flags.showTestimonials = true and populate items when ready to display Kind Words
  testimonials: [] as TestimonialItem[],
  contact: {
    heading: "Let's build something.",
    subheading:
      'Need a Flutter & Android developer who cares about clean architecture, zero-jank UI, and shipping on time?',
    email: 'singhchanpreet883@gmail.com',
    phone: '+91 9212764250',
    phoneHref: 'tel:+919212764250',
    location: 'Faridabad, Haryana, India',
    availabilityNote: 'Open to remote work and relocation (visa sponsorship welcome).',
    // Update with your exact LinkedIn profile URL in src/data/content.ts
    linkedinUrl: 'https://www.linkedin.com/in/chanpreet-singh',
    linkedinLabel: 'LinkedIn',
  },
  footer: {
    credit: 'Built with React, Vite, GSAP & a lot of coffee',
    copyright: '© 2026 Chanpreet Singh',
  },
};
