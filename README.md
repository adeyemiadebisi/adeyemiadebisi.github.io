# Michael Adeyemi — portfolio site

Plain HTML, CSS and JavaScript. No build step, no server needed: double-click `index.html` to open it.

## Pages
- `index.html` – home: hero, key figures, competencies, experience, education, featured projects, publications, certifications, talks, awards, contact
- `projects.html` – every project, grouped into GIS & Remote Sensing, Development, Data Engineering and Data Analysis

## Editing
All text lives in `js/data.js`. To:
- **add a project**: copy one entry in `projects`, give it a new `id`, a `cat` (`gis`, `dev`, `eng` or `ana`) and `featured: true` to show it on the home page
- **link a project**: set its `link` (GitHub repo, ArcGIS dashboard, Earth Engine app, report…); a "View project" button then appears
- **add your photo**: put it in `assets/` and add `photo: "assets/me.jpg"` near the top of `data.js`
- **add a CV download**: put the PDF in `assets/` and set `cv: "assets/Michael-Adeyemi-CV.pdf"`
- **social links**: fill `links.linkedin`, `links.github`, `links.scholar`

Project cover images are drawn automatically (contours for GIS, an app window for development, databases for data engineering, a heat grid for analysis), so no image files are needed.

## Put it online with GitHub Pages
1. Create a repo named `<your-username>.github.io`
2. Upload the contents of this folder (index.html at the top level)
3. Settings → Pages → Deploy from branch → `main` / root
4. The site appears at `https://<your-username>.github.io`
