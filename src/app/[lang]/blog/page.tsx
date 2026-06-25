import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale, getDictionary } from "@/lib/dictionaries";
import { getPosts } from "@/lib/posts";
import AnimatedText from "@/components/AnimatedText";
import SlideUp from "@/components/SlideUp";
import StaggerContainer from "@/components/StaggerContainer";
import BlogCard from "@/components/BlogCard";

export default async function BlogPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = getDictionary(lang);
  const posts = getPosts(lang);

  return (
    <div className="mx-auto max-w-3xl px-6 pt-28 pb-20">
      <SlideUp delay={0.1}>
        <Link
          href={`/${lang}`}
          className="mb-8 inline-block text-sm text-zinc-500 transition-colors hover:text-zinc-300"
        >
          ← {dict.blog.backHome}
        </Link>
      </SlideUp>

      <AnimatedText
        text={dict.blog.title}
        as="h1"
        className="mb-12 text-4xl font-bold tracking-tight text-white"
      />

      {posts.length === 0 ? (
        <SlideUp>
          <p className="text-zinc-500">No posts yet.</p>
        </SlideUp>
      ) : (
        <StaggerContainer className="space-y-5">
          {posts.map((post) => (
            <BlogCard
              key={post.slug}
              {...post}
              lang={lang}
              readMore={dict.blog.readMore}
            />
          ))}
        </StaggerContainer>
      )}
    </div>
  );
}
