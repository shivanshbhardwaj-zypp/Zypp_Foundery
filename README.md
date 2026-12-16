# Zypp Foundery — Next.js (static export)

Next.js 16 + React 19. `next build` pre-renders the page to plain HTML/CSS/JS in **`out/`**. **No Node server runs in production**, and the form talks straight to Google Apps Script.

## Commands
```
npm install
npm run dev      # local development only (http://localhost:3000)
npm run build    # production build → out/
```
To check the production build locally: `python -m http.server 8080 --directory out`, then open http://localhost:8080.

## Deploy (pick one)
| Host | Setup |
|---|---|
| **Vercel** | Import the repo. `vercel.json` already sets build `npm run build`, output `out`, security headers and caching. |
| **Netlify** | Build command `npm run build`, publish directory `out`. `public/_headers` is applied. |
| **Cloudflare Pages** | Framework preset *None*, build `npm run build`, output `out`. `_headers` is applied. |
| **Own server (nginx/Apache/S3)** | Upload the contents of `out/` and copy the headers from `public/_headers` into the server config. |

Never run `npm run dev` on a server.

### Settings (environment variables, set at build time)
| Variable | Example | Why |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://foundery.zypp.app` | Absolute URL for the share-preview image (WhatsApp/LinkedIn). Without it, no image is set. |
| `NEXT_PUBLIC_BASE_PATH` | `/foundery` | Only if the site lives in a sub-folder such as `zypp.app/foundery`. |
| `NEXT_PUBLIC_SHEET_ENDPOINT` | `https://script.google.com/.../exec` | Optional. It defaults to the current Apps Script URL in `lib/config.js`. |

## Code map
```
app/layout.jsx           <html>, title, description, share preview, theme colour
app/page.jsx             the page (pre-rendered)
app/not-found.jsx        404 page
app/globals.css          all styles
components/App.jsx       layout + shared state (answers, problem picks, startup name)
components/ApplicationForm.jsx   4-step form, validation, submit
components/Sections.jsx  hero, fleet, problems, video, road, pass section, throttle
components/Basics.jsx    nav, ticker, flip tiles, FAQ, footer
components/FounderPass.jsx       downloadable pass (canvas)
components/Scooter.jsx   scooters incl. the EV delivery scooter
lib/data.js              all copy, form fields and limits
lib/hooks.js             scroll effects
lib/config.js, lib/submit.js     Google Sheet connection
public/                  favicon, photo, robots.txt, _headers, (add) akash-reel.mp4
apps-script/Code.gs      the script inside the Google Sheet (not deployed with the site)
```

## Video
Put the clip at `public/akash-reel.mp4` and rebuild.

## Security
- Headers: CSP, HSTS, no framing, nosniff, a strict referrer policy and a locked-down permissions policy. Data can only be sent to Google Apps Script.
- CSP allows inline *scripts* because Next.js inlines its small page-bootstrap scripts in a static export. That's safe here: nothing a visitor types is ever rendered as HTML (no `dangerouslySetInnerHTML` anywhere).
- The sheet script validates every field, stores formulas as text, drops honeypot bots and limits one application per email per 10 minutes.

## Run on a server with Docker

The image builds the site and serves `out/` with nginx (non-root, port 8080, same security headers as `vercel.json`). No Node runs in production.

```sh
git clone https://github.com/shivanshbhardwaj-zypp/Zypp_Foundery.git && cd Zypp_Foundery
cp .env.example .env    # then set NEXT_PUBLIC_SITE_URL in .env
docker compose up -d --build
```

- `NEXT_PUBLIC_*` values are baked in at build time: change one, then run `docker compose up -d --build` again.
- Put HTTPS in front (your existing nginx/Caddy/Traefik/load balancer) and forward to port 8080.
- Update: `git pull && docker compose up -d --build`.
