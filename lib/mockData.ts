import { ProjectItem, SkillItem, ExperienceItem, EducationItem, CertificationItem } from '@/types';

export const PERSONAL_INFO = {
  name: "NANDANA PRABHAKARAN",
  role: "Creative Developer & AI/ML Engineer",
  subtitles: [
    "Full-Stack Web Developer",
    "AI & Machine Learning Specialist",
    "Computer Vision & Deep Learning Enthusiast",
    "Interactive Web Designer"
  ],
  email: "nandanaprabha24@gmail.com",
  phone: "+91-8848675500",
  location: "Mandya, Karnataka, India",
  linkedin: "https://linkedin.com/in/nandana-prabhakaran-7a3319387",
  github: "https://github.com/nandana67",
  resumeUrl: "/resume.pdf",
  image: "https://github.com/nandana67.png",
  bio: `Computer Science student specializing in Artificial Intelligence and Machine Learning with strong proficiency in Python and Data Structures & Algorithms. Experienced in building AI-driven applications including computer vision face recognition systems and real-time financial data analysis platforms. Passionate about solving complex problems and developing scalable intelligent systems.`,
  shortPhilosophy: "Building high-performance digital experiences where clean software architecture meets aesthetic creative technology.",
  stats: [
    { label: "YEARS LEARNING", value: "03+" },
    { label: "COMPLETED PROJECTS", value: "10+" },
    { label: "CORE TECH STACK", value: "12+" },
    { label: "PASSION FOR AI", value: "100%" }
  ]
};

export const MOCK_PROJECTS: ProjectItem[] = [
  {
    id: "proj-health-pulse",
    title: "Health Pulse — Healthcare Patient Management System",
    description: "Designed and built a full-stack web application to digitize and simplify hospital patient record management. Features secure role-based authentication, medical history tracking, optimized MySQL database queries, and administrative staff workflow automation.",
    category: "Full Stack",
    image: "/images/projects/health-pulse.jpg",
    githubUrl: "https://github.com/nandana67/health-pulse",
    liveUrl: "https://health-pulse-demo.vercel.app",
    featured: true,
    tags: ["React", "Node.js", "MySQL", "JavaScript", "HTML5/CSS3", "REST API"],
    createdAt: "2025-01-15"
  },
  {
    id: "proj-wealth-sense",
    title: "Wealth Sense — Stock & Crypto Analysis Platform",
    description: "Full-stack financial web application to track and analyze real-time stock and cryptocurrency market data. Implemented secure OTP authentication, backend validation in Python, live market data API integrations, and interactive visual charts.",
    category: "AI & Data Science",
    image: "/images/projects/wealth-sense.jpg",
    githubUrl: "https://github.com/nandana67/wealth-sense",
    liveUrl: "https://wealth-sense.vercel.app",
    featured: true,
    tags: ["Python", "Flask", "React", "Chart.js", "REST APIs", "Cryptocurrency"],
    createdAt: "2024-11-20"
  },
  {
    id: "proj-face-rec-attendance",
    title: "AI-Based Face Recognition Attendance System",
    description: "Intelligent biometric attendance management system using computer vision to automate student presence tracking. Implemented face detection and recognition using Python & OpenCV, database records logging, and automated report generation.",
    category: "AI & ML",
    image: "/images/projects/face-recognition.jpg",
    githubUrl: "https://github.com/nandana67/face-recognition-attendance",
    liveUrl: "https://face-rec-demo.vercel.app",
    featured: true,
    tags: ["Python", "OpenCV", "Machine Learning", "MySQL", "Computer Vision"],
    createdAt: "2024-08-10"
  },
  {
    id: "proj-beml-portal",
    title: "BEML Enterprise Web Portal & Management System",
    description: "Responsive enterprise web platform designed during internship at BEML Limited, Mysore. Focuses on modular UI components, structured layouts, high usability, and efficient data processing workflows for industrial applications.",
    category: "Full Stack",
    image: "/images/projects/beml-portal.jpg",
    githubUrl: "https://github.com/nandana67/beml-web-portal",
    liveUrl: "#",
    featured: true,
    tags: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js"],
    createdAt: "2026-02-01"
  },
  {
    id: "proj-government-scheme-recommendation",
    title: "Agentic AI Powered Government Scheme Recommendation",
    description: "An AI-powered government scheme recommendation and guidance platform that helps citizens discover welfare schemes based on their personal profiles and eligibility.",
    category: "AI & ML",
    image: "",
    featured: true,
    tags: ["Python", "Flask", "MySQL", "RAG", "LLM", "Vector Search"],
    tagline: "Making public welfare discovery more personal, understandable, and accessible.",
    problem: "Citizens often struggle to identify suitable government schemes because information is scattered across multiple portals, eligibility criteria can be difficult to understand, and language or digital-literacy barriers make online applications challenging.",
    solution: "The platform centralizes scheme information and provides personalized recommendations, eligibility verification, conversational assistance, and guided application support in one user-friendly web experience.",
    features: [
      "Personalized government scheme recommendations",
      "Eligibility verification and matching",
      "Retrieval-Augmented Generation (RAG)",
      "Large Language Model (LLM) integration",
      "Vector-based semantic search",
      "AI chatbot for conversational assistance",
      "Multilingual assistance",
      "Application and document guidance",
      "Scheme information retrieval",
      "Deadline notification support"
    ],
    stackGroups: [
      { label: "Frontend", items: ["HTML", "CSS", "JavaScript"] },
      { label: "Backend", items: ["Python", "Flask"] },
      { label: "Database", items: ["MySQL"] },
      { label: "AI / ML", items: ["LLMs", "RAG", "NLP", "Vector Search", "Recommendation Engine", "Eligibility Matching"] }
    ],
    workflow: [
      "Personal profile or query",
      "Eligibility analysis",
      "RAG retrieval",
      "Vector search",
      "LLM processing",
      "Recommendation engine",
      "AI chatbot guidance"
    ],
    contribution: "Worked in an AI, backend, and project-development role by designing the recommendation workflow, integrating RAG and LLM-based processing, implementing eligibility matching, connecting the backend with the database, and developing the web-based interaction flow.",
    outcome: "Designed to reduce the time and effort required to search for government welfare schemes, improve awareness and accessibility, provide personalized recommendations, and simplify the process of understanding eligibility and applications.",
    galleryLabel: "Project screenshots and demo views will be added here.",
    createdAt: "2026-08-01"
  }
];

