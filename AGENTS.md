# AGENTS.md

## Stack

- **Next.js 16** (App Router, static export `output: 'export'`)
- **React 19**, TypeScript, Tailwind CSS v4, Framer Motion
- Deploy: **Aruba** (root domain, `trailingSlash: true`)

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

## SEO Agents & Skills (da claude-seo)

Agenti SEO in `.opencode/agents/` e skill in `.opencode/skills/` importati da `claude-seo/`.

### Come usare
- Gli agenti (18) coprono technical, content, schema, sitemap, backlinks, local, maps, GEO, SXO, performance, e-commerce, cluster, drift, FLOW, DataForSEO, Google APIs, image gen
- Le skill (25) sono auto-discoverate da opencode

### Scripts Python
Gli script richiamati dagli agenti sono in `claude-seo/scripts/`. Per eseguirli:
```bash
python claude-seo/scripts/<script>.py <args>
```
L'agente li esegue automaticamente se sei nella root del progetto.

### Reference files
Le skill referenceano file in `.opencode/skills/<skill>/references/` (copiati da `claude-seo/skills/`).
