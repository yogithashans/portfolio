export const profile = {
  name: "Yogitha Shanmugam",
  firstName: "Yogitha",
  location: "Chennai, India",
  email: "yogithashans@gmail.com",
  phone: "+91 6381922684",
  linkedin: "https://linkedin.com/in/yogitha-shanmugam",
  github: "https://github.com/yogithashans",
  photo: `${import.meta.env.BASE_URL}profile-img.jpg`,
  // Put your PDF in /public and set this to `${import.meta.env.BASE_URL}resume.pdf`
  // to show the "Resume" button.
  resumeUrl: "",
};

const CAREER_START = new Date(2023, 10, 1); // Nov 2023
const now = new Date();
const months =
  (now.getFullYear() - CAREER_START.getFullYear()) * 12 +
  (now.getMonth() - CAREER_START.getMonth());
export const yearsOfExperience = Math.floor(months / 12);

export type Project = {
  name: string;
  domain: string;
  spotlight: string;
  strengths: string[];
  contributions: string[];
  tech: string[];
};

export const projects: Project[] = [
  {
    name: "Skolasti",
    domain: "Online course platform",
    spotlight: "Every plan gets the right features, controlled from one place.",
    strengths: [
      "Feature flags",
      "Design system",
      "Cross-platform"
    ],
    contributions: [
      "Implementing a central feature flag system with Higher-Order Components for plan-based access",
      "Developing responsive, cross-platform UI in a shared Tamagui design system",
      "Handling media and file uploads with Azure Blob Storage"
    ],
    tech: [
      "React",
      "Tamagui",
      "Redux",
      "REST APIs",
      "Jest",
      "Azure Blob"
    ]
  },
  {
    name: "Blackdart",
    domain: "AI-powered enterprise dashboard",
    spotlight: "I owned the Admin and Customer dashboards, from wireframe to integration.",
    strengths: [
      "Ownership",
      "Wireframes to integration",
      "Real-time"
    ],
    contributions: [
      "Owned the Admin and Customer dashboards, working on the user flows and wireframes",
      "Integrated GraphQL APIs, with instant updates through Pusher JS and no page refresh",
      "Kept large datasets fast with memoisation, lazy loading and efficient state management",
      "Validated AI-generated code and improved its quality through prompt engineering"
    ],
    tech: [
      "React",
      "TypeScript",
      "Tailwind",
      "Redux",
      "GraphQL",
      "Vite"
    ]
  },
  {
    name: "GeneAura",
    domain: "Healthcare · Genetics lab",
    spotlight: "I started by building these dashboards and went on to own them.",
    strengths: [
      "Ownership",
      "Access control",
      "Responsive"
    ],
    contributions: [
      "Developed Admin, Customer and Partner dashboards, and later took ownership of all of them",
      "Secured each role with role-based access control",
      "Integrated GraphQL with backend-driven sorting and pagination",
      "Made the Customer and Partner views fully mobile-responsive"
    ],
    tech: [
      "React",
      "TypeScript",
      "Tailwind",
      "Redux",
      "GraphQL",
      "Framer Motion"
    ]
  },
  {
    name: "NTL Management Suite",
    domain: "Corporate transport",
    spotlight: "One transport product, on the web and on the phone.",
    strengths: [
      "Web + mobile",
      "Maps",
      "APIs"
    ],
    contributions: [
      "Designed responsive web interfaces with React and Redux",
      "Added location selection with Google Maps",
      "Contributed to the Android and iOS apps with React Native"
    ],
    tech: [
      "React",
      "React Native",
      "TypeScript",
      "Redux",
      "MUI",
      "Ant Design"
    ]
  },
  {
    name: "Splendid",
    domain: "Influencer commerce",
    spotlight: "Brands and social platforms, connected in one product.",
    strengths: [
      "OAuth",
      "Admin tools",
      "API tuning"
    ],
    contributions: [
      "Implemented OAuth sign-in for Instagram, Facebook and YouTube",
      "Worked on the admin and brand dashboards",
      "Optimised API integrations"
    ],
    tech: [
      "React",
      "TypeScript",
      "Redux",
      "Bootstrap",
      "OAuth"
    ]
  },
  {
    name: "SafeCommute",
    domain: "Employee transportation",
    spotlight: "Build a component once, reuse it everywhere.",
    strengths: [
      "Reusability",
      "Scalability",
      "30% faster"
    ],
    contributions: [
      "Created reusable components that improved development speed by 30%",
      "Built scalable front-end modules",
      "Integrated GraphQL and REST APIs"
    ],
    tech: [
      "React",
      "TypeScript",
      "Redux",
      "Bootstrap",
      "GraphQL"
    ]
  },
  {
    name: "Witmer",
    domain: "Real-time AI application",
    spotlight: "AI that responds to context, as it happens.",
    strengths: [
      "AI services",
      "WebSockets",
      "Test automation"
    ],
    contributions: [
      "Built dynamic UI and real-time features with WebSockets",
      "Integrated AI services for context-aware functionality",
      "Automated testing with Playwright and Selenium"
    ],
    tech: [
      "React",
      "TypeScript",
      "WebSockets",
      "Playwright",
      "Selenium"
    ]
  }
];

