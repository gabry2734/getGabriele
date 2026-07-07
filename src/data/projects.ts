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
