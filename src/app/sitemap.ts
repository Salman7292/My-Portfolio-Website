import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";
import { PUBLICATIONS } from "@/data/publications";
import { getAllBlogPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.siteUrl;
  const staticRoutes = [
    "",
    "/about",
    "/research",
    "/experience",
    "/publications",
    "/demos",
    "/blog",
    "/collaborators",
    "/contact",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  const publicationEntries: MetadataRoute.Sitemap = PUBLICATIONS.map((pub) => ({
    url: `${baseUrl}/publications/${pub.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const blogEntries: MetadataRoute.Sitemap = getAllBlogPosts().map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticEntries, ...publicationEntries, ...blogEntries];
}
