import { notFound } from "next/navigation";
import { hasLocale, getDictionary } from "@/lib/dictionaries";
import { getPosts } from "@/lib/posts";
import { projects } from "@/data/projects";
import HeroSection from "./HeroSection";
import BioSection from "./BioSection";
import ProjectsSection from "@/components/ProjectsSection";
import BlogSection from "./BlogSection";

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = getDictionary(lang);
  const posts = getPosts(lang);

  return (
    <>
      <HeroSection />
      <BioSection dict={{ bio: dict.bio }} />
      <ProjectsSection dict={{ title: dict.projects.title }} projects={projects} />
      {posts.length > 0 && (
        <BlogSection
          lang={lang}
          posts={posts}
          dict={{ blog: dict.blog }}
        />
      )}
    </>
  );
}
