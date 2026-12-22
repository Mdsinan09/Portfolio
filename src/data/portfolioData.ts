export interface Project {
  id: string;
  number: string;
  category: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  repoUrl: string;
  liveUrl?: string;
}

export interface Skill {
  name: string;
  category: string;
  color: string;
  iconType: string;
}

export const PERSONAL_INFO = {
  name: "MOHAMMED SINAN",
  role: "Aspiring Software Engineer",
  email: "mohammedsinan9705@gmail.com",
  status: "Available for roles",
  resumePath: "/resume.pdf",
  socials: {
    github: "https://github.com/Mdsinan09",
    linkedin: "https://www.linkedin.com/in/mdsinan09/",
    instagram: "https://www.instagram.com/mdsinan09/",
    x: "https://x.com/mdsinan09",
  },
  education: {
    degree: "BE in Computer Science & Design",
    period: "2023 – 2027 (expected)",
    focus:
      "Full-stack engineering, distributed systems, developer tooling, and applied AI.",
  },
  quote: {
    text: "If you don't take risks, you can't create a future.",
    author: "Monkey D. Luffy, One Piece",
  },
};

export const PROJECTS: Project[] = [
  {
    id: "cloud-platform",
    number: "01",
    category: "Cloud & DevOps",
    title: "Multi-region deployment platform",
    shortDescription:
      "A GitHub push deploys an app to two Kubernetes clusters. If a health check fails, the platform rolls back the release.",
    fullDescription:
      "A BullMQ worker sends deployments to both regions in parallel. The platform stores earlier deployment manifests for recovery, tracks cluster health with Prometheus and routes traffic through a Cloudflare Worker.",
    technologies: [
      "Kubernetes",
      "BullMQ",
      "Prometheus",
      "Cloudflare Workers",
      "Docker",
    ],
    repoUrl:
      "https://github.com/Mdsinan09/Cloud-Native-Multi-Region-Deployment-Platform",
  },
  {
    id: "api-testing",
    number: "02",
    category: "Developer tools",
    title: "AI-powered API testing & mocking",
    shortDescription:
      "Upload an OpenAPI or Swagger file to get working mock endpoints. Frontend teams can test requests before the backend is ready.",
    fullDescription:
      "The API stores schemas in PostgreSQL. It uses OpenAI to generate sample responses and falls back to a local generator if the request times out. A built-in tester lets developers inspect the returned JSON.",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "PostgreSQL",
      "OpenAI API",
      "Sequelize",
    ],
    repoUrl: "https://github.com/Mdsinan09/api-mock-platform",
    liveUrl: "https://api-mock-platform.vercel.app/",
  },
  {
    id: "assistive-tutor",
    number: "03",
    category: "Accessibility & AI",
    title: "AI tutor for visually impaired students",
    shortDescription:
      "Students can locate a book on their desk, hear a printed lesson read aloud and ask questions by voice.",
    fullDescription:
      "A camera tracks study materials and gives spoken directions. OpenCV and Tesseract extract text from the page so Gemini can answer questions using the lesson. A 2D view mirrors the desk layout.",
    technologies: ["Python", "PyTorch", "OpenCV", "Tesseract OCR", "Gemini"],
    repoUrl: "https://github.com/Mdsinan09/AI-Assistive-Tutor",
    liveUrl: "https://ai-assistive-tutor.vercel.app/",
  },
];

export const SKILLS: Skill[] = [
  { name: "AWS", category: "EC2, S3, RDS", color: "#ffb53f", iconType: "aws" },
  {
    name: "Python",
    category: "Core / AI",
    color: "#3776AB",
    iconType: "python",
  },
  {
    name: "TypeScript",
    category: "Type Systems",
    color: "#3178C6",
    iconType: "typescript",
  },
  {
    name: "JavaScript",
    category: "Modern ES6+",
    color: "#F7DF1E",
    iconType: "javascript",
  },
  {
    name: "C / C++",
    category: "DSA & Systems",
    color: "#00599C",
    iconType: "cpp",
  },
  { name: "Java", category: "OOP / JVM", color: "#ED8B00", iconType: "java" },
  { name: "Go", category: "Concurrency", color: "#00ADD8", iconType: "go" },
  {
    name: "React",
    category: "Component UI",
    color: "#61DAFB",
    iconType: "react",
  },
  {
    name: "Next.js",
    category: "SSR / Edge",
    color: "#000000",
    iconType: "nextjs",
  },
  {
    name: "Tailwind CSS",
    category: "Design Systems",
    color: "#06B6D4",
    iconType: "tailwind",
  },
  {
    name: "Node.js",
    category: "Runtime Engine",
    color: "#5FA04E",
    iconType: "nodejs",
  },
  {
    name: "FastAPI",
    category: "High Perf APIs",
    color: "#009688",
    iconType: "fastapi",
  },
  {
    name: "Django",
    category: "Backend Framework",
    color: "#092E20",
    iconType: "django",
  },
  {
    name: "PyTorch",
    category: "Deep Learning",
    color: "#EE4C2C",
    iconType: "pytorch",
  },
  {
    name: "PostgreSQL",
    category: "Relational SQL",
    color: "#4169E1",
    iconType: "postgresql",
  },
  {
    name: "MongoDB",
    category: "Document Store",
    color: "#47A248",
    iconType: "mongodb",
  },
  {
    name: "Redis",
    category: "Cache & Queues",
    color: "#DC382D",
    iconType: "redis",
  },
  {
    name: "Docker",
    category: "Containers",
    color: "#2496ED",
    iconType: "docker",
  },
  {
    name: "Kubernetes",
    category: "Orchestration",
    color: "#326CE5",
    iconType: "kubernetes",
  },
  {
    name: "Git & GitHub",
    category: "CI/CD & VCS",
    color: "#F05032",
    iconType: "git",
  },
];

export const CERTIFICATIONS = [
  [
    "JPMorgan · Quantitative Research",
    "I modelled commodity prices and analysed credit risk.",
  ],
  [
    "Deloitte · Technology",
    "I normalised data and wrote a software development proposal for a client.",
  ],
  [
    "Deloitte · Data Analytics",
    "I analysed data as part of a forensic technology investigation.",
  ],
];
