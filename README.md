# armin-rkb.github.io

My portfolio, hand-built in plain HTML, CSS and JavaScript (no Webflow, no build step).

## Edit content

- **Projects and skills:** `data.js`. Each project is one entry; a YouTube id in `video` gives the card thumbnail and the player.
- **Experience, about and contact text:** `index.html`.
- **Colours and layout:** the variables at the top of `styles.css`.

## Preview locally

```
python -m http.server 8000
```

Then open http://localhost:8000.

## Publish

This repo is named `Armin-rkb.github.io`, so GitHub Pages serves it at https://armin-rkb.github.io
(Settings → Pages → Deploy from branch → `main` / root). Every push to `main` updates the site.

## Resume

`resume/index.html` is the resume in the site's style (`?lang=en` or `?lang=nl`); edit the text in its `T` object.
The site's Resume buttons open `assets/resume-en.pdf` or `assets/resume-nl.pdf`. To print new PDFs after an edit:

```
python -m http.server 8765
node resume/print.js
```

(`print.js` needs Playwright: `npm i -g playwright` and `npx playwright install chromium`.)

## Hidden extra

Type the Konami code (↑↑↓↓←→←→BA) on the page.
