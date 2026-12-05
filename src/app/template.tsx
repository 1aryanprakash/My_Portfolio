import { Reveal } from "@/components/animations/motion";

export default function Template({ children }: { children: React.ReactNode }) {
  return <Reveal kind="page">{children}</Reveal>;
}
