# The Art of Becoming

An interactive multilingual personal website developed by Almas Ayana, a third-year Information Systems student at Kazakh-British Technical University (KBTU), as part of the Software Engineering course.

## Project Overview

The website combines cinematic storytelling, editorial design and interactive web elements to present my educational background, academic projects, personal interests, university involvement and future aspirations.

The project was initially developed using AI-assisted development with Lovable.

## Features

- Seven cinematic chapters
- Interactive perspective selector
- Interactive knowledge graph
- Film-inspired academic project posters
- Interactive filmstrip presenting personal interests
- Interactive future goals
- English, Russian and Kazakh language support
- Chapter navigation and progress indicator
- Responsive design

## Technology Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- HTML5 and CSS3
- SVG animations
- Git and GitHub

## Installation

Clone the repository:

```bash
git clone https://github.com/almasayana/the-art-of-becoming.git
cd the-art-of-becoming
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```


## Production Build

From the project root, generate the prerendered production files:

```bash
npm run build
```

The exact static deployment directory is **`.output/public/`**. It contains `index.html`, bundled JavaScript and CSS in `assets/`, both optimized portrait WebPs, `favicon.ico`, and `robots.txt`.

The build also generates server-side output, which is not required for this single-page prerendered website and must not be uploaded to InfinityFree.

Preview the static production build locally:

```bash
npx serve .output/public
```

## Deployment

The website is designed for static hosting on InfinityFree.

1. Install dependencies with `npm install`, then run `npm run build`.
2. Confirm that `.output/public/index.html` and both `.output/public/assets/ayana-portrait-*.webp` files exist.
3. Upload the contents of `.output/public/`, not the enclosing directory, to the domain's `htdocs/` directory using InfinityFree's file manager or FTP. Preserve the `assets/` folder and all filenames. The generated `_headers` file is not required for InfinityFree.
4. Remove any default hosting index page that would take precedence over `index.html`.
5. Enable HTTPS for the domain and open its root URL. The site uses root-relative asset URLs, so deploy at the domain root, not a subfolder.
6. Verify the portrait, seven chapter links, Chapter Index search, perspective controls, projects, filmstrip, envelopes, and English, Russian and Kazakh language switching. Refresh to check the remembered language.

No Node.js process, server output, database, or API is required on InfinityFree.

Google Fonts remains an external stylesheet/font service; system fonts are the fallback when it is unavailable. GitHub links open external sites.

The prerendered HTML uses English metadata; the document title and description switch to the selected language after JavaScript runs. Social crawlers that do not run JavaScript see the English metadata.


## Tests

Run the available automated tests with capped workers:

```bash
npm run test -- --maxWorkers=2
```

## Privacy

The website does not require registration or collect personal information through forms. Browser storage may be used to remember language preferences.

## Author

Almas Ayana

GitHub: https://github.com/almasayana
