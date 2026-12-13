"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpLeft,
  FacebookLogo,
  InstagramLogo,
  ListMagnifyingGlass,
  Phone,
  PhoneCall,
  Receipt,
  TiktokLogo,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { motion, useReducedMotion } from "framer-motion";
import { BookingAction } from "../booking-action";
import { PROJECTS } from "../projects-data";
import {
  CONTACT_DISPLAY_PHONE,
  WHATSAPP_URL,
} from "../../lib/site";

const EASE = [0.22, 1, 0.36, 1] as const;

const WHEN_TO_CONTACT = [
  "معندكش موقع أو موبايل أبليكيشن؟",
  "إعلاناتك أو موقعك مش بيجيب أوردرات؟",
  "محتاج نظام ينظم شغلك ويديره؟",
  "محتاج نظام ERP وCRM لشركتك؟",
] as const;

const PROCESS_STEPS = [
  { title: "الميتينج", subtitle: "جلسة تعارف وفهم أولي لشغلك وأهدافك" },
  { title: "فهم المتطلبات", subtitle: "تحديد التفاصيل والحل الأنسب لنظامك بوضوح" },
  { title: "عرض السعر", subtitle: "خطة تنفيذ واضحة وتكلفة محددة بدون مفاجآت" },
] as const;

const FACEBOOK_PROFILE_URL: string | null =
  "https://www.facebook.com/profile.php?id=100007997892160&locale=ar_AR";

const SOCIAL_LINKS = [
  {
    label: "واتساب",
    handle: "تواصل مباشر",
    href: `${WHATSAPP_URL}?text=${encodeURIComponent("انا مليت الفورم")}`,
    icon: "whatsapp",
  },
  {
    label: "تيك توك",
    handle: "@mazen.abdelgafr",
    href: "https://www.tiktok.com/@mazen.abdelgafr",
    icon: "tiktok",
  },
  {
    label: "إنستجرام",
    handle: "@mazenabdelgfar",
    href: "https://www.instagram.com/mazenabdelgfar/",
    icon: "instagram",
  },
  {
    label: "فيسبوك",
    handle: "100007997892160",
    href: FACEBOOK_PROFILE_URL,
    icon: "facebook",
  },
] as const;

type SocialIconName = (typeof SOCIAL_LINKS)[number]["icon"];

function SocialIcon({ icon }: { icon: SocialIconName }) {
  if (icon === "whatsapp") return <WhatsappLogo size={20} weight="fill" aria-hidden="true" />;
  if (icon === "tiktok") return <TiktokLogo size={20} aria-hidden="true" />;
  if (icon === "instagram") return <InstagramLogo size={20} aria-hidden="true" />;
  return <FacebookLogo size={20} aria-hidden="true" />;
}

function SectionHeading({
  index,
  eyebrow,
  title,
}: {
  index: string;
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="max-w-3xl">
      <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600">
        <span dir="ltr" className="font-mono text-sky-700">{index}</span>
        <span className="h-3 w-px bg-slate-300" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display mt-4 text-[clamp(1.8rem,3.8vw,3rem)] font-bold leading-[1.25] tracking-tight text-slate-950 text-balance">
        {title}
      </h2>
    </div>
  );
}

