import "./globals.css";
import type { Metadata } from "next";
import { Geist } from "next/font/google";
import ThemeRegistry from "@/components/ThemeRegistry";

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
    <html lang="en">
      <body className={geist.variable}>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}