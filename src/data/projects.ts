export type Project = {
  slug: string;
  index: string;
  name: string;
  tagline: string;
  description: string;
  achievements: string[];
  stack: string[];
  status: "Live" | "Prototype" | "Local Build";
  statusLabel?: string;
  category?: string;
  featured?: boolean;
  visual?: "map";
  award?: {
    badge: string;
    team: string;
    achievementId: string;
  };
  year: string;
  links: {
    repo?: string;
    demo?: string;
  };
  /**
   * Only projects with a live, deployed demo (VitalWatch, StudySwap) carry
   * screenshots. Every other project intentionally has no `images` field —
   * per design direction, text-only projects never get placeholder art.
   */
  images?: { src: string; alt: string }[];
};

/**
 * VitalWatch is the flagship project — rendered in its own large showcase
 * section (see featured-project.tsx), not in the grid below.
 */
export const featuredProject = {
  slug: "vitalwatch",
  name: "VitalWatch",
  tagline: "AI-powered early sepsis detection for ICU patients — a production-grade MLOps pipeline, not a notebook demo.",
  description:
    "VitalWatch is an end-to-end machine learning system that predicts sepsis risk from ICU vitals, trained on more than 790,000 real ICU patient records. It was built to demonstrate production MLOps practice: trained models served through a REST API, containerized for reproducible deployment, backed by a real database, and shipped through an automated CI/CD pipeline.",
  stats: [
    { label: "ICU records processed", value: "790,000+" },
    { label: "ML models in production", value: "6" },
    { label: "Inference latency", value: "<100ms" },
    { label: "Deployment", value: "Docker" },
  ],
  stack: [
    "Python",
    "Scikit-learn",
    "FastAPI",
    "Docker",
    "PostgreSQL",
    "GitHub Actions",
  ],
  features: [
    "Trained and served a sepsis-risk prediction pipeline on 790,000+ ICU patient records.",
    "Built REST APIs with FastAPI to serve trained ML models for real-time prediction.",
    "Automated testing and CI/CD workflows with GitHub Actions, containerized with Docker.",
    "Integrated PostgreSQL for data management, deployed for live online inference on Render.",
    "Clinical dashboard exposes 6 active ML models across 7 task types — classification, regression, and clustering — with sub-100ms inference latency.",
  ],
  challenges:
    "The hardest part wasn't training the model — it was treating this as a production system instead of a research script. That meant handling a large, real-world ICU dataset, designing an API contract another service could actually consume, containerizing the app so it runs the same way everywhere, and wiring up automated tests and CI/CD so a deploy could be trusted without manually re-checking everything.",
  lessons:
    "Building VitalWatch end-to-end — data, model, API, container, tests, CI/CD — taught me that the model itself is often the easiest part of an ML system. Most of the real engineering work is in the pipeline around it: reproducibility, testing, and making sure the whole thing deploys reliably.",
  links: {
    repo: "https://github.com/Maryam19122005/VitalWatch-Sepsis-Detection",
    demo: "https://vitalwatch-sepsis-detection.onrender.com",
  },
  images: [
    {
      src: "/images/projects/vitalwatch-1.png",
      alt: "VitalWatch clinical dashboard showing active ML models, inference latency, and MLOps pipeline flow.",
    },
  ],
};

