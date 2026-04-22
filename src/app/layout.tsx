import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "FlexConnect - Find Expert Personal Trainers & Yoga Instructors",
  description: "Connect with certified personal trainers and yoga instructors for personalized online and in-person sessions. Start your fitness journey today with FlexConnect.",
  keywords: ["personal trainer", "yoga instructor", "fitness coaching", "online training", "in-person training", "HIIT", "strength training", "yoga"],
  authors: [{ name: "FlexConnect Team" }],
  viewport: "width=device-width, initial-scale=1",
  openGraph: {
    title: "FlexConnect - Find Expert Personal Trainers & Yoga Instructors",
    description: "Connect with certified personal trainers and yoga instructors for personalized online and in-person sessions.",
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
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
