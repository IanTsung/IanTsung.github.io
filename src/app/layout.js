import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./components/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const SITE_URL = "https://iantsung.github.io";
const TITLE = "Ian Cong — Backend & AI Engineer";
const DESCRIPTION =
  "Ian Cong is a Canberra-based backend and AI engineer: serverless systems on AWS and LLM features in production. AWS Certified Solutions Architect – Professional.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: "Ian Cong",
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
