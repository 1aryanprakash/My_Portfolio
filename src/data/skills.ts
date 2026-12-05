import {
  FaCss3Alt,
  FaDocker,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaJava,
} from "react-icons/fa";
import {
  SiC,
  SiCloudinary,
  SiExpress,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiPython,
  SiReact,
  SiRedis,
  SiRedux,
  SiSocketdotio,
  SiTailwindcss,
  SiVite,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import {
  Boxes,
  Braces,
  Code2,
  Cpu,
  Database,
  GraduationCap,
  Layers3,
  Network,
  Server,
  Workflow,
  Wrench,
} from "lucide-react";
import { education } from "@/data/education";

type Skill = {
  name: string;
  icon: React.ElementType;
  color?: string;
  project?: boolean;
};

const courseworkIcons = [Workflow, Boxes, Database, Cpu, Network];

export const skillGroups: {
  name: string;
  icon: React.ElementType;
  items: Skill[];
}[] = [
  {
    name: "Programming languages",
    icon: Code2,
    items: [
      { name: "Java", icon: FaJava, color: "#e76f00" },
      { name: "JavaScript", icon: SiJavascript, color: "#f7df1e" },
      { name: "Python", icon: SiPython, color: "#4584b6" },
      { name: "C", icon: SiC, color: "#639ad6" },
    ],
  },
  {
    name: "Frontend development",
    icon: Layers3,
    items: [
      { name: "HTML5", icon: FaHtml5, color: "#e34f26" },
      { name: "CSS3", icon: FaCss3Alt, color: "#3389df" },
      { name: "React.js", icon: SiReact, color: "#61dafb", project: true },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06b6d4" },
      { name: "Redux Toolkit", icon: SiRedux, color: "#9b6cdd" },
      { name: "Vite", icon: SiVite, color: "#a486ff", project: true },
    ],
  },
  {
    name: "Backend development",
    icon: Server,
    items: [
      { name: "Node.js", icon: SiNodedotjs, color: "#83cd29", project: true },
      { name: "Express.js", icon: SiExpress, project: true },
      { name: "REST APIs", icon: Braces, project: true },
      { name: "Socket.IO", icon: SiSocketdotio, project: true },
      { name: "JWT", icon: SiJsonwebtokens, color: "#f36dba", project: true },
      {
        name: "Cloudinary",
        icon: SiCloudinary,
        color: "#7996ff",
        project: true,
      },
    ],
  },
  {
    name: "Databases, caching & ORM",
    icon: Database,
    items: [
      { name: "MongoDB", icon: SiMongodb, color: "#00ed64", project: true },
      {
        name: "PostgreSQL",
        icon: SiPostgresql,
        color: "#6593c2",
        project: true,
      },
      { name: "MySQL", icon: SiMysql, color: "#4479a1" },
      { name: "Redis", icon: SiRedis, color: "#ff4438" },
      { name: "Prisma ORM", icon: SiPrisma, color: "#73c1db", project: true },
    ],
  },
  {
    name: "Developer tools",
    icon: Wrench,
    items: [
      { name: "Git", icon: FaGitAlt, color: "#f05032", project: true },
      { name: "GitHub", icon: FaGithub, project: true },
      { name: "Postman", icon: SiPostman, color: "#ff6c37" },
      { name: "Docker", icon: FaDocker, color: "#2496ed" },
      { name: "VS Code", icon: VscVscode, color: "#27a6e8" },
    ],
  },
  {
    name: "Computer science fundamentals",
    icon: GraduationCap,
    items: education.coursework.map((name, index) => ({
      name,
      icon: courseworkIcons[index] ?? Braces,
    })),
  },
];

export const learningGoals = [
  "System design",
  "Data consistency",
  "Concurrency",
];
