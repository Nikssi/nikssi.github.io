# Nika Jakopanec Strott – portfolio and CV

## What's here

| File | What it is |
|---|---|
| `cv/Nika_Jakopanec_Strott_CV_EN.pdf` | CV in English, one A4 page |
| `cv/Nika_Jakopanec_Strott_CV_HR.pdf` | Životopis na hrvatskom, one A4 page |
| `Nika_Jakopanec_Strott_Portfolio.pdf` | PDF portfolio (17 landscape pages) to attach to emails |
| `index.html` | The portfolio website, which works in any browser |
| `assets/projects.js` | **All project texts and images.** Edit this to change the site and the PDF |
| `assets/img`, `assets/video` | Web-sized copies of your renders (the originals are untouched) |

## Changing things

- **Text on a project:** edit `assets/projects.js`, then refresh `index.html`.
- **Add a project:** copy one `{ ... }` block in `assets/projects.js`, put the images in `assets/img`.
- **CV text:** edit `cv/cv-en.html` / `cv/cv-hr.html`.
- **Make new PDFs:** open `cv/cv-en.html`, `cv/cv-hr.html` or `portfolio-print.html` in Chrome →
  Print → Destination "Save as PDF", Margins "None", tick "Background graphics".

## Putting the site online (free)

**Netlify (easiest):** go to app.netlify.com/drop and drag the whole `portfolio-site` folder in.
You get a link like `nika-jakopanec.netlify.app` and can rename it in Site settings.

**GitHub Pages:** create a repository called `<your-username>.github.io`, upload the contents of
`portfolio-site`, and the site appears at `https://<your-username>.github.io`.

The CVs and PDF already point to **https://nikssi.github.io**, so the GitHub username
is `Nikssi` and the repository must be named `nikssi.github.io`.

When you change the site, raise the `?v=` number on the style and script links in `index.html` (and `portfolio-print.html`) so visitors get the new files instead of a cached copy.
