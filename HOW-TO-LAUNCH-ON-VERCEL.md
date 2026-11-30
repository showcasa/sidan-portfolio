# How to launch the portfolio on Vercel

You need: a free Vercel account (vercel.com) and this `sidan-portfolio` folder.
The site is plain HTML, so there is nothing to build — Vercel just hosts the files.

There are two ways. **Method A is easiest if you can use GitHub in a browser.**
**Method B is fastest if Node.js is installed on the computer.**

---

## Method A — GitHub + Vercel website (no commands)

### 1. Put the folder on GitHub
1. Go to **github.com** and sign in (or create a free account).
2. Top right **+** → **New repository**.
3. Name: `sidan-portfolio` · choose **Public** · click **Create repository**.
4. On the next page click **"uploading an existing file"**.
5. Open the `sidan-portfolio` folder on your computer, select **everything inside it**
   (index.html, styles.css, main.js, vercel.json, the `assets` folder …) and drag it into the browser.
   > Drag the *contents*, not the folder itself, so `index.html` sits at the top level.
6. Wait for all files to upload, then click **Commit changes**.

### 2. Connect it to Vercel
1. Go to **vercel.com** → **Sign Up / Log in** → choose **Continue with GitHub**.
2. Click **Add New… → Project**.
3. Find `sidan-portfolio` in the list → **Import**.
4. Settings page:
   - Framework Preset: **Other**
   - Root Directory: `./`
   - Build command / Output directory: leave empty
5. Click **Deploy**. After ~30 seconds you get a link like
   **https://sidan-portfolio.vercel.app** 🎉

### Updating later
Upload changed files to the same GitHub repo (Add file → Upload files → Commit).
Vercel re-publishes automatically within a minute.

---

## Method B — Command line (Vercel CLI)

Needs Node.js (nodejs.org). In PowerShell:

```
cd "path\to\sidan-portfolio"
npx vercel --prod
```

Answer the questions:

| Question | Answer |
|---|---|
| Set up and deploy? | **Y** (Enter) |
| Log in | choose GitHub or Email, finish in the browser |
| Which scope? | Enter (your account) |
| Link to existing project? | **N** |
| Project name? | `sidan-portfolio` |
| In which directory is your code located? | Enter (`./`) |
| Want to modify these settings? | **N** |

At the end it prints **Production: https://….vercel.app** — that is the live site.

To update later, run `npx vercel --prod` again in the same folder.

---

## After it is live

- **Change the address:** Vercel → your project → **Settings → Domains** → edit the
  `.vercel.app` name (e.g. `sidan-interiors.vercel.app`), or add a real domain later.
- **Add the A-to-Z project photos:** put them in `assets/a-to-z/` named `01.jpg … 06.jpg`,
  then upload / redeploy. They appear automatically in Project 01.
- **Check it on your phone** and share the link on LinkedIn, Instagram bio and your CV.
