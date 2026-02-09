import React from "react"
import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: "Abhinav Tripathi | MERN Stack Developer & CSE Student",
  description:
    "Personal portfolio of Abhinav Tripathi - a motivated Computer Science student with expertise in MERN stack development, Data Structures & Algorithms, and full-stack web development.",
  keywords: [
    "Abhinav Tripathi",
    "MERN Stack",
    "Full Stack Developer",
    "React",
    "Node.js",
    "Portfolio",
  ],
};

export const viewport: Viewport = {
  themeColor: "#14b8a6",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrains.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
