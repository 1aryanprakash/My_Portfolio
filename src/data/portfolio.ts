import type { Asset } from "@/types/portfolio";

type Profile = {
  name: string;
  monogram: string;
  title: string;
  availability: string;
  description: string;
  contact: string;
  githubUsername: string;
  github: string;
  linkedin: string;
  email?: string;
  photo: Asset & { width: number; height: number };
  resume?: string;
  about: string[];
  interests: string[];
};

export const profile: Profile = {
  name: "Aryan Prakash",
  monogram: "AP",
  title: "Software Developer & Problem Solver",
  availability: "Open to SDE Internships",
  description:
    "I build reliable backend systems, full-stack applications, and solve challenging problems through data structures and algorithms.",
  contact:
    "I'm open to software engineering internships, collaborative projects, and opportunities to build impactful technology.",
  githubUsername: "1aryanprakash",
  github: "https://github.com/1aryanprakash",
  linkedin: "https://www.linkedin.com/in/aryan-prakash24/",
  email: "aryanprakashbnp@gmail.com",
  resume: "/resume/Aryan_Prakash_Resume.pdf",
  photo: {
    src: "/images/profile-portrait.png",
    alt: "Portrait of Aryan Prakash",
    width: 1254,
    height: 1254,
  },
  about: [
    "I'm a Computer Science undergraduate at GLA University with a strong interest in software engineering, backend development, and algorithmic problem-solving.",
    "I enjoy designing REST APIs and building full-stack applications with relational and NoSQL databases. My current focus is understanding data consistency, concurrency, and the trade-offs that come with scaling a system.",
    "Alongside development, I practice data structures and algorithms to sharpen how I break down problems. I’m looking for software engineering roles where I can contribute to a product and learn from an engineering team.",
  ],
  interests: [
    "Backend engineering",
    "Full-stack development",
    "System design",
    "Data structures & algorithms",
  ],
};

export const navigation = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;
