// Single source of truth for portfolio content.
// Rendered by the section components AND fed to the AI twin (worker/) as
// its knowledge base — update here and both stay in sync.

export const education = {
  degree: "Master of Computing",
  school: "Australian National University",
  location: "Canberra, Australia",
  period: "2023 — 2024",
};

export const certifications = [
  { title: "AWS Certified Developer", level: "Associate", issuer: "Amazon Web Services" },
  { title: "AWS Solutions Architect", level: "Professional", issuer: "Amazon Web Services" },
];

export const experiences = [
  {
    title: "Back End Developer",
    company: "Viva Leisure",
    companyIcon: "/work/viva_leisure.jpg",
    duration: "Oct 2024 — Present",
    type: "Full-time",
    description:
      "Serverless backend engineering on AWS for Australia's fastest-growing health club group, plus an in-house enterprise AI agent.",
    highlights: [
      "Built an enterprise AI agent on a self-hosted open-source LLM, keeping business data on internal infrastructure.",
      "LLM router with deterministic code paths: 2×+ benchmark accuracy, median latency ~33s → ~20s.",
      "Own membership and class booking end to end: DynamoDB schema, Lambda / API Gateway APIs, staff, member and mobile flows.",
      "Halved per-question latency with prefix KV caching and cache-friendly prompt ordering.",
      "30+ read-only MCP tools behind a permission-filtered catalogue, with tool output treated as untrusted.",
      "Outbound webhooks and CDC pipelines to analytics with idempotent retries and field-level PII redaction.",
    ],
    skills: ["AWS CDK", "TypeScript", "Lambda", "DynamoDB", "LLMs", "MCP"],
  },
  {
    title: "AI Product Engineer",
    company: "Drinkinn AI",
    companyIcon: "/work/drinkinn.png",
    duration: "Aug 2026 — Present",
    type: "Freelance",
    description:
      "AI features for a beverage-tracking app, from vision models to cost-bounded LLM pipelines.",
    highlights: [
      "Shipped AI avatar generation: image generation, green-screen matting, vision pre-check, background jobs and per-user quotas.",
      "Multi-image ingredient recognition: parallel OCR on labels plus a vision-language model reading nutrition panels.",
      "LLM product classification for daily-synced JD and Taobao catalogues, with a content-versioned cache, daily model-call caps and Redis rate limiting.",
      "Offline model comparison on ~250 hand-labelled products.",
    ],
    skills: ["LLMs", "Vision models", "OCR", "Redis", "React Native"],
  },
  {
    title: "Full Stack Developer",
    company: "Qixin Co Pty Ltd",
    companyIcon: "/work/qixin.png",
    duration: "Sep 2024 — Oct 2024",
    type: "Part-time",
    description:
      "Backend and frontend for a real estate platform MVP with React, Express.js and Firebase.",
    highlights: [
      "Delivered a working MVP in under 4 weeks to speed up product testing and feedback.",
      "Designed the backend architecture with Express.js and Firebase.",
    ],
    skills: ["React", "Express.js", "Firebase", "Redux"],
  },
  {
    title: "Research Assistant",
    company: "Mandala Partners",
    companyIcon: "/work/mandala_partners.jpg",
    duration: "Feb 2024 — Jun 2024",
    type: "Part-time",
    description:
      "Built a zero-shot learning tool for qualitative economic analysis of corporate documents on AWS SageMaker.",
    highlights: [
      "Cut analysis time by 70% with a zero-shot NLP pipeline on AWS SageMaker.",
      "Validated at 72% accuracy on documents from multiple stock markets.",
    ],
    skills: ["AWS SageMaker", "Python", "NLP", "Zero-shot Learning"],
  },
  {
    title: "Trade & Climate Policy Consultant",
    company: "World Bank Group",
    companyIcon: "/work/world_bank.png",
    duration: "Mar 2022 — Jun 2023",
    type: "Part-time · Remote",
    description:
      "Python and PostgreSQL data work behind climate-related trade data for G20 policy briefings.",
    highlights: [
      "Managed and queried trade data with Python and PostgreSQL.",
      "Delivered climate-related trade data for G20 countries, used in stakeholder policy briefings, within 4 months.",
    ],
    skills: ["Python", "PostgreSQL", "Data"],
  },
];

export const techStack = {
  Frontend: [
    { title: "HTML", color: "#E34F26", icon: "html5-plain" },
    { title: "CSS", color: "#1572B6", icon: "css3-plain" },
    { title: "TypeScript", color: "#3178C6", icon: "typescript-plain" },
    { title: "React", color: "#61DAFB", icon: "react-original" },
    { title: "React Native", color: "#61DAFB", icon: "react-original" },
    { title: "Expo", color: "#4630EB", icon: "expo-original" },
    { title: "Redux", color: "#764ABC", icon: "redux-original" },
    { title: "Tailwind", color: "#06B6D4", icon: "tailwindcss-original" },
  ],
  Backend: [
    { title: "Node.JS", color: "#339933", icon: "nodejs-plain-wordmark" },
    { title: "Express", color: "#CCCCCC", icon: "express-original" },
    { title: "Python", color: "#3776AB", icon: "python-plain" },
    { title: "FastAPI", color: "#009688", icon: "fastapi-plain" },
    { title: "GraphQL", color: "#E10098", icon: "graphql-plain" },
  ],
  Cloud: [
    { title: "AWS", color: "#FF9900", icon: "amazonwebservices-plain-wordmark" },
  ],
  Database: [
    { title: "MongoDB", color: "#47A248", icon: "mongodb-plain" },
    { title: "DynamoDB", color: "#4053D6", icon: "dynamodb-plain" },
    { title: "PostgreSQL", color: "#4479A1", icon: "postgresql-plain" },
    { title: "MySQL", color: "#4479A1", icon: "mysql-original" },
    { title: "Redis", color: "#DC382D", icon: "redis-plain" },
  ],
  DevOps: [
    { title: "Docker", color: "#2496ED", icon: "docker-plain" },
    { title: "Kubernetes", color: "#326CE5", icon: "kubernetes-plain" },
  ],
};

// Facts that only the AI twin uses (not rendered on the page). Keep these
// strictly true — the twin is told to never go beyond what's written here.
export const twinNotes = {
  name: "Ian Cong",
  headline: "Backend and AI engineer based in Canberra, Australia",
  summary:
    "A backend and AI engineer who builds serverless systems on AWS and ships LLM features to production, and cares about product craft, scalability and code that ages well.",
  careerStart: 2022,
  github: "https://github.com/IanTsung",
  contact: "Use the contact form at the bottom of this site, or email zhaoyan.ian.cong@gmail.com.",
  languages: ["English", "Mandarin Chinese"],
  awards: ["Kate North Prize, Australian National University (2018)"],
};
