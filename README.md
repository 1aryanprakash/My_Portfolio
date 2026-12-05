# Aryan Prakash · Software Engineering Portfolio

A recruiter-facing portfolio with four engineering case studies, a professional overview, internship and education history, technical skills, a DSA dashboard, GitHub activity, achievements, and contact links.

The site uses the Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, shadcn-style button primitives, Lucide, React Icons, Zod, and locally bundled Geist fonts. ESLint and Prettier handle code quality and formatting.

## Local development

Use Node.js 22 or 24 and npm. The lockfile pins the installed dependencies.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The site works with the default configuration.

```bash
npm run lint
npm run typecheck
npm run format:check
npm run build
npm start
```

## Architecture

App Router Server Components render portfolio content and case studies. Client Components handle the theme, mobile menu, active navigation, copying email, and reduced-motion-aware transitions. The GitHub section streams behind a loading boundary. It validates API responses with Zod, revalidates cached data hourly, and preserves access to the profile link when the API is unavailable or rate-limited. The case study routes are pre-rendered from a central project list.

```text
public/
  images/
    certificates/          Optional certificate scans
    profile/               Optional portrait
    projects/              Project artwork and application screenshots
  resume/                  Optional PDF
src/
  app/                     Home, case study routes, and SEO endpoints
    projects/[slug]/       Project route and metadata
  components/
    animations/            Motion provider and reveal components
    layout/                Navigation, theme, socials, and footer
    projects/              Shared covers, architecture diagrams, and links
    sections/              Recruiter-facing homepage sections
    ui/                    Button variants and clipboard interaction
  data/                    Editable profile and project content
  hooks/                   Active section navigation
  lib/                     GitHub API, canonical URL, and UI utility
  types/                   Project and asset contracts
```

## Environment

Copy `.env.example` to `.env.local` when using local overrides. Both variables are optional for local development.

| Variable       | Use                                                                                                                                                                                                                                                    |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `SITE_URL`     | Public production origin such as `https://your-domain.example`. Generates canonical URLs and sitemap entries. If unset on Vercel, the app uses `VERCEL_PROJECT_PRODUCTION_URL` when available. Without a public origin, sitemap entries are omitted.   |
| `GITHUB_TOKEN` | Optional server-side GitHub token for GraphQL contributions and higher REST limits. Use a token with public-only access and keep it out of client variables and source control. When the calendar includes restricted contributions, the app hides it. |

## Updating content

| Change                                                                         | Location                                                                                                                                                                                                                     |
| ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Name, title, introduction, interests, GitHub, LinkedIn, and professional email | `src/data/portfolio.ts`                                                                                                                                                                                                      |
| Portrait                                                                       | Place an optimized image in `public/images/profile/` and set `photo: { src: "/images/profile/portrait.webp", alt: "Aryan Prakash" }` in the profile.                                                                         |
| Resume                                                                         | Place the PDF in `public/resume/` and set `resume: "/resume/aryan-prakash.pdf"` in the profile. Resume links share this setting.                                                                                             |
| Projects and links                                                             | Add an entry to `src/data/projects.ts` with a unique slug. Fill `repository` and `demo` only when the URLs are known. Each entry generates a home card, detail page, and sitemap entry.                                      |
| Project screenshots                                                            | Put files in `public/images/projects/` and add `screenshots: [{ src: "/images/projects/example.webp", alt: "Describe the application view" }]`. The first screenshot replaces the artwork in the card and case study header. |
| Project implementation status                                                  | Record verified implementation in `about.implemented` and limitations or proposed work in the corresponding case-study fields. Use the contributions field to describe personal ownership and team scope.                    |
| Coding profiles and verified statistics                                        | Edit `src/data/coding.ts`. Each platform supports a URL, solved count, easy/medium/hard counts, rating, current streak in days, and an ISO `YYYY-MM-DD` update date. Leave unavailable values unset.                         |
| Education, experience, skills, and achievements                                | Edit the corresponding files in `src/data/`. Optional certificate artwork goes in `public/images/certificates/` with descriptive alternative text and a verification URL when available.                                     |

Asset paths are relative to `public/`. Add the file before publishing the reference. The portfolio displays the AP monogram when the portrait is unset. Unset email, resume, live demos, certificate links, and coding metrics are omitted. Artwork files are clearly identified as illustrations in their alternative text.

## Vercel deployment

1. Confirm the intended repository before pushing. The configured `origin` is `https://github.com/1aryanprakash/My_Portfolio.git`.
2. Import the portfolio repository in Vercel and select the **Next.js** framework preset. Set the root directory to the repository root and select a supported Node.js version.
3. Set `SITE_URL` in the Production environment if using a custom domain. Add `GITHUB_TOKEN` under server-only environment variables if you want the live contribution calendar.
4. Deploy, then confirm the home page, project routes, profile links, `/robots.txt`, `/sitemap.xml`, and the social sharing image route.

See the [Vercel Next.js deployment documentation](https://vercel.com/docs/frameworks/full-stack/nextjs).

## Image artwork

The covers for PulseSync and Event Booking System are optimized WebP illustrations made with the built-in image generation tool. The URL Shortener image is a screenshot of its public homepage.

- `public/images/projects/pulsesync-artwork.webp`. The prompt requested a premium editorial thumbnail for a real-time music synchronization engineering case study, in 3:2 landscape on aubergine-black. A sculptural translucent lilac vinyl disc hovers above an oblique dark surface, with concentric wave rings that suggest synchronized rooms. The direction called for macro product photography, subtle film grain, crisp rim lighting, lavender highlights, and a clean image free of people, text, interfaces, and watermarks.
- `public/images/projects/event-booking-artwork.webp`. The prompt requested a premium editorial thumbnail for an event booking engineering case study, in 3:2 landscape. Two emerald, frosted-glass tickets lean against each other over a forest-green backdrop. The direction called for etched grid detail, restrained studio lighting, and a clean image free of people, text, interfaces, devices, and watermarks.

## Verification

The production build renders four static case studies and streams the home page’s GitHub section. Chrome checks covered six widths from 320px to 1920px, the keyboard-operated mobile menu, dark and light themes, section navigation, all case-study links, the 404 route, missing personal assets, and the SEO endpoints. Axe reported zero violations on the home page in both themes and on the mobile Event Booking System case study.

Local Lighthouse runs against the production home page reported **100** for Performance, Accessibility, Best Practices, and SEO in both mobile and desktop presets. Largest Contentful Paint was 1.1 s on mobile and 0.3 s on desktop. Both runs reported a Cumulative Layout Shift of 0.

GitHub success, rate-limit, outage, and restricted-calendar cases were exercised with controlled fixtures. The live GitHub API returned HTTP 403 from the verification environment. Public GitHub repositories and both URL Shortener deployment endpoints responded successfully. LinkedIn and Codeforces restricted automated requests.
