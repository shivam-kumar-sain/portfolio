export type ExperienceItem = {
  id: string;
  company: string;
  monogram: string;
  role: string;
  period: string;
  current?: boolean;
  summary: string;
  stack: string[];
  highlights: string[];
  accent: "gold" | "sage" | "saffron";
};

export const experience: ExperienceItem[] = [
  {
    id: "national-book-trust",
    company: "National Book Trust",
    monogram: "NBT",
    role: "Software Engineer",
    period: "December 2025 — Present",
    current: true,
    summary:
      "Backend engineering for the National Digital Library — book discovery, access, content delivery, and intelligent retrieval.",
    stack: ["Python", "FastAPI", "PostgreSQL", "Redis", "Kafka", "REST APIs", "Semantic Search"],
    highlights: [
      "Develop FastAPI backend services for the National Digital Library platform.",
      "Build book management, search, user access, and content delivery APIs.",
      "Design and optimize PostgreSQL schemas and SQL queries.",
      "Implement Redis caching across reading and discovery paths.",
      "Implement Kafka-based asynchronous processing and background jobs.",
      "Develop semantic search and RAG capabilities using embeddings and search infrastructure.",
    ],
    accent: "gold",
  },
  {
    id: "thinkapace",
    company: "Thinkapace Consulting",
    monogram: "TC",
    role: "Python Developer",
    period: "March 2025 — November 2025",
    summary:
      "NLP-driven document intelligence and data pipelines, alongside Django APIs for CRM workflows.",
    stack: ["Python", "NLP", "Pandas", "NumPy", "Django", "REST APIs", "SQL"],
    highlights: [
      "Developed NLP-based resume parsing solutions.",
      "Applied spaCy and transformer-based techniques to document understanding.",
      "Built HR and payroll data-processing pipelines with Pandas and NumPy.",
      "Developed Django REST APIs for CRM integrations.",
      "Optimized database schemas and SQL queries.",
    ],
    accent: "sage",
  },
  {
    id: "crewman",
    company: "Crewman Solution Pvt. Ltd.",
    monogram: "CS",
    role: "Full Stack Developer",
    period: "March 2024 — December 2024",
    summary:
      "Full-stack product development for a CRM platform — from interface to access-controlled backend.",
    stack: ["Python", "FastAPI", "Django", "Next.js", "PostgreSQL", "REST APIs", "RBAC"],
    highlights: [
      "Developed a CRM platform using Next.js and a Python backend.",
      "Implemented authentication and role-based access control.",
      "Optimized PostgreSQL queries and indexes.",
      "Built lead management, reporting, and workflow automation.",
    ],
    accent: "saffron",
  },
  {
    id: "cloudshope",
    company: "CloudShope Technologies",
    monogram: "CST",
    role: "Full Stack Developer",
    period: "February 2022 — March 2024",
    summary:
      "Backend and platform work across messaging, telephony automation, and cloud-hosted business applications.",
    stack: [
      "Python",
      "PHP",
      "Laravel",
      "Redis",
      "Kafka",
      "Elasticsearch",
      "AWS",
      "WhatsApp API",
    ],
    highlights: [
      "Developed backend APIs and business application services.",
      "Implemented Redis caching across application services.",
      "Implemented Kafka messaging and Elasticsearch indexing.",
      "Built WhatsApp messaging and automated calling workflows.",
      "Deployed and maintained cloud applications on AWS.",
      "Collaborated with junior developers and contributed to coding standards.",
    ],
    accent: "sage",
  },
];
