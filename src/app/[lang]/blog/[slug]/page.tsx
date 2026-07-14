import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, getDictionary } from "@/lib/dictionaries";
import { getPost, getPosts, renderMarkdown } from "@/lib/posts";
import Link from "next/link";

type Props = {
  params: Promise<{ lang: string; slug: string }>;
};

const siteUrl = "https://getgabriele.it";

export async function generateStaticParams() {
  const params: { lang: string; slug: string }[] = [];
  for (const lang of ["it", "en"]) {
    const posts = getPosts(lang);
    for (const post of posts) {
      params.push({ lang, slug: post.slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const post = getPost(lang, slug);

  if (!post) return {};

  return {
    title: `${post.title} | Gabriele Bianco`,
    description: post.description,
    alternates: {
      canonical: `${siteUrl}/${lang}/blog/${slug}/`,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `${siteUrl}/${lang}/blog/${slug}/`,
      type: "article",
      publishedTime: post.date,
      images: [`${siteUrl}/og-image.svg`],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = getDictionary(lang);
  const post = getPost(lang, slug);

  if (!post) notFound();

  const htmlContent = await renderMarkdown(post.content);

  const formattedDate = new Date(post.date).toLocaleDateString(lang === "it" ? "it-IT" : "en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <main className="mx-auto max-w-3xl px-6 pt-32 pb-28 sm:px-10">
      <Link
        href={`/${lang}/blog`}
        className="mb-8 inline-flex text-sm text-zinc-400 transition-colors hover:text-zinc-200"
      >
        {dict.blog.backToBlog}
      </Link>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.description,
            datePublished: post.date,
            author: {
              "@type": "Person",
              name: "Gabriele Bianco",
              url: "https://getgabriele.it/it/",
            },
          }),
        }}
      />
      <article>
        <header>
          <time className="text-xs font-medium text-zinc-500">{formattedDate}</time>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {post.title}
          </h1>
        </header>

        <div
          className="prose prose-invert prose-zinc mt-10 max-w-none"
          dangerouslySetInnerHTML={{ __html: htmlContent }}
        />
      </article>
    </main>
  );
}
