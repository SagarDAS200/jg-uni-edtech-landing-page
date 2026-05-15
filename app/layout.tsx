import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "JG Uni — Future-Ready Education Platform",
  description:
    "JG Uni is a modern EdTech platform empowering students with industry-ready skills in Web Development, AI/ML, Data Science, and more. Join 10,000+ learners building the future.",
  keywords: [
    "education",
    "edtech",
    "online learning",
    "web development",
    "AI",
    "data science",
    "courses",
  ],
  openGraph: {
    title: "JG Uni — Future-Ready Education Platform",
    description:
      "Empowering students with industry-ready skills. Join 10,000+ learners building the future.",
    type: "website",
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
      className={`${inter.variable} ${sora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
