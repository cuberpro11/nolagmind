# nolagmind

Marketing site for **Nolagmind**, a free keyboard-first Markdown notes app for Mac.

Astro, static output, **no framework JavaScript**. The product UI shown on the page is
recreated in HTML/CSS rather than screenshotted, so it retints live with the theme
picker, animates, stays crisp at any density, and — importantly — is real text that
crawlers and AI readers can ingest.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # runs gen:og first, then astro build -> dist/
npm run preview
```

This is the live marketing repo (`../nolagmind` from the note-app). Netlify builds
`main` from GitHub. `note-app/scripts/release.sh` writes download and updater
artifacts here and pushes them.

---

## The release contract — read before changing `src/data/`

`note-app/scripts/release.sh` writes directly into this repo. Four things must keep
their exact shape or a release will silently publish the wrong version.

| What | Requirement |
|---|---|
| `src/data/site.ts` | Must export `site` with `version: '<semver>'` on its own line, single-quoted. The release skill rewrites that literal. |
| `src/data/changelog.ts` | Must export `releases: Release[]`, newest **first**, each `{ version, highlights: string[] }`. A new entry is prepended per release. |
| `public/downloads/` | Must exist. Receives `Nolagmind_macOS.dmg`. |
| `public/noteapp/updates/` | Must exist. Receives `latest.json`, `changelog.json`, `Nolagmind.app.tar.gz`, `.sig`. `netlify.toml` serves these uncached and unmodified. |

**Never hardcode a version string anywhere else** — always read `site.version`. The OG
cards are regenerated from it at build time by the `prebuild` hook, so they cannot drift.

---

## Where the content comes from

Several data files are **ported from the app** so the site cannot describe a product
that no longer exists. Re-copy them when the app changes:

| Site file | Source in `note-app` |
|---|---|
| `src/data/themes.ts` | `src/utils/themes.ts` (44 palettes, verbatim above the marked line) |
| `src/data/changelog.ts` | generated from `changelogs/*.md` |
| `src/data/commands.ts` | `src/utils/searchBarCommandPrefix.ts`, `src/components/SlashCommandAutocomplete.tsx` |

Each ported file has a comment marking where the verbatim copy ends and site-only
additions begin.

### Claims discipline

Every number on the site is a **count of something that exists in the app's source**,
checked against it — 44 themes, 30 developer palettes, 85 shortcuts, 7 colon commands,
4 panes. `stats` in `src/data/site.ts` is the only place they are written down.

**The site publishes no timing figures, and must not start.** No benchmark has been run,
so nothing may claim milliseconds, throughput, launch time, or "faster than X" — not in
copy, not in a hint string, not in JSON-LD, not in `llms.txt`. Speed is described by
mechanism instead: batched IPC into Rust, nothing awaited before first paint, indexes
that survive quitting, and the features that mean fewer steps per note. Those are all
checkable in `note-app` source. If a benchmark ever does get run, it needs a methodology
page before a number goes anywhere near the copy.

---

## Architecture notes

- **No React, Vue, or Svelte.** Interactivity is small vanilla-TS modules in
  `src/scripts/`, imported from the `.astro` component that needs them. Total shipped
  JS is about 5 KB gzipped. A site selling "no lag" should not ship a framework runtime.
- **Theming.** The site uses the same 11 CSS custom properties the app does. Clicking a
  theme swatch writes them onto `<html>`, which retints the page and every fake app
  window at once. An inline pre-paint script in `BaseLayout` restores the saved choice
  before first paint so there is no flash.
- **Animation.** CSS-first, no animation library. Everything pauses off-screen via
  `IntersectionObserver` and is fully disabled under `prefers-reduced-motion`.
- **Nothing is gated behind JavaScript.** `html.no-js` keeps all reveal-on-scroll
  content visible, and all seven colon commands are written out in prose beneath the
  animated palette.
- **`AppWindow`** (`src/components/app-window/`) is the shared asset — chrome, sidebar,
  editor, search overlay, board, mind map, graph. Its inner "headings" are deliberately
  `div`s: it is a picture of an app, not document structure.

## SEO / AEO

- `SEO.astro` (meta, canonical, OG, Twitter) and `JsonLd.astro` (`@graph` with
  `SoftwareApplication`, `WebSite`, `Organization`, `FAQPage`, `BreadcrumbList`) are
  driven entirely by `src/data/site.ts`.
- OG cards are generated into `public/og/` by `scripts/gen-og.mjs` on every build.
- `/vs/obsidian`, `/vs/notion`, `/vs/bear` are the comparison pages, and they concede
  where the competitor genuinely wins. That is intentional: a comparison that never
  concedes anything gets discounted by readers and answer engines alike.
- `robots.txt` explicitly welcomes AI crawlers; `llms.txt` is included for completeness,
  though it is not a strategy — most `llms.txt` files receive no AI-bot traffic at all.
