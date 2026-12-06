import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { profile } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";
import { Navigation } from "@/components/layout/navigation";
import { Footer } from "@/components/layout/footer";
import { InteractiveDotBackground } from "@/components/layout/interactive-dot-background";
import { MotionProvider } from "@/components/animations/motion";
import { SmoothScroll } from "@/components/animations/smooth-scroll";
import "./globals.css";

const title = `${profile.name} | ${profile.title}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl ?? "http://localhost:3000"),
  title: { default: title, template: `%s | ${profile.name}` },
  description: profile.description,
  openGraph: {
    type: "website",
    title,
    description: profile.description,
    siteName: profile.name,
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: profile.description,
  },
};

const bootTheme = `try{var t=localStorage.getItem('portfolio-theme');document.documentElement.dataset.theme=t==='light'?'light':'dark';window.addEventListener('storage',function(e){if(e.key==='portfolio-theme'||e.key===null){document.documentElement.dataset.theme=e.newValue==='light'?'light':'dark';window.dispatchEvent(new Event('portfolio-theme-change'))}})}catch{}`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-scroll-behavior="smooth"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootTheme }} />
      </head>
      <body>
        <SmoothScroll />
        <InteractiveDotBackground />
        <div id="top" tabIndex={-1} />
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <MotionProvider>
          <Navigation />
          {children}
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
