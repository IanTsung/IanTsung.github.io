import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./components/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const SITE_URL = "https://iantsung.github.io";
const TITLE = "Ian (Zhaoyan) Cong — Backend & AI Engineer";
const DESCRIPTION =
  "Ian Cong (Zhaoyan Cong) is a Canberra-based backend and AI engineer: serverless systems on AWS and LLM features in production. AWS Certified Solutions Architect – Professional.";

// Structured data so search engines tie both names, the site and the
// LinkedIn/GitHub profiles to one person.
const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ian Cong",
  alternateName: ["Zhaoyan Cong", "Ian (Zhaoyan) Cong"],
  url: SITE_URL,
  image: `${SITE_URL}/images/avatar.png`,
  jobTitle: "Backend & AI Engineer",
  worksFor: { "@type": "Organization", name: "Viva Leisure" },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Australian National University",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Canberra",
    addressCountry: "AU",
  },
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    name: "AWS Certified Solutions Architect – Professional",
  },
  knowsAbout: ["AWS", "Serverless", "TypeScript", "LLMs", "AI engineering"],
  sameAs: [
    "https://www.linkedin.com/in/zhaoyancong/",
    "https://github.com/IanTsung",
  ],
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  authors: [{ name: "Ian (Zhaoyan) Cong", url: SITE_URL }],
  keywords: [
    "Ian Cong",
    "Zhaoyan Cong",
    "backend engineer",
    "AI engineer",
    "AWS",
    "Canberra",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: "Ian (Zhaoyan) Cong",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/videos/hero-poster.jpg", alt: "Ian Cong — portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/videos/hero-poster.jpg"],
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var preferred = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    var theme = stored || preferred;
    if (theme === 'light') document.documentElement.classList.add('light');
  } catch (e) {}
})();
`;

export default function RootLayout({ children }) {
  return (
    // themeInitScript adds `.light` before hydration (FOUC guard), so the
    // className intentionally differs from the server HTML.
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
        {/* Preload only the poster: it paints first and hides the gap before
            the video starts. Preloading the 5 MB video slowed first paint,
            especially on mobile. */}
        <link
          rel="preload"
          as="image"
          href="/videos/hero-poster.jpg"
          fetchPriority="high"
        />
      </head>
      <body className={inter.className}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
