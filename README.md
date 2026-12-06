# Aryan Prakash · Software Engineering Portfolio

A recruiter-facing portfolio with four engineering case studies, a professional overview, internship and education history, technical skills, live GitHub and LeetCode activity, achievements, and contact links.

The site uses the Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, shadcn-style button primitives, Lucide, React Icons, Zod, and locally bundled Geist fonts. ESLint and Prettier handle code quality and formatting.

## Local development

Use Node.js 24 or a current 22.x release and npm. The lockfile pins the installed dependencies.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The site works with the default configuration.

```bash
npm run lint
npm test
npm run typecheck
npm run format:check
npm run build
npm start
```

## Architecture

App Router Server Components render portfolio content and case studies. Client Components handle the theme, mobile menu, active navigation, contribution calendar interactions, copying email, and reduced-motion-aware transitions. GitHub and LeetCode stream independently, each with its own loading boundary and validated server-side data cache. The case study routes are pre-rendered from a central project list.

```text
public/
  images/
    certificates/          Optional certificate scans
    profile-portrait.png   Hero portrait source
    projects/              Project artwork and application screenshots
  resume/                  Optional PDF
src/
  app/                     Home, case study routes, and SEO endpoints
    projects/[slug]/       Project route and metadata
  components/
    activity/              Shared activity cards, metrics, and heatmaps
    animations/            Motion provider and reveal components
    layout/                Navigation, theme, socials, and footer
    projects/              Shared covers, architecture diagrams, and links
    sections/              Recruiter-facing homepage sections
    ui/                    Button variants and clipboard interaction
  data/                    Editable profile and project content
  hooks/                   Active section navigation
  lib/                     Activity providers, calendar logic, and site utilities
  types/                   Project and asset contracts
```

## Environment

Copy `.env.example` to `.env.local` when using local overrides. Both variables are optional for local development.

| Variable       | Use                                                                                                                                                                                                                                                  |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SITE_URL`     | Public production origin such as `https://your-domain.example`. Generates canonical URLs and sitemap entries. If unset on Vercel, the app uses `VERCEL_PROJECT_PRODUCTION_URL` when available. Without a public origin, sitemap entries are omitted. |
| `GITHUB_TOKEN` | Required for the live GitHub calendar and optional for the rest of the portfolio. Use a fine-grained token with public-repository access and no additional permissions. Store it in `.env.local` or Vercel’s server-side environment variables.      |

