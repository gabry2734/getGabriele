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
      page.tsx          # Home
      blog/
        page.tsx        # Blog list
        [slug]/page.tsx # Post
  components/
    Header.tsx          # Nav + LanguageSwitcher (client)
    Footer.tsx
    BlogCard.tsx        # Post card con Framer Motion (client)
  content/
    {lang}/blog/*.md    # Post in Markdown con frontmatter
  lib/
    posts.ts            # Legge/parsa Markdown via gray-matter + remark
    dictionaries.ts     # Traduzioni IT/EN
```

## Convenzioni

- **Post**: Markdown in `src/content/{it,en}/blog/` con frontmatter `title`, `date`, `description`
- **i18n**: Route `[lang]` segment, `generateStaticParams` per it/en. File di traduzione in `lib/dictionaries.ts`
- **Design**: Tailwind v4 (`@plugin` in CSS), framework-agnostic. Solo componenti che necessitano stato/interattività sono `"use client"`
- **GitHub Pages**: Build produce `out/`. Base path `/getGabriele`. Immagini non ottimizzate (`unoptimized: true`)
