import { notFound } from "next/navigation";
import { hasLocale, getDictionary } from "@/lib/dictionaries";
import { projects } from "@/data/projects";
import HeroSection from "./HeroSection";
import BioSection from "./BioSection";
import ProjectsSection from "@/components/ProjectsSection";
import ServicesSection from "@/components/ServicesSection";

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = getDictionary(lang);

  return (
    <>
      <HeroSection heading={dict.hero.heading} tagline={dict.hero.tagline} />
      <BioSection dict={{ bio: dict.bio }} />
      <ProjectsSection dict={dict.projects} projects={projects} />
      <ServicesSection dict={dict.services} />
    </>
  );
}
