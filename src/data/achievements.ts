import type { Asset } from "@/types/portfolio";

type Achievement = {
  name: string;
  description: string;
  date?: string;
  image?: Asset;
  verification?: string;
};

export const achievements: Achievement[] = [
  {
    name: "Adobe University Hackathon",
    date: "2026",
    description: "Hackathon certification",
  },
  { name: "Build4Bharat Hackathon", description: "Hackathon at UPES Dehradun" },
  { name: "GoDaddy Hackathon", description: "Shortlisted for the final round" },
  {
    name: "Infinity Champion Program 2.0",
    description: "Program participation",
  },
];
