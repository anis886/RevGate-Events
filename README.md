# REVGATE EVENTS — Angular 21 frontend

A standalone project based on the provided 1536 × 864 homepage reference. It does not modify or require your existing REVGATE website.

## Run locally

Requires Node.js 22.12+ (Node 22 LTS recommended) and npm.

```bash
npm install
npm start
```

Open http://localhost:4200. To generate a production build:

```bash
npm run build
```

The production files are emitted in `dist/revgate-events/browser`. Configure your web host to serve `index.html` for client-side Angular routes. For a subdirectory deployment set the Angular base href (e.g. `npm run build -- --base-href /revgate-events/`).

## Features

- Standalone Angular components, SCSS, Bootstrap 5.3, Bootstrap Icons, Router and Signals.
- Responsive header, category filters, event search, carousel, event details, gallery routes, ticket information and native video dialog.
- Home layout: header → hero → event categories → upcoming events → community gallery → statistics.
- Desktop carousel shows five cards, with cyclic rotation when all are visible. Tablet/mobile carousel scrolls horizontally.
- Reduced-motion styling, semantic navigation, visible focus states and labeled controls.

## Content and assets

- `src/app/data/content.ts`: editable event dates, categories, images, gallery, social URLs and statistics.
- `src/app/models/content.ts`: TypeScript interfaces.
- `public/assets/images/{hero,events,gallery,logos}`: individual replaceable visual assets, extracted/cleaned from the provided reference. These are low-resolution mock assets, not original event photography. Replace with licensed full-resolution images before launch. The hero crop includes event-stage signage; webpage copy is rendered separately in HTML.
- `public/assets/video/story-preview.mp4`: temporary seven-second still-image preview, not actual footage. Replace with official story video.
- Google Fonts Barlow and Inter load from Google when available; system fonts are the fallback.
- The event dates, descriptions and statistics are illustrative. The reference dates have passed. Confirm or replace before publishing. Social profile URLs, contacts and partner details are not provided. Ticket page is informational only; no payment, registration, or backend is implemented.
- Secondary routes are functional lightweight demo pages, not separately supplied design references.

## Verification status

The sandbox has Node 22.16 and npm 10.9, but cannot resolve the npm registry (`EAI_AGAIN`). Angular dependencies are not preinstalled. Dependency installation and a real Angular compilation/browser verification therefore cannot be completed here. See `VERIFICATION.md` for actual commands and checks. Run `npm install` and `npm run build` in a network-enabled environment before deploying.
"# RevGate-Events" 
