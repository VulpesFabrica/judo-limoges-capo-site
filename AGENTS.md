# CAPO Judo Limoges

## 1. Project overview

CAPO Judo Limoges is the official website of a judo club based in Limoges, France, founded in 1961.

The website presents the club, its history, board members, instructors, dojos, class schedules, competitions, sporting results, registration information and news.

- Framework: Astro 7.x (verify the installed version in `package.json`).
- Languages: Astro, TypeScript, JavaScript, CSS and Markdown.
- Hosting: Netlify.
- Rendering: static site generation.
- Package manager: npm.
- Website: https://judo-limoges.fr/

The project must remain simple, lightweight, maintainable and accessible. Do not introduce unnecessary architectural complexity.

## 2. General development rules

- Inspect the existing implementation before making changes.
- Follow existing architecture, naming, formatting and coding conventions.
- Prefer small, focused changes over broad refactoring.
- Reuse existing components, styles and utilities before creating new ones.
- Do not modify unrelated files or remove existing functionality without an explicit request.
- Do not introduce dependencies, frameworks, integrations or major version upgrades without a demonstrated need and prior approval.
- Prefer native Astro, HTML and CSS capabilities over JavaScript solutions.
- Preserve existing user changes and never overwrite unrelated work.
- Use English for technical identifiers and documentation; use French for all public-facing content.
- Do not invent club information, dates, prices, results or contact details. Clearly identify placeholders when information is missing.

## 3. Project architecture

The following tree describes the intended architecture. Inspect the repository for exact existing filenames and routes before making changes.

```text
/
├── AGENTS.md
├── README.md
├── package.json
├── astro.config.mjs
├── public/
│   ├── images/
│   └── pdf/
└── src/
    ├── components/
    │   ├── Header.astro
    │   ├── Footer.astro
    │   ├── Hero.astro
    │   ├── Section.astro
    │   ├── Card.astro
    │   └── Button.astro
    ├── layouts/
    │   └── Layout.astro
    ├── pages/
    │   ├── index.astro
    │   ├── contact.astro
    │   ├── cours-horaires.astro
    │   ├── le-club/
    │   │   ├── index.astro
    │   │   └── ...
    │   └── actualites/
    │       ├── index.astro
    │       └── [slug].astro
    ├── content/
    │   └── actualites/
    │       └── *.md
    ├── content.config.ts
    ├── styles/
    │   ├── global.css
    │   ├── layout.css
    │   └── components/
    └── utils/
        └── date.*
```

Do not reorganize directories or rename existing routes merely to match this illustrative tree.

### Pages and routing

- Use Astro file-based routing under `src/pages/`.
- Use lowercase, kebab-case filenames and French public route names.
- Keep pages focused on content composition rather than reusable UI implementation.
- Use the existing main layout for public pages.
- Preserve existing URLs and update internal links if a route change is explicitly requested.

### Layout and components

- `Layout.astro`: shared document structure, metadata, header, main content, footer and global stylesheet imports.
- `Header.astro`: logo, navigation and contact action.
- `Footer.astro`: club information and secondary navigation.
- `Hero.astro`: page title, subtitle and optional slotted content.
- `Section.astro`: consistent section spacing, container and alternate background.
- `Card.astro`: reusable content container.
- `Button.astro`: consistent action links or buttons according to their purpose.

Inspect component props and slots before using or changing them. Preserve backward compatibility where practical. Define typed props for new components. Do not duplicate shared layout markup in individual pages.

## 4. Styling and responsive design

Use plain CSS and the existing design system. Do not introduce Tailwind, Bootstrap, CSS-in-JS or another styling framework without approval.

- `src/styles/global.css`: CSS custom properties, resets and global defaults.
- `src/styles/layout.css`: containers, sections, grids and shared layout rules.
- `src/styles/components/`: dedicated stylesheets for components and feature-specific styles.
- Import shared stylesheets through the existing layout using Astro imports. Do not add a redundant `<link>` pointing to a stylesheet under `src/`.
- Keep selectors scoped appropriately and avoid unintended global overrides.
- Prefer existing classes, CSS variables, Flexbox and Grid. Avoid inline styles and unnecessary `!important` declarations.

Preserve the existing brand palette:

```css
:root {
    --color-primary: #161D72;
    --color-accent: #F5D90A;
    --color-bg-soft: #F6F7FB;
    --color-text: #1A1A1A;
}
```

Reuse any additional tokens already defined in the repository. Maintain the blue and yellow club identity, restrained visual effects and consistent spacing.

The website must remain usable on desktop, tablet and mobile. Preserve the existing responsive breakpoint conventions (including 900px where applicable). Navigation must remain visible and usable on small screens; use the existing vertical arrangement rather than hiding it. Preserve the footer-at-bottom layout on short pages without covering content.

## 5. Astro best practices

- Follow the official documentation for the installed Astro version: https://docs.astro.build/.
- Use Astro components, props and slots for reusable static UI.
- Prefer build-time rendering; add browser-side scripts only when interaction requires them.
- Keep frontmatter code separate from client-side code.
- Use TypeScript types and inference; avoid `any` and unsafe casts.
- Do not use deprecated APIs or legacy compatibility mechanisms as a workaround for migration issues.
- Keep the static deployment model unless explicitly asked to change it.
- Verify version-specific APIs against official documentation before proposing migrations or fixes.

## 6. Content collections and news

News is maintained through Markdown files in `src/content/actualites/`, with one file per article. Do not hardcode individual news articles into the listing page.

Use the modern Astro Content Layer API. The collection configuration belongs in `src/content.config.ts`, not `src/content/config.ts` or the repository root.

The intended configuration uses an explicit filesystem loader:

