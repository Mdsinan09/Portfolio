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
  topics: string[];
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
    topics: ["Cloud & DevOps"],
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
    topics: ["Web development", "AI & ML"],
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
    topics: ["AI & ML", "Accessibility"],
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
  {
    id: "synclab",
    number: "04",
    category: "Collaboration",
    topics: ["Web development"],
    title: "SyncLab collaborative IDE",
    shortDescription:
      "Teams edit, run and review code together in a shared browser workspace.",
    fullDescription:
      "Monaco provides the code editor. React handles the workspace and Docker packages the environment for deployment.",
    technologies: ["React", "Monaco", "Docker"],
    repoUrl: "https://github.com/Mdsinan09/collab-code-editor",
  },
  {
    id: "inbox",
    number: "05",
    category: "Natural language processing",
    topics: ["AI & ML", "Web development"],
    title: "Smart email assistant",
    shortDescription:
      "Classify incoming messages by content using a machine learning model.",
    fullDescription:
      "The React interface sends email text to a Python model through a FastAPI endpoint and presents the predicted category.",
    technologies: ["Python", "FastAPI", "React"],
    repoUrl: "https://github.com/Mdsinan09/email-assistant",
  },
  {
    id: "humanpose",
    number: "06",
    category: "Computer vision",
    topics: ["AI & ML", "Web development"],
    title: "HumanPose exercise analysis",
    shortDescription:
      "Upload a photo or video to check exercise form and get feedback on movements such as squats.",
    fullDescription:
      "OpenCV reads each frame and MediaPipe locates body landmarks. A FastAPI service returns pose scores and feedback to the React interface.",
    technologies: ["MediaPipe", "OpenCV", "FastAPI", "React", "TypeScript"],
    repoUrl: "https://github.com/Mdsinan09/HumanPose",
  },
];

export const SKILLS: Skill[] = [
  {
    name: "OpenCV",
    category: "Computer vision",
    color: "#3776AB",
    iconType: "opencv",
  },
  {
    name: "Tesseract OCR",
    category: "Text recognition",
    color: "#3776AB",
    iconType: "ocr",
  },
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

export interface Credential {
  title: string;
  issuer: string;
  date: string;
  kind: string;
  notes?: string;
  url?: string;
  image?: string;
  featured?: boolean;
  doi?: string;
}
export const credentials: Credential[] = [
  {
    title:
      "AI Assistive Tutor for Visually Impaired Students Using OCR, Voice Assistance and Object Detection",
    kind: "Publications",
    issuer:
      "International Scientific Journal of Engineering and Management · Vol. 5, Issue 6",
    notes:
      "Dr Surekha Byakod, Ranjitha S Shetty, Mohammed Sinan, Bhumika L and Manavi",
    date: "2026-06",
    image: "isjem",
    doi: "10.55041/ISJEM07859",
  },
  {
    image: "oracle",
    featured: true,
    title: "Oracle Cloud Infrastructure Certified Architect Associate",
    issuer: "Oracle",
    date: "2026-12-02",
    kind: "Professional certifications",
    notes: "Valid through 2 December 2028.",
  },
  {
    image: "aws",
    featured: true,
    title: "AWS Cloud Practitioner Essentials",
    issuer: "AWS Training and Certification",
    date: "2026-12-01",
    kind: "Course completions",
  },
  {
    image: "ibm",
    featured: true,
    title: "Artificial Intelligence Fundamentals",
    issuer: "IBM SkillsBuild",
    date: "2024-09-14",
    kind: "Digital badges",
    url: "https://www.credly.com/badges/57751397-b844-4446-a8db-9e42cdc08723",
  },
  {
    title:
      "Multimodal AI Learning Assistant for Visually Impaired Students: Combining Visual Recognition, Text Extraction, and Pedagogical Support",
    issuer:
      "International Journal Research Publication Analysis · Vol. 2, Issue 12",
    kind: "Publications",
    date: "2026-12",
    image: "ijrpa",
    notes: "Mohammed Sinan · Manuscript 5597",
  },
  {
    title: "Tech Triad 2025 · Ideathon",
    issuer: "Dayananda Sagar Academy of Technology and Management",
    kind: "Event participation",
    date: "2025-11-12",
    image: "triad",
    notes: "Participated with team Visionary Coders.",
  },
  {
    title: "HACK.IO · National Level Hackathon",
    issuer: "K. S. School of Engineering and Management",
    kind: "Event participation",
    date: "2025-11-08",
    image: "hackio",
    notes: "Participated on 7–8 November 2025.",
  },
  {
    title: "Quantitative Research",
    issuer: "JPMorgan Chase · Forage",
    kind: "Forage job simulations",
    date: "2026-07-23",
    image: "quant",
    notes: "I modelled commodity prices and analysed credit risk.",
  },
  {
    title: "Technology",
    issuer: "Deloitte · Forage",
    kind: "Forage job simulations",
    date: "2026-07-04",
    image: "technology",
    notes:
      "I normalised data and wrote a software development proposal for a client.",
  },
  {
    title: "Data Analytics",
    issuer: "Deloitte · Forage",
    kind: "Forage job simulations",
    date: "2026-07-21",
    image: "analytics",
    notes: "I analysed data as part of a forensic technology investigation.",
  },
  ...[
    ["Learning CUDA 10 Programming", "2026-10-29", "infosys-cuda"],
    ["Cloud Computing Fundamentals: Security", "2026-04-30", "infosys-cloud"],
    [
      "HandsOn Problem Solving for Machine Learning",
      "2026-04-09",
      "infosys-ml",
    ],
    ["Network Fundamentals 101", "2025-09-22", "infosys-network"],
    ["Java OOPs Concepts", "2024-09-13", "infosys-java"],
    ["Design Thinking", "2026-03-26", "infosys-design"],
    ["2D Animation Course", "2026-09-07", "infosys-animation"],
    ["Sustainability: Waste Reduction", "2026-10-19", "infosys-waste"],
  ].map(([title, date, image]) => ({
    image,
    title,
    date,
    kind: "Course completions",
    issuer: "Infosys Springboard",
  })),
];
