import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Paliwal Pathshala — Empowering Class 10th Maths",
  description:
    "Free Class 10th Maths Marathon & Sunday Special YouTube Live Classes, chapter-wise Board Exam prep tracker, formula vault, practice quiz, and live doubt solving.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${inter.className} bg-slate-50 text-slate-900 antialiased selection:bg-amber-300 selection:text-navy-950`}
      >
        {children}
      </body>
    </html>
  );
}
