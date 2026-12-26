import type { Metadata } from "next";
import {
  Anton,
  Archivo,
  Instrument_Serif,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  variable: "--font-anton",
  weight: ["400"],
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  weight: ["400", "500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  weight: ["400"],
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Pratham Shaliya — Volume 01 | AI, Systems & Product Engineering",
  description:
    "Editorial developer portfolio of Pratham Shaliya, B.Tech Computer Science Engineering student at Ujjain Engineering College. Building intelligent systems, applied AI, and turning ideas into products.",
  keywords: [
    "Pratham Shaliya",
    "Applied AI",
    "Machine Learning",
    "Computer Vision",
    "CyberSentinel AI",
    "Ujjain Engineering College",
    "Overhyped Human Solutions",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="nvidia"
      className={`${anton.variable} ${archivo.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#ece8df] text-[#0d0e0d] antialiased">
        {children}
      </body>
    </html>
  );
}
