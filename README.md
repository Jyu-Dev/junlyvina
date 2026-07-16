# Junly Vina — CRM Virtual Assistant Website

A production-ready, single-page business website for **Junly Vina**, HubSpot CRM
Specialist and CRM Virtual Assistant. Built with plain HTML5, CSS3, and vanilla
JavaScript only — no frameworks, no build tools, no package manager. Open
`index.html` and it runs.

Live domain: **https://junlyvina.com**

---

## 1. Project Overview

This site is a marketing/portfolio page covering: Hero, About, Services, Skills,
Portfolio (confidentiality notice), Certifications, Why Work With Me, a call to
action, and a Contact form with client-side validation. It is fully responsive
and ready to deploy to GitHub Pages with no configuration.

## 2. Folder Structure

```
/
├── index.html          All page markup and content
├── css/
│   └── style.css       All styling, organized into numbered sections
├── js/
│   └── main.js         All behavior, organized into numbered sections
├── images/              Empty — drop future images here (logo, profile photo, etc.)
└── README.md            This file
```

## 3. How to Edit Text

All page copy lives directly in `index.html`. Open the file in any text editor
and search for the section comment blocks, e.g.:

```html
<!-- HERO SECTION -->
<!-- ABOUT SECTION -->
<!-- SERVICES SECTION -->
```

Edit the text inside the relevant `<h1>`, `<h2>`, `<p>`, or `<li>` tags. No
build step is required — just save the file and refresh your browser.

## 4. How to Replace the Logo

The logo is currently a temporary inline SVG showing the initials "JV". It
appears twice: once in the header (`<nav class="navbar">`) and once in the
footer (`<footer class="site-footer">`).

To replace it:

1. Add your final logo file to the `images/` folder (SVG or PNG recommended),
   e.g. `images/logo.svg`.
2. In `index.html`, find the comment block:
   ```html
   <!-- LOGO — TEMPORARY SVG ... -->
   ```
3. Delete the `<svg>...</svg>` block directly below that comment.
4. Replace it with:
   ```html
   <img src="images/logo.svg" alt="Junly Vina logo" width="40" height="40">
   ```
5. Repeat for the footer logo if you want the same treatment there.

## 5. How to Replace the Profile Image

The About section currently shows a placeholder circle with the initials "JV"
(class `.profile-image` in `index.html`, styled in `css/style.css` under
section `7. ABOUT`).

To replace it with a real photo:

1. Add your photo to `images/`, e.g. `images/profile.jpg`.
2. In `index.html`, find:
   ```html
   <div class="profile-image" role="img" aria-label="Photo of Junly Vina">
     <span>JV</span>
   </div>
   ```
3. Replace it with:
   ```html
   <img class="profile-image" src="images/profile.jpg" alt="Photo of Junly Vina">
   ```
4. In `css/style.css`, under the `.profile-image` rule, add `object-fit: cover;`
   so the photo fills the circle cleanly.

## 6. How to Upload Future Images

Place any new image files inside the `images/` folder. Reference them in
`index.html` using a relative path, for example:

```html
<img src="images/your-file-name.jpg" alt="Descriptive text">
```

Keep file names lowercase with hyphens (e.g. `hubspot-badge.png`) for
consistency and GitHub Pages compatibility.

## 7. How to Deploy to GitHub Pages

1. Create a new GitHub repository (or use an existing one).
2. Push this entire folder (including `index.html`, `css/`, `js/`, `images/`)
   to the repository's default branch (e.g. `main`).
3. In the repository, go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to "Deploy from a branch".
5. Choose the `main` branch and the `/ (root)` folder, then click **Save**.
6. GitHub will publish the site at:
   `https://<your-username>.github.io/<repository-name>/`
7. To use the custom domain `junlyvina.com`, add a `CNAME` file to the root of
   the repository containing exactly:
   ```
   junlyvina.com
   ```
   and configure your domain's DNS to point to GitHub Pages, following
   [GitHub's custom domain documentation](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).

No build step, bundler, or dependency installation is required at any point —
the site runs directly from static files.

## 8. Notes

- The contact form is front-end only (JavaScript validation + a success
  message). To actually receive submissions, connect it to a form backend
  (e.g. Formspree, Getform) or your own server endpoint by updating the
  `fetch`/`action` logic in `js/main.js`.
- Colors, fonts, and spacing are controlled via CSS variables at the top of
  `css/style.css` (`:root { ... }`) — update them there to restyle the whole
  site consistently.
