import type { Metadata } from "next";
import { Bricolage_Grotesque, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { ThemeProvider } from "@/components/ThemeProvider";
import CursorFollower from "@/components/CursorFollower";
import { GradientDots } from "@/components/ui/gradient-dots";
import NoiseOverlay from "@/components/ui/NoiseOverlay";
import SmoothScroll from "@/components/SmoothScroll";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Anshuman Nayak — AI Builder & Full-Stack Dev",
  description:
    "Personal portfolio of Anshuman Nayak. CSE/AI-ML student building intelligent systems — agentic AI, full-stack web apps, ML models, and production-grade AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className={`${bricolage.className} min-h-full flex flex-col font-sans relative overflow-x-hidden`}>
        <ThemeProvider>
          <SmoothScroll />
          <GradientDots className="fixed inset-0 -z-10 pointer-events-none opacity-20 dark:opacity-20" duration={35} />
          <NoiseOverlay patternAlpha={40} patternRefreshInterval={2} />
          <Navbar />
          <main className="flex-1">{children}</main>
          <CursorFollower />
        </ThemeProvider>
      </body>
    </html>
  );
}
