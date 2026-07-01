export const locales = ["it", "en"] as const;
export type Locale = (typeof locales)[number];

export const hasLocale = (locale: string): locale is Locale =>
  (locales as readonly string[]).includes(locale);

type Dict = {
  nav: {
    home: string;
    blog: string;
  };
  home: {
    title: string;
    subtitle: string;
    readBlog: string;
  };
  blog: {
    title: string;
    readMore: string;
    backToBlog: string;
    backHome: string;
  };
  bio: {
    label: string;
    text: string;
  };
  projects: {
    title: string;
  };
};

const dicts: Record<Locale, Dict> = {
  it: {
    nav: { home: "Home", blog: "Blog" },
    home: {
      title: "Gabriele",
      subtitle: "Benvenuto nel mio spazio personale. Scrivo di codice, idee e progetti.",
      readBlog: "Leggi il blog",
    },
    blog: {
      title: "Blog",
      readMore: "Leggi →",
      backToBlog: "← Torna al blog",
      backHome: "← Home",
    },
    bio: {
      label: "CHI SONO?",
      text: "Sono uno studente di quinto anno, indirizzo Informatica e Telecomunicazioni con articolazione Informatica. Seguo l'andamento dei mercati finanziari, gioco a calcio e vado in palestra. Mi appassionano la robotica, l'intelligenza artificiale e la cybersecurity, seguo con curiosità anche i mercati e gli equilibri geopolitici. La disciplina che si allena sul campo è la stessa che serve davanti ad un problema reale. Questo sito raccoglie i progetti su cui sto lavorando: un punto di partenza, non un traguardo.",
    },
    projects: {
      title: "Progetti",
    },
  },
  en: {
    nav: { home: "Home", blog: "Blog" },
    home: {
      title: "Gabriele",
      subtitle: "Welcome to my personal space. I write about code, ideas, and projects.",
      readBlog: "Read the blog",
    },
    blog: {
      title: "Blog",
      readMore: "Read →",
      backToBlog: "← Back to blog",
      backHome: "← Home",
    },
    bio: {
      label: "ABOUT ME",
      text: "I'm a fifth-year high school student in Computer Science and Telecommunications. I follow financial markets, play soccer, and hit the gym. I'm passionate about robotics, artificial intelligence, and cybersecurity, and I keep a curious eye on markets and geopolitical dynamics. The discipline you build on the field is the same you need in front of a line of code. This site collects the projects I'm working on: a starting point, not a finish line.",
    },
    projects: {
      title: "Projects",
    },
  },
};

export function getDictionary(locale: Locale): Dict {
  return dicts[locale];
}
