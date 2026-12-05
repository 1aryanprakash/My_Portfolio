import { z } from "zod";

export const leetcode = {
  username: "aryan_prakash",
  url: "https://leetcode.com/u/aryan_prakash/",
};

const verifiedCount = z.number().int().nonnegative();
const platform = z.object({
  name: z.enum(["LeetCode", "GeeksforGeeks", "Codeforces"]),
  url: z.url().optional(),
  solved: verifiedCount.optional(),
  difficulty: z
    .object({ easy: verifiedCount, medium: verifiedCount, hard: verifiedCount })
    .optional(),
  rating: verifiedCount.optional(),
  streak: verifiedCount.optional(),
  updated: z.iso.date().optional(),
});

export const platforms = z
  .array(platform)
  .parse([
    { name: "LeetCode", url: leetcode.url },
    { name: "GeeksforGeeks" },
    { name: "Codeforces", url: "https://codeforces.com/profile/aryan_prakash" },
  ]);

export const topics = [
  "Arrays and Strings",
  "Linked Lists",
  "Stacks and Queues",
  "Trees",
  "Graphs",
  "Recursion",
  "Backtracking",
  "Dynamic Programming",
  "Disjoint Set Union",
  "Bit Manipulation",
];
