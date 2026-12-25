"use client";
import { logoPath } from '@/data/brand';

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

type HeaderProps = {
  showPrograms?: boolean;
  showBlog?: boolean;
};

export default function Header({ showPrograms = false, showBlog = false }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hash, setHash] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    const updateHash = () => setHash(window.location.hash || "");
    updateHash();
    window.addEventListener("hashchange", updateHash);
    return () => window.removeEventListener("hashchange", updateHash);
  }, []);

  const navItems = [
    { href: "/", label: "ホーム" },
    { href: "/courses", label: "コース" },
    ...(showPrograms ? [{ href: "/programs", label: "指導内容" }] : []),
    ...(showBlog ? [{ href: "/blog", label: "英語学習コラム" }] : []),
    
    { href: "/booking", label: "無料体験予約" },
    { href: "/contact", label: "お問い合わせ" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/" && !hash;
    if (href.startsWith("/#")) return pathname === "/" && hash === href.slice(1);
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-orange-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center shrink-0"
          aria-label="BloomEnglish トップページへ"
        >
          <Image
            src={logoPath}
            unoptimized
            loading="eager"
            fetchPriority="low"
            alt="BloomEnglish ロゴ"
            width={715}
            height={349}
            sizes="(min-width: 1024px) 190px, (min-width: 640px) 160px, 130px"
            className="block h-auto w-[130px] object-contain sm:w-[160px] lg:w-[190px]"
          />
        </Link>

        <nav className="hidden items-center gap-1 text-sm tracking-wide xl:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative px-3 py-2 font-medium transition ${
                isActive(item.href)
                  ? "text-[#F26A1B]"
                  : "text-gray-700 hover:text-[#F26A1B]"
              }`}
            >
              {item.label}
              {isActive(item.href) && (
                <span className="absolute bottom-0 left-1/2 h-0.5 w-7 -translate-x-1/2 rounded-full bg-[#F26A1B]" />
              )}
            </Link>
          ))}
        </nav>

        <Link href="/booking" data-cta-location="header" className="ml-auto mr-3 hidden rounded-full bg-[#F26A1B] px-4 py-3 text-sm font-bold text-white sm:inline-flex xl:ml-3">無料体験レッスンを申し込む</Link>
        <Link href="/booking" data-cta-location="header-mobile" className="ml-auto mr-2 rounded-full bg-[#F26A1B] px-3 py-3 text-sm font-bold text-white sm:hidden">無料体験</Link>
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="rounded-full border border-gray-200 bg-white p-2 text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#F26A1B] xl:hidden"
          aria-label="メニュー"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>

      {isMenuOpen && (
        <nav id="mobile-menu" aria-label="モバイルナビゲーション" className="border-t border-gray-200 bg-gray-50 xl:hidden">
          <div className="container mx-auto space-y-2 px-6 py-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className={`block rounded-2xl px-4 py-3 text-base font-medium transition ${
                  isActive(item.href)
                    ? "bg-[#FFF1E5] text-[#F26A1B]"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
