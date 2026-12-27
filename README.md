# Personal Portfolio (React + Vite)

A responsive single-page portfolio built with **React** and **Vite**, with a dark/light
theme toggle and a detail page for each project. Content is data driven, so you edit one
file instead of digging through markup.

## Tech

- **React 18** for the component based UI
- **React Router** for the project detail pages
- **Vite** for the dev server and build
- Plain CSS with CSS variables for theming (no CSS framework needed)

## Run it locally

You need [Node.js](https://nodejs.org/) version 18 or newer. Then:

```bash
cd portfolio-react
npm install     # install dependencies (first time only)
npm run dev     # start the dev server
```

Vite prints a local URL (usually http://localhost:5173). Open it in your browser and
edits reload instantly.

## Project structure

```
portfolio-react/
├── index.html              # HTML shell (fonts + the no-flash theme script)
├── public/
│   └── _redirects          # tells Netlify to serve index.html for every route
└── src/
    ├── main.jsx            # React entry point, wraps the app in the Router
    ├── App.jsx             # defines the routes (home + project pages)
    ├── index.css           # all styling and the dark theme
    ├── data.js             # YOUR CONTENT lives here
    ├── hooks/
    │   ├── useTheme.js         # dark/light toggle + memory
    │   └── useScrollReveal.js  # fade in on scroll
    └── components/
        ├── Home.jsx            # the landing page (all the sections)
        ├── ProjectDetail.jsx   # one project's own page
        ├── Navbar.jsx  Hero.jsx  About.jsx  Skills.jsx
        ├── Projects.jsx  Journey.jsx  Contact.jsx  Footer.jsx
        ├── ThemeToggle.jsx     # the sun/moon button
        └── ScrollToTop.jsx     # scrolls to the right spot on navigation
```

## How the project pages work

Each project in `src/data.js` has a `slug` (like `evangadi-forum`). Clicking a project on
the home page opens `/projects/evangadi-forum`, which `ProjectDetail.jsx` fills in from the
data. To add or change a project, just edit the `projects` array in `src/data.js`.

## Things to fill in (search for the square brackets)

Most of your content lives in **`src/data.js`**:

- The `code` link for each project. Right now these point to the team repositories. Once
  you have your own copies on GitHub, change `zelalembelay932` to your own username.
- `[Year]` of the bootcamp and `[Your previous background]` in the `journey` array.
- `[linkedin-url]`, `[your-resume.pdf]`, and `contactEmail`.

A couple of bits live in the components:

- `[Your City]` in `src/components/About.jsx`.
- `[github-url]` for the GitHub link in the contact footer (`src/data.js`, `socials`).

Your name is already set in the components and in `index.html`.

## Change the colors

All colors sit at the top of `src/index.css` in the `:root` (light) and
`[data-theme="dark"]` blocks. Change `--accent`, `--bg`, and the rest, and the whole site
updates.

## Build and deploy

```bash
npm run build     # outputs a static site into dist/
npm run preview   # preview that production build locally
```

Deploy the generated `dist/` folder. Free options:

### Netlify
- Drag the `dist/` folder onto https://app.netlify.com/drop, or
- Connect the repo with build command `npm run build` and publish directory `dist`.
- The included `public/_redirects` makes the project pages work on refresh and direct
  links.

### Vercel
- Run `npm i -g vercel` then `vercel` in this folder. It detects Vite automatically and
  handles the routing fallback for you.

### GitHub Pages
- GitHub Pages needs a little extra for single page app routing. The simplest path is to
  deploy with the `gh-pages` package or a GitHub Action. If you serve from a subpath like
  `username.github.io/portfolio-react/`, set `base: '/portfolio-react/'` in
  `vite.config.js` first.
