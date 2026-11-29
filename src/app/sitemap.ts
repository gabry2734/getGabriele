import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/posts";

export const dynamic = "force-static";

const siteUrl = "https://getgabriele.it";
const langs = ["it", "en"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const home = langs.map((lang) => ({
    url: `${siteUrl}/${lang}/`,
    changeFrequency: "weekly" as const,
    priority: lang === "it" ? 1 : 0.9,
    alternates: {
      languages: {
        it: `${siteUrl}/it/`,
        en: `${siteUrl}/en/`,
        "x-default": `${siteUrl}/it/`,
      },
    },
  }));

  const blogIndex = langs.map((lang) => ({
    url: `${siteUrl}/${lang}/blog/`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
    alternates: {
      languages: {
        it: `${siteUrl}/it/blog/`,
        en: `${siteUrl}/en/blog/`,
        "x-default": `${siteUrl}/it/blog/`,
      },
    },
  }));

  const posts = langs.flatMap((lang) =>
    getPosts(lang).map((post) => ({
      url: `${siteUrl}/${lang}/blog/${post.slug}/`,
      lastModified: post.date || undefined,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  );

  return [...home, ...blogIndex, ...posts];
}
