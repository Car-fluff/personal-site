# personal-site

Personal portfolio website for Carolyn Ng, hosted on Cloudflare Workers (static assets).

- Site files live in `public/`
- Config lives in `wrangler.jsonc`
- Pushing to `main` redeploys automatically

## Status
- Landing page (Work mode) is built: `public/index.html`, `public/css/`, `public/js/`.
- Scene layers live in `public/assets/img/` (`layers.json` holds their positions). Only the upper-shelf pothos is animated; the lower-shelf plant stays static.
- Placeholders: Projects subpages, Certificates, Beyond Work, Contact, CV PDF. Life (dark) mode is not designed yet, so the toggle only shows a "coming soon" message.
- Cat only breathes (and shows a heart on click); wandering needs extra sprites.

## Run locally
```bash
npx wrangler dev
```
Then open the URL it prints (usually http://localhost:8787).
