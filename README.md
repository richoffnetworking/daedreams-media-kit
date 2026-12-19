# Daedreams Creator Portfolio & Media Kit

Static website (HTML + CSS + JS). No backend, database, API keys or paid hosting.
Live address: https://collabs.richoffnetworking.com

## Files
`index.html` · `styles.css` · `script.js` · `config.js` · `CNAME` · `.nojekyll` · `assets/` (photos, thumbnails, branding)

## Update the site
Edit **`config.js`** only. Anything left empty is hidden automatically.
- Analytics, social links, contact email → `analytics`, `heroStats`, `social`, `contact`
- YouTube videos → `youtube.videos` (11-character video ID + title + views)
- Instagram / TikTok / MP4 portfolio → `videos`
- Photos → put files in `assets/images/`, then set the relative paths under `media`
- Hero video → `assets/video/hero.mp4`, plus `media.heroPoster` as the mobile fallback image
- Email → `contact.email` (a "Collaboration Inquiry" email button appears)
- Share image → save a 1200×630 JPG as `assets/images/og-share.jpg`
- Virgin Voyages concept → `sections.virginVoyages: true/false`, or per link: `?brand=virgin` / `?brand=general`

## Publish with GitHub Pages
1. Create a public GitHub repository and upload every file in this folder (including the `assets` folder).
2. Repository → Settings → Pages → Source: **Deploy from a branch** → `main` / `(root)` → Save.
3. Custom domain: enter `collabs.richoffnetworking.com` and Save, then tick **Enforce HTTPS** when available.
4. At your domain registrar, add a **CNAME** record: Host `collabs`, Answer `<your-github-username>.github.io`.
5. Without a custom domain the site is at `https://<username>.github.io/<repo>/` — all paths are relative, so it works there too.
