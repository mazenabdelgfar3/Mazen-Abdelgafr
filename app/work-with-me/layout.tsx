import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "../../lib/site";
import { contactStructuredData } from "../../lib/structured-data";

const TITLE = "ابدأ مشروعك — تطوير مواقع وأنظمة وحلول ذكاء اصطناعي";
const DESCRIPTION =
  "املأ نموذج طلب المشروع وسيصل طلبك مباشرة إلى مازن عبد الغفار. تطوير مواقع وأنظمة إدارة، تطبيقات موبايل، وأتمتة بالذكاء الاصطناعي، مع رد سريع عبر البريد أو واتساب.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/work-with-me",
  },
  openGraph: {
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
    url: `${SITE_URL}/work-with-me`,
    type: "website",
    siteName: SITE_NAME,
    locale: "ar_EG",
    images: [
      {
        url: "/images/mazen-abdelgafar.jpg",
        width: 896,
        height: 1120,
        alt: "مازن عبد الغفار",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
    images: ["/images/mazen-abdelgafar.jpg"],
  },
};

export default function WorkWithMeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(contactStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      {children}
    </>
  );
}
