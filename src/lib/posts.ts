import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkHtml from "remark-html";

export type Post = {
  slug: string;
  title: string;
  date: string;
  description: string;
  content: string;
};

const contentDir = path.join(process.cwd(), "src", "content");

export function getPosts(lang: string): Post[] {
  const dir = path.join(contentDir, lang, "blog");
  if (!fs.existsSync(dir)) return [];

  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md"));

  return files
    .map((file) => {
      const raw = fs.readFileSync(path.join(dir, file), "utf-8");
      const { data, content } = matter(raw);
      return {
        slug: file.replace(/\.md$/, ""),
        title: data.title || "",
        date: data.date ? new Date(data.date).toISOString() : "",
        description: data.description || "",
        content,
      };
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPost(lang: string, slug: string): Post | null {
  const posts = getPosts(lang);
  return posts.find((p) => p.slug === slug) ?? null;
}

export async function renderMarkdown(content: string): Promise<string> {
  const result = await remark().use(remarkHtml).process(content);
  return result.toString();
}
