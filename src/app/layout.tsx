import "./globals.css";
import type { Metadata } from "next";
import { Geist } from "next/font/google";
import ThemeRegistry from "@/components/ThemeRegistry";
import { DAY_NIGHT_INIT_SCRIPT } from "@/lib/dayNightConfig";

// Browser tab title and the text shown in search results / link previews
export const metadata: Metadata = {
  title: "Franz Kieviet",
  description:
    "Franz Kieviet: full-stack software engineer at Pacific Life and UC Berkeley EECS grad. Projects, skills, and dev logs.",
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