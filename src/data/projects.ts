export type ProjectLayout = "phone" | "browser" | "desktop" | "plain"

export type Project = {
  slug: string
  title: string
  logo: string
  images: string[]
  layout?: ProjectLayout
  link?: string
  linkLabel?: string
  techStack: string[]
}

export const projects: Project[] = [
  {
    slug: "project-1",
    title: "Scambio PA",
    logo: "/projects/project-1/logo.svg",
    layout: "phone",
    images: [
      "/projects/project-1/scambioPAIntro.webp",
      "/projects/project-1/scambioPAHome.webp",
      "/projects/project-1/scambioPAHome2.webp",
      "/projects/project-1/scambioPAGroup.webp",
      "/projects/project-1/scambioPAProfile.webp",
      "/projects/project-1/scambioPARanking.webp",
    ],
    techStack: ["Flutter/Dart", "Supabase"],
    link: "",
    linkLabel: "Prossimamente link agli store",
  },
  {
    slug: "project-3",
    title: "Sito Prototipo",
    logo: "/projects/project-3/logo.svg",
    layout: "desktop",
    // Screenshot (.webp 16:9) e registrazioni (.mp4/.webm) in public/projects/project-3/
    images: [
      "/projects/project-3/01-hero.webp",
      "/projects/project-3/02-video.webp",
      "/projects/project-3/03-ispezioni.webp",
      "/projects/project-3/04-specifiche.webp",
      "/projects/project-3/05-risorse.webp",
      "/projects/project-3/06-altri-prodotti.webp",
      "/projects/project-3/07-preventivo.webp",
    ],
    techStack: ["HTML", "CSS", "JavaScript", "Three.js"],
    link: "https://github.com/gabry2734/Prototipo",
    linkLabel: "GitHub",
  },
  {
    slug: "project-2",
    title: "Calcolatrice",
    logo: "/projects/project-2/calcolatriceLogo.svg",
    layout: "phone",
    images: [
      "/projects/project-2/calcolatriceHome.webp",
    ],
    techStack: ["Java"],
    link: "https://github.com/gabry2734/Calcolatrice",
    linkLabel: "GitHub",
  },
]
