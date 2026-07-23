import type { Metadata } from "next";
import { Sora, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "MatchSpace — B2B Sponsorship Matchmaking Platform",
  description: "Menghubungkan Penyelenggara Acara (Event Organizer, Panitia Kampus, Lembaga MICE) dengan Sponsor Korporasi Secara Cerdas Berbasis Data (Compatibility Score).",
  keywords: ["sponsorship", "event organizer", "mice", "corporate sponsor", "compatibility score", "digital contract", "roi analytics"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${sora.variable} ${inter.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ink text-gray-200">
        {children}
      </body>
    </html>
  );
}
