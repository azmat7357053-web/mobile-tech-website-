# MobiTech

MobiTech is a React single-page application built with Vite and React Router.

## Development

```sh
npm install
npm run dev
```

## Scripts

- `npm run dev` starts the Vite development server.
- `npm run build` creates the production build in `dist/`.
- `npm run preview` serves the production build locally.
- `npm run lint` checks the React source files.

## Project structure

- `public/` contains static public files such as the favicon.
- `src/assets/` contains imported image assets.
- `src/components/layouts/` contains shared site layout components.
- `src/components/pages/` contains the home, about, contact, sign-in, and registration pages.
- `src/components/views/home/` contains reusable home-page sections.

## Routes

- `/` — Home
- `/about-us` — About
- `/contact-us` — Contact
- `/login` — Sign in
- `/register` — Register

The GitHub Pages deployment is built from `main` with the repository base path and hash-based routing, so direct navigation works on the project site.
