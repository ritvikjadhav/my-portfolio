import type { Metadata } from "next";
import { Sora, JetBrains_Mono, Cinzel } from "next/font/google";
import "./globals.css";

const sansFont = Sora({
  variable: "--font-sans-family",
  subsets: ["latin"],
});

const monoFont = JetBrains_Mono({
  variable: "--font-mono-family",
  subsets: ["latin"],
});

const serifFont = Cinzel({
  variable: "--font-serif-family",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Ritvik",
  description:
    "Portfolio of Ritvik — web development projects, experience and skills.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${sansFont.variable} ${monoFont.variable} ${serifFont.variable}`}
      >
        {children}
      </body>
    </html>
  );
}