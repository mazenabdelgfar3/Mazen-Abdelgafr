import type { MetadataRoute } from "next";
import { PROJECTS } from "./projects-data";
import { SITE_URL } from "../lib/site";

const projectEntries: MetadataRoute.Sitemap = PROJECTS.map(({ slug }) => ({
  url: `${SITE_URL}/projects/${slug}`,
  changeFrequency: "monthly",
  priority: 0.7,
}));

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/work-with-me`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...projectEntries,
  ];
}
