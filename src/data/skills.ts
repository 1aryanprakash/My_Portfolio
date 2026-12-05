import {
  FaDocker,
  FaJava,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";
import {
  SiCloudinary,
  SiExpress,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiMysql,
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
  SiC,
  SiNodedotjs,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import {
  Braces,
  Code2,
  Database,
  Layers3,
  Server,
  Wrench,
  GraduationCap,
} from "lucide-react";
import { education } from "@/data/education";

export const skillGroups = [
  {
    name: "Languages",
    icon: Code2,
    items: [
      { name: "Java", icon: FaJava },
      { name: "JavaScript", icon: SiJavascript },
      { name: "Python", icon: SiPython },
      { name: "C", icon: SiC },
    ],
  },
  {
    name: "Frontend",
    icon: Layers3,
    items: [
      { name: "React.js", icon: SiReact, project: true },
      { name: "HTML5", icon: FaHtml5 },
      { name: "CSS3", icon: FaCss3Alt },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Redux Toolkit", icon: SiRedux },
      { name: "Vite", icon: SiVite },
    ],
  },
  {
    name: "Backend",
    icon: Server,
    items: [
      { name: "Node.js", icon: SiNodedotjs, project: true },
      { name: "Express.js", icon: SiExpress, project: true },
      { name: "REST APIs", icon: Braces, project: true },
      { name: "Socket.IO", icon: SiSocketdotio, project: true },
      { name: "JWT Authentication", icon: SiJsonwebtokens, project: true },
    ],
  },
  {
    name: "Databases",
    icon: Database,
    items: [
      { name: "MongoDB", icon: SiMongodb, project: true },
      { name: "PostgreSQL", icon: SiPostgresql, project: true },
      { name: "MySQL", icon: SiMysql },
      { name: "Redis", icon: SiRedis },
    ],
  },
  {
    name: "Developer tools",
    icon: Wrench,
    items: [
      { name: "Git", icon: FaGitAlt },
      { name: "GitHub", icon: FaGithub },
      { name: "Docker", icon: FaDocker },
      { name: "Postman", icon: SiPostman },
      { name: "Prisma ORM", icon: SiPrisma, project: true },
      { name: "VS Code", icon: VscVscode },
      { name: "Cloudinary", icon: SiCloudinary, project: true },
    ],
  },
  {
    name: "CS fundamentals",
    icon: GraduationCap,
    items: education.coursework.map((name) => ({ name, icon: Braces })),
  },
] satisfies {
  name: string;
  icon: React.ElementType;
  items: { name: string; icon: React.ElementType; project?: boolean }[];
}[];

export const learningGoals = [
  "System design",
  "Data consistency",
  "Concurrency",
];
