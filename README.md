# edenlabs.app

The Eden Labs website. Every page is written to plain HTML at build time and served from GitHub Pages.
Pushing to `main` publishes it.

## Everyday changes

| To change | Edit |
| --- | --- |
| A price or plan | `src/lib/offers.ts` |
| Add a payment link to a plan | `pay: "https://..."` on that plan in `src/lib/offers.ts` |
| Email, phone, calendar link | `src/lib/site.ts` |
| Send orders to a form service instead of email | `FORM_ENDPOINT` in `src/lib/site.ts` |
| Colours | the tokens at the top of `src/index.css` |
| A page's title or description | `src/site/pages.ts` |

## Add a page

1. Add it to the list in `src/site/pages.ts` (address, title, description).
2. Add its component to `src/site/registry.tsx`.

The build stops with an error if a page is in only one of the two. The sitemap updates itself.
For a guide or a free tool, add it to `GUIDES` or `TOOLS` in `src/site/pages.ts` and the lists on the site update too.

## Run it

```sh
npm install
npm run dev        # http://localhost:8080
npm run typecheck
npm run lint
npm run build      # writes dist/
node scripts/og.mjs /path/to/chrome   # redraw link preview pictures
```

## Worth knowing

- **The hero drawing** is maths, not a picture: `src/lib/eden.ts` holds the formula for the logo.
- **Analytics** loads only after a visitor allows it (`src/lib/consent.ts`).
- **Style:** plain hyphens only, no arrows, no location in the marketing copy.
