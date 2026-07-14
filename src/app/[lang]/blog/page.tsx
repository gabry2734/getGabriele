import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, getDictionary } from "@/lib/dictionaries";
import { getPosts } from "@/lib/posts";
import BlogCard from "@/components/BlogCard";
import Link from "next/link";

type Props = {
  params: Promise<{ lang: string }>;
};

const siteUrl = "https://getgabriele.it";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const titles: Record<string, string> = {
    it: "Blog | Gabriele Bianco",
    en: "Blog | Gabriele Bianco",
  };
  const descriptions: Record<string, string> = {
    it: "Leggi gli articoli di Gabriele Bianco su sviluppo software, progetti e idee.",
    en: "Read Gabriele Bianco's articles on software development, projects, and ideas.",
  };

  return {
    title: titles[lang],
    description: descriptions[lang],
    alternates: {
      canonical: `${siteUrl}/${lang}/blog/`,
    },
    openGraph: {
      title: titles[lang],
      description: descriptions[lang],
      url: `${siteUrl}/${lang}/blog/`,
    },
  };
}

export default async function BlogPage({ params }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = getDictionary(lang);
  const posts = getPosts(lang);

  return (
    <main className="mx-auto max-w-3xl px-6 pt-32 pb-28 sm:px-10">
      <Link
        href={`/${lang}`}
        className="mb-8 inline-flex text-sm text-zinc-400 transition-colors hover:text-zinc-200"
      >
        {dict.blog.backHome}
      </Link>

      <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {dict.blog.title}
      </h1>

      {posts.length === 0 ? (
        <p className="mt-8 text-zinc-500">{dict.blog.empty}</p>
      ) : (
        <div className="mt-10 grid gap-6">
          {posts.map((post) => (
            <BlogCard
              key={post.slug}
              title={post.title}
              description={post.description}
              date={post.date}
              slug={post.slug}
              lang={lang}
              readMore={dict.blog.readMore}
            />
          ))}
        </div>
      )}
    </main>
  );
}
