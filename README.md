# Kio · Personal Website

Kio's personal site and writing notebook, built with Astro 5 and deployed to GitHub Pages:
<https://xuejiashuai0629.github.io/>

## Pages

English is the default at the root; Chinese mirrors it under `/zh/`.

- `/` — English home: hero, preface, Now, works, contact
- `/zh/` — Chinese home (纯中文版本)
- `/products/` · `/zh/products/` — products
- `/blog/` · `/zh/blog/` — writing index
- `/about/` · `/zh/about/` — about
- `/archive/` · `/zh/archive/` — archive

## Local development

```bash
pnpm install
pnpm dev          # http://localhost:4321
pnpm build        # output to dist/
pnpm preview      # preview dist/
```

## Editing content

- All bilingual page copy: `src/i18n/kio.ts` (`en` / `zh` objects)
- Site info, nav fallback, social links: `src/config.ts`
- English pages live in `src/pages/*.astro`; the `/zh/` routes in `src/pages/zh/` render the same page components with `lang="zh"`
- Blog posts: add `.md` files under `src/content/posts/`
- Regenerate the social share image: `node scripts/make-og.mjs`

## Deployment

Pushing to `main` triggers GitHub Actions (`.github/workflows/deploy.yml`), which runs `pnpm build` and publishes to GitHub Pages.

## Credits

Based on [Fuwari](https://github.com/saicaca/fuwari) (MIT); layout and visual identity reworked for Kio.
