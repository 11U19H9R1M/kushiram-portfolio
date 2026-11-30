# Kushiram Gadde — Portfolio Workstation

A responsive, multi-page React and Vite portfolio styled as a developer operating system. It uses a dark terminal interface, electric green HUD details, a lazy-loaded Three.js workstation, route transitions, and reduced-motion support.

## Run locally

```sh
npm install
npm run dev
```

Production build and lint:

```sh
npm run build
npm run lint
```

## Routes

- `/` — boot sequence, hero dashboard, terminal log, module dock, featured projects
- `/about` — developer profile, career objective, education, learning areas
- `/skills` — programming, frontend, backend, database, AI, and tools
- `/projects` — searchable and technology-filterable project lab
- `/projects/:slug` — project case study, feature list, technology inventory, and link status
- `/experience` — internship and education timeline
- `/achievements` — résumé-listed certifications, milestones, and public profiles
- `/activity` — verified portfolio counts and GitHub/LeetCode connection status
- `/resume` — résumé summary preview and original PDF download
- `/contact` — validated contact form, social links, and local portfolio assistant

## Interactions

- Open the command terminal with `Ctrl+K`; use `help`, arrow-key history, and `Tab` completion.
- Expand the terminal to full screen with its window control.
- The home workstation animates its code display, developer hands, lighting, and camera. Rendering pauses when it is out of view; unsupported browsers get a labeled static fallback.
- Drag, resize, minimize, maximize, close, and restore the home terminal window.
- Right-click the page for quick navigation and copy actions.
- Enter `matrix` or `sudo reveal` in the terminal for the hidden developer profile sequence. The Konami key sequence triggers a discovery toast.
- Project search and stack filters are available on `/projects`.

## Portfolio data

Update `src/data/portfolio.js` to change profile details, links, skills, experience, certifications, and project records. The résumé is stored at `public/Kushiram-Gadde-Resume.pdf`.

Project case-study pages use only the supplied descriptions, feature lists, and technology names. They explicitly mark architecture and challenge notes as unavailable when no source details exist. GitHub and LeetCode metrics remain disconnected until their profile URLs and a data source are configured. The contact form validates locally and does not send a message. The portfolio assistant answers from local portfolio data and does not call a generative AI service.

## Structure

- `src/pages/` — route-level page compositions
- `src/components/` — navigation, terminal, overlays, project visuals, shared controls
- `src/sections/` — reusable portfolio and dashboard sections
- `src/data/portfolio.js` — editable portfolio content
- `src/styles/` — design system and animation styles
- `public/` — favicon, resume, and static files
