import { getDictionary } from "@/lib/dictionaries";
import { projects } from "@/data/projects";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/app/[lang]/HeroSection";
import BioSection from "@/app/[lang]/BioSection";
import ProjectsSection from "@/components/ProjectsSection";

export default function RootPage() {
  const dict = getDictionary("it");

  return (
    <>
      <Header />
      <HeroSection />
      <BioSection dict={{ bio: dict.bio }} />
      <ProjectsSection dict={dict.projects} projects={projects} />
      <Footer />
    </>
  );
}
