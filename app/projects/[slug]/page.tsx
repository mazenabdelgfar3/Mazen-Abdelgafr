import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { notFound } from "next/navigation";
import { PROJECTS, getProject } from "../../projects-data";
import { getProjectStructuredData } from "../../../lib/structured-data";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return PROJECTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "المشروع غير موجود" };
  }

  return {
    title: `${project.name} | ${project.category}`,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.name} | ${project.category}`,
      description: project.summary,
      url: `/projects/${project.slug}`,
      type: "article",
      locale: "ar_EG",
      images: [
        {
          url: project.image,
          alt: project.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} | ${project.category}`,
      description: project.summary,
      images: [project.image],
    },
  };
}

export default async function ProjectDetailsPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const structuredData = getProjectStructuredData(project);

  return (
    <main className="min-h-svh bg-white text-slate-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <div className="mx-auto w-full max-w-6xl px-5 pb-16 pt-6 sm:px-6 sm:pb-20 md:pt-10">
        <Link
          href="/#projects"
          className="inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-semibold text-slate-600 transition-colors hover:text-sky-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700"
        >
          <ArrowRight size={18} aria-hidden="true" />
          العودة إلى مشاريعي
        </Link>

        <header className="mt-8 grid min-w-0 items-end gap-6 md:mt-12 md:grid-cols-[minmax(0,1fr)_auto] md:gap-10">
          <div className="min-w-0">
            <p className="text-sm font-bold text-sky-800">{project.category}</p>
            <h1 className="font-display mt-3 max-w-4xl break-words text-[clamp(2rem,7vw,4.5rem)] font-bold leading-[1.14] tracking-tight text-slate-950">
              {project.name}
              {project.latinName ? (
                <span className="ms-3 text-[0.48em] font-semibold text-slate-500" dir="ltr">
                  {project.latinName}
                </span>
              ) : null}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              {project.summary}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row md:justify-end">
            {project.previewUrl ? (
              <a
                href={project.previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-primary-link"
              >
                {project.callToAction ?? "زيارة المشروع"}
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            ) : project.slug === "yasin-erp" ? (
              <Link href="/work-with-me" className="project-primary-link">
                ناقش فكرة النظام
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            ) : (
              <Link href="/work-with-me" className="project-primary-link">
                {project.callToAction ?? "تواصل لمناقشة المشروع"}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            )}
          </div>
        </header>

        <figure className="relative mt-9 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 sm:mt-12 sm:rounded-3xl">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 1152px"
            className="object-cover object-center"
          />
        </figure>

        <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] md:gap-16">
          <div className="md:sticky md:top-10 md:self-start">
            <p className="font-mono text-xs font-semibold tracking-[0.14em] text-sky-800" dir="ltr">
              PROJECT OVERVIEW
            </p>
            <h2 className="font-display mt-3 text-2xl font-bold leading-snug text-slate-950 sm:text-3xl">
              فكرة المشروع وطريقة عمله
            </h2>
          </div>

          <div className="min-w-0 divide-y divide-slate-200">
            {project.sections.map((section, index) => (
              <section key={section.title} className="py-7 first:pt-0 last:pb-0 sm:py-9">
                <p className="font-mono text-xs font-semibold text-sky-800" dir="ltr">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 text-xl font-bold leading-relaxed text-slate-950 sm:text-2xl">
                  {section.title}
                </h3>
                <p className="mt-3 text-base leading-8 text-slate-600">
                  {section.description}
                </p>
                <ul className="mt-5 grid gap-3">
                  {section.points.map((point) => (
                    <li key={point} className="flex min-w-0 items-start gap-3 text-sm leading-7 text-slate-700 sm:text-base">
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-sky-600" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>

        {project.slug === "customer-chatbot" ? (
          <aside className="mt-12 flex flex-col gap-4 rounded-2xl border border-sky-100 bg-sky-50 p-5 sm:mt-16 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div>
              <h2 className="text-lg font-bold text-slate-950">متاح للعرض والشرح المباشر</h2>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                نقدر نستعرض سيناريوهات الرد والمتابعة أثناء الميتنج.
              </p>
            </div>
            <Link href="/work-with-me" className="project-primary-link w-full sm:w-auto">
              رتّب موعدًا للعرض
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </aside>
        ) : null}

        <div className="mt-12 border-t border-slate-200 pt-6 sm:mt-16">
          <Link
            href="/#projects"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-sky-800 hover:text-sky-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700"
          >
            <ArrowRight size={18} aria-hidden="true" />
            كل المشاريع
          </Link>
        </div>
      </div>
    </main>
  );
}
