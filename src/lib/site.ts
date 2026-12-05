import { z } from "zod";

const origin = z.url({ protocol: /^https?:$/ });
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const result = origin.safeParse(
  process.env.SITE_URL || (vercelHost && `https://${vercelHost}`),
);

export const siteUrl = result.success ? new URL(result.data).origin : undefined;
