# Impana A G N — Static Portfolio, Resume & Bio-data

A responsive, mobile-first **Static Portfolio, Resume, and Bio-data** website built for the **BCS504L Web Technology Lab** using semantic **HTML5, CSS3, JavaScript, and jQuery**. Ready for **GitHub Pages** static hosting with no backend required.

## File List

- `index.html` — Landing page with sticky navbar, hero section, quick stats strip, featured projects, contact links, and Print/PDF button.
- `resume.html` — Resume page with career objective, education table, technical skills, academic projects, and print styling.
- `biodata.html` — Structured personal bio-data table.
- `style.css` — Light-themed pastel glassmorphism stylesheet with Flexbox/Grid, responsive media queries, and `@media print` rules.
- `script.js` — jQuery mobile menu toggle, active nav link highlighting, expandable project drawers (`slideToggle`), and print trigger.
- `README.md` — Project overview and deployment instructions.

## Local Preview

Open `index.html` directly in any modern web browser, or run a simple local static server:

```bash
python -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000).

## GitHub Pages Deployment

1. Create a new repository on GitHub and push all project files (`index.html`, `resume.html`, `biodata.html`, `style.css`, `script.js`, `README.md`).
2. Go to **Settings &rarr; Pages** in your GitHub repository.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` (root `/`), and click **Save**.
4. Your live site will be published at `https://<your-username>.github.io/<repo-name>/`.
