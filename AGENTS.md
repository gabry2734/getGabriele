# AGENTS.md

## Stack

- **Next.js 16** (App Router, static export `output: 'export'`)
- **React 19**, TypeScript, Tailwind CSS v4, Framer Motion
- Deploy: **GitHub Pages** (`basePath: '/getGabriele'`, `trailingSlash: true`)

## Comandi

| Comando | Azione |
|---------|--------|
| `npm run dev` | Dev server |
| `npm run build` | SSG build → `out/` |
| `npm run lint` | ESLint |
| `npm run start` | Server statico locale su `localhost:3000/getGabriele/` (dopo build) |

## Struttura

```
src/
  app/
    layout.tsx          # Root (font, html/body)
    page.tsx            # Redirect / → /it
    [lang]/
      layout.tsx        # Header + Footer
      page.tsx          # Home (Hero, Bio, Blog)
      blog/
        page.tsx        # Blog list
        [slug]/page.tsx # Post
  components/
    Header.tsx          # Nav + LanguageSwitcher (client)
    Footer.tsx
    BlogCard.tsx        # Post card con Framer Motion (client)
    SocialLinks.tsx     # Icone social + "Seguimi su" (client)
  content/
    {lang}/blog/*.md    # Post in Markdown con frontmatter
  lib/
    posts.ts            # Legge/parsa Markdown via gray-matter + remark
    dictionaries.ts     # Traduzioni IT/EN
```

## Convenzioni

- **Post**: Markdown in `src/content/{it,en}/blog/` con frontmatter `title`, `date`, `description`
- **i18n**: Route `[lang]` segment, `generateStaticParams` per it/en. File di traduzione in `lib/dictionaries.ts`
- **Design**: Tailwind v4 (`@plugin` in CSS), palette nero/bianco/grigio. Solo componenti che necessitano stato/interattività sono `"use client"`
- **GitHub Pages**: Build produce `out/`. Base path `/getGabriele`. Immagini non ottimizzate (`unoptimized: true`)

## Stile (riferimento getriccardo.com)

- **Font**: Sora (heading), DM Sans (body), Montserrat (descrizioni, `--font-description`)
- **Colori**: sfondo `#000`, sezioni alternate `bg-white` / `bg-[#EFEFEF]`, accenti `#636363`, testo scuro `#454545`
- **Padding esterno**: `sm:px-10 px-6`, verticale `pt-24 pb-28`
- **Social**: Bootstrap Icons (`bi-instagram`, `bi-linkedin`, `bi-github`), senza cerchi, `text-xl text-white/70 hover:text-white`
- **Navbar**: `bg-black/80`, nessun bordo, `pt-8 pb-4`
