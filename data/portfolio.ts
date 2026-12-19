export type EdTechCategory =
  | "All"
  | "Adaptive & AI"
  | "Exam Prep"
  | "Language"
  | "Dev Education"
  | "K–12 & Study";

export interface EdTechProject {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<EdTechCategory, "All">;
  summary: string;
  problem: string;
  approach: string;
  highlights: string[];
  stack: string[];
  domain: string;
  liveUrl?: string;
  githubUrl: string;
  image?: string;
  featured?: boolean;
  year: string;
}

export interface OtherProduct {
  title: string;
  kind: string;
  description: string;
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  domain: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface SkillGroup {
  category: string;
  description: string;
  skills: string[];
}

export const profile = {
  name: "Johnson Ojo",
  role: "Senior Frontend Engineer & EdTech Builder",
  location: "Mississauga, Ontario, Canada",
  availability: "Open to senior frontend, product engineering & EdTech collaborations",
  email: "johnsonoojo@gmail.com",
  phone: "(437)-778-5339",
  headline: "Engineering interfaces that help people learn.",
  subheadline:
    "Frontend engineer with 8+ years shipping scalable web applications at Bell, the Canada Revenue Agency, and Genpact—and building a growing suite of 12+ EdTech platforms across adaptive learning, exam prep, language acquisition, and developer education.",
  links: {
    github: "https://github.com/opyjo",
    linkedin: "https://www.linkedin.com/in/opeyemi-ojo-86649629/",
    twitter: "https://x.com/opyjo",
    hashnode: "https://opyjo2.hashnode.dev/",
    linktree: "https://opyjolinktree.vercel.app/",
    digital: "https://opyjodigital.vercel.app/",
  },
  stats: [
    { value: "8+ yrs", label: "Frontend & product engineering" },
    { value: "12+", label: "EdTech websites & learning tools" },
    { value: "3", label: "Enterprise teams (Bell, CRA, Genpact)" },
    { value: "Ontario", label: "Canada · Remote friendly" },
  ],
};

export const edTechCategories: EdTechCategory[] = [
  "All",
  "Adaptive & AI",
  "Exam Prep",
  "Language",
  "Dev Education",
  "K–12 & Study",
];

export const edTechProjects: EdTechProject[] = [
  {
    id: "adaptive-engine",
    index: "01",
    title: "Adaptive Engine",
    subtitle: "Adaptive learning API & interactive policy simulator",
    category: "Adaptive & AI",
    summary:
      "The public product site and developer platform for the Adaptive Engine API—helping EdTech teams embed learner mastery modeling, difficulty sequencing, and transparent data boundaries.",
    problem:
      "Most quiz and tutoring apps serve static question sequences, boring advanced learners while overwhelming beginners. Building reliable mastery tracking from scratch slows down small EdTech teams.",
    approach:
      "Designed a crisp developer-first marketing and documentation experience with an interactive policy simulation, clear architecture diagrams, pricing tiers, and an explicit security & data-boundary guide.",
    highlights: [
      "Interactive policy simulation demonstrating adaptive question selection in real time",
      "Dedicated routes for /solutions, /developers, /pricing, /security, and /design-partner",
      "Clear endpoint surface, quickstart integration guides, and production reliability notes",
      "Explicit learner-data boundary documentation built for institutional trust",
    ],
    stack: ["Next.js", "TypeScript", "API Docs", "Interactive Simulation"],
    domain: "adaptive-engine-site.vercel.app",
    liveUrl: "https://adaptive-engine-site.vercel.app",
    githubUrl: "https://github.com/opyjo/adaptive-engine-site",
    image: "/projects/adaptive-engine.jpg",
    featured: true,
    year: "2026",
  },
  {
    id: "petit-a-petit",
    index: "02",
    title: "Petit à Petit",
    subtitle: "French grammar & spaced-repetition study sidekick",
    category: "Language",
    summary:
      "A focused French learning companion built to sit beside Duolingo—pairing a 60-verb conjugation lab, 11 hand-crafted grammar sheets, AI writing feedback, and SM-2 spaced repetition.",
    problem:
      "Gamified language apps excel at daily streaks, yet rarely explain why an answer was wrong, how verb tenses connect, or how to drill the exact grammar patterns a learner keeps missing.",
    approach:
      "Built a multi-tab study workspace combining rule-based verb conjugation tables with color-coded endings, audio playback, mistake-diff analysis, and personalized weak-spot drills synced with Firebase.",
    highlights: [
      "60 high-frequency French verbs across 5 tenses with per-form spaced repetition",
      "11 hand-written grammar cheat sheets with audio examples and 5-question quizzes",
      "Mistake redo workflow that classifies errors and turns them into targeted exercises",
      "Personalized AI practice sentences grounded in the learner's own life profile",
    ],
    stack: ["Next.js", "TypeScript", "Firebase", "Gemini HD Audio", "SM-2 SRS"],
    domain: "montreal-french-companion.vercel.app",
    liveUrl: "https://montreal-french-companion.vercel.app",
    githubUrl: "https://github.com/opyjo/montreal-french-companion",
    image: "/projects/petit-a-petit.jpg",
    featured: true,
    year: "2026",
  },
  {
    id: "brainy-bounce",
    index: "03",
    title: "Brain Bounce",
    subtitle: "Adaptive K–12 quiz app across Math, Spelling & Geo",
    category: "K–12 & Study",
    summary:
      "An end-to-end kids learning app powered by the Adaptive Engine. Question content lives in Supabase Postgres while skill mastery, difficulty, and grade-band sequencing adapt live.",
    problem:
      "Young learners lose confidence fast when math or spelling drills stay either too repetitive or jump ahead too abruptly without tracking per-skill readiness.",
    approach:
      "Paired a joyful, distraction-free Scandinavian UI with decoupled content and adaptive selection—allowing Daily Mix sessions to roam across skills and reinforce the weakest concepts.",
    highlights: [
      "Math Sprint covering times tables 2s–12s with 121 generated practice items",
      "Spelling Bee sight-word drills tailored for grades 1–3",
      "Geo Explorer covering world capitals, flags, and continents",
      "Daily Mix mode driven by per-skill mastery tracking in the Adaptive Engine",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "Adaptive Engine"],
    domain: "brainy-bounce.vercel.app",
    liveUrl: "https://brainy-bounce.vercel.app",
    githubUrl: "https://github.com/opyjo/BrainyBounce",
    image: "/projects/brainy-bounce.jpg",
    featured: true,
    year: "2026",
  },
  {
    id: "drivetest-pro",
    index: "04",
    title: "DriveTest Pro — Ontario G1",
    subtitle: "Practice exams & interactive Ontario road-sign guide",
    category: "Exam Prep",
    summary:
      "A comprehensive Ontario G1 test preparation platform featuring realistic mock exams, road-sign drills, structured study guides, and automated Vitest test coverage.",
    problem:
      "Prospective drivers in Ontario often juggle outdated PDF handbooks and ad-heavy quiz sites that make it hard to gauge real exam readiness across both road rules and signs.",
    approach:
      "Crafted a calm, mobile-first practice exam interface with clear readiness feedback, fast client-side state management, Supabase persistence, and production-grade test verification.",
    highlights: [
      "Timed Ontario G1 mock exams mirroring real test splits (Rules & Signs)",
      "Clean, responsive study guides optimized for quick mobile review",
      "Built with Vitest unit testing, Playwright checks, and a production checklist",
      "Structured Supabase schema supporting progress tracking and question sets",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "Vitest"],
    domain: "ontario-drivers-g1-test.vercel.app",
    liveUrl: "https://ontario-drivers-g1-test.vercel.app",
    githubUrl: "https://github.com/opyjo/ontario_drivers_g1_test",
    image: "/projects/drivetest-pro.jpg",
    year: "2026",
  },
  {
    id: "aws-notes",
    index: "05",
    title: "AWS Study Notes & Flashcards",
    subtitle: "Certification workspace with TipTap & SM-2 reviews",
    category: "Exam Prep",
    summary:
      "A full-stack AWS certification prep platform combining rich-text study notes, architecture screenshot uploads via S3/CloudFront, flashcard decks, and SM-2 spaced repetition.",
    problem:
      "Cloud certification candidates take pages of notes and screenshots that sit unread in folders, rarely converting them into active recall sessions before exam day.",
    approach:
      "Unified note-taking and active recall in one AWS-native workspace—secured with Cognito, accelerated via CloudFront, and powered by TipTap rich-text editing and SM-2 scheduling.",
    highlights: [
      "Rich-text TipTap editor supporting code blocks, markdown, and S3 screenshot uploads",
      "Seamless flashcard generation from notes organized into topic decks",
      "Proven SM-2 spaced-repetition scheduler tracking interval retention",
      "Full AWS architecture: Cognito auth, S3 asset storage, and CloudFront CDN",
    ],
    stack: ["Next.js", "TypeScript", "AWS Cognito", "S3 / CloudFront", "TipTap"],
    domain: "awsnotes.vercel.app",
    liveUrl: "https://awsnotes.vercel.app",
    githubUrl: "https://github.com/opyjo/awsnotes",
    image: "/projects/aws-notes.jpg",
    year: "2026",
  },
  {
    id: "ai-security-hub",
    index: "06",
    title: "AI Security Engineer Hub",
    subtitle: "26-week roadmap & 5 interactive LLM security labs",
    category: "Adaptive & AI",
    summary:
      "A senior engineer transition platform with a weighted readiness score, 26-week curriculum (61 deliverables), 5 hands-on AI/AWS/MCP security labs, and the AgentGuard blueprint.",
    problem:
      "Web and cloud engineers moving into AI security face fragmented documentation without a realistic, hands-on progression from web security fundamentals to agentic risk modeling.",
    approach:
      "Architected an interactive learning hub covering OWASP LLM 2026, MITRE ATLAS, and Canadian breach context—complete with browser-based labs and honest course ROI guidance.",
    highlights: [
      "Weighted job-readiness command center with weekly pace forecasting",
      "5 built-in interactive labs: Prompt Injection, RAG Isolation, IAM Audit, MCP Firewall & Breach Triage",
      "19 verified 2026 courses and certifications filterable by track and cost",
      "AgentGuard flagship 5-layer architecture explorer with copyable starter configs",
    ],
    stack: ["Next.js", "TypeScript", "Interactive Labs", "OWASP LLM", "AWS"],
    domain: "ai-security-engineer-hub.vercel.app",
    liveUrl: "https://ai-security-engineer-hub.vercel.app",
    githubUrl: "https://github.com/opyjo/ai-security-engineer-hub",
    image: "/projects/ai-security-hub.jpg",
    year: "2026",
  },
  {
    id: "irap-readiness-hub",
    index: "07",
    title: "IRAP Readiness Hub",
    subtitle: "Executive EdTech R&D programme & briefing portal",
    category: "Adaptive & AI",
    summary:
      "An executive preparation portal detailing Opyjo Consulting's Adaptive Engine business case, learner model, four research work packages, and NRC IRAP advisor review materials.",
    problem:
      "Communicating technical R&D uncertainty, learner modeling equations, and commercial KPIs across dense spreadsheets slows down executive and grant-advisor alignment.",
    approach:
      "Transformed the R&D dossier into an interactive web briefing with clean work-package breakdowns, live readiness status, official NRC IRAP guidance, and a Drizzle-backed Cloudflare architecture.",
    highlights: [
      "Interactive executive overview with live meeting readiness tracking",
      "Worked example of the adaptive-engine learner model and selection policy",
      "Four documented research work packages covering method, uncertainty & evidence",
      "Deployed with modern edge-ready tooling (Drizzle ORM & Cloudflare Workers)",
    ],
    stack: ["Next.js", "TypeScript", "Drizzle ORM", "Cloudflare Workers"],
    domain: "irap-readiness-hub.vercel.app",
    liveUrl: "https://irap-readiness-hub.vercel.app",
    githubUrl: "https://github.com/opyjo/irap-readiness-hub",
    image: "/projects/irap-readiness.jpg",
    year: "2026",
  },
  {
    id: "leetcode-tracker",
    index: "08",
    title: "LeetCode Problem Tracker",
    subtitle: "Spaced-repetition coding prep with Python playground",
    category: "Dev Education",
    summary:
      "An algorithmic interview prep tracker combining an in-browser Python execution playground (Pyodide), spaced repetition, pattern categorization, and Supabase cloud sync.",
    problem:
      "Engineers practicing algorithm problems often solve them once and forget them weeks later, while switching constantly between spreadsheets and local editors.",
    approach:
      "Built an all-in-one developer workspace with 1–5 star confidence tracking that schedules smart reviews alongside a live client-side Python runner powered by WebAssembly.",
    highlights: [
      "Live Python code editor and execution directly in the browser via Pyodide",
      "Spaced-repetition review queue driven by 1–5 star confidence ratings",
      "Problem categorization across core algorithmic patterns and difficulties",
      "Real-time cloud persistence powered by Supabase",
    ],
    stack: ["Next.js 15", "React 19", "TypeScript", "Pyodide", "Supabase"],
    domain: "leetcode-problem-tracker.vercel.app",
    liveUrl: "https://leetcode-problem-tracker.vercel.app",
    githubUrl: "https://github.com/opyjo/Leetcode-Problem-Tracker",
    image: "/projects/leetcode-tracker.jpg",
    year: "2025",
  },
  {
    id: "past-questions",
    index: "09",
    title: "Past Questions Generator",
    subtitle: "Exam prep for WASSCE, NECO, JAMB & BECE",
    category: "Exam Prep",
    summary:
      "A structured practice question generator helping secondary and university-bound students prepare for major West African examinations with focused review sets.",
    problem:
      "Students studying for WASSCE, NECO, JAMB, and BECE often lack clean, mobile-friendly digital tools to generate topic-focused practice drills without bulky paper booklets.",
    approach:
      "Created a lightweight, fast-loading Next.js web application tailored to exam boards so learners can generate structured question sets anywhere, even on slower connections.",
    highlights: [
      "Dedicated support for WASSCE, NECO, JAMB, and BECE exam formats",
      "Fast, accessible interface built for mobile-first student access",
      "Zero-friction practice generation designed for rapid revision sessions",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    domain: "pfms-generate-questions.vercel.app",
    liveUrl: "https://pfms-generate-questions.vercel.app",
    githubUrl: "https://github.com/opyjo/PFMS-Generate-questions",
    image: "/projects/past-questions.jpg",
    year: "2025",
  },
  {
    id: "smart-teacher",
    index: "10",
    title: "Smart Teacher Platform",
    subtitle: "Creative learning, digital literacy & cyber safety",
    category: "K–12 & Study",
    summary:
      "An engaging learning platform dedicated to fun education, creativity, and everyday cyber safety skills designed to be approachable for learners of all ages.",
    problem:
      "Online safety and creative digital literacy are rarely taught in an inviting, practical format that keeps younger learners and educators engaged.",
    approach:
      "Structured the platform around bite-sized interactive modules pairing positive digital habits with creative exercises in a clean, accessible layout.",
    highlights: [
      "Dedicated tracks covering fun learning, creativity, and cyber safety",
      "Accessible, calm visual hierarchy suitable for classrooms and families",
      "Built with modular Next.js components and Tailwind CSS",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    domain: "github.com/opyjo/smartteacher",
    githubUrl: "https://github.com/opyjo/smartteacher",
    year: "2025",
  },
  {
    id: "programming-quiz",
    index: "11",
    title: "Programming Quiz App",
    subtitle: "Multi-language interview prep with AI explanations",
    category: "Dev Education",
    summary:
      "An interactive quiz platform helping developers master Web Development, Python, Go, and Java interviews with AI-generated explanations and OAuth progress tracking.",
    problem:
      "Static multiple-choice interview quizzes show right or wrong answers without clarifying the underlying computer science or language nuance behind the solution.",
    approach:
      "Combined multi-language technical tracks with instant AI explanations, GitHub/Google OAuth sign-in, and persistent progress dashboards in both light and dark modes.",
    highlights: [
      "Curated tracks for Web Development, Python, Golang, and Java",
      "AI-generated explanations turning every question into a micro-lesson",
      "GitHub, Google, and email/password authentication with progress tracking",
    ],
    stack: ["Next.js 14", "TypeScript", "OAuth", "AI Explanations"],
    domain: "github.com/opyjo/Programming_quiz",
    githubUrl: "https://github.com/opyjo/Programming_quiz",
    image: "/projects/programming-quiz.jpg",
    year: "2025",
  },
  {
    id: "focusflow",
    index: "12",
    title: "FocusFlow",
    subtitle: "Calm Pomodoro study timer for deep focus sessions",
    category: "K–12 & Study",
    summary:
      "A clean, distraction-free Pomodoro study timer with customizable focus, short break, and long break intervals, visual progress feedback, and light/dark themes.",
    problem:
      "Learners trying to stay consistent with study blocks often install bloated productivity suites that interrupt focus more than they support it.",
    approach:
      "Stripped the study timer down to its purest ergonomic essentials—generous whitespace, serene motion feedback, accessible controls, and instant theme switching.",
    highlights: [
      "Customizable focus, short break, and long break durations",
      "Crisp circular progress indicator designed for peripheral awareness",
      "Accessible, responsive layout with light and dark theme toggle",
    ],
    stack: ["Next.js", "TypeScript", "Framer Motion"],
    domain: "focus-flow-zeta.vercel.app",
    liveUrl: "https://focus-flow-zeta.vercel.app",
    githubUrl: "https://github.com/opyjo/FocusFlow",
    image: "/projects/focusflow.jpg",
    year: "2025",
  },
];

export const otherProducts: OtherProduct[] = [
  {
    title: "OpyjoDigital",
    kind: "Web Studio",
    description:
      "Custom websites and digital engineering services tailored for small businesses seeking fast, credible web presence.",
    stack: ["Next.js", "TypeScript"],
    liveUrl: "https://opyjodigital.vercel.app",
    githubUrl: "https://github.com/opyjo/opyjodigital",
    domain: "opyjodigital.vercel.app",
  },
  {
    title: "Viewgrams",
    kind: "Dev Tool",
    description:
      "Modern Mermaid diagram viewer and editor with live rendering, GraphQL API (AppSync), DynamoDB persistence, S3 SVG storage, and AWS Cognito auth.",
    stack: ["Next.js", "AWS AppSync", "DynamoDB", "S3"],
    liveUrl: "https://viewgrams.vercel.app",
    githubUrl: "https://github.com/opyjo/viewgrams",
    domain: "viewgrams.vercel.app",
  },
  {
    title: "Poker Plan",
    kind: "Agile Tool",
    description:
      "Free real-time Planning Poker web app built for remote Scrum teams to run fast, collaborative sprint estimation sessions.",
    stack: ["Next.js", "TypeScript"],
    liveUrl: "https://planning-poker-nu-two.vercel.app",
    githubUrl: "https://github.com/opyjo/planning-poker",
    domain: "planning-poker-nu-two.vercel.app",
  },
  {
    title: "Still (Soliloq)",
    kind: "Writing App",
    description:
      "Private, writing-first thought space with distraction-free editing, offline draft recovery, speech-to-text, resurfacing dates, and Supabase RLS.",
    stack: ["Next.js", "Supabase Auth", "PWA"],
    liveUrl: "https://soliloq-swart.vercel.app",
    githubUrl: "https://github.com/opyjo/soliloq",
    domain: "soliloq-swart.vercel.app",
  },
  {
    title: "Ledger",
    kind: "Productivity",
    description:
      "Installable PWA calendar with recurring events, daily agenda panel, reminder alerts, JSON backups, and Firebase cloud sync.",
    stack: ["Next.js", "Firebase", "Firestore", "PWA"],
    liveUrl: "https://ledger-five-smoky.vercel.app",
    githubUrl: "https://github.com/opyjo/Ledger",
    domain: "ledger-five-smoky.vercel.app",
  },
  {
    title: "MeetMetrixs",
    kind: "Analytics",
    description:
      "Collaborative tool for structuring, visualizing, and exporting meeting notes and insights for engineering teams.",
    stack: ["Next.js", "TypeScript", "D3.js"],
    liveUrl: "https://www.meetmetrixs.com/",
    domain: "meetmetrixs.com",
  },
  {
    title: "Opyjo Linktree",
    kind: "Link Hub",
    description:
      "Dynamic personal link directory powered by Next.js, Firebase Auth, and real-time Firestore rules with an authenticated admin interface.",
    stack: ["Next.js", "Firebase", "Firestore"],
    liveUrl: "https://opyjolinktree.vercel.app",
    githubUrl: "https://github.com/opyjo/opyjolinktree",
    domain: "opyjolinktree.vercel.app",
  },
];

export const experience: ExperienceItem[] = [
  {
    company: "Bell",
    role: "Software Engineer",
    period: "Jan 2023 – Present",
    location: "Mississauga, Ontario",
    summary:
      "Building high-throughput telecommunications web applications and raising front-end quality standards across cross-functional teams.",
    highlights: [
      "Core contributor to the Unified Promocodes Management platform, driving a 30% increase in promotional code efficiency and a 25% drop in related customer service queries.",
      "Spearheaded Playwright end-to-end test adoption, improving testing speed by 40% and bug detection accuracy by 35%.",
      "Improved cross-functional alignment by 20% through shared front-end architecture, SSR/SSG patterns with Next.js, and optimized Webpack asset builds.",
      "Implemented XSS/CSRF hardening, mentored junior developers, and led regular code reviews within Agile sprint cycles.",
    ],
  },
  {
    company: "Canada Revenue Agency",
    role: "Front End Developer",
    period: "Oct 2020 – Dec 2022",
    location: "Hamilton, Ontario",
    summary:
      "Delivered secure, accessible, government-grade web applications from concept to production across distributed engineering teams.",
    highlights: [
      "Reduced bug rates by 30% by instituting disciplined unit and integration testing protocols across release cycles.",
      "Drove modular architecture and CI/CD pipeline improvements, increasing maintainability and release reliability.",
      "Led bi-weekly sprint planning and coordinated globally distributed contributors across Jira and Confluence, lifting team productivity by 20%.",
      "Managed vendor patches, accessibility compliance, and ongoing security upgrades for mission-critical public systems.",
    ],
  },
  {
    company: "Genpact",
    role: "Junior Front-End Developer",
    period: "Jan 2018 – Sept 2020",
    location: "Mississauga, Ontario",
    summary:
      "Modernized enterprise web interfaces for responsiveness, cross-browser reliability, and Core Web Vitals performance.",
    highlights: [
      "Redesigned the primary enterprise web application to be fully responsive, boosting mobile user engagement by 40%.",
      "Optimized images, bundling, and lazy loading to lift Google PageSpeed Insights scores by 35%.",
      "Expanded cross-browser compatibility and accessibility across legacy and modern browsers, raising accessibility reach by 15%.",
      "Built and integrated asynchronous RESTful APIs that contributed to a 20% increase in user retention.",
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend & UI Systems",
    description: "Crafting fast, accessible, responsive web interfaces at scale.",
    skills: [
      "React 19",
      "Next.js (App Router, SSR/SSG)",
      "TypeScript",
      "JavaScript (ES6+)",
      "Redux",
      "HTML5 & CSS3",
      "Tailwind CSS",
      "Framer Motion",
      "D3.js",
      "Web Accessibility (WCAG)",
      "Responsive Design",
    ],
  },
  {
    category: "Cloud, Data & AI Engineering",
    description: "Full-stack foundations powering my EdTech ecosystem.",
    skills: [
      "Supabase (Postgres, Auth, RLS)",
      "Firebase & Firestore",
      "AWS Cognito & S3",
      "CloudFront & AppSync",
      "DynamoDB",
      "Drizzle ORM",
      "Cloudflare Workers",
      "REST & GraphQL APIs",
      "Pyodide (WebAssembly)",
      "SM-2 Spaced Repetition",
      "Adaptive Learning Models",
    ],
  },
  {
    category: "Quality, Tooling & Practice",
    description: "Shipping reliably with strong engineering fundamentals.",
    skills: [
      "Playwright E2E",
      "Vitest & Jest",
      "React Testing Library",
      "Webpack & Babel",
      "Git & GitHub Workflows",
      "CI/CD Pipelines",
      "OWASP & Secure Coding",
      "Performance Optimization",
      "Figma & Design Systems",
      "Agile / Scrum",
      "Technical Mentorship",
    ],
  },
];

export const education = [
  {
    degree: "Diploma in Computer Programming",
    institution: "Algonquin College",
    location: "Ottawa, Ontario",
  },
  {
    degree: "Bachelor of Science",
    institution: "Obafemi Awolowo University",
    location: "Ile-Ife, Nigeria",
  },
];
