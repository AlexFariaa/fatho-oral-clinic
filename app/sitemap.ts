import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/cms";
import { treatments } from "@/lib/treatments";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://fatho.com.br";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1
    },
    {
      url: `${siteUrl}/a-clinica`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9
    },
    {
      url: `${siteUrl}/tratamentos`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9
    },
    {
      url: `${siteUrl}/resultados`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8
    },
    {
      url: `${siteUrl}/blog`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.8
    },
    {
      url: `${siteUrl}/contato`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9
    }
  ];

  const treatmentPages: MetadataRoute.Sitemap = treatments.map((treatment) => ({
    url: `${siteUrl}/tratamentos/${treatment.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8
  }));

  let blogPages: MetadataRoute.Sitemap = [];

  try {
    const posts = await getAllPosts();
    blogPages = posts.map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: post.published_at ? new Date(post.published_at) : now,
      changeFrequency: "monthly",
      priority: 0.7
    }));
  } catch {
    blogPages = [];
  }

  return [...staticPages, ...treatmentPages, ...blogPages];
}
