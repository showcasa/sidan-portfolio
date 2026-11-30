# Mohammed Sidan K — Interior Design Portfolio

Static site (HTML/CSS/JS, no build step). Ready for Vercel.

## Files
- `index.html` — all content (about, 4 projects, contact)
- `styles.css`, `main.js` — look, lightbox, scroll reveal
- `assets/renders/` — 3D views from the D Line project sheets (13–22)
- `assets/drawings/` — working drawing sheets (01–12)
- `assets/showcasa/` — Showcasa project photos (from showcasafurniture.com/projects)
- `assets/a-to-z/` — **add the photos of the residential project Sidan led here**, named `01.jpg`, `02.jpg` … `06.jpg`. They appear automatically under Project 01. Missing files are skipped.

## Deploy to Vercel
Option A — command line (from this folder):
```
npx vercel          # first time: log in, accept defaults (framework: Other, no build command)
npx vercel --prod   # publish to the live URL
```

Option B — GitHub: push this folder to a repo, then on vercel.com → Add New → Project → import the repo → Deploy (no settings needed).

## Preview locally
```
python -m http.server 4321
```
then open http://localhost:4321
