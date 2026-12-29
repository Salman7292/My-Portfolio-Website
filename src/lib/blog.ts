import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import type { BlogPostMeta } from "@/types";

const BLOG_DIR = path.join(process.cwd(), "src", "content", "blog");

export interface BlogPost extends BlogPostMeta {
  content: string;
  headings: { id: string; text: string; level: number }[];
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function extractHeadings(content: string): { id: string; text: string; level: number }[] {
  const lines = content.split(/\r?\n/);
  const headings: { id: string; text: string; level: number }[] = [];

  for (const line of lines) {
    const match = /^(#{2,3})\s+(.+)$/.exec(line.trim());
    if (match) {
      const level = match[1].length;
      const text = match[2].replace(/`/g, "").trim();
      headings.push({
        id: slugifyHeading(text),
        text,
        level,
      });
    }
  }
  return headings;
}

export function getAllBlogPosts(): BlogPostMeta[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  const files = fs.readdirSync(BLOG_DIR).filter((file) => file.endsWith(".mdx"));

  const posts = files.map((file) => {
    const slug = file.replace(/\.mdx$/, "");
    const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
    const { data, content } = matter(raw);
    const stats = readingTime(content);

    return {
      slug,
      title: String(data.title || slug),
      description: String(data.description || ""),
      date: String(data.date || "2026-01-01"),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      readingTime: stats.text,
      featured: Boolean(data.featured),
    };
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getBlogPostBySlug(slug: string): BlogPost | null {
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const stats = readingTime(content);

  return {
    slug,
    title: String(data.title || slug),
    description: String(data.description || ""),
    date: String(data.date || "2026-01-01"),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    readingTime: stats.text,
    featured: Boolean(data.featured),
    content,
    headings: extractHeadings(content),
  };
}