export const experiences = [
  {
    title: "Software Engineer",
    company: "InovarTech Private Limited",
    period: "Jul 2026 – Present",
    summary: "Building Skolasti, an online course platform for coaches and educators.",
    points: [
      "Centralised feature flags with Higher-Order Components, controlling features per subscription plan",
      "Cross-platform UI components in a shared Tamagui design system",
      "Redux state, REST APIs and Azure Blob Storage media handling",
      "Pull-request reviews on GitHub and Agile sprints on Azure DevOps Boards",
    ],
  },
  {
    title: "Software Engineer",
    company: "Blackdart Labs Private Limited",
    period: "Mar 2026 – Jul 2026",
    summary: "Owned the Admin and Customer dashboards of an AI-powered data monitoring platform.",
    points: [
      "User flows, wireframes and integration, with real-time updates via Pusher JS",
      "GraphQL integration and performance work for large datasets",
      "Testing AI-generated code and improving it through prompt engineering",
    ],
  },
  {
    title: "Software Engineer",
    company: "Energetics.ai Private Limited",
    period: "Nov 2023 – Feb 2026",
    summary: "Web and mobile products with role-based access and real-time features.",
    points: [
      "Admin, Customer and Partner dashboards with RBAC",
      "React web interfaces and React Native contributions for Android and iOS",
      "REST and GraphQL APIs, OAuth, WebSockets and AI services",
      "Playwright and Selenium automation; reusable components improved development speed by 30%",
    ],
  },
  {
    title: "Executive, Customer Support",
    company: "Spincotech Systems LLP",
    period: "Dec 2022 – Nov 2023",
    summary: "Supply chain and customer support operations.",
    points: [
      "Worked with SAP Business ByDesign and Synergy CRM",
      "Led meetings, prepared reports and resolved issues",
    ],
  },
];

export const skills = [
  { category: "Frontend", items: ["React.js", "React Native", "TypeScript", "JavaScript (ES6+)", "Redux", "Context API", "React Router", "HTML5", "CSS3"] },
  { category: "UI and design systems", items: ["Tailwind CSS", "Tamagui", "Material-UI", "Ant Design", "Radix UI", "Bootstrap", "Framer Motion", "Formik + Yup"] },
  { category: "APIs and real-time", items: ["REST APIs", "GraphQL", "WebSockets", "Pusher JS", "Axios", "OAuth"] },
  { category: "Testing and tools", items: ["Jest", "Playwright", "Selenium", "Git", "GitHub", "Bitbucket", "Vite", "Jenkins", "AWS S3", "Azure Blob", "Azure DevOps", "Python"] },
];

export const learning = ["Node.js", "Express.js"];
