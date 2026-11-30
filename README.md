# Spencer Shadrach

Recreation of the live site at [spencershadrach.com](https://spencershadrach.com/).

The public site is a single page: a portrait, the name Spencer Shadrach, a WhatsApp link labeled “Talk to Spencer,” and a booking calendar.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Static export

`npm run build` writes a static site to `out/`, with `index.html` at the root. Copy the contents of `out/` into the Apache document root (`/var/www/html`). Paths are root-relative, so they work when the site is served from the domain root.

## Scripts

- `npm run dev` — development server
- `npm run build` — static export into `out/`
- `npm run lint` — ESLint
