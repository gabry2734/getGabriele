import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

export type Post = {
  slug: string;
  title: string;
  date: string;
  description: string;
  content: string;
};

const contentDir = path.join(process.cwd(), "src", "content");

export function getPosts(lang: string): Omit<Post, "content">[] {
  const dir = path.join(contentDir, lang, "blog");
  if (!fs.existsSync(dir)) return [];

  const files = fs.readdirSync(dir);
  const posts = files
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const slug = f.replace(".md", "");
      const raw = fs.readFileSync(path.join(dir, f), "utf-8");
      const { data } = matter(raw);
      return {
        slug,
        title: data.title,
        date: data.date,
        description: data.description,
      };
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return posts;
}

export async function getPost(
  lang: string,
  slug: string
): Promise<Post | null> {
  const filePath = path.join(contentDir, lang, "blog", `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  const result = await remark().use(html).process(content);

  return {
    slug,
    title: data.title,
    date: data.date,
    description: data.description,
    content: result.toString(),
  };
}
