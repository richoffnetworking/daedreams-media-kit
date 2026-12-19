# Daedreams Creator Media Kit

Static, no-build website (HTML + CSS + JS). Live target: https://collabs.getrichoffnetworking.com

## Update the site
Edit **`config.js`** only. Anything left empty is hidden automatically.
- Photos → put files in `assets/images/`, set paths under `media`
- Hero video → `assets/video/hero.mp4` (muted, ≤ 8 MB), set `media.heroVideo` and `media.heroPoster`
- Videos → add to `videos` (Instagram / TikTok / YouTube Shorts link and/or `mp4`, plus a 9:16 `poster`)
- Email, PDF, form → `contact`
- Share image → save a 1200×630 JPG as `assets/images/og-share.jpg`

## Per-brand versions
- `?brand=general` hides the Virgin Voyages concept (send this to hotels, resorts, tourism boards)
- `?brand=virgin` shows it
- Default is set in `config.js → sections.virginVoyages`

## Publish with GitHub Pages
1. Push this folder to a GitHub repo (public for free Pages).
2. Repo → Settings → Pages → Deploy from branch → `main` / root.
3. Settings → Pages → Custom domain: `collabs.getrichoffnetworking.com` (the `CNAME` file already contains it). Tick **Enforce HTTPS** once available.
4. Porkbun → DNS for `getrichoffnetworking.com` → add record: **CNAME**, Host `collabs`, Answer `<your-github-username>.github.io`.
