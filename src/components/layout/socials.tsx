import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { SiLeetcode, SiGeeksforgeeks } from "react-icons/si";
import { leetcode, otherCodingProfiles } from "@/data/coding";
import { profile } from "@/data/portfolio";

export function Socials({
  includeCoding = false,
}: {
  includeCoding?: boolean;
}) {
  const links = [
    { name: "GitHub", href: profile.github, icon: FaGithub },
    { name: "LinkedIn", href: profile.linkedin, icon: FaLinkedinIn },
    ...(includeCoding
      ? [
          {
            name: "LeetCode",
            href: leetcode.url,
            icon: SiLeetcode,
          },
          {
            name: "GeeksforGeeks",
            href: otherCodingProfiles.find(
              ({ name }) => name === "GeeksforGeeks",
            )?.url,
            icon: SiGeeksforgeeks,
          },
        ]
      : []),
  ];
  return (
    <div className="socials">
      {links.map(
        ({ name, href, icon: Icon }) =>
          href && (
            <a
              key={name}
              className="social-link"
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              title={name}
            >
              <Icon aria-hidden="true" />
            </a>
          ),
      )}
    </div>
  );
}
