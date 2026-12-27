> [!NOTE]
> This is an enhanced "fork" of [astro-starter-portfolio](https://github.com/BracoZS/astro-starter-portfolio),
> the template designed by [BracoZS](https://github.com/BracoZS). I, [ThFoxY](https://github.com/ThFoxY), added a blog,
> an online editor and [more features](#added-in-this-version). Many thanks to BracoZS for the original work!

<div align="center">

# Portfolio Starter

A minimal, professional portfolio template for **Astro**. Built for people who want
something that looks intentional on day one, without a component library you didn't ask for.

[**Live site**](https://thfoxy.github.io) · [Original demo](https://astro-starter-portfolio.vercel.app) · [Report an issue](https://github.com/ThFoxY/thfoxy.github.io/issues)

</div>

> [!IMPORTANT]
> The `main` branch holds my own portfolio, in French. To start your own site, use the
> [`example`](https://github.com/ThFoxY/thfoxy.github.io/tree/example) branch: the same features, in English, with sample content.

<br />

<div align="center">
  <img src="./public/og-image.png" alt="Website preview" width="100%" style="max-width: 720px; border-radius: 8px;" />
</div>

<br />

## Features

### From the original template

- **Astro 7** — static output, zero client-side JavaScript by default
- **Tailwind CSS v4** — CSS-first config, no `tailwind.config.js` needed
- **Content Collections** with a typed Zod schema — add a project by dropping a Markdown file in a folder
- **Light & dark mode** — class-based, no flash of unstyled theme on load
- **Astro Fonts API** — self-hosted Google Fonts, zero layout shift, no third-party requests
- **View Transitions** — smooth navigation between pages
- **SEO defaults done right** — canonical URLs, Open Graph, Twitter cards, auto-generated sitemap
- **Strict TypeScript** — `astro/tsconfigs/strict`, path aliases (`@/components/*`, etc.)
- **Prettier**, pre-configured for `.astro` files and Tailwind class sorting
- One accent color and two font variables control the entire visual identity

### Added in this version

- **Blog** — reading time, table of contents, footnotes, previous and next links
- **Online editor** — write and edit posts and projects from the browser at `/admin/`, with [Sveltia CMS](https://sveltiacms.app)
- **Image carousels** — for posts and projects, swipeable without JavaScript
- **Richer projects** — status, period, authors, links and related posts
- **Colored tags** — one color per tag, with a readable text color picked for you
- **RSS feed**, plus a link preview image and structured data for each post
- **Automatic "last updated" date** when you edit in the online editor
- **Interface copy in one file** — translate the whole site from `src/i18n/ui.ts`
- **GitHub Pages deployment** on every push to `main`

No state management, no UI kit, no database —
add those yourself if your project actually needs them.

## Quick start

```bash
git clone --branch example --single-branch https://github.com/ThFoxY/thfoxy.github.io.git my-portfolio
cd my-portfolio
git branch -m main
git remote remove origin
npm install
npm run dev
```

Open `http://localhost:4321`.

| Command           | Action                                             |
| ----------------- | -------------------------------------------------- |
| `npm run dev`     | Start the local dev server, drafts included        |
| `npm run build`   | Type-check, then build for production to `./dist/` |
| `npm run preview` | Preview the production build locally               |
| `npm run check`   | Run `astro check` only                             |
| `npm run format`  | Format the project with Prettier                   |

## Project structure

```text
├── public/
│   ├── admin/                # online editor: page and config.yml
│   ├── favicon.svg
│   ├── og-image.png          # replace with your own 1200×630 image
│   └── robots.txt
├── src/
│   ├── components/           # Carousel, EntryRow, Header, ProjectCard, TableOfContents…
│   ├── content/
│   │   ├── blog/*/           # one folder per post: Markdown file + images
│   │   ├── pages/about/      # the About page
│   │   └── projects/*/       # one folder per project
│   ├── data/tags.json        # tag colors
│   ├── i18n/ui.ts            # interface copy
│   ├── layouts/              # BaseLayout, ArticleLayout
│   ├── pages/                # home, about, blog, projects, 404, RSS
│   ├── styles/global.css     # design tokens + Tailwind import
│   ├── utils/                # content, date and tag helpers
│   ├── content.config.ts     # Zod schemas
│   └── site.config.ts        # name, bio, email, social links
├── astro.config.mjs
└── tsconfig.json
```

## Customizing

**Your info.** Edit `src/site.config.ts` — name, tagline, bio, email, and social links are
read from this one file by the header, footer, and homepage. Set your name in
`public/site.webmanifest` too.

**Colors.** Edit the custom properties at the top of `src/styles/global.css`
(`--paper`, `--ink`, `--ink-soft`, `--signal`, `--line`, `--surface`). Every component reads
from these tokens, so changing them re-skins the whole site.

**Fonts.** Swap the families in the `fonts` array in `astro.config.mjs`. Any
family available from Google Fonts works — Astro self-hosts it automatically.

**Posts.** Create a folder in `src/content/blog/`. Its name becomes the URL. Put an `en.md`
file in it, along with its images:

```md
---
title: Post title
description: One sentence, shown in lists and link previews (160 characters at most).
publishedAt: 2026-01-15
authors: ["Your Name"]
tags: ["Astro", "TypeScript"] # optional
cover: # optional
  src: ./cover.jpg
  alt: What the image shows
images: [] # optional, two or more make a carousel
project: my-project # optional, folder name of a project
draft: true # optional, hides the post from the published site
---

Full post in Markdown.
```

**Projects.** Same idea in `src/content/projects/`, with `startedAt`, `endedAt`, `status`
(`in-progress`, `finished` or `archived`), `role`, `images` and `links`. Every field is
checked by the schemas in `src/content.config.ts`, and the sample content shows each case.

**Tag colors.** Add a `"Tag": "#rrggbb"` line to `src/data/tags.json`.

**Open Graph image.** Replace `public/og-image.png` with your own 1200×630 image.

## Online editor

1. In `public/admin/config.yml`, set `repo` to your GitHub repository and `site_url` to your site.
2. On GitHub, create a [fine-grained token](https://github.com/settings/personal-access-tokens/new)
   limited to that repository, with the **Contents: Read and write** permission.
3. Open `/admin/` on your site and choose to sign in with a token.

Each save is a commit on `main`, which publishes the site again.

To edit local files instead, run `npm run dev`, open `/admin/index.html` in Chrome or Edge
and choose to work with a local repository. No token is needed. On Windows, `editor.cmd` does
the first two steps in one click; `npx astro dev stop` stops the server.

> [!WARNING]
> In a public repository, anyone can read the drafts you save online. Write them locally
> to keep them private until you push.

## Deploying

Set `SITE_URL` in `astro.config.mjs` and the sitemap address in `public/robots.txt` to your
real domain before building — they're used for the sitemap, the RSS feed and canonical URLs.

**GitHub Pages.** Push to the `main` branch of a repository named `your-username.github.io`,
then choose **GitHub Actions** as the source in **Settings → Pages**. Links start from the
root of the domain, so any other repository name needs a custom domain.

**Anywhere else.** This is a static site — it deploys anywhere that serves static files. See
Astro's [deployment guides](https://docs.astro.build/en/guides/deploy/) for
Vercel, Netlify, Cloudflare Pages, and others.

## License

MIT — see [LICENSE](./LICENSE). Free to use for personal or commercial projects. Keep both
copyright lines: the original template is by BracoZS, the added features are by ThFoxY.