export const projects: Project[] = [
  {
    slug: "phobos-phantoms",
    index: "01",
    name: "Phobos Phantoms",
    tagline:
      "A mixed-reality Marswalk planner built for NASA Space Apps Challenge 2026, turning real Jezero Crater terrain into a walkable route.",
    description:
      "An AI-assisted planner that uses NASA terrain data from Jezero Crater to calculate least-cost walking routes through science stops, then presents the route on a web map and as a hologram in a Meta Quest 3 mixed-reality app.",
    achievements: [
      "Trained HazardNet, a U-Net, from scratch on HiRISE imagery to classify 2 m terrain cells as go, careful, or avoid.",
      "Plans a route through five science stops using slope limits, AI hazard cost, estimated walking time, and return-walk margin.",
      "Provides a 2D/3D web map, a planner service, and a Three.js WebXR headset experience from shared project data.",
    ],
    stack: ["Python", "PyTorch", "FastAPI", "Leaflet", "Three.js", "WebXR"],
    status: "Live",
    category: "AI & Mixed Reality",
    featured: true,
    award: {
      badge: "NASA Space Apps 2026 · 2nd Regional Winner",
      team: "Phobos Phantoms OG 7.66",
      achievementId: "achievement-phobos-phantoms",
    },
    year: "2026",
    links: {
      repo: "https://github.com/mahyda07/phobos-phantoms",
      demo: "https://phobos-display.vercel.app",
    },
  },
  {
    slug: "giki-guest-stay-finder",
    index: "02",
    name: "GIKI Guest Stay Finder",
    tagline:
      "A searchable directory and map for stays and dining near GIKI, with travel details, reviews, and trip planning tools.",
    description:
      "A full-stack website for visitors to find hotels, guest houses, restaurants, cafés, and on-campus dining near GIKI. It combines searchable listings and a Leaflet map with road distance and travel time, place details, reviews, favourites, and a trip cost estimator. Bookings and payments are handled directly with listed places, not on the site.",
    achievements: [
      "Built a combined list-and-map discovery experience with filters, search, and sorting by distance, price, travel time, rating, and value.",
      "Uses OpenRouteService for road distances, with saved route results and place pages with directions.",
      "Includes visitor accounts, admin-managed listings and reviews, favourites, and a trip cost estimator.",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "SQLite", "Leaflet", "OpenStreetMap"],
    status: "Live",
    category: "Full-Stack & Mapping",
    visual: "map",
    year: "2026",
    links: {
      repo: "https://github.com/Ghania-Mukhtar/giki-guest-stay-finder",
      demo: "https://giki-guest-stay-finder-production.up.railway.app",
    },
  },
  {
    slug: "mcg-sched",
    index: "03",
    name: "MCG-Sched Scheduling Simulator",
    tagline:
      "A Python simulation core for reproducing and extending GPU cluster scheduling research.",
    description:
      "The MCP_Scheduler repository README identifies this project as MCG-Sched: a standard-library Python foundation for the MCG-Sched paper's discrete-event simulator, scheduler interface, metrics, synthetic workloads, and FCFS + First Fit reference policy. It also includes scheduler variants, experiments, tests, and a Streamlit dashboard.",
    achievements: [
      "Models jobs, servers, clusters, workload generation, scheduling decisions, and simulation metrics.",
      "Includes scheduler extensions for fairness, reservations, and heterogeneous server capacities, with documented experiment scripts.",
      "Provides an interactive dashboard for stepping through runs, comparing schedulers, and visualizing timelines.",
    ],
    stack: ["Python", "Discrete-Event Simulation", "GPU Scheduling", "Streamlit", "FastAPI", "Pytest"],
    status: "Prototype",
    category: "Systems & Scheduling",
    year: "2026",
    links: {
      repo: "https://github.com/EmaanSwati001/MCP_Scheduler",
    },
  },
  {
    slug: "campus-emergency-rescue-planner",
    index: "04",
    name: "Campus Emergency Evacuation & Rescue Resource Planner",
    tagline: "A from-scratch systems and algorithms engine for emergency routing and rescue dispatch.",
    description:
      "High-performance C++ emergency routing and rescue dispatch engine engineered completely from scratch without STL abstractions. Features real-time shortest-path rerouting around blocked corridors, priority-based rescue team dispatch, isolated-zone detection, and transactional state rollback.",
    achievements: [
      "Recalculates routes around blocked corridors and identifies isolated zones in the campus graph.",
      "Dispatches rescue teams by priority and supports transactional rollback of state changes.",
    ],
    stack: [
      "C++",
      "Dijkstra Shortest-Path",
      "Self-Balancing AVL Index",
      "Max-Heap Priority Dispatch",
      "BFS / DFS Zone Graph",
      "LIFO Rollback Stack",
    ],
    status: "Local Build",
    statusLabel: "Local Build · Repository Publishing Soon",
    category: "Systems & Algorithms Engine",
    year: "2026",
    links: {},
  },
  {
    slug: "cardiocore-mr",
    index: "05",
    name: "CardioCore_MR",
    tagline:
      "A real heartbeat, pulled off an ECG/PCG sensor, turned into a beating 3D heart in mixed reality — Best Project Award, Erasmus+ CATCH_VR Summer Bootcamp 2026.",
    description:
      "CardioCore_MR combines ECG and PCG signals from an ESP32 sensor, processed through a Python AI pipeline, and rendered as a beating 3D heart in Meta Quest 3 mixed reality. Built by a 6-member team, 'Code Blooded', during the Erasmus+ CATCH_VR Summer Bootcamp 2026 at GIKI — one of four projects (out of the entire international bootcamp) to receive the Best Project Award.",
    achievements: [
      "Owned the AI/signal-processing layer: built R-peak detection, S1/S2 segmentation, rhythm classification, and murmur classification.",
      "Implemented R-peak detection with neurokit2, correcting a bandpass filter mismatch (40 Hz vs. the 0.5–150 Hz range the model was trained on).",
      "Built S1/S2 heart-sound segmentation using a Hilbert-transform envelope with prominence-based peak detection.",
      "Trained a Random Forest rhythm classifier on the MIT-BIH Arrhythmia dataset (HRV features including RMSSD).",
      "Trained a Random Forest murmur classifier on the CirCor DigiScope dataset, applying SMOTE to improve minority-class recall.",
      "Integrated the AI output into the team's mixed-reality cardiac visualization system, and contributed to the pitch deck.",
    ],
    stack: ["Python", "neurokit2", "Scikit-learn", "ESP32", "Meta Quest 3", "Mixed Reality"],
    status: "Prototype",
    year: "2026",
    links: {
      repo: "https://github.com/Maryam19122005/Cardio_Core",
    },
  },
  {
    slug: "studyflow",
    index: "06",
    name: "StudyFlow",
    tagline: "A gamified academic task manager with AI-powered task parsing, built in a 2.5-hour hackathon.",
    description:
      "A full-stack productivity web app that turns assignments and deadlines into an RPG-style quest log, built solo-backend during a competitive 2.5-hour hackathon sprint. Combines a real task manager with XP, levels, streaks, and achievement badges, powered by a Gemini AI natural language parser.",
    achievements: [
      "Designed and implemented a Next.js backend API integrated with Google's Gemini AI to convert casual, unstructured task descriptions into structured data (title, subject, due date, priority).",
      "Engineered retry logic and graceful error handling for reliable AI responses under production load, with an offline-first fallback system for uninterrupted usability.",
      "Resolved cross-origin (CORS) configuration and multi-service deployment across two independently hosted environments (frontend and backend) on Vercel.",
      "Collaborated in a two-person team using Git branching and pull requests to merge frontend and backend work under a hard time constraint.",
    ],
    stack: ["Next.js", "React", "Gemini AI", "TypeScript", "Vercel"],
    status: "Live",
    year: "2026",
    links: {
      repo: "https://github.com/Maryam19122005/study_flow",
      demo: "https://ai-mind-reader-3keq.vercel.app",
    },
    images: [
      {
        src: "/images/projects/studyflow-1.png",
        alt: "StudyFlow dashboard showing quest log, XP bar, and gamified task tracking.",
      },
    ],
  },
  {
    slug: "studyswap",
    index: "07",
    name: "StudySwap",
    tagline: "A smart study-spot sharing platform, built solo in a 24-hour Micathon.",
    description:
      "A console-based C++ application built during a competitive 24-hour Micathon to help students discover and share available study spaces on campus.",
    achievements: [
      "Designed a modular application using structures, arrays, functions, loops, and conditional statements to manage study spot availability.",
      "Implemented a three-level Karma Reward System that encourages students to share available spots before leaving.",
      "Displays location, remaining availability time, power outlet status, and noise level to help students choose the right spot.",
      "Structured around reusable modules — shareSpot(), findSpot(), viewKarma(), showMenu() — for maintainability.",
    ],
    stack: ["C++", "Data Structures", "Arrays", "Functions", "Menu-Driven Architecture"],
    status: "Live",
    year: "2025",
    links: {
      repo: "https://github.com/Maryam19122005/studyswap",
      demo: "https://studyswap-3.onrender.com/",
    },
    images: [
      {
        src: "/images/projects/studyswap-1.png",
        alt: "StudySwap 'Share a Spot' screen with location, timer, noise level, and karma reward call-to-action.",
      },
    ],
  },
  {
    slug: "finguard",
    index: "08",
    name: "FinGuard",
    tagline: "A personal finance management system for tracking spending and budgets.",
    description:
      "A finance management application enabling users to monitor expenses, budgets, and spending trends, with secure authentication and cloud-based storage.",
    achievements: [
      "Implemented secure authentication and cloud-based data storage using Firebase.",
      "Designed an intuitive interface focused on improving personal financial awareness.",
    ],
    stack: ["Python", "Firebase"],
    status: "Prototype",
    year: "2025",
    links: {
      repo: "https://github.com/Maryam19122005/FinGuard",
    },
  },
  {
    slug: "ai-trading-backtester",
    index: "09",
    name: "AI Trading Backtester",
    tagline: "A Python backtesting system for evaluating trading strategies against historical data.",
    description:
      "A trading strategy backtesting system built on historical financial data, with performance metrics to support data-driven investment decisions.",
    achievements: [
      "Implemented performance metrics to compare trading strategies across historical runs.",
      "Built to support data-driven, evidence-based investment decision-making.",
    ],
    stack: ["Python", "Pandas", "NumPy"],
    status: "Prototype",
    year: "2024",
    links: {
      repo: "https://github.com/Maryam19122005/AI-Trading-Backtester",
    },
  },
  {
    slug: "smart-city-traffic-simulation",
    index: "10",
    name: "Smart City Traffic Simulation",
    tagline: "An object-oriented simulation of urban traffic flow, built in C++.",
    description:
      "Simulates urban traffic flow using object-oriented programming, modeling vehicles, intersections, and traffic signals to demonstrate efficient traffic management strategies.",
    achievements: [
      "Modeled vehicles, intersections, and traffic signals as interacting C++ objects.",
      "Demonstrated traffic management strategies through simulation rather than static analysis.",
    ],
    stack: ["C++", "Object-Oriented Programming"],
    status: "Prototype",
    year: "2024",
    links: {
      repo: "https://github.com/Maryam19122005/Smart-City",
    },
  },
  {
    slug: "plant-growth-monitoring",
    index: "11",
    name: "Plant Growth Monitoring System",
    tagline: "An IoT-based system for intelligent plant care, built on Arduino.",
    description:
      "An IoT-based plant monitoring system using Arduino sensors to collect environmental data for intelligent plant care.",
    achievements: [
      "Monitored soil moisture, humidity, and temperature in real time.",
      "Built on Arduino sensors to translate raw environmental data into care decisions.",
    ],
    stack: ["Arduino", "IoT", "C++"],
    status: "Prototype",
    year: "2024",
    links: {
      repo: "https://github.com/ZainJ5/Plant-Growth-and-Harvesting-Monitoring-System",
    },
  },
];