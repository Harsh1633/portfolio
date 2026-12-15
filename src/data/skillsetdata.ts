export interface SkillItem {
  title: string;
  description: string;
}

export interface SkillSection {
  id: string;
  label: string;
  stack: string;
  skills: SkillItem[];
  usagePatterns?: string[];
  notes?: string[];
}

export const skillsetData: SkillSection[] = [
  {
    id: "languages",
    label: "Languages",
    stack: "Dart · Python · JavaScript · Kotlin · HTML/CSS · SQL",
    skills: [
      { title: "Dart", description: "Primary language for Flutter apps, with strong typing and asynchronous patterns." },
      { title: "Python", description: "Scripting, API fundamentals, logic building, and data-structure practice." },
      { title: "JavaScript", description: "Frontend logic and web interactions." },
      { title: "Kotlin", description: "Foundational Android development and native integrations." },
      { title: "HTML5 / CSS3", description: "Structure and styling for web interfaces." },
      { title: "SQL", description: "Relational data modeling, queries, and reporting fundamentals." },
    ],
  },
  {
    id: "mobile",
    label: "Mobile Development",
    stack: "Flutter · Dart · Android · iOS",
    skills: [
      { title: "Flutter", description: "Cross-platform apps with polished UI, forms, validation, and API integration." },
      { title: "Flutter Architecture", description: "Modular screens, reusable widgets, and state-driven interfaces." },
      { title: "Platform Releases", description: "Android and iOS builds, certificates, provisioning, and TestFlight releases." },
      { title: "Mobile Integrations", description: "Experience with Geolocator, Dio, and Flutter Email Launcher." },
    ],
    usagePatterns: ["Form-heavy workflows", "Adaptive layouts", "Reusable UI components"],
  },
  {
    id: "web",
    label: "Web Development",
    stack: "React · JavaScript",
    skills: [
      { title: "React", description: "Component-driven web interfaces and reusable UI composition." },
    ],
  },
  {
    id: "state",
    label: "State Management",
    stack: "Cubit · Bloc · GetX",
    skills: [
      { title: "Cubit", description: "Used to coordinate state and navigation in Flutter applications." },
      { title: "Bloc", description: "State-management experience for structured Flutter workflows." },
      { title: "GetX", description: "State management used in Flutter application development." },
    ],
    usagePatterns: ["State-driven UI updates", "Structured application flows"],
  },
  {
    id: "apis",
    label: "Backend & APIs",
    stack: "REST APIs · WebSockets · Firebase",
    skills: [
      { title: "REST API Integration", description: "Request handling, validation, error states, and token-based flows." },
      { title: "WebSockets", description: "Real-time financial data and live trading updates." },
      { title: "Firebase Authentication", description: "OTP, session handling, and user identity management." },
      { title: "Firebase Firestore", description: "Realtime data storage and structured document collections." },
      { title: "API Concepts", description: "API-first thinking, request lifecycles, and data contracts." },
    ],
    usagePatterns: ["API-driven mobile applications", "Secure data submission", "Graceful error handling"],
  },
  {
    id: "tools",
    label: "Tools & Workflow",
    stack: "Git · Postman · Android Studio · Xcode · Azure DevOps",
    skills: [
      { title: "Git, GitHub & GitLab", description: "Version control, branching, and team collaboration." },
      { title: "Postman", description: "API testing, debugging, and request validation." },
      { title: "Android Studio, Xcode & VS Code", description: "Mobile development, debugging, and build tools." },
      { title: "Azure DevOps & Jira", description: "Work items, repositories, sprint tracking, and team workflows." },
      { title: "Figma & Mantis", description: "Design collaboration and issue tracking." },
      { title: "CI/CD", description: "Automated deployment workflows for application releases." },
    ],
  },
  {
    id: "domain",
    label: "Fintech Product Knowledge",
    stack: "Fintech · LOS · LMS · Trading",
    skills: [
      { title: "Fintech Applications", description: "Customer onboarding, document flows, and compliance-driven UI." },
      { title: "Loan Origination Systems", description: "Loan application journeys, eligibility checks, and validations." },
      { title: "Loan Management Systems", description: "Post-disbursement flows, repayments, and account lifecycle." },
      { title: "Trading & Investments", description: "Buy/sell flows, bond discovery, portfolio views, and financial data." },
    ],
    notes: ["Form accuracy matters", "Data integrity over UI shortcuts", "Compliance-aware product thinking"],
  },
];