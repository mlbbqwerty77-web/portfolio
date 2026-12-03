export const personal = {
  name: "Giorgi Apridonidze",
  github: "https://github.com/Apridonidze",
  email: "",
  linkedin: "",
  upwork: "",
  resume: "",
};
export const experience = [
  {
    role: "Full-Stack Developer",
    project: "Business Intelligence & Automation SaaS",
    platform: "Upwork",
    period: "FEB 2025 — FEB 2025",
    description:
      "Designed and developed a simulated multi-tenant SaaS platform for business intelligence, data collection, AI communication, and workflow automation.",
    responsibilities: [
      "Architected frontend and backend services using Next.js, Node.js, and FastAPI.",
      "Built concurrent scraping systems with proxy rotation, session management, and failure recovery.",
      "Implemented distributed task queues, background workers, and scheduled jobs using Redis and BullMQ.",
      "Developed data extraction, normalization, enrichment, and deduplication pipelines.",
      "Integrated AI voice bots with Telnyx for automated calling and conversation analysis.",
      "Built real-time analytics and monitoring dashboards using WebSockets.",
      "Implemented RBAC, JWT authentication, Stripe subscriptions, and API security.",
      "Established automated testing, Docker deployments, and health monitoring.",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "FastAPI",
      "Redis",
      "BullMQ",
      "WebSockets",
      "Telnyx",
      "Stripe",
      "MongoDB",
      "Git",
      "Docker",
    ],
  },
];
export const projects = [
  {
    name: "Business Intelligence & Automation Platform",
    category: "SAAS / BUSINESS AUTOMATION",
    description:
      "A multi-tenant platform for business discovery, data processing, automated outreach, and AI-powered communication workflows.",
    technologies: [
      "Next.js",
      "Node.js",
      "TypeScript",
      "Redis",
      "BullMQ",
      "MongoDB",
      "Telnyx",
      "WebSockets",
      "Stripe",
    ],
    icon: "layers",
  },
  {
    name: "Instagram Scraping Infrastructure",
    category: "BACKEND / DATA ENGINEERING",
    description:
      "A concurrent data extraction system with background workers, proxy management, session handling, retry mechanisms, and automated task processing.",
    technologies: ["Python", "FastAPI", "MongoDB", "Redis"],
    icon: "database",
  },
  {
    name: "E-Commerce Platform",
    category: "FULL-STACK DEVELOPMENT",
    description:
      "An e-commerce application featuring product management, authentication, payment processing, order management, and real-time customer support.",
    technologies: ["React", "Node.js", "Stripe", "WebSockets"],
    icon: "store",
  },
  {
    name: "Job Recruitment Platform",
    category: "FULL-STACK DEVELOPMENT",
    description:
      "A recruitment platform supporting recruiter and applicant accounts, job listings, applicant profiles, application management, and recruitment workflows.",
    technologies: [],
    icon: "users",
  },
  {
    name: "Theoretical Examination Platform",
    category: "EDUCATIONAL SOFTWARE",
    description:
      "An interactive examination application featuring multimedia questions, audio explanations, saved questions, and examination workflows.",
    technologies: [],
    icon: "book",
  },
];
export const skills = [
  [
    "Frontend",
    "Next.js, React.js, TypeScript, JavaScript, HTML5, CSS3, Context API, Recharts",
  ],
  [
    "Backend",
    "Node.js, Express.js, Python, FastAPI, REST APIs, WebSockets, Webhooks, Third-Party APIs, JWT, OAuth, RBAC",
  ],
  ["Databases", "MySQL, MongoDB, Redis"],
  [
    "Scraping & Automation",
    "Playwright, Cheerio, Axios, Proxy Management, Session Management, Cookies, Concurrent Scraping, Data Processing",
  ],
  ["AI & Voice", "AI APIs, Telnyx, AI Voice Bots, Automated Calling Workflows"],
  [
    "Queues & Background Jobs",
    "BullMQ, Redis, Background Workers, Scheduled Tasks, Retry Mechanisms",
  ],
  [
    "APIs & Integrations",
    "Google Places API, Telnyx, Stripe, SendGrid, Third-Party APIs",
  ],
  [
    "Tools & DevOps",
    "Git, GitHub, Docker, Docker Compose, Netlify, Railway, Vercel, Postman",
  ],
].map(([name, items]) => ({ name, items: items.split(", ") }));
export const expertise = [
  [
    "Full-Stack & SaaS Development",
    [
      "Full-stack web application and SaaS development",
      "MVP development for startups and businesses",
      "Frontend development based on Figma designs",
      "Responsive and interactive user interfaces",
      "Admin dashboards, analytics platforms, and internal tools",
      "Development and maintenance of existing applications",
      "Backend architecture and database design",
    ],
  ],
  [
    "Web Scraping & Data Processing",
    [
      "Web scraping and automated data extraction",
      "Concurrent scraping systems processing up to 20,000 users",
      "Publicly accessible data extraction from Instagram and Facebook",
      "Google business and review data collection",
      "Location-based business discovery using Google Places API",
      "Proxy rotation, session management, cookies, and request handling",
      "Data normalization, validation, enrichment, and deduplication",
      "Retry mechanisms, rate limiting, and failure recovery",
      "Automated data collection and processing pipelines",
    ],
  ],
  [
    "AI & Business Automation",
    [
      "AI voice bots for inbound and outbound business calls",
      "Telnyx integration, call handling, conversation flows, and fallback logic",
      "AI-powered data processing and application features",
      "Automated lead generation and outreach systems",
      "Automated email, SMS, and voice communication workflows",
      "Workflow automation connecting databases, external APIs, and CRM systems",
      "Automation of repetitive business operations",
    ],
  ],
  [
    "Backend & System Architecture",
    [
      "REST API development and third-party API integrations",
      "Background job processing and distributed task queues",
      "Concurrent workers, scheduled tasks, and retry mechanisms",
      "Redis caching and database query optimization",
      "Real-time communication using WebSockets",
      "Authentication and authorization using JWT, RBAC, and OAuth",
      "Stripe payment integration and subscription management",
      "API security, input validation, and error handling",
      "Unit and integration testing",
      "Docker-based deployments and service monitoring",
    ],
  ],
];
export const principles = [
  "Writing structured, readable, and maintainable code.",
  "Selecting technologies based on project requirements.",
  "Considering performance, security, and scalability during development.",
  "Maintaining clear communication throughout the project.",
  "Identifying technical issues and proposing practical solutions.",
  "Taking responsibility for implementation, testing, and deployment.",
  "Documenting code and technical decisions where necessary.",
];
export const certifications = [
  {
    name: "Relational Databases Certification",
    provider: "freeCodeCamp",
    issued: "December 2024",
    expiration: "",
    url: "",
    description:
      "Earned freeCodeCamp’s Relational Databases Certification by completing five practical projects and passing a 50-question certification exam, demonstrating proficiency in relational database management, SQL, Bash scripting, and version control.",
    skills: [
      "PostgreSQL",
      "SQL queries, joins, and aggregations",
      "Database normalization",
      "Primary and foreign keys",
      "Database constraints",
      "Bash scripting",
      "Git",
      "Relational database management",
    ],
  },
  {
    name: "Certified Full-Stack Developer Curriculum",
    provider: "freeCodeCamp",
    issued: "January 2025",
    expiration: "",
    url: "",
    description:
      "Completed freeCodeCamp’s Certified Full-Stack Developer Curriculum, covering modern web development, frontend and backend engineering, database management, and software development fundamentals through hands-on projects and practical coding challenges.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Node.js",
      "Express.js",
      "REST APIs",
      "SQL",
      "Debugging",
      "Software testing",
      "Algorithmic problem-solving",
    ],
  },
];
