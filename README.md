# Flavio Pocari · Portfolio

Personal site built with Vue 3, Vite and Tailwind CSS 4.

## Develop

Requires Node 22.12 or newer.

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
npm run preview  # serves dist/ locally
```

## Deploy

Every push to `main` builds and publishes the site with GitHub Actions (`.github/workflows/deploy.yml`).
One-time setup: in the repo go to **Settings → Pages** and set **Source** to **GitHub Actions**.

The build uses a relative base path, so it works on `https://<user>.github.io/` and on `https://<user>.github.io/<repo>/`.
`dist/` is a static folder and can also be dropped on Netlify, Vercel or Cloudflare Pages as is.

## Update content

- Text lives in the components under `src/components/` (one per section).
- Social links: `src/links.js`.
- Project screenshots: put them in `public/projects/` and set `image` in `src/components/Work.vue`.
