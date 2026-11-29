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
    it: "Blog di sviluppo software | Gabriele Bianco",
    en: "Software Development Blog | Gabriele Bianco",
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
      languages: {
        it: `${siteUrl}/it/blog/`,
        en: `${siteUrl}/en/blog/`,
        "x-default": `${siteUrl}/it/blog/`,
      },
    },
    openGraph: {
      title: titles[lang],
      description: descriptions[lang],
      url: `${siteUrl}/${lang}/blog/`,
      siteName: "Gabriele Bianco",
      type: "website",
      locale: lang === "it" ? "it_IT" : "en_GB",
      images: [
        { url: `${siteUrl}/og-image.png`, width: 1200, height: 630, alt: "Gabriele Bianco" },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: titles[lang],
      description: descriptions[lang],
      images: [`${siteUrl}/og-image.png`],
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Blog",
              name: "Blog | Gabriele Bianco",
              url: `${siteUrl}/${lang}/blog/`,
              inLanguage: lang,
              author: { "@type": "Person", name: "Gabriele Bianco", url: `${siteUrl}/${lang}/` },
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/${lang}/` },
                { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/${lang}/blog/` },
              ],
            },
          ]),
        }}
      />
      <Link
        href={`/${lang}/`}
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
