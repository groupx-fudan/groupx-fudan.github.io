# Group X — Fudan University

The website of **Group X**, a theoretical spintronics group at Fudan University, led by Prof. Jiang Xiao.

The current site also incorporates material from the original group website: patents, grants, the FEMM micromagnetics module, group photos, the visitor archive, and an earlier-news archive.

Rebuilt as a fast, bilingual (English / 中文) static site with Astro. No client-side framework; the only JavaScript powers the mobile navigation and publication search.

## Stack

- [Astro](https://astro.build/) — static build, zero JS by default
- Hand-written CSS with a light/dark design system
- Self-hosted Newsreader and Inter via Fontsource
- Native `<script>` modules for the mobile menu and publication search

## Local development

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in dist/
npm run preview    # preview the production build
```

If the dev server reports `ENOSPC: System limit for number of file watchers reached`, raise the inotify limit (for example, `sudo sysctl fs.inotify.max_user_watches=524288`) or run `npm run build && npm run preview`.

## Structure

```text
src/
├── components/          Header, footer, member avatars, publication rows
├── data/                Publications, talks, people, teaching, research, news
├── i18n/                UI strings and locale helpers
├── layouts/             Base layout and document head
├── pages/               English routes + /zh routes
├── styles/              Global design system
└── views/               Shared page templates (one per language)
public/
├── images/              Group photos, member portraits, figures
└── ...                  Redirects for old URLs, favicon, robots.txt
```

### Editing content

- **Publications** — `src/data/publications.json` (generated from the original archive; edit `src/data/publications.ts` for selected papers and helpers).
- **Talks** — `src/data/talks.json`.
- **People** — `src/data/members.ts`.
- **Teaching** — `src/data/teaching.ts`.
- **News** — `src/data/news.ts`, with English and Chinese bodies side by side.
- **Research directions** — `src/data/research.ts`.
- **Interface strings and page copy** — `src/i18n/ui.ts`.

### Bilingual routing

| English | Chinese |
| --- | --- |
| `/` | `/zh/` |
| `/research/` | `/zh/research/` |
| `/people/` | `/zh/people/` |
| `/publications/` | `/zh/publications/` |
| `/talks/` | `/zh/talks/` |
| `/teaching/` | `/zh/teaching/` |
| `/news/` | `/zh/news/` |
| `/feed.xml` | `/zh/feed.xml` |

The language switch in the header maps the current path to its counterpart. Old URLs (`/members/`, `/year-archive/`, old blog post permalinks) are redirected in `public/`.

## Deployment

The site is built for the repository root (`https://groupx-fudan.github.io`).

1. Push this project to the `groupx-fudan.github.io` repository (or replace its contents).
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Push to `main`. The workflow in `.github/workflows/deploy.yml` builds and deploys automatically.

If you deploy under a subpath instead, set `ASTRO_BASE` (or `base` in `astro.config.mjs`) and rebuild. Internal links and assets follow the base path automatically.

### Staging on `ali`

The site is also staged at `http://47.116.201.199/groupx/`. Rebuild with the subpath base and copy the static output:

```bash
ASTRO_BASE=/groupx ASTRO_SITE=http://47.116.201.199 npm run build
rsync -az --delete dist/ ali:~/www/groupx/
```

`~/www` on `ali` points to Apache’s `/var/www/html`, so the folder is served directly at `/groupx/`.

## Credits

Content and images from the original Group X website. Built with opencode + deepseek using Astro, 2026.
