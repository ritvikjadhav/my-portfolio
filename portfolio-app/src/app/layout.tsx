import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RS | Full Stack Web Developer",
  description:
    "RS — Full Stack Web Developer. Explore my projects, technical skills, internship experience, and web development journey.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}