import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  SOCIAL_PROFILE_URLS,
  WHATSAPP_NUMBER,
  WHATSAPP_URL,
} from "./site";

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const SERVICE_ID = `${SITE_URL}/#professional-service`;

const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Mazen Abdelgfar",
  alternateName: [
    "مازن عبد الغفار",
    "Mazen Abdelghafar",
    "Mazen Abdel Gafar",
  ],
  url: SITE_URL,
  image: `${SITE_URL}/images/mazen-portrait.png`,
  jobTitle: "Software Developer and AI Automation Specialist",
  description: SITE_DESCRIPTION,
  sameAs: SOCIAL_PROFILE_URLS,
  knowsAbout: [
    "Software development",
    "Web application development",
    "Mobile application development",
    "Artificial intelligence",
    "Business process automation",
    "Next.js",
    "React",
    "TypeScript",
    "ERP and management systems",
    "AI chatbots",
  ],
  knowsLanguage: ["ar", "en"],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Cairo",
    addressCountry: "EG",
  },
};

const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE_URL,
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  inLanguage: ["ar-EG", "en"],
  publisher: { "@id": PERSON_ID },
};

const professionalService = {
  "@type": "ProfessionalService",
  "@id": SERVICE_ID,
  name: "Mazen Abdelgfar — Software & AI Automation",
  alternateName: [
    "مازن عبد الغفار — تطوير برمجيات وأتمتة",
    "Mazen Abdelghafar — Software & AI Automation",
  ],
  url: SITE_URL,
  image: `${SITE_URL}/images/mazen-abdelgafar.jpg`,
  logo: `${SITE_URL}/images/mazen-abdelgafar.jpg`,
  description: SITE_DESCRIPTION,
  founder: { "@id": PERSON_ID },
  employee: { "@id": PERSON_ID },
  sameAs: SOCIAL_PROFILE_URLS,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Cairo",
    addressCountry: "EG",
  },
  telephone: `+${WHATSAPP_NUMBER}`,
  knowsLanguage: ["ar", "en"],
  areaServed: [
    { "@type": "Country", name: "Egypt" },
    { "@type": "Place", name: "Worldwide" },
  ],
  serviceType: [
    "Web application development",
    "Mobile application development",
    "AI automation",
    "AI chatbot development",
    "Business management systems",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: `+${WHATSAPP_NUMBER}`,
    url: WHATSAPP_URL,
    availableLanguage: ["Arabic", "English"],
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "خدمات التطوير البرمجي والأتمتة",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "تطوير المواقع وأنظمة الويب",
          description:
            "مواقع وأنظمة إدارة متكاملة مبنية على Next.js وقواعد بيانات آمنة.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "تطبيقات الموبايل",
          description: "تطبيقات موبايل سريعة ومتوافقة مع iOS وAndroid.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "أنظمة الذكاء الاصطناعي والأتمتة",
          description:
            "أتمتة العمليات وبناء شات بوتات ومساعدين ذكيين مرتبطين ببيانات العمل.",
        },
      },
    ],
  },
};

/** Structured data for the landing page: person, website, and service. */
export const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [person, website, professionalService],
};

/** Structured data for the contact/booking page. */
export const contactStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${SITE_URL}/work-with-me/#webpage`,
      url: `${SITE_URL}/work-with-me`,
      name: "ابدأ مشروعك | Mazen Abdelgfar",
      description:
        "نموذج طلب مشروع برمجي مع مازن عبد الغفار: مواقع، أنظمة، تطبيقات موبايل، وحلول ذكاء اصطناعي وأتمتة.",
      inLanguage: "ar",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": SERVICE_ID },
      mainEntity: { "@id": SERVICE_ID },
    },
    person,
    professionalService,
  ],
};

type ProjectSchemaInput = {
  slug: string;
  name: string;
  latinName?: string;
  category: string;
  summary: string;
  image: string;
  previewUrl?: string;
};

/** Structured data for a single project case study. */
export function getProjectStructuredData(project: ProjectSchemaInput) {
  const pageUrl = `${SITE_URL}/projects/${project.slug}`;
  const projectId = `${pageUrl}/#project`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": projectId,
        name: project.name,
        ...(project.latinName ? { alternateName: project.latinName } : {}),
        description: project.summary,
        image: `${SITE_URL}${project.image}`,
        url: pageUrl,
        inLanguage: "ar",
        genre: project.category,
        creator: { "@id": PERSON_ID },
        ...(project.previewUrl ? { sameAs: project.previewUrl } : {}),
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}/#webpage`,
        url: pageUrl,
        name: project.name,
        description: project.summary,
        inLanguage: "ar",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": projectId },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_URL}${project.image}`,
        },
      },
    ],
  };
}
