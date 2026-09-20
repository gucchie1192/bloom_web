import type { Metadata } from "next";
import { Geist_Mono, Noto_Sans_JP, Noto_Serif_JP } from "next/font/google";
import "./globals.css";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-sans-jp",
});

const notoSerifJP = Noto_Serif_JP({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-noto-serif-jp",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bloom English - 英語を、世界とつながる力へ。",
  description:
    "Bloom Englishは、読む・書く・聞く・話すの4技能を通して、試験の先につながる英語力を育てます。無料体験実施中。",
  keywords:
    "英語塾、英語学習、TOEIC対策、ビジネス英語、子供向け英語、オンライン英語",
  openGraph: {
    title: "Bloom English - 英語を、世界とつながる力へ。",
    description:
      "Bloom Englishは、読む・書く・聞く・話すの4技能を通して、試験の先につながる英語力を育てます。",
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
      lang="ja"
      className={`${notoSansJP.variable} ${notoSerifJP.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}