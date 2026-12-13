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
export const yearsOfExperience = Math.floor(
  ((now.getFullYear() - CAREER_START.getFullYear()) * 12 + now.getMonth() - CAREER_START.getMonth()) / 12,
);

export const highlights = [
  { title: "Built solo", text: "The Admin dashboard for Blackdart's AI-powered data platform." },
  { title: "Took ownership", text: "Started on GeneAura's dashboards as a developer and went on to own them." },
  { title: "30% faster", text: "Development speed, thanks to reusable components I created." },
  { title: "Real time", text: "Live updates with Pusher JS and WebSockets, with no page refresh." },
];

export type Art = "course" | "data" | "health" | "fleet" | "commerce" | "commute" | "ai";

export type Project = {
  name: string;
  domain: string;
  art: Art;
  headline: string;
  points: string[];
  tech: string[];
};

export const featured: Project[] = [
  {
    name: "Skolasti",
    domain: "EdTech · Course platform",
    art: "course",
    headline: "Plan-based feature access from a single control point",
    points: [
      "Implementing a centralised feature flag system with Higher-Order Components across the whole application",
      "Developing responsive, cross-platform UI components in a shared Tamagui design system",
      "Managing learner and coach state with Redux, and media uploads with Azure Blob Storage",
    ],
    tech: ["React", "Tamagui", "Redux", "REST APIs", "Jest", "Azure Blob"],
  },
  {
    name: "Blackdart",
    domain: "AI · Enterprise dashboard",
    art: "data",
    headline: "I built the Admin dashboard for real-time data monitoring",
    points: [
      "Built the Admin dashboard, updating live with Pusher JS",
      "Worked on the Customer dashboard with GraphQL data",
      "Optimised large datasets with memoisation, lazy loading and efficient state management",
      "Validated AI-generated code and improved its quality through prompt engineering",
    ],
    tech: ["React", "TypeScript", "Tailwind", "Redux", "GraphQL", "Vite"],
  },
  {
    name: "GeneAura",
    domain: "Healthcare · Genetics lab",
    art: "health",
    headline: "From building the dashboards to owning them",
    points: [
      "Developed Admin, Customer and Partner dashboards, and later took ownership of all of them",
      "Implemented role-based access control for secure, granular permissions",
      "Integrated GraphQL with backend-driven sorting and pagination, fully responsive on mobile",
    ],
    tech: ["React", "TypeScript", "Tailwind", "Redux", "GraphQL", "Framer Motion"],
  },
  {
    name: "Splendid",
    domain: "Influencer commerce",
    art: "commerce",
    headline: "Connecting brands with social platforms",
    points: [
      "Worked on the admin dashboard",
      "Implemented OAuth for Instagram, Facebook and YouTube",
      "Contributed to the brand dashboard and optimised API integrations",
    ],
    tech: ["React", "TypeScript", "Redux", "Bootstrap", "OAuth"],
  },
];

export const moreProjects: Project[] = [
  {
    name: "NTL Management Suite",
    domain: "Corporate transport",
    art: "fleet",
    headline: "Web and mobile for transport operations",
    points: ["React web interfaces with Google Maps location selection", "Contributed to React Native apps for Android and iOS"],
    tech: ["React", "React Native", "MUI", "Ant Design"],
  },
  {
    name: "SafeCommute",
    domain: "Employee transportation",
    art: "commute",
    headline: "Modules designed to be reused",
    points: ["Built scalable front-end modules on GraphQL and REST", "Reusable components improved development speed by 30%"],
    tech: ["React", "TypeScript", "Redux", "GraphQL"],
  },
  {
    name: "Witmer",
    domain: "Real-time AI application",
    art: "ai",
    headline: "Context-aware AI features in real time",
    points: ["Dynamic UI over WebSockets with integrated AI services", "Automated testing with Playwright and Selenium"],
    tech: ["React", "WebSockets", "Playwright", "Selenium"],
  },
];

export const experiences = [
  {
    title: "Software Engineer",
    company: "InovarTech Private Limited",
    period: "Jul 2026 – Present",
    summary: "Building Skolasti, a platform for coaches and educators to build, sell and manage courses. Feature flags, a shared Tamagui design system, Redux, REST APIs and Azure Blob Storage, in Agile sprints.",
  },
  {
    title: "Software Engineer",
    company: "Blackdart Labs Private Limited",
    period: "Mar 2026 – Jul 2026",
    summary: "AI-powered enterprise dashboard: real-time Admin and Customer views, GraphQL, performance work for large datasets and validation of AI-generated code.",
  },
  {
    title: "Software Engineer",
    company: "Energetics.ai Private Limited",
    period: "Nov 2023 – Feb 2026",
    summary: "Took ownership of all GeneAura dashboards. Also worked on NTL Management Suite, Splendid, SafeCommute and Witmer across React and React Native, with RBAC, OAuth, WebSockets, AI services and automated testing.",
  },
  {
    title: "Executive, Customer Support",
    company: "Spincotech Systems LLP",
    period: "Dec 2022 – Nov 2023",
    summary: "Supply chain and customer support operations: led meetings, prepared reports and resolved issues. It taught me to listen to users.",
  },
];

export const skills = [
  { category: "Frontend", items: ["React.js", "React Native", "TypeScript", "JavaScript (ES6+)", "Redux", "Context API", "React Router", "HTML5", "CSS3"] },
  { category: "UI and design systems", items: ["Tailwind CSS", "Tamagui", "Material-UI", "Ant Design", "Radix UI", "Bootstrap", "Framer Motion", "Formik", "Yup"] },
  { category: "APIs and real-time", items: ["REST", "GraphQL", "WebSockets", "Pusher JS", "Axios", "Fetch API", "OAuth"] },
  { category: "Quality and delivery", items: ["Jest", "Playwright", "Selenium", "Git", "Vite", "Jenkins", "AWS S3", "Azure Blob", "Azure DevOps"] },
  { category: "Back end", items: ["Python", "Node.js (learning)", "Express.js (learning)"] },
];

export const education = {
  degree: "B.E. Biomedical Engineering",
  school: "Rajalakshmi Engineering College",
  period: "2018 – 2022",
  result: "CGPA 8.75, Distinction",
};

export const credentials = [
  { title: "Python and Django Full Stack Bootcamp", detail: "Udemy" },
  { title: "Machine Learning course", detail: "Internshala, scored 82%" },
  { title: "IELTS Band 7", detail: "Advanced English, 2022" },
  { title: "Biomedical machines inplant training", detail: "Wipro GE Healthcare" },
];
