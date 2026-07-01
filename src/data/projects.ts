export type ProjectLayout = "phone" | "browser" | "desktop" | "plain"

export type Project = {
  slug: string
  title: string
  logo: string
  images: string[]
  description: string
  layout?: ProjectLayout
  link?: string
  linkLabel?: string
}

export const projects: Project[] = [
  {
    slug: "project-1",
    title: "Scambio PA",
    logo: "/projects/project-1/logo.svg",
    layout: "phone",
    description: "Obiettivo: mettere in contatto chi lavora in un ente pubblico (Ministeri, Agenzie, ASL, Enti Locali, Scuola, INPS, INAIL) e cerca uno scambio di sede con un collega compatibile per posizione geografica, profilo professionale e ruolo. Può essere utile per chi vuole avvicinarsi a casa, cambiare città o regione, o semplicemente migliorare la qualità della vita. L'applicazione web permette di registrarsi, creare un profilo, cercare colleghi compatibili e inviare richieste di scambio. Gli utenti possono anche visualizzare le richieste ricevute e accettare o rifiutare gli scambi proposti.\n\nL'applicazione ha anche un secondo fine, può diventare anche un social per colore che lavorano nella pubblica amministrazione o per chi vuole entrare in questo campo.",
    images: [
      "/projects/project-1/scambioPAIntro.webp",
      "/projects/project-1/scambioPAHome.webp",
      "/projects/project-1/scambioPAHome2.webp",
      "/projects/project-1/scambioPAGroup.webp",
      "/projects/project-1/scambioPAProfile.webp",
      "/projects/project-1/scambioPARanking.webp",
    ],
    link: "https://github.com",
    linkLabel: "GitHub",
  },
  {
    slug: "project-2",
    title: "Project Two",
    logo: "/projects/project-2/logo.svg",
    layout: "browser",
    description: "Descrizione del secondo progetto. Un'applicazione web per la gestione di task e progetti in team con reportistica in tempo reale.",
    images: [
      "/projects/project-2/img-1.svg",
      "/projects/project-2/img-2.svg",
      "/projects/project-2/img-3.svg",
    ],
    link: "https://github.com",
    linkLabel: "GitHub",
  },
  {
    slug: "project-3",
    title: "Project Three",
    logo: "/projects/project-3/logo.svg",
    layout: "desktop",
    description: "Descrizione del terzo progetto. Dashboard interattiva per visualizzare dati finanziari e indicatori di mercato in tempo reale.",
    images: [
      "/projects/project-3/img-1.svg",
      "/projects/project-3/img-2.svg",
      "/projects/project-3/img-3.svg",
      "/projects/project-3/img-4.svg",
    ],
  },
  {
    slug: "project-4",
    title: "Project Four",
    logo: "/projects/project-4/logo.svg",
    layout: "plain",
    description: "Descrizione del quarto progetto. Piattaforma per il monitoraggio della cybersecurity con alert in tempo reale e report automatizzati.",
    images: [
      "/projects/project-4/img-1.svg",
      "/projects/project-4/img-2.svg",
      "/projects/project-4/img-3.svg",
    ],
    link: "https://example.com",
    linkLabel: "Live demo",
  },
]
