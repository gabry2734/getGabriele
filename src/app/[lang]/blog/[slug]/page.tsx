import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale, getDictionary } from "@/lib/dictionaries";
import { getPosts, getPost } from "@/lib/posts";
import AnimatedText from "@/components/AnimatedText";
import SlideUp from "@/components/SlideUp";

export async function generateStaticParams() {
  const paths = [];

  for (const lang of ["it", "en"]) {
    const posts = getPosts(lang);
    for (const post of posts) {
      paths.push({ lang, slug: post.slug });
    }
  }

  return paths;
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = getDictionary(lang);
  const post = await getPost(lang, slug);
  if (!post) notFound();

  return (
    <div className="min-h-screen bg-white mx-auto max-w-3xl sm:pl-14 sm:pr-10 pl-8 pr-6 pt-24 pb-28">
      <SlideUp delay={0.1}>
        <Link
          href={`/${lang}/blog`}
          className="mb-8 inline-block text-sm text-[#636363] transition-colors hover:text-black"
        >
          ← {dict.blog.backToBlog}
        </Link>
      </SlideUp>

      <header className="mb-12">
        <SlideUp delay={0.2}>
          <time className="text-sm text-zinc-400">{post.date}</time>
        </SlideUp>

        <AnimatedText
          text={post.title}
          as="h1"
          className="mt-3 text-3xl font-bold tracking-tight text-[#454545] sm:text-4xl"
        />

        <SlideUp delay={0.5}>
          <p className="mt-4 text-lg leading-relaxed text-zinc-500">
            {post.description}
          </p>
        </SlideUp>
      </header>

      <SlideUp delay={0.6}>
        <div
          className="prose max-w-none prose-headings:font-semibold prose-headings:text-[#454545] prose-p:text-zinc-600 prose-a:text-[#636363] prose-a:no-underline hover:prose-a:text-black prose-strong:text-[#454545] prose-code:text-[#636363]"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </SlideUp>
    </div>
  );
}
