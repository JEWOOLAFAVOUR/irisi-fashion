import type { Metadata } from "next";
import "./globals.css";
import IntroExperience from "@/components/IntroExperience";

export const metadata: Metadata = {
  title: "IRISI - Luxury Fashion",
  description:
    "Discover timeless elegance at IRISI. Shop premium fashion essentials crafted with exceptional quality.",
  icons: {
    icon: "/irisi-fashion-logo.jpg",
    apple: "/irisi-fashion-logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-white">
        {children}
        <IntroExperience />
      </body>
    </html>
  );
}
