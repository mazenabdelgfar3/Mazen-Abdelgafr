"use client";

import Link from "next/link";
import { useState } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const nextIsScrolled = latest > 20;
    setIsScrolled((current) =>
      current === nextIsScrolled ? current : nextIsScrolled,
    );
  });

  return (
    <header
      className={`site-header sticky top-0 z-30 w-full border-b backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300 ease-base ${
        isScrolled
          ? "border-slate-200/75 bg-white/75 shadow-[0_8px_24px_-22px_rgba(2,132,199,0.55)]"
          : "border-transparent bg-white/95 shadow-none"
      }`}
    >
      <div className="mx-auto flex min-h-14 w-full max-w-7xl items-center justify-between gap-3 px-4 sm:min-h-16 sm:px-6">
        <Link
          href="#home"
          aria-label="مازن، الصفحة الرئيسية"
          className="site-brand shrink-0 text-[1.7rem] font-bold leading-none tracking-tight text-[#090b0e] transition-colors duration-200 hover:text-[#0284c7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] focus-visible:ring-offset-4 focus-visible:ring-offset-white sm:text-[1.9rem]"
        >
          مازن
        </Link>
        <nav
          aria-label="التنقل الرئيسي"
          className="flex min-w-0 flex-nowrap items-center gap-2 whitespace-nowrap text-xs font-bold text-slate-800 sm:gap-6 sm:text-base"
        >
          <a
            className="transition-colors duration-200 hover:text-[#0284c7] focus-visible:text-[#0284c7] focus-visible:outline-none"
            href="#when-to-contact"
          >
            المواقف
          </a>
          <a
            className="transition-colors duration-200 hover:text-[#0284c7] focus-visible:text-[#0284c7] focus-visible:outline-none"
            href="#projects"
          >
            مشاريعي
          </a>
          <a
            className="transition-colors duration-200 hover:text-[#0284c7] focus-visible:text-[#0284c7] focus-visible:outline-none"
            href="#contact"
          >
            تواصل معايا
          </a>
        </nav>
      </div>
    </header>
  );
}