export function LandingSections() {
  const prefersReducedMotion = useReducedMotion();
  const reveal = prefersReducedMotion ? false : { opacity: 0, y: 18 };
  const revealTransition = { duration: prefersReducedMotion ? 0 : 0.5, ease: EASE };

  return (
    <div className="relative z-10 border-t border-slate-200 bg-white text-slate-950">
      <section id="when-to-contact" aria-labelledby="when-heading" className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 md:py-16">
          <motion.div
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, amount: "some" }}
          >
            <div id="when-heading">
              <SectionHeading index="01" eyebrow="كلمني إمتى؟" title="متى تحتاج نظامًا جديدًا؟" />
            </div>
            <div className="contact-scenarios-panel mt-7 p-3 sm:p-4 lg:p-5">
              <div className="relative grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {WHEN_TO_CONTACT.map((title, index) => (
                  <motion.article
                    key={title}
                    initial={reveal}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ ...revealTransition, delay: prefersReducedMotion ? 0 : index * 0.06 }}
                    className="contact-scenario-card relative flex min-h-[164px] flex-col items-center justify-center rounded-2xl border border-sky-100 bg-white/95 p-5 text-center transition-colors hover:border-sky-300 hover:bg-white"
                  >
                    <span dir="ltr" className="font-mono text-xl font-semibold text-sky-800">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-3 text-[clamp(1rem,1.45vw,1.2rem)] font-bold leading-8 text-slate-950 text-pretty">
                      {title}
                    </h3>
                  </motion.article>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="how-we-help" aria-labelledby="how-heading" className="border-t border-slate-100 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 md:py-16">
          <motion.div
            initial={reveal}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={revealTransition}
          >
            <div id="how-heading">
              <SectionHeading index="02" eyebrow="هنساعدك إزاي؟" title="خطوات واضحة من أول مكالمة لحد عرض السعر" />
            </div>
            <div className="process-steps-panel mt-8 p-4 sm:p-5 lg:p-7">
              <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
                {PROCESS_STEPS.map((step, index) => {
                  const Icon = index === 0 ? PhoneCall : index === 1 ? ListMagnifyingGlass : Receipt;
                  return (
                    <motion.article
                      key={step.title}
                      initial={reveal}
                      whileInView={{ opacity: 1, y: 0 }}
                      whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ ...revealTransition, delay: prefersReducedMotion ? 0 : index * 0.07 }}
                      className="process-step-card relative flex min-h-[220px] min-w-0 flex-col rounded-2xl border border-sky-100 bg-white/90 p-5 sm:p-6"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-800">
                          <Icon size={22} weight="regular" aria-hidden="true" />
                        </span>
                        <span dir="ltr" className="font-mono text-xs font-bold tracking-wider text-sky-800">
                          STEP {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <h3 className="mt-5 font-display text-xl font-bold leading-8 text-slate-950">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm font-medium leading-6 text-slate-700 sm:text-[15px]">
                        {step.subtitle}
                      </p>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="projects" aria-labelledby="projects-heading" className="border-t border-slate-100 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 md:py-16">
          <div id="projects-heading">
            <SectionHeading index="03" eyebrow="مشاريعي" title="مشاريعي" />
          </div>
          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {PROJECTS.map((project, index) => (
              <motion.article
                key={project.slug}
                initial={reveal}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ ...revealTransition, delay: prefersReducedMotion ? 0 : index * 0.05 }}
                className="project-card group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white"
              >
                <Link
                  href={`/projects/${project.slug}`}
                  aria-label={`تفاصيل مشروع ${project.name}`}
                  className="project-card-image relative block aspect-[16/9] overflow-hidden bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-sky-600"
                >
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                  />
                </Link>
                <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
                  <div className="flex min-h-14 flex-wrap items-start justify-between gap-2">
                    <h3 className="font-display text-xl font-bold leading-7 text-slate-950 text-pretty sm:text-2xl">
                      {project.name}
                    </h3>
                    {project.latinName && (
                      <span dir="ltr" className="font-mono text-xs font-medium text-slate-500">
                        {project.latinName}
                      </span>
                    )}
                  </div>
                  <div className="mt-auto flex flex-wrap gap-2">
                    {project.previewUrl && (
                      <a
                        href={project.previewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-primary-link"
                      >
                        {project.callToAction}
                        <ArrowUpLeft size={16} weight="bold" aria-hidden="true" />
                      </a>
                    )}
                    <Link
                      href={
                        project.slug === "car-auto"
                          ? "/projects/car-auto"
                          : `/projects/${project.slug}`
                      }
                      className={project.previewUrl ? "project-secondary-link" : "project-primary-link"}
                    >
                      {project.previewUrl
                        ? "تفاصيله"
                        : project.slug === "yasin-erp"
                          ? "اكتشف فكرة النظام"
                          : project.slug === "customer-chatbot"
                            ? project.callToAction
                            : "تفاصيل المشروع"}
                      <ArrowUpLeft size={16} weight="bold" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <footer id="contact" className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 md:py-14">
          <motion.div
            initial={reveal}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={revealTransition}
            className="grid grid-cols-1 items-center gap-7 overflow-hidden rounded-[2rem] border border-sky-100 bg-gradient-to-br from-sky-50 via-white to-white p-5 shadow-[0_20px_44px_-36px_rgba(2,132,199,0.28)] sm:gap-8 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10"
          >
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700">
                <span dir="ltr" className="font-mono text-sky-700">04</span>
                <span className="h-3 w-px bg-sky-200" aria-hidden="true" />
                <span>تواصل معنا</span>
              </span>
              <h2 className="font-display mt-4 text-[clamp(1.8rem,3.2vw,2.65rem)] font-bold leading-[1.3] tracking-tight text-slate-950 text-balance">
                جاهز نحول فكرتك لنظام متكامل؟
              </h2>
              <p className="mt-3 max-w-xl text-base leading-7 text-slate-700">
                ابعتلي تفاصيل مشروعك أو احجز ميتينج سريع عبر واتساب.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="w-full sm:w-60">
                  <BookingAction label="ابعت تفاصيل مشروعك" />
                </div>
                <a
                  href={`tel:${CONTACT_DISPLAY_PHONE}`}
                  className="inline-flex h-14 items-center justify-center gap-2.5 rounded-xl border border-sky-200 bg-white px-5 text-sm font-bold text-slate-900 transition-colors hover:border-sky-400 hover:bg-sky-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                >
                  <Phone size={18} weight="duotone" aria-hidden="true" />
                  <span dir="ltr" className="font-mono tracking-tight">{CONTACT_DISPLAY_PHONE}</span>
                </a>
              </div>
              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2.5 text-sm font-semibold text-slate-700">
                {["تواصل مباشر", "خطوات واضحة", "حل يناسب شغلك"].map((item) => (
                  <li key={item} className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-3 lg:col-span-5">
              {SOCIAL_LINKS.map((social, index) => {
                const cardContent = (
                  <>
                    <div className="flex items-center justify-between text-sky-700 transition-colors group-hover:text-sky-800">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50">
                        <SocialIcon icon={social.icon} />
                      </span>
                      <ArrowUpLeft size={16} weight="bold" aria-hidden="true" />
                    </div>
                    <div className="mt-4 min-w-0">
                      <p className="text-sm font-bold text-slate-950">{social.label}</p>
                      <p dir="ltr" className="mt-1 truncate font-mono text-[11px] font-medium text-slate-600">
                        {social.handle}
                      </p>
                    </div>
                  </>
                );
                const cardClassName =
                  "group flex min-h-32 min-w-0 flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_12px_28px_-26px_rgba(15,23,42,0.45)] transition-[border-color,background-color,transform] duration-200 hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-50/70 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2";
                const cardMotionProps = {
                  initial: prefersReducedMotion ? false : { opacity: 0, y: 12 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true, amount: "some" as const },
                  transition: {
                    ...revealTransition,
                    delay: prefersReducedMotion ? 0 : index * 0.06,
                  },
                };

                return social.href ? (
                  <motion.a
                    key={social.label}
                    {...cardMotionProps}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cardClassName}
                  >
                    {cardContent}
                  </motion.a>
                ) : (
                  <motion.div
                    key={social.label}
                    {...cardMotionProps}
                    aria-disabled="true"
                    className={`${cardClassName} cursor-not-allowed opacity-75 hover:translate-y-0 hover:border-slate-200 hover:bg-white`}
                  >
                    {cardContent}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
          <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-5 text-xs text-slate-500 sm:flex-row">
            <p>مازن عبد الغفار — مواقع، أنظمة، وحلول ذكاء اصطناعي</p>
            <p dir="ltr" className="font-mono">@mazenabdelgfar</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
