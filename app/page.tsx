"use client";

import Image from "next/image";
import {
  ArrowDown,
  Code,
  Cpu,
  DeviceMobile,
} from "@phosphor-icons/react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { BookingAction } from "./booking-action";
import { LandingSections } from "./components/landing-sections";
import { SiteHeader } from "./components/site-header";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  SOCIAL_PROFILE_URLS,
} from "../lib/site";

const EASE = [0.22, 1, 0.36, 1] as const;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Mazen Abdelgfar",
      alternateName: "مازن عبد الغفار",
      url: SITE_URL,
      image: `${SITE_URL}/images/mazen-portrait.png`,
      jobTitle: "Software Developer and AI Automation Specialist",
      description: SITE_DESCRIPTION,
      sameAs: SOCIAL_PROFILE_URLS,
      knowsAbout: [
        "Software development",
        "Web and mobile application development",
        "Artificial intelligence",
        "Business process automation",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: ["ar-EG", "en"],
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

const portraitVariant: Variants = {
  hidden: { opacity: 0, y: 26, scale: 0.985 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.85, ease: EASE },
  },
};

const contentVariant: Variants = {
  hidden: {},
  show: {
    transition: { delayChildren: 0.16, staggerChildren: 0.09 },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
};

export default function Home() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <a
        href="#when-to-contact"
        className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-ink focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-canvas"
      >
        تخطَّ إلى المحتوى
      </a>
      <SiteHeader />
      <section
        id="home"
        className="hero-backdrop relative isolate flex min-h-[calc(100dvh-3.5rem)] flex-col overflow-hidden sm:min-h-[calc(100dvh-4rem)]"
      >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="hero-dots absolute inset-0" />
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: EASE }}
          className="absolute left-[8%] top-[36%] h-[min(60vw,520px)] w-[min(60vw,520px)] -translate-y-1/2 rounded-full bg-[#38bdf8]/[0.07] blur-[70px]"
        />
      </div>

      <div className="mx-auto grid w-full max-w-7xl flex-1 content-center grid-cols-1 items-center gap-y-2 px-5 pb-3 pt-1 sm:gap-y-3 sm:px-6 md:grid-cols-12 md:gap-x-6 md:gap-y-0 md:px-6 md:py-5 lg:gap-x-8">
        <motion.section
          variants={contentVariant}
          initial={prefersReducedMotion ? "show" : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: "some" }}
          aria-labelledby="hero-title"
          className="hero-content relative z-10 order-2 flex min-w-0 flex-col items-center text-center md:order-1 md:col-span-6 md:items-start md:px-0 md:text-start"
        >
          <motion.div variants={fadeUp} className="mb-3">
            <span
              dir="auto"
              className="font-mono text-[9px] font-semibold tracking-[0.14em] text-[#0284c7] sm:text-[11px] sm:tracking-[0.18em]"
            >
              Mazen Abdelgfar | مازن عبد الغفار
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            id="hero-title"
            className="font-display max-w-[22rem] text-[clamp(1.9rem,8vw,2.5rem)] font-bold leading-[1.25] tracking-[-0.01em] text-[#090b0e] text-balance md:max-w-xl md:text-[clamp(2.4rem,4vw,3.55rem)]"
          >
            أنظمة ويب وموبايل،
            <span className="hero-accent-line mt-1 block text-[#0284c7]">
              وأنظمة ذكاء اصطناعي
            </span>
            <span className="mt-3 block max-w-[34rem] text-[0.5em] font-semibold leading-[1.65] text-slate-600 md:text-[0.43em]">
              نزوّد مبيعاتك، نكبّر شغلك، ونوفّر مجهود فريقك.
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-3 max-w-[34rem] text-sm font-medium leading-7 text-slate-600 sm:text-base"
          >
            أنا مازن عبد الغفار (
            <span dir="ltr" className="inline-block">Mazen Abdelgfar</span>
            )، مطور برمجيات متخصص في تطوير المواقع والأنظمة، وبناء حلول الذكاء الاصطناعي والأتمتة.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-5 w-full sm:max-w-[220px] md:mt-6 md:w-auto"
          >
            <BookingAction label="ابدأ مشروعك" fullWidth={false} />
          </motion.div>

          <motion.p
            variants={fadeUp}
            dir="rtl"
            className="mt-4 flex w-full max-w-[34rem] flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm font-bold leading-7 text-slate-700 sm:text-base md:mt-5 md:justify-start md:text-[17px]"
          >
            <span>أنظمة ويب وموبايل</span>
            <span className="text-[#0284c7]" aria-hidden="true">•</span>
            <span>أنظمة إدارة</span>
            <span className="text-[#0284c7]" aria-hidden="true">•</span>
            <span>أتمتة ذكاء اصطناعي</span>
          </motion.p>
        </motion.section>

        <motion.aside
          variants={portraitVariant}
          initial={prefersReducedMotion ? "show" : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: "some" }}
          aria-label="الصورة الشخصية والعناصر البصرية"
          className="relative z-0 order-1 flex min-w-0 items-end justify-center md:order-2 md:col-span-6 md:justify-end"
        >
          <div className="portrait-stage relative w-[min(88vw,340px)] max-w-full sm:w-[390px] md:ml-0 md:w-full md:max-w-[500px] lg:max-w-[540px] xl:max-w-[560px]">
            <span className="portrait-backlight pointer-events-none absolute" aria-hidden="true" />
            <svg
              className="portrait-network-lines"
              viewBox="0 0 500 568"
              fill="none"
              aria-hidden="true"
            >
              <path d="M37 190H62C82 190 77 218 96 218" />
              <path d="M466 142H438C417 142 424 172 402 172" />
              <path d="M466 404H439C420 404 424 378 405 378" />
              <circle cx="37" cy="190" r="3" />
              <circle cx="466" cy="142" r="3" />
              <circle cx="466" cy="404" r="3" />
            </svg>
            <span className="portrait-tech-badge portrait-tech-badge--code" aria-hidden="true">
              <Code size={25} weight="bold" />
            </span>
            <span className="portrait-tech-badge portrait-tech-badge--mobile" aria-hidden="true">
              <DeviceMobile size={23} weight="regular" />
            </span>
            <span className="portrait-tech-badge portrait-tech-badge--ai" aria-hidden="true">
              <Cpu size={24} weight="regular" />
              <span>AI</span>
            </span>
            <div className="portrait-fade portrait-image-frame relative z-10 h-full w-full overflow-hidden">
              <Image
                src="/images/mazen-portrait.png"
                alt="مازن عبد الغفار"
                fill
                priority
                sizes="(min-width: 1280px) 560px, (min-width: 1024px) 540px, (min-width: 768px) 500px, (min-width: 640px) 340px, 82vw"
                className="object-cover object-top"
              />
              <span className="portrait-face-light" aria-hidden="true" />
            </div>
          </div>
        </motion.aside>
      </div>

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ delay: prefersReducedMotion ? 0 : 0.2, duration: prefersReducedMotion ? 0 : 0.45, ease: EASE }}
        className="relative z-10 mx-auto flex w-full max-w-7xl justify-center px-5 pb-3 pt-1 md:justify-start md:px-6 md:pb-4"
      >
        <a
          href="#when-to-contact"
          className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-base font-bold leading-6 text-slate-700 transition-colors hover:text-[#0284c7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] focus-visible:ring-offset-2 sm:text-lg"
        >
          <span>تصفح المواقف والمشاريع</span>
          <ArrowDown size={18} weight="bold" aria-hidden="true" />
        </a>
      </motion.div>
      </section>

      <LandingSections />
    </main>
  );
}
