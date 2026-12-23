<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://astro.build/assets/press/astro-icon-light.png" />
  <source media="(prefers-color-scheme: light)" srcset="https://astro.build/assets/press/astro-icon-dark.png" />
  <img height="72" width="57" src="https://astro.build/assets/press/astro-icon-dark.png" alt="Astro logo" />
</picture>

# Astro Landing Page

A simple, responsive landing page template built with [Astro](https://astro.build) and [Tailwind CSS v4](https://tailwindcss.com).

**[Live Demo](https://astro-moon-landing.netlify.app/)** · **[Quick Start](#quick-start)** · **[Customization](#customization)** · **[Commands](#commands)**

[![Built with Astro](https://astro.badg.es/v2/built-with-astro/small.svg)](https://astro.build)
![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)

<br />

<a href="https://astro-moon-landing.netlify.app/">
  <img src="public/social.jpg" alt="Astro Landing Page hero section" width="800" />
</a>

</div>

<details>
<summary><strong>Full-page preview (dark &amp; light mode)</strong></summary>

<br />

![Full-page dark and light screenshots of Astro Landing Page](screenshots.jpg)

</details>

## Features

|                             |                                                                                                                                                                                                 |
| :-------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 💨 **Tailwind CSS v4**      | Configured via `@tailwindcss/vite` with a fluid `clamp()` typography scale.                                                                                                                     |
| 🎨 **CSS-variable theming** | Semantic color tokens in `src/styles/theme.css` mapped to Tailwind utilities in `src/styles/index.css`.                                                                                         |
| 🌙 **Light & dark mode**    | Follows `prefers-color-scheme`, saves user preference in `localStorage`, and initializes inline to avoid a theme flash.                                                                         |
| 📱 **Responsive design**    | Adapts layout, images, and typography across screen sizes.                                                                                                                                      |
| 🔤 **Self-hosted fonts**    | Loads `Inter` via Astro's built-in Fonts API (Fontsource).                                                                                                                                      |
| 📦 **Content Collections**  | Typed JSON entries for the showcase grid, validated with Zod (`src/content.config.ts`).                                                                                                         |
| 🧩 **Icons**                | Local SVGs and Iconify sets (`mdi`, `fa7-brands`, `line-md`) powered by [Astro Icon](https://www.astroicon.dev/).                                                                               |
| ♿ **Accessibility & SEO**  | Semantic HTML, skip-to-content link, `prefers-reduced-motion` support, canonical URL, and Open Graph / Twitter metadata.                                                                        |
| 💅 **Prettier setup**       | Pre-configured with [prettier-plugin-astro](https://github.com/withastro/prettier-plugin-astro) and [prettier-plugin-tailwindcss](https://github.com/tailwindlabs/prettier-plugin-tailwindcss). |

## Quick Start

Create a new project from this template using the Astro CLI:

```bash
npm create astro@latest -- --template mhyfritz/astro-landing-page
```

Or clone the repository directly:

```bash
git clone https://github.com/mhyfritz/astro-landing-page.git
cd astro-landing-page
npm install
npm run dev
```

The dev server starts at `http://localhost:4321`.

## Customization

| What to change                                | Where to look                                                                                                 |
| :-------------------------------------------- | :------------------------------------------------------------------------------------------------------------ |
| Site URL & fonts                              | [`astro.config.mjs`](astro.config.mjs)                                                                        |
| Light & dark theme colors                     | [`src/styles/theme.css`](src/styles/theme.css)                                                                |
| Tailwind theme & fluid type scale             | [`src/styles/index.css`](src/styles/index.css)                                                                |
| Global styles & content backdrop              | [`src/styles/global.css`](src/styles/global.css)                                                              |
| Page title, description & Open Graph defaults | [`src/layouts/Layout.astro`](src/layouts/Layout.astro)                                                        |
| Page layout & sections                        | [`src/pages/index.astro`](src/pages/index.astro) and [`src/components/`](src/components/)                     |
| Showcase entries                              | [`src/content/showcase/`](src/content/showcase/) (schema in [`src/content.config.ts`](src/content.config.ts)) |

## Commands

| Command             | Action                                                    |
| :------------------ | :-------------------------------------------------------- |
| `npm install`       | Install dependencies                                      |
| `npm run dev`       | Start local dev server at `localhost:4321`                |
| `npm run build`     | Build production site to `./dist/`                        |
| `npm run preview`   | Preview the production build locally                      |
| `npm run check`     | Run Astro and TypeScript type checks                      |
| `npm run format`    | Format code with [Prettier](https://prettier.io/)         |
| `npm run astro ...` | Run Astro CLI commands (e.g. `astro add`, `astro --help`) |
| `npm run clean`     | Remove `dist`, `.astro`, and `node_modules`               |

## Credits

- **Astronaut image**: originally from `withastro/astro-og-image` (repository no longer available)
- **Moon image**: [NASA on Unsplash](https://unsplash.com/@nasa)
- **Copy & showcase data**: adapted from official Astro sources, including the [Introducing Astro](https://astro.build/blog/introducing-astro/) blog post and [withastro/astro.build](https://github.com/withastro/astro.build)

## License

[MIT](LICENSE)
