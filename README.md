# Yiqing Li's Academic Homepage

Static academic personal homepage for **Yiqing Li (李奕庆)**, styled after the [Minimal Light](https://github.com/yaoyao-liu/minimal-light) theme.

## Project Structure

- `index.html` — Main single-page academic homepage
- `assets/css/style.css` — Minimal Light styles (light & auto/manual dark mode, responsive layout)
- `assets/js/main.js` — Theme switcher, expandable technical highlights, project category filters, scroll spy
- `assets/img/avatar.jpg` — Profile portrait
- `assets/img/favicon.svg` — Site monogram icon
- `assets/files/Yiqing_Li_CV.pdf` — Downloadable CV PDF
- `.nojekyll` — Tells GitHub Pages to serve static files directly without Jekyll compilation

## Deploy to GitHub Pages

1. Create a public repository on GitHub named **`yiqingli-tju.github.io`**.
2. Upload all files and folders in this directory (keeping `index.html`, `.nojekyll`, and `assets/` at the repository root).
3. Go to **Settings → Pages → Build and deployment**, set **Source** to `Deploy from a branch`, choose `main` / `/ (root)`, and click **Save**.
4. Wait ~1–2 minutes and visit **`https://yiqingli-tju.github.io`**.

## Enabling Private Repo Links Later

Repositories that are currently private (`adaptive-h-pcrg`, `NLP-group`, `Pi`, `network-safe`, `competition`) show a `Code (Coming Soon)` or `Private Repo` pill to prevent broken 404 links. Their GitHub links are already prepared as comments in `index.html`—once a repository becomes public (or you fork a public copy), simply uncomment the corresponding `<a class="btn-link" ...>Code</a>` line.