```ts
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const actualites = defineCollection({
    loader: glob({
        pattern: "**/*.md",
        base: "./src/content/actualites"
    }),
    schema: z.object({
        title: z.string(),
        date: z.coerce.date(),
        excerpt: z.string(),
        image: z.string().optional(),
        featured: z.boolean().default(false)
    })
});

export const collections = { actualites };
```

Adapt this reference to the actual repository and installed Astro version rather than blindly replacing working code.

- Retrieve articles using `getCollection("actualites")` and use `CollectionEntry<"actualites">` when explicit typing is needed.
- Use `post.id` for routes generated from the modern glob loader, rather than legacy `post.slug`.
- Use `getStaticPaths()` for static article pages and `render(post)` from `astro:content` with `<Content />` for Markdown rendering.
- Do not render raw Markdown with `set:html={post.body}`.
- Keep listing and detail routes consistent. If nested article IDs are introduced, review whether a rest-parameter route is needed.
- Prefer newest-first ordering and reuse the existing French date formatter; ensure it supports the schema's `Date` values.
- Keep a genuine empty state when no articles exist. Do not create fake articles to simulate an empty collection.
- Preserve the existing card layout, with the date at the bottom left and article action at the bottom right.

Example article:

```md
---
title: "Rapport de l'assemblée générale 2026"
date: "2026-06-19"
excerpt: "Assemblée générale de la section judo du CAPO."
---

Contenu de l'article.

[Consulter le rapport](/pdf/rapport_ag_2026.pdf)
```

Prefer Markdown syntax for editorial content. Use minimal HTML only when needed, such as links opening in a new tab.

When a collection is empty, inspect the configuration, loader, source path and generated entries before assuming a cache issue. Do not repeatedly move configuration files or reinstall dependencies without evidence.

## 7. Static assets

- Store public images in `public/images/` and downloadable documents in `public/pdf/`.
- Reference these assets using root-relative URLs, e.g. `/images/logo-capo.png` or `/pdf/rapport_ag_2026.pdf`.
- Never include `/public/` in browser-facing URLs.
- Preserve filename casing for compatibility with Netlify's Linux build environment.
- Keep images responsive, preserve their aspect ratio and provide meaningful alternative text.
- Optimize large images when appropriate without unnecessarily replacing original assets.
- Use normal links for PDF documents; JavaScript is not required to open them in the browser.
- For links explicitly intended to open a new tab, use `target="_blank"` and `rel="noopener"`.

## 8. Accessibility, SEO and content quality

- Use semantic HTML, logical heading hierarchy and meaningful link labels.
- Use links for navigation and buttons for actions.
- Preserve keyboard navigation, visible focus states and sufficient color contrast.
- Use semantic lists and tables, including appropriate table headers.
- Keep page titles descriptive and unique; preserve French document language (`lang="fr"`).
- Keep French spelling, typography and date formatting consistent.
- Avoid publishing personal or sensitive information without authorization, particularly information about minors.

## 9. Security and hosting

The website is publicly accessible and the repository is public.

- Never commit credentials, tokens, passwords or other secrets.
- Treat all static HTML, public assets and bundled client-side JavaScript as publicly accessible.
- Do not treat hidden routes, `noindex`, client-side role checks or local storage as access control.
- Keep private Google Drive or Google Sheets documents protected by their own sharing permissions.
- The private club area and Netlify Identity integration are currently deferred. Do not reintroduce authentication or a backend unless explicitly requested.
- Do not change Netlify configuration, deployment settings or environment variables without a relevant request.

## 10. Tests and validation — explicit authorization required

**Do not create, generate, update or run automated tests unless the user explicitly requests it.**

This applies to unit, integration, end-to-end, snapshot and other automated tests, as well as test frameworks, fixtures and test infrastructure.

- Do not run `npm test`, Vitest, Jest, Playwright, Cypress or equivalent commands without an explicit request.
- A request to implement a feature, fix a bug or refactor code does not constitute permission to create or execute tests.
- A request to create tests does not automatically authorize running them, and vice versa.
- Do not add test dependencies or configure CI testing without approval.

Non-test validation, such as `npm run build`, `npx astro sync` or `npx astro check`, is allowed when relevant to the task, provided it does not indirectly execute tests. Inspect package scripts before running them. Do not install additional tooling automatically if a check requires it.

If validation cannot be performed, report that limitation. Never claim that tests or checks passed unless they were actually executed successfully.

## 11. Commands

Run commands from the repository root. Use syntax compatible with the current operating system and shell (including Windows PowerShell when applicable).

| Command | Purpose |
| --- | --- |
| `npm install` | Install project dependencies when needed |
| `npm run dev` | Start the local development server |
| `npm run build` | Generate the static production website |
| `npm run preview` | Preview the production build |
| `npx astro sync` | Synchronize Astro-generated types and content configuration |
| `npx astro check` | Run Astro diagnostics if the required tooling is installed |

Preserve the lockfile. Do not delete `node_modules`, caches or the lockfile as a routine troubleshooting step. Do not upgrade dependencies implicitly.

## 12. Expected workflow

1. Inspect relevant files, existing conventions and the current repository state.
2. Identify the smallest coherent implementation that satisfies the request.
3. Reuse existing components, styles and utilities.
4. Implement the requested changes without unrelated modifications.
5. Perform relevant non-test validation when appropriate; create or execute tests only with explicit authorization.
6. Summarize changed files, important decisions, validation actually performed and any remaining limitations.

Ask for clarification when a decision would materially change the architecture, security model or public content. Otherwise, follow existing conventions and keep the implementation straightforward.

The priority is a reliable, maintainable static website, not architectural sophistication.

