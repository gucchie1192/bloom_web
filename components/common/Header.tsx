
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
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
    { href: "/#courses", label: "コース" },
    { href: "/instructors", label: "講師" },
    
    { href: "/results", label: "実績" },
    { href: "/booking", label: "予約" },
    { href: "/contact", label: "お問い合わせ" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/" && !hash;
    if (href.startsWith("/#")) return pathname === "/" && hash === href.slice(2);
    return pathname === href;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-orange-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center shrink-0"
          aria-label="BloomEnglish トップページへ"
        >
          <img
            src="/images/bloomenglish-logo.png"
            alt="BloomEnglish ロゴ"
            className="block h-auto w-[130px] object-contain sm:w-[160px] lg:w-[190px]"
          />
        </Link>

        <nav className="hidden items-center gap-5 text-sm tracking-wide md:flex">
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

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="rounded-full border border-gray-200 bg-white p-2 text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#F26A1B] md:hidden"
          aria-label="メニュー"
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
        <nav className="border-t border-gray-200 bg-gray-50 md:hidden">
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