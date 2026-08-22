# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A static, dependency-free website for busjob.net, a Japanese job-listing site for bus
drivers (路線バス/観光バス/高速バス/送迎バス求人). There is no build system, package
manager, framework, or backend — just three hand-written files served as-is:

- `index.html` — full page markup (header, global nav, hero, feature strip, job/article
  listing cards, sidebar search, footer)
- `css/style.css` — all styling, organized in commented sections that mirror the HTML
  sections (Top bar, Header, Global nav, Hero, Features, Content layout, Sidebar,
  Footer, Responsive), using CSS custom properties defined in `:root` for the color
  palette and layout constants
- `js/main.js` — vanilla JS for the mobile hamburger menu only (toggles `.is-open` on
  the nav list and on individual dropdown items when viewport width is <= 720px)

All icons and illustrations (logo, hero bus, feature icons, card thumbnails, map/pin
icons) are hand-built inline SVG inside `index.html` — there are no image assets, no
icon fonts, and no external font/CDN dependencies. `images/` is currently empty.

## Running locally

There is no build or install step. Serve the directory root with any static file
server, e.g.:

```
python3 -m http.server 8811
```

then open `http://localhost:8811/index.html`.

## Verifying changes

There is no test suite or linter configured. Visual changes should be checked by
rendering the page (e.g. via a Playwright screenshot) at both a desktop width
(~1536px) and a phone width (~390px), including the mobile menu opened via the
`.gnav__toggle` button, since the hero/feature/card layout reflows through several
breakpoints defined in `css/style.css` under `@media (max-width: 960px)` and
`@media (max-width: 720px)`.

## Layout notes

- Page width is capped by the `.wrap` utility class (`max-width: var(--max-width)`,
  currently 1180px) used to wrap the content of nearly every section.
- The header/nav is `position: sticky` and is composed of three stacked bars: the
  slim `.top-bar`, the `.site-header` (logo, keep-list box, CTA button), and the
  `.gnav` dropdown navigation. Desktop dropdowns are pure-CSS (`:hover` on
  `.has-child`); the mobile version reuses the same markup but is driven by
  `js/main.js` toggling classes instead.
- `.hero__inner` and its two children (`.hero__body`, `.hero__art`) switch from a
  row to a column flex layout at the 960px breakpoint. When editing hero layout,
  note that `flex: 1 1 <basis>` on those children needs `flex: 1 1 auto` overridden
  in the column breakpoint — otherwise the desktop flex-basis values get
  reinterpreted as *heights* in the column direction and produce large, empty gaps
  (this was already fixed once; don't reintroduce it).
- The listings grid (`.card-grid`) and sidebar (`.sidebar`) are two siblings inside
  `.content-layout`, which stacks vertically below 960px.
