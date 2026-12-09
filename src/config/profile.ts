export type EducationItem = {
  degree: string;
  field?: string;
  detail: string;
  status: string;
};

export type SocialPlatform = "linkedin" | "github" | "leetcode";

export type SocialLink = {
  id: SocialPlatform;
  label: string;
  href: string;
};

export const profileLinks = {
  linkedin: "",
  github: "",
  leetcode: "",
};

export const profile = {
  name: "Shivam Kumar",
  firstName: "Shivam",
  initials: "SK",
  role: "Python Full Stack Developer",
  disciplines: ["Python Full Stack Developer", "Backend Engineer", "AI / GenAI Engineer"],
  experience: "4+ years",
  experienceShort: "4+",
  location: "Noida, India",
  email: "shivamkumar6399029@gmail.com",
  phone: "+91 63990 29929",
  phoneHref: "+916399029929",
  organization: "National Book Trust",
  organizationContext: "Ministry of Education, Government of India",
  currentTitle: "Software Engineer",
  resumeRoute: "/resume",
  resumeFile: "/Shivam-Kumar-Resume.pdf",
  resumeFileName: "Shivam-Kumar-Resume.pdf",
  heroTitle: ["Engineering Scalable Systems.", "Building Intelligent Experiences."],
  heroSubtitle:
    "Hi, I'm Shivam Kumar — a Python Full Stack Developer and AI Engineer passionate about backend architecture, distributed systems, and intelligent software solutions.",
  heroSupporting:
    "Building scalable applications, engineering robust APIs, and exploring the possibilities of Generative AI.",
  summary:
    "I am a Python Full Stack Developer with 4+ years of experience building scalable backend systems, enterprise applications, REST APIs, automation platforms, and AI-powered solutions. My expertise includes Python, FastAPI, Django, PostgreSQL, Redis, Kafka, Elasticsearch, React, Next.js, and modern AI technologies. I enjoy designing backend architectures, optimizing databases, developing distributed systems, and integrating AI capabilities into real-world applications. Currently, I am working on digital library infrastructure while exploring advanced AI engineering, Generative AI, RAG, semantic search, and multi-tenant SaaS architectures.",
  philosophy:
    "Great software is not just about writing code. It's about building systems that are scalable, maintainable, secure, and capable of solving real-world problems.",
  education: [
    {
      degree: "B.Tech in Computer Science",
      detail: "Currently pursuing · Expected 2027",
      status: "In progress",
    },
    {
      degree: "Diploma in Computer Science and Engineering",
      detail: "Computer science foundations",
      status: "Completed",
    },
  ] satisfies EducationItem[],
  highlights: [
    { label: "4+ Years Experience", detail: "Shipping production software" },
    { label: "Python & Backend Engineering", detail: "FastAPI · Django · APIs" },
    { label: "Full Stack Development", detail: "React · Next.js · TypeScript" },
    { label: "AI / GenAI Engineering", detail: "RAG · NLP · Semantic search" },
  ],
  focusAreas: [
    "Scalable backend systems",
    "REST API architecture",
    "Enterprise applications",
    "Database design & optimization",
    "Distributed systems",
    "Asynchronous processing",
    "Cloud infrastructure",
    "AI integrations",
    "NLP & semantic search",
    "RAG & LLM applications",
  ],
  footerLine:
    "Engineering systems that stay clear under pressure — and experiences that feel effortless.",
};

export const socialLinks: SocialLink[] = (
  [
    { id: "linkedin", label: "LinkedIn", href: profileLinks.linkedin },
    { id: "github", label: "GitHub", href: profileLinks.github },
    { id: "leetcode", label: "LeetCode", href: profileLinks.leetcode },
  ] satisfies SocialLink[]
).filter((link) => link.href.length > 0);

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "architecture", label: "Architecture" },
  { id: "contact", label: "Contact" },
] as const;

export type NavItem = (typeof navItems)[number];
