import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import CustomCursor from "@/components/CustomCursor";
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
  title: "Gourav Sirvi | AI Developer & Front-End Engineer",
  description: "Interactive Crystal AI portfolio showcasing cross-platform Flutter applications, computer vision, Next.js engineering, and local workflow automation.",
  keywords: ["AI Developer", "Front-End Engineer", "Flutter Developer", "Computer Vision", "Gourav Sirvi", "Next.js Portfolio"],
  authors: [{ name: "Gourav Sirvi" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full bg-[#030014] text-white antialiased flex flex-col">
        {/* Glowing Trailing Cursor */}
        <CustomCursor />
        
        {children}
      </body>
    </html>
  );
}
