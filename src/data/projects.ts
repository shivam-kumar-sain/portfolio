export type ProjectMetric = {
  value: string;
  label: string;
  note?: string;
};

export type Project = {
  id: string;
  index: string;
  title: string;
  category: string;
  status: string;
  description: string;
  stack: string[];
  highlights: string[];
  metric?: ProjectMetric;
  visual: "library" | "telephony" | "chatbot" | "social";
  flagship?: boolean;
};

export const projects: Project[] = [
  {
    id: "national-digital-library",
    index: "01",
    title: "National Digital Library Platform",
    category: "Digital public infrastructure",
    status: "Professional Project",
    description:
      "Backend infrastructure for a large-scale digital library platform supporting book discovery, digital content delivery, and multilingual reading experiences.",
    stack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "Kafka",
      "Semantic Search",
      "RAG",
    ],
    highlights: [
      "Backend REST API development",
      "Book management and catalog workflows",
      "Search and discovery experiences",
      "Database schema optimization",
      "Redis caching for retrieval paths",
      "Kafka asynchronous processing",
      "Semantic search infrastructure",
      "AI-powered content discovery",
    ],
    visual: "library",
    flagship: true,
  },
  {
    id: "cloud-telephony-saas",
    index: "02",
    title: "Cloud Telephony & Contact Center SaaS",
    category: "Cloud communications",
    status: "In Development",
    description:
      "A multi-tenant cloud telephony and contact center platform built using FreeSWITCH and a modern Python microservices architecture.",
    stack: [
      "Python",
      "FastAPI",
      "React",
      "PostgreSQL",
      "Redis",
      "Kafka",
      "Elasticsearch",
      "FreeSWITCH",
      "SIP",
      "Docker",
    ],
    highlights: [
      "Multi-tenant SaaS architecture",
      "Authentication services",
      "Tenant management",
      "User management",
      "Role-based access control",
      "SIP-based voice communication",
      "FreeSWITCH integration",
      "Microservices architecture",
      "Docker containerization",
      "Event-driven processing",
    ],
    visual: "telephony",
  },
  {
    id: "ai-chatbot",
    index: "03",
    title: "AI Chatbot",
    category: "Applied AI",
    status: "Case Study",
    description:
      "An AI chatbot application with NLP-based intent detection and conversational management.",
    stack: ["FastAPI", "Next.js", "Tailwind CSS", "PostgreSQL", "NLP"],
    highlights: [
      "NLP intent detection",
      "Conversation management",
      "REST APIs",
      "Asynchronous request handling",
      "Chat history",
      "User session management",
    ],
    metric: {
      value: "80%",
      label: "intent accuracy",
      note: "Evaluated on 200 test queries",
    },
    visual: "chatbot",
  },
  {
    id: "social-connector",
    index: "04",
    title: "Social Media Connector Platform",
    category: "Platform engineering",
    status: "Case Study",
    description:
      "A centralized platform for managing connected social media accounts and publishing workflows.",
    stack: [
      "Python",
      "Django",
      "PostgreSQL",
      "Next.js",
      "Tailwind CSS",
      "Redis",
      "Kafka",
      "Elasticsearch",
    ],
    highlights: [
      "Centralized dashboard",
      "Social media account management",
      "Post scheduling",
      "Asynchronous publishing",
      "Search and analytics",
      "Role-based access control",
      "Social media API integrations",
    ],
    visual: "social",
  },
];

export const featuredProjects = projects.filter((project) => project.flagship);
export const secondaryProjects = projects.filter((project) => !project.flagship);
