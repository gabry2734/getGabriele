export const locales = ["it", "en"] as const;
export type Locale = (typeof locales)[number];

export const hasLocale = (locale: string): locale is Locale =>
  (locales as readonly string[]).includes(locale);

type Dict = {
  nav: {
    home: string;
    blog: string;
  };
  social: {
    follow: string;
  };
  home: {
    title: string;
    subtitle: string;
    readBlog: string;
  };
  hero: {
    heading: string;
    tagline: string;
  };
  blog: {
    title: string;
    readMore: string;
    backToBlog: string;
    backHome: string;
    empty: string;
  };
  bio: {
    label: string;
    text: string;
  };
  projects: {
    title: string;
    descriptions: Record<string, string>;
    openProject: string;
    comingSoon: string;
  };
  services: {
    label: string;
    intro: string;
    items: { title: string; text: string; examples: string[] }[];
    cta: string;
    mailSubject: string;
  };
};

const dicts: Record<Locale, Dict> = {
  it: {
    nav: { home: "Home", blog: "Blog" },
    social: { follow: "Seguimi su:" },
    home: {
      title: "Gabriele",
      subtitle: "Benvenuto nel mio spazio personale. Scrivo di codice, idee e progetti.",
      readBlog: "Leggi il blog",
    },
    hero: {
      heading: "La frase giusta per l'homepage non si può trovare in 5 minuti.",
      tagline: "",
    },
    blog: {
      title: "Blog",
      readMore: "Leggi →",
      backToBlog: "← Torna al blog",
      backHome: "← Home",
      empty: "Nessun articolo ancora. Torna presto!",
    },
    bio: {
      label: "CHI SONO?",
      text: "Sono uno studente di quinto anno, indirizzo Informatica e Telecomunicazioni con articolazione Informatica. Seguo l'andamento dei mercati finanziari, gioco a calcio e vado in palestra. Mi appassionano la robotica, l'intelligenza artificiale e la cybersecurity, seguo con curiosità anche i mercati e gli equilibri geopolitici. La disciplina che si allena sul campo è la stessa che serve davanti ad un problema reale. Questo sito raccoglie i progetti su cui sto lavorando: un punto di partenza, non un traguardo.",
    },
    projects: {
      title: "Progetti",
      descriptions: {
        "project-1":
          "Obiettivo: mettere in contatto chi lavora in un ente pubblico (Ministeri, Agenzie, ASL, Enti Locali, Scuola, INPS, INAIL) e cerca uno scambio di sede con un collega compatibile per posizione geografica, profilo professionale e ruolo. Può essere utile per chi vuole avvicinarsi a casa, cambiare città o regione, o semplicemente migliorare la qualità della vita. L'applicazione web permette di registrarsi, creare un profilo, cercare colleghi compatibili e inviare richieste di scambio. Gli utenti possono anche visualizzare le richieste ricevute e accettare o rifiutare gli scambi proposti.\n\nL'applicazione ha anche un secondo fine, può diventare anche un social per coloro che lavorano nella pubblica amministrazione o per chi vuole entrare in questo campo.",
        "project-2":
          "Progetto creato per comprendere lo sviluppo di un'applicazione android nativa con java. L'applicazione è una calcolatrice con funzioni di base. L'interfaccia utente è semplice e intuitiva. L'applicazione è stata sviluppata utilizzando Android Studio, il linguaggio di programmazione Java e il linguaggio di markup XML.",
        "project-3":
          "Sito web realizzato per mostrare ai possibili clienti un prototipo di sito web con animazioni 3D. L'obiettivo era progettare e programmare un sito per presentare un'azienda o vendere un prodotto.\n\nAl centro della pagina c'è un viewer 3D interattivo costruito interamente in codice con three.js: il drone si può ruotare, ingrandire, cambiare di colore. Seguono un video del prototipo in azione, le specifiche tecniche a schede, le risorse da scaricare e un modulo per richiedere un preventivo. Tutto in HTML, CSS e JavaScript, senza framework. Le immagini e il video sono stati realizzati con AI poichè il progetto è un prototipo e non esiste il prodotto reale.",
      },
      openProject: "Apri progetto",
      comingSoon: "Screenshot in arrivo",
    },
    services: {
      label: "COSA POSSO FARE PER TE",
      intro: "Realizzo siti web, strumenti e automazioni su misura.",
      items: [
        {
          title: "Siti web front-end",
          text: "Siti veloci, responsive e curati nei dettagli, con animazioni che fanno ricordare il tuo marchio. Come il prototipo con il drone 3D che trovi tra i progetti.",
          examples: [
            "Sito vetrina per la tua attività",
            "Landing page per un prodotto o un servizio",
            "Restyling di un sito esistente",
          ],
        },
        {
          title: "Automazione dei processi aziendali",
          text: "Strumenti che fanno al posto tuo il lavoro ripetitivo, così il tuo team si concentra su quello che conta.",
          examples: [
            "Lettura e smistamento automatico delle email",
            "Estrazione di dati da documenti e PDF, con archiviazione ordinata",
            "Piccole piattaforme per automatizzare processi interni",
          ],
        },
      ],
      cta: "Maggiori informazioni",
      mailSubject: "Maggiori informazioni",
    },
  },
  en: {
    nav: { home: "Home", blog: "Blog" },
    social: { follow: "Follow me:" },
    home: {
      title: "Gabriele",
      subtitle: "Welcome to my personal space. I write about code, ideas, and projects.",
      readBlog: "Read the blog",
    },
    hero: {
      heading: "The right homepage line can't be found in 5 minutes.",
      tagline: "",
    },
    blog: {
      title: "Blog",
      readMore: "Read →",
      backToBlog: "← Back to blog",
      backHome: "← Home",
      empty: "No articles yet. Check back soon!",
    },
    bio: {
      label: "ABOUT ME",
      text: "I'm a fifth-year high school student in Computer Science and Telecommunications. I follow financial markets, play soccer, and hit the gym. I'm passionate about robotics, artificial intelligence, and cybersecurity, and I keep a curious eye on markets and geopolitical dynamics. The discipline you build on the field is the same you need in front of a line of code. This site collects the projects I'm working on: a starting point, not a finish line.",
    },
    projects: {
      title: "Projects",
      descriptions: {
        "project-1":
          "Goal: connect public sector employees (Ministries, Agencies, ASL, Local Authorities, Schools, INPS, INAIL) looking for a workplace exchange with a compatible colleague based on location, professional profile, and role. Useful for those wanting to move closer to home, change cities or regions, or simply improve their quality of life. The web app allows users to register, create a profile, search for compatible colleagues, and send exchange requests. Users can also view received requests and accept or decline proposed exchanges.\n\nThe app has a secondary goal: it can become a social network for those working in public administration or looking to enter the field.",
        "project-2":
          "Project created to understand native Android app development with Java. The app is a calculator with basic functions. The user interface is simple and intuitive. The app was developed using Android Studio, Java programming language, and XML markup language.",
        "project-3":
          "Website built to show potential clients a prototype of a website with 3D animations. The goal was to design and code a site to present a company or sell a product.\n\nAt the center of the page is an interactive 3D viewer built entirely in code with three.js: the drone can be rotated, zoomed, and recolored. Next come a video of the prototype in action, tabbed technical specs, downloadable resources, and a form to request a quote. Everything is plain HTML, CSS, and JavaScript, with no frameworks. The images and video were made with AI because the project is a prototype and the real product doesn't exist.",
      },
      openProject: "Open project",
      comingSoon: "Screenshots coming soon",
    },
    services: {
      label: "WHAT I CAN DO FOR YOU",
      intro: "I build custom websites, tools and automations.",
      items: [
        {
          title: "Front-end websites",
          text: "Fast, responsive, carefully crafted sites, with animations that make your brand memorable. Like the 3D drone prototype you'll find among my projects.",
          examples: [
            "Showcase website for your business",
            "Landing page for a product or service",
            "Redesign of an existing website",
          ],
        },
        {
          title: "Business process automation",
          text: "Tools that do the repetitive work for you, so your team can focus on what matters.",
          examples: [
            "Automatic reading and sorting of emails",
            "Data extraction from documents and PDFs, with tidy archiving",
            "Small platforms to automate internal processes",
          ],
        },
      ],
      cta: "Learn more",
      mailSubject: "More information",
    },
  },
};

export function getDictionary(locale: Locale): Dict {
  return dicts[locale];
}
