# CSS Field Guide

Static, visual guide to CSS tips, tricks and techniques, beginner → advanced. Every tip has a live
demo: flip a value, drag a slider, press play, or resize a container and watch the difference.

Roadmap and curriculum: `PLAN.md`.

## Run locally

Open `index.html` in a browser. No build, no install. Or serve the folder:

```powershell
python -m http.server 8766
```

## Deploy to GitHub Pages

The repo includes a workflow (`.github/workflows/pages.yml`) that publishes the site on every push to `main`.
It publishes only `index.html`, `kit.html`, `css/` and `js/`.

1. Create a new repository on GitHub (public, or private on a plan that allows Pages).
2. Upload the **contents** of this folder to the repo root, including the `.github` folder
   (web UI: *Add file → Upload files*, drag everything in, commit to `main`).
3. In the repo: *Settings → Pages → Build and deployment → Source:* **GitHub Actions**.
4. Open the *Actions* tab. The "Deploy to GitHub Pages" run publishes the site to
   `https://<user>.github.io/<repo>/` in about a minute. Re-run it from there if it started before step 3.

Every later push to `main` redeploys automatically.

**Alternative, without Actions:** *Source:* **Deploy from a branch** → `main` / `(root)`. The `.nojekyll` file
stops Jekyll from processing the files; note this publishes every file in the repo, including the notes.

All paths are relative, so the site works under the `/<repo>/` sub-path and from a custom domain.

## Single-file version

For a claude.ai artifact or to email one file:

```powershell
node tools/build-artifact.js
```

Output: `dist/css-field-guide.artifact.html` (ignored by git).

## Files

- `index.html`: chapters and tips
- `kit.html`: dev page showing every demo widget
- `css/styles.css`: theme tokens, layout, demo widgets, per-chapter demo CSS
- `js/app.js`: theme, toc, CSS highlighter, copy buttons, demo engine, learned state, level filter
- `templates/tip.html`: markup to copy for a new tip
- `tools/build-artifact.js`: single-file build
- `tools/measure-speed.js`: page speed in a hidden Edge
- `tools/merge-drafts.js`: merges drafted chapters into the page
- `.github/workflows/pages.yml`: GitHub Pages deploy
