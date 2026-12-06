import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
import { Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { RESUME } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tariqul Islam Howlader | Full-Stack Web Developer",
  description:
    "Full-Stack Web Developer building modern, responsive, and user-friendly web applications with React, Next.js, TypeScript, Node.js, Express.js, and MongoDB.",
};

/**
 * Checks that the resume PDF actually exists in `public/` — runs on the
 * server at build/render time. A missing file can therefore never ship a
 * broken link: the Navbar shows a disabled button and a warning is logged.
 */
function isResumeAvailable(): boolean {
  try {
    const resumeFile = path.join(process.cwd(), "public", RESUME.url.replace(/^\//, ""));
    return fs.existsSync(resumeFile);
  } catch {
    return false;
  }
}

const resumeAvailable = isResumeAvailable();
if (!resumeAvailable) {
  console.warn(
    `[layout] Resume PDF not found at public${RESUME.url} — Navbar resume buttons are disabled. Add the file to re-enable them.`,
  );
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark scroll-smooth scroll-pt-20 motion-reduce:scroll-auto`}
    >
      <body className="min-h-full flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:border focus:border-border focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-foreground focus:outline-none"
        >
          Skip to content
        </a>
        <Navbar resumeAvailable={resumeAvailable} />
        <main id="main-content" tabIndex={-1} className="flex-1 scroll-mt-20 outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
