# Shree Swami — Healthy Salads (Next.js)

## Run
```bash
npm install
cp .env.example .env.local   # add your keys
npm run dev                  # http://localhost:3000
npm run build && npm start   # production check
```
Deploy: push to GitHub → import in Vercel → add the two env vars from `.env.example`.

## Where to change things
| Want to change | Edit |
|---|---|
| Any text, price, bowl, FAQ, locality, WhatsApp number | `src/data/site.json` (single source of truth) |
| Photos | Put files in `public/images/`, set `"image": "/images/xyz.jpg"` on the bowl in `site.json` |
| Colours | `:root` in `src/app/globals.css` |
| Fonts | `src/app/layout.jsx` |
| Section order | `src/app/page.jsx` |
| Kitchen coordinates (for distance in the WhatsApp message) | `kitchen` in `site.json` |

Prices are written once (`plan.from`, `plan.perMeal`) and always displayed as "from"; use `{from}`, `{perMeal}`, `{grams}`, `{zomato}` inside any text. The same JSON generates SEO JSON-LD, sitemap and meta tags.

## Google Maps setup
Google Cloud → enable **Maps JavaScript API**, **Places API (New)**, **Geocoding API** → create a key → restrict by HTTP referrer (your domain + localhost) and to those 3 APIs → set `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`. For production, replace `mapId: "DEMO_MAP_ID"` in `MapPicker.jsx` with your own Map ID. Without a key the site still works with area chips and a text address.

## After launch
Set `NEXT_PUBLIC_SITE_URL`, add the site in Google Search Console, submit `/sitemap.xml`, and link it from your Google Business Profile and Zomato/Instagram bios.
