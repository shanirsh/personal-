# shan irshad — portfolio

Single-page portfolio built with React and Vite: an ivory paper background, a coastal landscape that fades in at the bottom of the page, a pixel crow perched on the name, and a particle field that forms each company's logo when its link is hovered.

## editing

- `src/App.jsx` holds the page, including the intro copy and links.
- `src/data/portfolio.js` holds the projects list and the writing list. The writing section appears once `writing` has entries.
- `src/ui/PaperAtmosphere.jsx` draws the hover particles; logos come from `public/images/`.
- `src/styles/main.css` holds all styles.

## scripts

- `npm run dev` starts the local development server.
- `npm run lint` runs ESLint.
- `npm run build` builds the site into the repository root, which is what gets published.
