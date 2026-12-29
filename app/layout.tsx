import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { PROFILE } from "@/data/profile";
import { ExperienceProvider } from "@/components/layout/ExperienceContext";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Navigation } from "@/components/layout/Navigation";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { DeveloperTerminal } from "@/components/terminal/DeveloperTerminal";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

const SITE_URL = "https://portfolio-dt-three.vercel.app";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#080A0F",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PROFILE.name} — ${PROFILE.experienceTitle}`,
    template: `%s | ${PROFILE.name}`,
  },
  description: PROFILE.summary,
  keywords: [
    "Dharun Thandesh",
    "AI Systems Engineer",
    "Edge AI",
    "AVERA",
    "Easwari Engineering College",
    "Chennai",
    "Machine Learning Portfolio",
    "Software Engineer",
  ],
  authors: [{ name: PROFILE.name }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    title: `${PROFILE.name} — ${PROFILE.experienceTitle}`,
    description: PROFILE.tagline,
    siteName: PROFILE.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.experienceTitle}`,
    description: PROFILE.tagline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  url: SITE_URL,
  email: `mailto:${PROFILE.email}`,
  sameAs: [PROFILE.linkedin, PROFILE.github],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chennai",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: PROFILE.education.institution,
  },
  jobTitle: "AI & ML Engineering Student / Aspiring AI Systems Engineer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#080A0F] font-sans text-[#F1F3F7] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ExperienceProvider>
          <SmoothScroll>
            <div className="film-grain" aria-hidden="true" />
            <Navigation />
            {children}
            <CommandPalette />
            <DeveloperTerminal />
          </SmoothScroll>
        </ExperienceProvider>
      </body>
    </html>
  );
}
