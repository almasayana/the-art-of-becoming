# Project Instructions

## Scope

The Art of Becoming is a static multilingual personal website presenting my education, academic projects, interests, extracurricular activities and future aspirations.

The website must support English, Russian and Kazakh. No backend, authentication or database is required.

## Development Commands

- `npm install` — install dependencies.
- `npm run dev` — start the development server.
- `npm run build` — generate production files.
- `npm run preview` — preview the production build.

## Coding Conventions

- Use React, TypeScript, semantic HTML and maintainable CSS.
- Use reusable components.
- Separate content and translations from presentation where practical.
- Maintain consistent naming and formatting.
- Preserve responsive layouts and keyboard accessibility.
- Do not introduce unnecessary dependencies, fabricated information or exposed credentials.
- Keep hero image variants in public/assets with root-relative URLs so the static hosting export contains the portrait.
- Keep language validation and guarded browser storage in src/lib/language.ts so unavailable storage cannot break language switching.
- Use the existing Radix dialog primitive for the Chapter Index so focus trapping and Escape handling remain accessible.
- Keep prerendered metadata English and update it from the selected language after hydration; a single static document cannot vary by browser preference before JavaScript runs.

## Acceptance Criteria

- AC-01: Personal introduction and educational information are accessible.
- AC-02: Interactive subject selection displays the corresponding description.
- AC-03: Academic projects, interests, extracurricular activities and future plans are presented accurately.
- AC-04: Language switching updates essential content without losing the current section.
- AC-05: Professional contact links and the privacy statement are accessible.
- AC-06: Navigation and the Chapter Index work on desktop and mobile.
