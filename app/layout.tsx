import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Noe Aviles | Mi Portafolio",
  description: "Portafolio personal de Noe Aviles",
  keywords: [
    "portafolio",
    "desarrollador",
    "web",
    "react",
    "next.js",
    "Noe Aviles",
    "Frontend Developer",
  ],
  authors: [{ name: "Noe Aviles" }],
  creator: "Noe Aviles",
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://noeaviles.com",
    siteName: "Noe Aviles",
    title: "Noe Aviles | Mi Portafolio",
    description: "Portafolio personal de Noe Aviles",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
