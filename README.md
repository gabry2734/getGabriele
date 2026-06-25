# Gabriele Bianco — Personal Blog & Portfolio

Bilingual (IT/EN) personal website built with **Next.js 16**, **React 19**, **Tailwind CSS v4**, and **Framer Motion**. Statically exported and deployed on **GitHub Pages**.

## Stack

| Layer | Tech |
|-------|------|
| Framework | Next.js 16 (App Router, `output: 'export'`) |
| UI | React 19, TypeScript, Tailwind CSS v4 |
| Animation | Framer Motion |
| Content | Markdown with gray-matter + remark |
| Typography | Sora (headings), DM Sans (body) |
| Deploy | GitHub Pages (`basePath: '/getGabriele'`) |

## Scripts

```bash
npm run dev      # Development server
npm run build    # Static export → out/
npm run lint     # ESLint
npm run start    # Preview build locally (strips basePath)
```

## Structure

```
src/
  app/             # Next.js App Router (i18n via [lang] segment)
  components/      # Reusable UI components
  content/         # Markdown blog posts (it/en)
  lib/             # i18n dictionaries, post parser
public/            # Static assets
```

