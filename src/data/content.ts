export type SkillGroup = {
  key: string;
  label: string;
  description: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    key: "languages",
    label: "Languages",
    description: "Core languages used across ML, backend, and systems work.",
    items: ["Python", "C++", "SQL", "HTML/CSS"],
  },
  {
    key: "libraries",
    label: "Machine Learning",
    description: "The applied ML stack behind VitalWatch and my other model work.",
    items: ["Scikit-learn", "Pandas", "NumPy", "XGBoost"],
  },
  {
    key: "backend",
    label: "Backend & Databases",
    description: "How the applications I build actually serve and store data.",
    items: ["FastAPI", "Streamlit", "PostgreSQL", "Firebase"],
  },
  {
    key: "tools",
    label: "Tools & Platforms",
    description: "How the work gets built, containerized, and shipped.",
    items: ["Git", "GitHub", "Docker", "GitHub Actions", "Render", "VS Code", "Figma"],
  },
];

export const highlightAreas: string[] = [
  "Artificial Intelligence",
  "Machine Learning",
  "Backend Development",
  "MLOps",
  "Problem Solving",
  "Community Leadership",
  "Continuous Learning",
];

export type LeadershipItem = {
  key: string;
  org: string;
  role: string;
  description: string;
  icon: "gdgoc" | "ai-frontier" | "spie" | "chajao";
};

export const leadership: LeadershipItem[] = [
  {
    key: "gdgoc",
    org: "Google Developer Groups on Campus",
    role: "Core Team Member",
    description:
      "Assisted in organizing technical workshops, community events, and developer-focused initiatives — collaborating with student teams to strengthen the campus developer community.",
    icon: "gdgoc",
  },
  {
    key: "ai-frontier",
    org: "AI Frontier Society",
    role: "Subhead",
    description:
      "Coordinated AI-focused technical activities and collaborated with student teams on society initiatives, helping organize events that promoted AI and emerging technologies.",
    icon: "ai-frontier",
  },
  {
    key: "spie",
    org: "SPIE Optica Student Chapter",
    role: "Official Liaison",
    description:
      "Facilitated communication between students and the society during technical activities and events.",
    icon: "spie",
  },
  {
    key: "chajao",
    org: "Chajao",
    role: "Brand Ambassador",
    description:
      "Promoted the platform through WhatsApp and campus outreach, helping onboard approximately 20–30 users.",
    icon: "chajao",
  },
];

export type Certification = {
  key: string;
  title: string;
  issuer: string;
  type: string;
  description: string;
};

export const certifications: Certification[] = [
  {
    key: "excel",
    title: "Introduction to Microsoft Excel",
    issuer: "Microsoft & Simplilearn",
    type: "Self-Paced",
    description: "Foundational certification covering core Excel skills for data organization and analysis.",
  },
  {
    key: "agentic-ai",
    title: "AI Agentic Workshop",
    issuer: "Powered by AtomCamp",
    type: "Workshop",
    description: "Organized by GDGoC as part of the Atomizing AI Initiative.",
  },
  {
    key: "voice-ai",
    title: "Voice AI Agent Workshop",
    issuer: "Powered by Trillet AI & Vector AI",
    type: "Workshop",
    description: "Organized by GDGoC as part of the Vectorizing AI Initiative.",
  },
];

export type Achievement = {
  key: string;
  title: string;
  description: string;
};

export const achievements: Achievement[] = [
  {
    key: "micathon",
    title: "24-Hour Micathon Participant",
    description: "Built StudySwap solo, from idea to a working, menu-driven C++ application, in 24 hours.",
  },
  {
    key: "networking",
    title: "Startup & Entrepreneurship Sessions",
    description:
      "Attended sessions led by AtomCamp founder Iftikhar, gaining insight into innovation and startup ecosystems.",
  },
  {
    key: "community",
    title: "Community Leadership",
    description: "Active contributor to GDGoC, AI Frontier Society, and SPIE Optica through technical events and community engagement.",
  },
  {
    key: "events",
    title: "Technical Event Organization",
    description: "Helped plan and run AI-focused workshops and sessions on campus.",
  },
];

export const currentlyLearning: string[] = [
  "Machine Learning",
  "MLOps",
  "Docker",
  "Data Structures & Algorithms",
  "System Design",
  "Software Engineering",
];

export type Stat = {
  key: string;
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
};

export const stats: Stat[] = [
  { key: "icu-records", value: 790, suffix: "K+", label: "ICU Records Processed" },
  { key: "projects", value: 6, suffix: "+", label: "Major Projects" },
  { key: "leadership", value: 4, suffix: "+", label: "Leadership Roles" },
  { key: "workshops", value: 3, suffix: "+", label: "Technical Workshops" },
  { key: "users", value: 20, suffix: "–30", label: "Users Onboarded" },
];

export type TimelineItem = {
  key: string;
  date: string;
  title: string;
  description: string;
};

export const timeline: TimelineItem[] = [
  {
    key: "started-giki",
    date: "2024",
    title: "Started BS Artificial Intelligence at GIKI",
    description: "Began my undergraduate degree at Ghulam Ishaq Khan Institute — expected graduation June 2028.",
  },
  {
    key: "joined-gdgoc",
    date: "2024",
    title: "Joined GDGoC",
    description: "Joined Google Developer Groups on Campus as a core team member.",
  },
  {
    key: "joined-ai-frontier",
    date: "2024",
    title: "Joined AI Frontier Society",
    description: "Became subhead of GIKI's AI Frontier Society.",
  },
  {
    key: "built-trading-backtester",
    date: "2024",
    title: "Built AI Trading Backtester",
    description: "Built a backtesting engine for evaluating trading strategies against historical data.",
  },
  {
    key: "built-studyswap",
    date: "2025",
    title: "Built StudySwap",
    description: "Built a community study-spot sharing system solo in a 24-hour Micathon.",
  },
  {
    key: "excel-cert",
    date: "2025",
    title: "Completed Microsoft Excel Certification",
    description: "Completed Introduction to Microsoft Excel, Microsoft & Simplilearn.",
  },
  {
    key: "agentic-workshop",
    date: "2025",
    title: "Attended AI Agentic Workshop",
    description: "Workshop powered by AtomCamp, organized by GDGoC.",
  },
  {
    key: "chajao-ambassador",
    date: "2025",
    title: "Became Chajao Brand Ambassador",
    description: "Led campus outreach and WhatsApp campaigns, onboarding approximately 20–30 users.",
  },
  {
    key: "voice-ai-workshop",
    date: "2025",
    title: "Attended Voice AI Agent Workshop",
    description: "Workshop powered by Trillet AI & Vector AI, organized by GDGoC.",
  },
  {
    key: "built-vitalwatch",
    date: "2025",
    title: "Built VitalWatch",
    description:
      "Built a production-grade MLOps pipeline for ICU sepsis detection — 790,000+ records, FastAPI, Docker, PostgreSQL, CI/CD via GitHub Actions.",
  },
];
