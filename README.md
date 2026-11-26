# Florida Christmas Road Trip

A small installable web app for the December 24 to 27, 2026 drive from Barrington to Marco Island, with a night at Port Orleans Riverside and a day at Magic Kingdom.

It is a static site: no framework, no build step, no backend.

## Deploy on Vercel

1. In Vercel, choose Add New, then Project, and import this repository.
2. Leave the framework preset as Other and leave the build command and output directory empty.
3. Deploy. Every push to `main` redeploys.

## Put it on an iPhone

Open the Vercel URL in Safari, tap Share, then Add to Home Screen. It opens full screen from the icon and works offline after the first load.

## Files

| File | What it holds |
| --- | --- |
| `content.js` | The trip itself: days, stops, decisions, the to-book list, tips. Edit this to change the plan. |
| `app.js` | The rendering engine. Reads `content.js` and draws the tabs, timelines and tracker. |
| `styles.css` | The design system: color tokens, light and dark themes, type, components. |
| `index.html` | The shell and the home screen meta tags. |
| `sw.js` | Service worker for offline use. Bump `VERSION` when you add or rename a cached file. |
| `manifest.webmanifest`, `icons/` | Home screen name and icons. |
| `fonts/` | Bodoni Moda, Source Sans 3 and Barlow Semi Condensed, self-hosted under the SIL Open Font License. |
| `vercel.json` | Response headers: no search indexing, fresh service worker, long-lived font caching. |

## Good to know

- Decisions and to-book status are saved in the browser on each device. They do not sync between phones.
- The Vercel URL is public to anyone who has it. The site asks search engines not to index it, and it leaves out names and the home address on purpose.
- Prices, hours and drive times were checked on November 26, 2026.
