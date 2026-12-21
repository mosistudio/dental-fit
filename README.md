# Dental Fit — React (Next.js) Project

This is the React version of the Dental Fit website. Same 27 pages, same
content, same design — rebuilt as a proper Next.js project instead of
static HTML files.

## Run it

```
npm install
npm run dev
```

Then open http://localhost:3000

## Build it for production

```
npm run build
npm start
```

`npm run build` has already been run once to confirm every page compiles
cleanly with no errors (only Next's normal build output, no warnings).

## How it's organized

- `app/` — one folder per page (Next.js App Router). `app/page.js` is the
  homepage, `app/about/page.js` is `/about`, `app/treatments/dental-implants/page.js`
  is `/treatments/dental-implants`, and so on. Each `page.js` also carries
  that page's SEO metadata (title, description, Open Graph tags).
- `app/layout.js` — the shared page shell: header, mobile drawer, footer,
  mobile bottom bar, background decoration, and the site's icon sprite.
  Every page is wrapped in this automatically.
- `app/not-found.js` — the 404 page, shown automatically for any URL that
  doesn't match a route.
- `src/components/` — the shared header, footer, drawer, mobile bar, icon
  sprite, and background decoration, each as its own component.
- `public/` — all static files served as-is: `css/`, `js/`, `assets/`
  (images), `robots.txt`, `sitemap.xml`.

## One thing worth knowing

The site's interactive behavior (scroll animations, the before/after
photo slider, the mobile menu, the horizontal scrolling photo rows) is
still handled by the original `public/js/site.js`, loaded once in
`app/layout.js`. It was **not** rewritten into React code.

This works because internal links are still plain `<a>` tags, so every
page navigation is a normal full page load — exactly like the static
site — and `site.js` re-runs the same way it always did. Nothing is
broken or degraded; it's just not "React-ified" navigation.

If you later want instant, no-reload page transitions (swapping `<a>`
tags for Next.js's `<Link>`), `site.js` would need to be reworked to
re-run its setup on route change instead of on page load. Not needed
for the site to work correctly as-is.

## Editing content

Page content lives directly inside each `app/**/page.js` file as JSX
(React's HTML-like syntax) — edit the text there directly, the same way
you'd edit HTML. Shared elements (header, footer, nav) live in
`src/components/`.

## Dependency note

This was built and tested against Next.js 14.2.35 (the latest patched
release in the 14.x line). Before deploying to production, it's worth
running `npm audit` and considering an upgrade to the newest Next.js
major version, since 14.x has a few known advisories fixed in later
releases.
