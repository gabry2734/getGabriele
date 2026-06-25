"use client";

import Link from "next/link";
import type { Post } from "@/lib/posts";
import SlideUp from "@/components/SlideUp";
import StaggerContainer from "@/components/StaggerContainer";
import BlogCard from "@/components/BlogCard";

type Props = {
  lang: string;
  posts: Omit<Post, "content">[];
  dict: {
    blog: { title: string; readMore: string };
  };
};

export default function BlogSection({ lang, posts, dict }: Props) {

  return (
    <section className="border-t border-zinc-800 px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <SlideUp delay={0.1}>
          <h2 className="mb-10 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
            {dict.blog.title}
          </h2>
        </SlideUp>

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

        <SlideUp delay={0.2}>
          <Link
            href={`/${lang}/blog`}
            className="group mt-8 inline-flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-zinc-300"
          >
            {dict.blog.title}
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </SlideUp>
      </div>
    </section>
  );
}
