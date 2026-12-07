# Spencer Shadrach

Homepage for [spencershadrach.com](https://spencershadrach.com/).

Desktop is two columns (portrait and name on the left, action cards on the right). Mobile is one column. Book a Call and Spend a Day open their GoHighLevel calendars in a modal (the cards stay normal links if JavaScript is off). Fund your Real Estate Deal leaves the site. Queries opens a GoHighLevel form.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Static export

`npm run build` writes a static site to `out/`, with `index.html` at the root. Copy the contents of `out/` into the Apache document root (`/var/www/html`). Paths are root-relative, so they work when the site is served from the domain root.

## Queries form

The modal embeds `https://api.leadconnectorhq.com/widget/form/<id>`. Change the id in `lib/ghl.ts` (`GHL_QUERIES_FORM_ID`). The embed script is `https://api.leadconnectorhq.com/js/form_embed.js`.

## Scripts

- `npm run dev` — development server
- `npm run build` — static export into `out/`
- `npm run lint` — ESLint
