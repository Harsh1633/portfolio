export interface WorkExperience {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface EducationRecord {
  institution: string;
  degree: string;
  field: string;
  period: string;
  grade: string;
  coursework: string[];
  achievement: string;
  extracurricular: string;
}

export const profile = {
  name: "Harsh Chelimela",
  title: "Flutter Application Developer",
  location: "Mumbai, India",
  email: "harshchelimela123@gmail.com",
  phone: "+91 98675 99435",
  linkedin: "https://www.linkedin.com/in/harsh-chelimela-65029525b/",
  github: "https://github.com/Harsh1633",
  intro:
    "I build thoughtful, cross-platform mobile products, with a focus on Flutter, fintech workflows, and reliable integrations. I also work with React to shape clear, useful interfaces across the web and mobile.",
  about: [
    "I’m a software engineer with a Computer Engineering background and hands-on experience delivering mobile applications. At Finoux Solutions, I work with backend, design, and QA teams to build dependable financial products.",
    "I enjoy the full application lifecycle—from structuring data and managing state to integrating APIs, refining performance, and handling edge cases. My goal is to make complex workflows feel clear, confident, and intuitive.",
  ],
};

export const workExperience: WorkExperience[] = [
  {
    role: "Flutter Application Developer",
    company: "Finoux Solutions",
    location: "Mumbai, India",
    period: "June 2024 – Present",
    highlights: [
      "Develop FinTech applications with backend developers, designers, and QA in an Agile environment, supporting trading and financial workflows.",
      "Build reusable UI components and integrate REST APIs and WebSockets for real-time financial data and trading updates.",
      "Manage Android and iOS builds, certificates, provisioning, and TestFlight releases.",
      "Work on performance improvements and use Git/GitLab and Postman for version control, API testing, and debugging.",
    ],
  },
];

export const education: EducationRecord[] = [
  {
    institution: "University of Mumbai",
    degree: "Bachelor of Engineering (BE)",
    field: "Computer Engineering",
    period: "August 2020 – May 2024",
    grade: "9.28 CGPA",
    coursework: [
      "Data Structures and Algorithms",
      "Social Media Analytics",
      "Computer Networks",
      "Mobile Computing",
    ],
    achievement:
      "Secured a top 10 academic rank across departments in TE and BE.",
    extracurricular:
      "Event Head for Game of Codes at the Vectors technical event.",
  },
];

export const certifications = [
  "100 Days of Code: Python — Udemy",
  "Ethical Hacking from Scratch",
  "Flutter & Dart: The Complete Guide",
];