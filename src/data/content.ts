export type SkillGroup = {
  key: string;
  label: string;
  description: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    key: "machine-learning",
    label: "Machine Learning",
    description: "Applied modeling, data preparation, and model evaluation.",
    items: ["Scikit-learn", "Pandas", "NumPy", "XGBoost"],
  },
  {
    key: "deep-learning",
    label: "Deep Learning",
    description: "Neural model work, including a U-Net terrain hazard model.",
    items: ["PyTorch", "U-Net", "Computer Vision", "Model Evaluation"],
  },
  {
    key: "agentic-systems",
    label: "Agentic AI & Systems",
    description:
      "Exploring agentic AI alongside hands-on scheduling, graph, and dispatch systems.",
    items: ["Python", "C++", "Discrete-Event Scheduling", "Graph Algorithms", "AI Agent Workshops"],
  },
  {
    key: "full-stack-devops",
    label: "Full-Stack & DevOps",
    description: "Application, API, database, and deployment tools used across projects.",
    items: ["Next.js", "TypeScript", "FastAPI", "Node.js", "SQLite", "PostgreSQL", "Docker", "GitHub Actions"],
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
  icon: "gdgoc" | "ai-frontier" | "spie" | "chajao" | "cncf";
};

export const leadership: LeadershipItem[] = [
  {
    key: "cncf",
    org: "Cloud Native Computing Foundation (CNCF) Peshawar",
    role: "Campus Ambassador",
    description:
      "Selected as a Campus Ambassador for the CNCF Peshawar community, supporting cloud-native community engagement, awareness, and student participation.",
    icon: "cncf",
  },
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
  highlight?: boolean;
};

export const certifications: Certification[] = [
  {
    key: "catch-vr-award",
    title: "Best Project Award — CardioCore_MR",
    issuer: "Erasmus+ CATCH_VR Summer Bootcamp 2026, GIKI",
    type: "Award",
    description:
      "Awarded to Code Blooded, a 6-member team, for CardioCore_MR — one of four projects recognized across the entire bootcamp. Owned the AI/signal-processing layer of the project.",
    highlight: true,
  },
  {
    key: "catch-vr-grad",
    title: "Erasmus+ CATCH_VR Summer Bootcamp 2026",
    issuer: "Ghulam Ishaq Khan Institute (GIKI), co-funded by the European Union",
    type: "Certificate of Graduation",
    description:
      "Completed technical training on Immersive Technologies, IoT & Digital Twin, 3–20 August 2026.",
  },
  {
    key: "digitech-2026",
    title: "DIGITECH 2026",
    issuer: "CECOS University Peshawar, Department of Computer Science",
    type: "Certificate of Appreciation",
    description: "Recognized for participation and demonstrated skills at DIGITECH 2026, 7 July 2026.",
  },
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
  { key: "projects", value: 12, suffix: "+", label: "Projects in Portfolio" },
  { key: "leadership", value: 5, suffix: "+", label: "Leadership Roles" },
  { key: "workshops", value: 3, suffix: "+", label: "Technical Workshops" },
  { key: "users", value: 20, suffix: "–30", label: "Users Onboarded" },
  { key: "space-apps-regional-place", value: 2, suffix: "nd", label: "Regional Position · NASA Space Apps 2026" },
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
  {
    key: "digitech-2026",
    date: "2026",
    title: "Participated in DIGITECH 2026",
    description:
      "Built StudyFlow with a teammate at CECOS University Peshawar's DIGITECH 2026 hackathon.",
  },
  {
    key: "ich-research",
    date: "2026",
    title: "Joined ICH detection research team",
    description:
      "Began contributing to a research project benchmarking EfficientNet-B3 and ResNet-50 for intracranial hemorrhage detection on non-contrast CT — submitted to national conferences and under active refinement.",
  },
  {
    key: "catch-vr-bootcamp",
    date: "2026",
    title: "Erasmus+ CATCH_VR Summer Bootcamp",
    description:
      "Completed technical training on Immersive Technologies, IoT & Digital Twin at GIKI, co-funded by the European Union, 3–20 August.",
  },
  {
    key: "cardiocore-award",
    date: "2026",
    title: "Best Project Award — CardioCore_MR",
    description:
      "Owned the AI/signal-processing layer for CardioCore_MR — ECG/PCG-driven 3D beating heart in mixed reality — as part of team Code Blooded, one of four teams awarded Best Project at CATCH_VR.",
  },
  {
    key: "cncf-ambassador",
    date: "2026",
    title: "Became CNCF Peshawar Campus Ambassador",
    description:
      "Selected as a Campus Ambassador for the Cloud Native Computing Foundation (CNCF) Peshawar community.",
  },
];