Create the token in GitHub under **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**. Choose your account as the resource owner, select **Public repositories**, and leave the additional repository and account permissions empty. Put the token in `GITHUB_TOKEN` in `.env.local`, then restart Next.js. For Vercel, set the same secret in **Project Settings → Environment Variables** for Production and any Preview environment that needs live activity. The portfolio queries public repository totals and the contribution calendar’s shareable daily counts. [GitHub GraphQL authentication](https://docs.github.com/en/graphql/guides/forming-calls-with-graphql)

### Live activity data

- GitHub uses its official GraphQL calendar and intensity levels. Public repository listings and recent events use the GitHub REST API.
- LeetCode uses its unofficial, publicly reachable GraphQL interface with account and calendar queries. It needs no credential. The interface can change or become rate-limited. Solved counts represent unique accepted problems, and calendar counts represent submissions.
- Both calendars cover the current UTC date and the preceding 364 calendar dates. LeetCode requests both calendar years when the window crosses New Year. An omitted entry in a successfully retrieved LeetCode year means zero submissions. A missing year or missing GitHub date is shown as unavailable. Period totals and streaks are calculated only from complete windows. A confirmed zero today allows yesterday’s streak to remain current.
- Successful snapshots revalidate on access after one hour through the Next.js Data Cache. Each card shows when its snapshot was fetched. A failed refresh can leave a previous snapshot visible with a stale label. Cold failures show the public profile link and an unavailable state.
- The Next.js server needs outbound HTTPS access to `api.github.com` and `leetcode.com`. A local `EACCES` connection error points to the server process’s network permissions. Run the development server in a network-enabled shell. Activity logs record a provider, failure category, and any HTTP status.

## Updating content

| Change                                                                         | Location                                                                                                                                                                                                                     |
| ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Name, title, introduction, interests, GitHub, LinkedIn, and professional email | `src/data/portfolio.ts`                                                                                                                                                                                                      |
| Portrait                                                                       | Replace `public/images/profile-portrait.png` and update the intrinsic dimensions and alt text in `profile.photo`. Next.js serves responsive sizes from the original image.                                                   |
| Resume                                                                         | Replace `public/resume/Aryan_Prakash_Resume.pdf` when updating the résumé. The hero, navigation, and contact download links share the path in `profile.resume`.                                                              |
| Projects and links                                                             | Add an entry to `src/data/projects.ts` with a unique slug. Fill `repository` and `demo` only when the URLs are known. Each entry generates a home card, detail page, and sitemap entry.                                      |
| Project screenshots                                                            | Put files in `public/images/projects/` and add `screenshots: [{ src: "/images/projects/example.webp", alt: "Describe the application view" }]`. The first screenshot replaces the artwork in the card and case study header. |
| Project implementation status                                                  | Record verified implementation in `about.implemented` and limitations or proposed work in the corresponding case-study fields. Use the contributions field to describe personal ownership and team scope.                    |
| Coding profiles and practice topics                                            | Edit `src/data/coding.ts` for the LeetCode account, optional coding profile links, and practice topics. The GitHub account is in `src/data/portfolio.ts`. Both activity cards use live statistics.                           |
| Education, experience, skills, and achievements                                | Edit the corresponding files in `src/data/`. Optional certificate artwork goes in `public/images/certificates/` with descriptive alternative text and a verification URL when available.                                     |

Asset paths are relative to `public/`. Add the file before publishing the reference. Unset email, resume, live demos, certificate links, and coding metrics are omitted. Artwork files are clearly identified as illustrations in their alternative text.

## Vercel deployment

1. Confirm the intended repository before pushing. The configured `origin` is `https://github.com/1aryanprakash/My_Portfolio.git`.
2. Import the portfolio repository in Vercel and select the **Next.js** framework preset. Set the root directory to the repository root and select a supported Node.js version.
3. Set `SITE_URL` in the Production environment if using a custom domain. Add `GITHUB_TOKEN` as a server-side environment variable to enable the GitHub contribution calendar. Redeploy after changing environment variables.
4. Deploy, then confirm the home page, project routes, profile links, `/robots.txt`, `/sitemap.xml`, and the social sharing image route.

See the [Vercel Next.js deployment documentation](https://vercel.com/docs/frameworks/full-stack/nextjs).

## Image artwork

The covers for PulseSync and Event Booking System are optimized WebP illustrations made with the built-in image generation tool. The URL Shortener image is a screenshot of its public homepage.

- `public/images/projects/pulsesync-artwork.webp`. The prompt requested a premium editorial thumbnail for a real-time music synchronization engineering case study, in 3:2 landscape on aubergine-black. A sculptural translucent lilac vinyl disc hovers above an oblique dark surface, with concentric wave rings that suggest synchronized rooms. The direction called for macro product photography, subtle film grain, crisp rim lighting, lavender highlights, and a clean image free of people, text, interfaces, and watermarks.
- `public/images/projects/event-booking-artwork.webp`. The prompt requested a premium editorial thumbnail for an event booking engineering case study, in 3:2 landscape. Two emerald, frosted-glass tickets lean against each other over a forest-green backdrop. The direction called for etched grid detail, restrained studio lighting, and a clean image free of people, text, interfaces, devices, and watermarks.

## Verification

The production build renders four static case studies and streams both activity cards from the home page. `npm test` covers UTC day boundaries, leap day, intensity, missing days, and streak calculations.

Live GraphQL verification matched every date and the displayed statistics for both 365-day calendars. Chrome checks covered nine viewport widths from 320px to 1920px, both themes, keyboard and touch calendar tooltips, horizontal scrolling, reduced motion, and navigation. Axe reported zero WCAG A and AA violations on the home page in either theme. Development and production downloads match the supplied PDF and use `Aryan_Prakash_Resume.pdf`.

Isolated production tests exercised cache hits, stale data after failed refreshes, rate-limit cooldowns, request timeouts, missing credentials, malformed responses, and incomplete calendars. Eight of the 11 outbound links returned HTTP 200. The LinkedIn, LeetCode, and Codeforces profile pages blocked automated verification.

Local production Lighthouse runs scored **94** on mobile and **100** on desktop for Performance. Accessibility, Best Practices, and SEO scored **100** under both presets. Largest Contentful Paint was 2.7 s on mobile and 0.4 s on desktop. Cumulative Layout Shift was 0 in both runs.
