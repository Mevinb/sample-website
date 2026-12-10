# Prime Axis Solutions

A local, five-page consultancy website demo built with Next.js, TypeScript, Tailwind CSS, Three.js / React Three Fiber and GSAP. All page content is pre-rendered. The 3D scene loads separately on the home page.

## Run

Requires Node.js 22+ and pnpm. No API keys or environment variables are required.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000. To run the production build:

```bash
pnpm build
pnpm start
```

## Pages and demo behaviour

- `/`: consultancy introduction, four-stage 3D narrative, advisory/academy overview and client sectors.
- `/consulting`: six service accordions and service-specific enquiry links.
- `/academy`: 30-session curriculum, ₹25,000 programme, ₹99 introductory webinar, interactive highlights and registration previews.
- `/about`: company story, mission, founder profile and values.
- `/contact`: conditional consulting, academy and webinar enquiry preview.

`/contact?type=consulting&service=dpr` preselects the relevant service. Valid categories are `consulting`, `academy`, `webinar`. Valid service IDs are in `src/lib/content.ts`; invalid values fall back to consulting / no selected service.

Forms validate locally and display a clearly labelled preview. They do not call an API, send email, save enquiry data or process payments. Before JavaScript starts, the form fieldset is disabled. Entered values are transient React/DOM state only. The intro stores one non-personal session flag (`prime-axis:intro-seen`) to remember dismissal. The supplied email links open the visitor's mail application deliberately.

All routes are marked **noindex, nofollow** for client review. The review build is hosted on Vercel through the connected GitHub repository.

## Content and design

The site now follows the actual Prime Axis compass identity: deep teal (`#145461`), blue-green (`#327b86`), silver (`#acbac2`) and cool white (`#f3f8f9`). The supplied artwork is preserved in `public/brand/prime-axis-logo.png`; CSS frames the original compass mark for horizontal header/footer lockups. The favicon is a resized compass crop. `src/components/brand-logo.tsx` centralises logo use.

The logo-led redesign covers every page: a new home services overview, consultancy orientation diagram, Academy hero/curriculum, About brand story, Contact layout and mobile forms. `src/app/globals.css` supplies the shared system; `src/app/interior.css` contains inner-page layouts. The repeated stock planning image has been removed from page layouts.

`src/lib/content.ts` holds company information, services, curriculum, FAQ answers and prices. The supplied PDF remains the factual content source; user decisions take precedence for ₹99 webinar pricing and demo-only submissions.

### Client showcase

The eight client logos supplied by the user appear in an interactive client wall on Home. Each opens a larger accessible dialog. `src/lib/clients.ts` defines the artwork and visible brand names. Full artwork and its own colours/backgrounds are preserved in optimised WebP copies under `public/clients/`. No quotations, ratings, people or results were invented. One emblem contains no readable business name, so it is identified generically.

Original uploads and local review screenshots stay excluded from Git; only reviewed public logo copies are published.

### Scroll-controlled cinematic and mobile layout

- First home-page visit opens a usable consultancy landing screen with visible service information, direct Explore Services / Book a Consultation links, and an optional scroll-controlled Three.js introduction: a camera journey around a faceted teal-and-silver compass, northeast arrow and assembling compass ring. Native scrolling drives it forward or backward; it does not autoplay.
- Mouse wheel, trackpad, keyboard Page Down and touch swipes control a real scroll container. A sticky stage renders the perspective-camera sequence. The ending offers “Enter the website”; “Skip intro” and Escape work throughout.
- Dismissal is remembered for the browser tab. “Explore the 3D intro” reopens it. Storage failures do not prevent entry.
- Desktop home content retains its scroll-linked sculpture with camera movement and explicit rotate controls.
- Mobile home content uses a compact model with four tappable stages, not a long pinned story. The stage buttons support keyboard arrows, Home and End.
- Mobile typography, service accordions, forms, footers and touch targets have dedicated layouts. A fixed enquiry CTA is shown except on the contact page.
- Mobile rendering caps DPR at 1.2, uses a 64px intro environment, fewer particles/ring segments, and 512px home-scene shadows. Only one canvas is mounted while the intro is open. A separate ambient clock adds gentle object drift without advancing the scroll story. Ambient frames are requested at 24 FPS for smaller canvases and 30 FPS for larger ones; it stops while offscreen, in a hidden tab or paused.
- Pause controls are available in the intro and on the home model, including mobile. Scroll cues animate gently while copy and action buttons stay fixed.
- Reduced motion and unavailable WebGL bypass the intro; context loss releases the dialog. The main site retains its static sculpture fallback. No sound or external video download is required.
- `public/images/scene-poster.webp` is captured from the actual home scene. Regenerate it with `pnpm capture` when geometry changes.

## Checks

```bash
pnpm typecheck
pnpm build
pnpm exec playwright install chromium --only-shell
pnpm test:e2e
```

The Playwright suite runs against a production server, starting it when no server is already available. It covers routes, links, image loading, responsive widths, mobile navigation, service preselection, validation, local-only submission, registration prices, modal focus, carousel/accordion keyboard interaction, reduced motion, WebGL loss and axe accessibility checks. The cinematic suite additionally verifies bidirectional scrubbing, stationary story progress without scrolling, visible idle object motion, pause/resume, keyboard/touch input, skip/replay, context loss, storage failure and portrait layout.

`pnpm capture` saves representative screenshots under `artifacts/` and the sculpture fallback. Use `pnpm review:performance` for local laboratory navigation/layout metrics. See `VERIFICATION.md` for the actual verified results and limits.

## Before a live release

The following remain intentionally unconfigured because they were absent from the brief or excluded from the approved demo:

1. Founder portrait and any approved company photography (the official logo is now installed).
2. Telephone/WhatsApp number, complete postal address and exact office map pin.
3. Confirmed webinar/batch dates and approved enrolment/EMI/referral details.
4. Live Google Forms or a chosen enquiry backend, registration and payment links.
5. Approved privacy, terms and refund copy; placeholder policy dialogs must be replaced.
6. Hosting/domain configuration and the explicit decision to remove noindex.
7. Real-device mobile and Safari testing before a public launch.

No credentials, payment integration, analytics or backend data storage are included.

## Review the cinematic

Run `node scripts/capture-film.mjs` with the local server running to record desktop/mobile scroll-through videos and screenshots under `artifacts/cinematic/`. Review scripts and Playwright accept `PREVIEW_URL` for an existing server on another port.

The baseline website was pushed to `Mevinb/sample-website` before the cinematic work. Client PDFs and local screenshots/test recordings remain excluded from Git.
