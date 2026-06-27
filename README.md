# Jatin Kumar Singh — Portfolio

Personal portfolio built with Next.js, TypeScript, and Tailwind CSS.

## Stack

- Next.js 16 (App Router, static export)
- TypeScript
- Tailwind CSS v4
- next-themes (light/dark)
- Framer Motion
- shadcn-style UI primitives

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

Static files are exported to the `out/` directory.

## Project structure

- `app/` — routes and layout
- `components/` — UI, layout, and page sections
- `content/` — resume data (experience, projects, skills, education)
- `lib/site.ts` — site metadata, links, and nav config
- `public/` — static assets including resume PDF and CNAME

## Deploy (GitHub Pages)

This site deploys automatically via GitHub Actions on push to `master` or `main`.

### One-time setup

1. Push this repo to [github.com/jatin192000/portfolio](https://github.com/jatin192000/portfolio)
2. In the repo, go to **Settings → Pages**
3. Under **Build and deployment**, set **Source** to **GitHub Actions**
4. Under **Custom domain**, enter `jatins.tech` and save
5. Enable **Enforce HTTPS** once DNS is verified

### DNS for jatins.tech

At your domain registrar, add:

**Apex domain (`jatins.tech`)** — four A records:

| Type | Name | Value |
|------|------|-------|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |

**Optional `www` subdomain** — CNAME record:

| Type | Name | Value |
|------|------|-------|
| CNAME | www | jatin192000.github.io |

The `public/CNAME` file in this repo tells GitHub Pages to serve the site at `jatins.tech`.

Site URL in `lib/site.ts` is set to `https://jatins.tech`.

## Blog (future)

See `content/blog/README.md` for notes on adding MDX posts later.

## Contact

The contact section uses frontend-only links and a `mailto:` CTA — no backend API required.