export const MOCK_SKILLS: SkillItem[] = [
  // Programming
  { id: "sk-1", name: "Python", category: "programming", level: "Advanced", icon: "code" },
  { id: "sk-2", name: "Java", category: "programming", level: "Intermediate", icon: "code" },
  { id: "sk-3", name: "JavaScript (ES6+)", category: "programming", level: "Advanced", icon: "code" },
  { id: "sk-4", name: "TypeScript", category: "programming", level: "Intermediate", icon: "code" },
  { id: "sk-5", name: "Data Structures & Algorithms", category: "programming", level: "Advanced", icon: "cpu" },

  // Web Development
  { id: "sk-6", name: "React.js", category: "web", level: "Advanced", icon: "layout" },
  { id: "sk-7", name: "Next.js", category: "web", level: "Intermediate", icon: "globe" },
  { id: "sk-8", name: "Node.js", category: "web", level: "Intermediate", icon: "server" },
  { id: "sk-9", name: "HTML5 / CSS3", category: "web", level: "Advanced", icon: "file-code" },
  { id: "sk-10", name: "Tailwind CSS", category: "web", level: "Advanced", icon: "feather" },

  // AI & ML
  { id: "sk-11", name: "Machine Learning", category: "aiml", level: "Intermediate", icon: "brain" },
  { id: "sk-12", name: "Artificial Intelligence", category: "aiml", level: "Intermediate", icon: "bot" },
  { id: "sk-13", name: "OpenCV / Computer Vision", category: "aiml", level: "Intermediate", icon: "eye" },
  { id: "sk-14", name: "Chart.js & Data Viz", category: "aiml", level: "Advanced", icon: "bar-chart" },

  // Database & Cloud
  { id: "sk-15", name: "MySQL", category: "database", level: "Advanced", icon: "database" },
  { id: "sk-16", name: "Cloud Computing Basics", category: "database", level: "Familiar", icon: "cloud" },

  // Tools & Soft Skills
  { id: "sk-17", name: "Git & GitHub", category: "tools", level: "Advanced", icon: "git-branch" },
  { id: "sk-18", name: "VS Code", category: "tools", level: "Advanced", icon: "terminal" },
  { id: "sk-19", name: "Problem Solving & Critical Thinking", category: "soft", level: "Advanced", icon: "zap" },
  { id: "sk-20", name: "Team Collaboration & Leadership", category: "soft", level: "Advanced", icon: "users" }
];

export const MOCK_EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-beml",
    company: "BEML Limited",
    role: "Software Development Intern",
    location: "Mysore, Karnataka",
    startDate: "July",
    endDate: "August",
    description: "Assisting in designing and engineering a full enterprise web application for BEML Limited. Responsibilities include building responsive UI components, developing Python backend services, integrating frontend modules with backend REST endpoints, and optimizing SQLite data workflows.",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "SQLite", "Python (Backend)"],
    achievements: [
      "Building a production web portal for BEML enterprise operations",
      "Created reusable modular frontend components improving load efficiency by 30%",
      "Collaborated with senior software engineers on system architecture"
    ]
  },
];

export const MOCK_EDUCATION: EducationItem[] = [
  {
    id: "edu-mit",
    institution: "Maharaja Institute of Technology, Mysore",
    degree: "Bachelor of Technology (B.Tech)",
    field: "Computer Science & Engineering (Specialization in AI & ML)",
    startYear: "July 2023",
    endYear: "2027 (Expected)",
    cgpa: "9 CGPA",
    description: "Affiliated with VTU. Specialized coursework in Data Structures & Algorithms, Artificial Intelligence, Machine Learning, Computer Vision, Database Management Systems, and Web Engineering."
  }
];

export const MOCK_CERTIFICATIONS: CertificationItem[] = [
  {
    id: "cert-1",
    title: "Advanced Java",
    issuer: "LearnQuest (Coursera)",
    date: "December 2025"
  },
  {
    id: "cert-2",
    title: "Cyber Security Technologies",
    issuer: "University of Illinois (Coursera)",
    date: "2024"
  },
  {
    id: "cert-3",
    title: "Developing Front-End Apps with React",
    issuer: "IBM (Coursera)",
    date: "2024"
  },
  {
    id: "cert-4",
    title: "AWS Cloud Practitioner Essentials",
    issuer: "Amazon Web Services (AWS)",
    date: "2024"
  },
  {
    id: "cert-5",
    title: "Qualified Grade 3 Electronic Keyboard Examination",
    issuer: "Trinity College of Music, London",
    date: "Certified"
  },
  {
    id: "cert-6",
    title: "Certified Beautician Course",
    issuer: "Rotery, Mandya",
    date: "2023"
  }
];
