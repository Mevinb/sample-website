# Prime Axis Solutions

A five-page consultancy website built with Next.js, TypeScript, Tailwind CSS, Three.js / React Three Fiber and GSAP.

## Run

Requires Node.js 22+ and pnpm. No API keys are required.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000. For production: `pnpm build` then `pnpm start`.

## Design and content

The site uses the supplied Prime Axis compass logo, its deep teal palette, white surfaces, silver details and self-hosted DM Sans typography. It follows the `frontend-design` and `design-taste-frontend` skills. The design places the business offer, service navigation and consultation action ahead of any decorative experience.

The home page has one integrated animated studio compass. There is no automatic intro dialog, session entrance gate, artificial scroll runway or repeated four-chapter animation. Content uses normal scrolling. The model floats gently and responds to scrolling inside its own panel, with a visible pause control. Mobile rendering is capped at DPR 1.1; hidden/offscreen canvases suspend the ambient clock. Reduced motion, unavailable WebGL and graphics context loss retain the loaded static poster.

Pages:

- `/`: business offer, client businesses, finance/setup expertise, Academy, process and webinar.
- `/consulting`: six-service directory, deliverables and service-specific enquiries.
- `/academy`: 30 live sessions, six curriculum modules, ₹25,000 programme, ₹99 introductory webinar.
- `/about`: firm story, Eldhose George's operating background, mission and values.
- `/contact`: conditional consulting / Academy / webinar enquiry preview and office details.

`src/lib/content.ts` contains factual company information, services, curriculum, fees and FAQs. `src/lib/clients.ts` lists the eight supplied client logos. Each client logo opens an accessible larger preview. No review quotations, names, ratings or project results were invented.

`src/app/globals.css` defines the shared design and home page; `src/app/interior.css` defines inner-page compositions. `src/components/landing-hero.tsx` controls the integrated model, and `hero-compass-scene.tsx` provides its Three.js scene.

## Demo boundaries

The enquiry form validates locally and displays a preview. It makes no submission request, sends no email, processes no payment and stores no personal data. `/contact?type=consulting&service=dpr` preselects the relevant service. Categories are `consulting`, `academy`, `webinar`; valid service IDs are in the content module. Website review routes remain noindex.

Original client uploads, the PDF brief, dependency/build directories, screenshots, recordings and test artifacts are excluded from Git. Only reviewed website artwork is published.

Phone number, precise office map pin, founder photograph, webinar/batch dates, approved policies and live registration/payment integrations still await the client.

## Verification and captures

```bash
pnpm typecheck
pnpm build
pnpm exec playwright install chromium --only-shell
pnpm test:e2e
```

With the server running, `pnpm capture` records desktop/mobile page screenshots and updates the actual-scene poster `public/images/hero-compass.webp`. `pnpm capture:film` records the integrated hero motion. Outputs stay under ignored `artifacts/`. `pnpm review:performance` collects local laboratory metrics. Scripts and tests accept `PREVIEW_URL` for another port.

See `VERIFICATION.md` for the checks actually completed and their limits.
