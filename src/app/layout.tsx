import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  icons: {
    icon: "/favicon.svg",
  },
  title: "Merwa Sadik — Frontend Developer & UI/UX Designer",
  description:
    "Portfolio of Merwa Sadik, a Frontend Developer and UI/UX Designer specializing in React, responsive web applications, and user-centric design.",
  keywords: [
    "Merwa Sadik",
    "Frontend Developer",
    "UI/UX Designer",
    "React",
    "Portfolio",
    "Ethiopia",
  ],
  authors: [{ name: "Merwa Sadik" }],
  openGraph: {
    title: "Merwa Sadik — Frontend Developer & UI/UX Designer",
    description:
      "Building responsive web applications and designing user-centric interfaces.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
