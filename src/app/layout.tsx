import "./globals.css";
import type { Metadata } from "next";
import { Geist } from "next/font/google";
import ThemeRegistry from "@/components/ThemeRegistry";
import { DAY_NIGHT_INIT_SCRIPT } from "@/lib/dayNightConfig";

// Browser tab title and the text shown in search results / link previews
const SITE_DESCRIPTION =
  "Franz Kieviet: full-stack software engineer at Pacific Life and UC Berkeley EECS grad. Projects, skills, and dev logs.";

// The preview image comes from src/app/opengraph-image.png (built by scripts/generate-og-image.mjs)
export const metadata: Metadata = {
  metadataBase: new URL("https://franzkieviet.com"),
  title: "Franz Kieviet",
  description: SITE_DESCRIPTION,
  // Link preview card on LinkedIn, Slack, iMessage, etc.
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Franz Kieviet",
    title: "Franz Kieviet | Software Engineer",
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Franz Kieviet | Software Engineer",
    description: SITE_DESCRIPTION,
  },
};

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // suppressHydrationWarning: the inline script sets data-theme on <html> before React loads
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Pick day/night before the first paint (visitor's local time, or their toggle choice) */}
        <script dangerouslySetInnerHTML={{ __html: DAY_NIGHT_INIT_SCRIPT }} />
      </head>
      <body className={geist.variable}>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}