# Momtaz Farah Ahmed — Portfolio

A React + Vite portfolio, built to be opened directly in VS Code and deployed to
Vercel or Netlify. The Projects section is the centerpiece: glassmorphism cards
with hover-zoom images, and a details modal with an image gallery, features,
challenges, and "what I learned" write-ups for each project.

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

```bash
npm run build     # production build -> dist/
npm run preview   # preview the production build locally
```

## Project structure

```
src/
  main.jsx                  # React entry point
  App.jsx                   # Assembles every section, in order
  index.css                 # Design tokens + shared styles (hero, about, etc.)
  data/
    projects.js             # <- Edit this file to update your projects
  assets/images/projects/   # Placeholder project screenshots (SVG)
  hooks/
    useReveal.js            # Scroll-reveal animation hook, shared across sections
  components/
    Header.jsx / Hero.jsx / About.jsx / Education.jsx / Skills.jsx
    Research.jsx / Experience.jsx / Certifications.jsx / Languages.jsx
    Contact.jsx / Footer.jsx
    Projects/
      Projects.jsx           # Section wrapper + modal open/close state
      ProjectCard.jsx        # Individual project card
      ProjectModal.jsx       # Details modal with gallery, features, etc.
      Projects.css           # All Projects-section styling
```

## Updating your projects

Open `src/data/projects.js`. Each project is one object in the `projects`
array:

- **`image`** / **`gallery`** — swap the imports at the top of the file for
  your own screenshots. Drop new files into
  `src/assets/images/projects/` and update the `import` paths — everything
  else (hover zoom, modal gallery, etc.) keeps working automatically.
- **`github`** / **`liveDemo`** — set to a real URL string
  (`'https://github.com/you/repo'`) to enable that button. Leave as `null`
  to have the button render disabled with a tooltip explaining why.
- **`features`**, **`challenges`**, **`learned`** — shown in the details
  modal under their own headings.

No other file needs to change to add, remove, or reorder projects — the grid
and modal both read directly from this array.

## Replacing placeholder content elsewhere

Contact details, bio copy, education, skills, and the research entry live
directly in their respective component files under `src/components/` — open
the relevant file and edit the JSX/text in place.

## Deploying

**Vercel**
1. Push this folder to a GitHub repo.
2. Import the repo in Vercel — it auto-detects Vite (`npm run build`, output
   directory `dist`).

**Netlify**
1. Push this folder to a GitHub repo.
2. New site from Git — build command `npm run build`, publish directory
   `dist`.

Both also support dragging a local `dist/` folder (after `npm run build`)
straight into their dashboard for a one-off deploy.
