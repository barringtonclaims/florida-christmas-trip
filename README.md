# Florida Christmas Road Trip

The trip app for December 24 to 27, 2026: Barrington to Port Orleans Riverside, a day at Magic Kingdom, then Marco Island. It is built the same way as the Paris trip app and uses its stylesheet.

## How it works

- `public/` is the only folder Vercel serves. It holds a lock screen and the trip page as an encrypted file, so the public address shows nothing without the passphrase or the key.
- The passphrase is the same one as the Paris app. Opening the app once puts the key in the address (`#k=...`), so an icon added to the iPhone home screen opens without asking.
- A service worker keeps a copy on the phone, so the app works with no signal.
- Boxes ticked on the To book list are saved on each phone. They do not sync.

## Change the plan

1. Edit `src/trip.js`. That file is the whole trip: days, stops, bookings, tickets, info.
2. Put the key in a file named `.trip-key` in this folder. The key is the part after `#k=` in the trip link. The file is ignored by git on purpose.
3. Run `node build.js`. It needs Node and nothing else.
4. Commit and push. Vercel redeploys, and open copies of the app offer the update.

`node build.js --plain` also writes `preview.html`, an unlocked copy to look at locally. Do not commit it.

## Files

| File | What it holds |
| --- | --- |
| `src/trip.js` | The trip content. |
| `src/render.js` | Turns the content into the page, with the same markup as the Paris app. |
| `src/base.css` | The Paris app's stylesheet, without its photo rules. |
| `src/extra.css` | The few styles this trip adds, mainly the route screen. |
| `src/art.js` | The cover and the day pictures, drawn as SVG. |
| `src/maps.js` | The Map screen: route maps for the travel days, Magic Kingdom and the resort. Pins and times here mirror `src/trip.js`. |
| `src/geo/` | Map layers used by `src/maps.js`. Made once with the scripts in `tools/`. |
| `src/app.js` | What runs in the unlocked page: countdown, today's stop, saved boxes, update check. |
| `src/lock.html`, `src/sw.js` | The lock screen and the offline service worker. |
| `build.js` | Renders, encrypts and writes `public/`. |
| `vercel.json` | Serves `public/` only, and asks search engines to stay out. |

## Map data

- State outlines come from the US Census Bureau through the `us-atlas` package (`tools/states_prep.js`).
- The Magic Kingdom and Port Orleans Riverside maps are drawn from OpenStreetMap data, © OpenStreetMap contributors, under the Open Database License (`tools/geo_prep.py`).
- The route lines are drawn through the towns along the interstates. They show the way, not every curve.

## Good to know

- This repository holds the plan in plain text, so keep it private.
- Prices, hours and drive times were checked on November 26, 2026.
