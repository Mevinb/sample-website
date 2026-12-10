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

Forms validate locally and display a clearly labelled preview. They do not call an API, send email, save data or process payments. Before JavaScript starts, the form fieldset is disabled. Entered values are transient React/DOM state only. The supplied email links open the visitor's mail application deliberately.

All routes are marked **noindex, nofollow** for client review. Public deployment is not part of this delivery.

## Content and design

`src/lib/content.ts` holds company information, services, curriculum, FAQ answers and prices. Route files contain the page-level editorial copy. `src/app/globals.css` defines the responsive navy, cool-white and gold design system. Manrope is self-hosted through the installed Fontsource package; icons are Phosphor.

The supplied PDF is the content source. The user's later decisions take precedence: the introductory webinar is ₹99, submissions are demo-only, and food-processing/manufacturing visuals are excluded. Food/agro references remain only as factual service/sector and founder-background copy from the brief.

The Three.js sculpture is abstract business planning: layered documents, ascending columns and an axis ring. There are no factories or production lines. The planning photograph is AI-generated illustrative imagery, not the firm's office or a client facility. The monogram is a proposed identity; the founder portrait remains explicitly pending.

### Animation and fallback

- A single home-page canvas and GSAP timeline link the idea, blueprint, capital and enterprise chapters.
- Native page scrolling is preserved. Desktop uses a sticky scene; mobile has a compact sticky scene with no pointer requirement.
- Rendering is on demand; geometry updates request frames only during scroll transitions and pointer response. DPR is capped at 1.5.
- Pause/resume and skip controls are available. Reduced motion, missing WebGL and context loss reveal a static render of the same model.
- The `public/images/scene-poster.webp` fallback is captured from the actual Three.js scene. Recreate after geometry/camera changes with `pnpm capture` while the server is running.

## Checks

```bash
pnpm typecheck
pnpm build
pnpm exec playwright install chromium --only-shell
pnpm test:e2e
```

The Playwright suite runs against a production server, starting it when no server is already available. It covers routes, links, image loading, responsive widths, mobile navigation, service preselection, validation, local-only submission, registration prices, modal focus, carousel/accordion keyboard interaction, reduced motion, WebGL loss and axe accessibility checks.

`pnpm capture` saves representative screenshots under `artifacts/` and the sculpture fallback. Use `pnpm review:performance` for local laboratory navigation/layout metrics. See `VERIFICATION.md` for the actual verified results and limits.

## Before a live release

The following remain intentionally unconfigured because they were absent from the brief or excluded from the approved demo:

1. Official logo, founder portrait and any approved company photography.
2. Telephone/WhatsApp number, complete postal address and exact office map pin.
3. Confirmed webinar/batch dates and approved enrolment/EMI/referral details.
4. Live Google Forms or a chosen enquiry backend, registration and payment links.
5. Approved privacy, terms and refund copy; placeholder policy dialogs must be replaced.
6. Hosting/domain configuration and the explicit decision to remove noindex.
7. Real-device mobile and Safari testing before a public launch.

No credentials, payment integration, analytics or backend data storage are included.
