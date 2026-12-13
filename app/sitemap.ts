import type { MetadataRoute } from "next";
import { PROJECTS } from "./projects-data";
import { SITE_URL } from "../lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const projectEntries: MetadataRoute.Sitemap = PROJECTS.map(({ slug }) => ({
    url: `${SITE_URL}/projects/${slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/work-with-me`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...projectEntries,
  ];
}
