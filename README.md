<div align="center">
<h1>Portfolio</h1>
</div>

<img src="docs/portada-min.webp" alt="Preview of the portfolio" />

A fast, accessible and bilingual personal portfolio built with Astro and Tailwind CSS. Pages are pre-rendered as static HTML, and JavaScript is only loaded for the theme toggle and the contact dialog.

## Stack

- [Astro](https://astro.build/) - static site generation with no client-side runtime by default.
- [Tailwind CSS](https://tailwindcss.com/) - utility-first styling through its official Vite plugin.
- [astro-icon](https://astro-icon.dev/) - optimized local SVG icons from Iconify.
- [EmailJS](https://www.emailjs.com/) - contact form delivery without a backend.
- [TypeScript](https://www.typescriptlang.org/) - typed i18n dictionaries and client modules.

## Requirements

- Node.js 22.23.4 or newer
- npm

## Getting started

```bash
npm install
cp .env.example .env
npm run dev
```

The development server runs at `http://localhost:4321`.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server on port 4321. |
| `npm run build` | Generate the static site in `dist/`. |
| `npm run preview` | Preview the production build locally. |
| `npm run check` | Type-check `.astro` and TypeScript files. |
| `npm run lint` | Lint the source code with ESLint. |

## Environment variables

Set these variables both in `.env` and in your deployment provider:

```text
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

The EmailJS template must use `from_name`, `from_email` and `message` as variables. These values are public by design; never put private credentials in `VITE_*` variables.

## Routes and translations

Every language has its own URL: `/en/` and `/es/`. The root path `/` redirects to `/en/` (configured in `vercel.json`). Translation dictionaries live in `src/i18n/en.json` and `src/i18n/es.json`, and are accessed through the typed `t()` helper.

## Project structure

```text
src/
  components/   Presentational Astro components grouped by feature
  i18n/         Dictionaries, language detection and route helpers
  layouts/      Shared HTML layout and metadata
  lib/          Framework-agnostic modules (site data, theme, contact form)
  pages/        File-based routes and SEO endpoints
  styles/       Global CSS and Tailwind theme
```

## Deployment

The project is a static site deployed on Vercel. No Docker configuration is required: Vercel runs `npm run build` and serves `dist/`.

## License

[MIT](LICENSE.txt)
