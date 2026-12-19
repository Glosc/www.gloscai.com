# www.gloscai.com

The Glosc AI marketing site is a React 19 + Vite + TypeScript application. It uses Tailwind CSS v4 and shadcn/ui primitives for an accessible, responsive interface.

## Local development

The repository uses Yarn.

    yarn install
    yarn dev

## Production build

The build type-checks the app, bundles the client, and pre-renders all 30 localized routes for SEO.

    yarn build
    yarn preview

The format script formats React and build files with the repository Prettier settings.

## Features

- Stitch-derived Blue Glass design system with light and dark themes
- Responsive homepage with a glass G visual and project search by organization, language, and keyword
- Public projects with a website from Glosc, GlossMod, AgentMods, and aoe-top, excluding forks and archived repositories
- GitHub refresh per organization, with the display order and offline fallback defined in `src/content/projects.json`. Project translations and icons use `organization/repository` keys.
- Privacy policy and terms in all ten languages, with a scroll-aware table of contents. Each localized page loads its own Markdown document from `src/content/legal/` and is pre-rendered for search engines.
- Localized routes for Chinese, English, Japanese, Korean, French, German, Spanish, Russian, Portuguese, and Arabic
- Browser-language detection, local theme/language preferences, canonical tags, alternate language tags, sitemap, and robots.txt
- shadcn/ui Button, Card, DropdownMenu, Input, and Skeleton components
