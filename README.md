# Remuelito Remulta, A Portfolio Site

Personal portfolio of Remuelito M. Remulta, a backend-leaning software engineer working on payments, billing, loyalty and trading systems.

Live site: https://akosiremmy.github.io/

## About the site

A static site: plain HTML, CSS and a small amount of vanilla JavaScript. There is no framework, no build step and no dependencies to install.

- Responsive, mobile-first layout
- Light theme by default, with a dark theme toggle that remembers the visitor's choice
- Self-hosted Roboto, Roboto Serif and Roboto Mono (latin subset, `font-display: swap`)
- Semantic HTML, keyboard navigable, visible focus states, respects `prefers-reduced-motion`
- SEO basics: meta descriptions, Open Graph tags, `sitemap.xml`, `robots.txt`

## Structure

```
index.html            Home page: hero, selected work, experience, skills, about, contact
projects/             One page per case study
  titan-fx.html
  fpt-retail-crm.html
  simplyswim.html
  arcanys-parcel-tracking.html
  wallet-inc.html
css/style.css         All styles; colours and fonts are CSS variables at the top
js/main.js            Theme toggle and footer year
fonts/                Self-hosted font files
404.html              Not-found page
favicon.svg           Site icon
og.png                Social sharing image (1200 x 630)
sitemap.xml           Page list for search engines
robots.txt
.nojekyll             Tells GitHub Pages to serve the files as they are
```

## Run locally

From the project folder:

```bash
python3 -m http.server
```

Then open http://localhost:8000.

## Editing

- **Copy:** edit the HTML files directly. Each case study follows the same sections: Context, My role, The problem, What I built, Tech, Outcome.
- **Colours and fonts:** change the variables in the `:root` block of `css/style.css`. The dark palette is in the `:root[data-theme="dark"]` block just below it.
- **New case study:** copy an existing file in `projects/`, update its `<title>`, meta description, canonical URL and Open Graph tags, then add a card in the "Selected work" section of `index.html`, a line in `sitemap.xml`, and update the previous/next links on the neighbouring pages.

## Deploy

The site is hosted on GitHub Pages from the `master` branch root. Pushing to `master` publishes it:

```bash
git add .
git commit -m "Describe the change"
git push
```

Changes are usually live within a minute or two.

## Contact

- Email: remultasimpatiko@gmail.com
- LinkedIn: https://www.linkedin.com/in/sharkmaster999/
- GitHub: https://github.com/akosiremmy
