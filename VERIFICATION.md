# Verification — Prime Axis Solutions

Verified on 10 December 2026. This is a local client-review demo, not a production launch.

## Completed checks

- `pnpm install --frozen-lockfile`: passed.
- `pnpm typecheck`: passed; production builds also ran TypeScript successfully.
- `pnpm build`: passed. Home, Consulting, Academy, About and Contact are statically generated.
- `pnpm test:e2e`: **11 passed**, final run 18.9 seconds.
- `pnpm capture`: completed with **zero JavaScript page errors** across captured routes.
- Desktop/mobile screenshots and the model's static fallback were inspected. Food-processing images and factory visuals are absent.

## Browser coverage

The automated Chromium suite verifies:

1. All five routes, local links, loaded images and noindex metadata.
2. Service-to-contact preselection, invalid input and whitespace validation.
3. Valid enquiry preview, no submission requests, no application local/session storage, and cleared fields after reload.
4. Separate ₹25,000 programme and ₹99 webinar previews; correct enquiry category; dialog Escape and focus restoration.
5. Manual carousel navigation and keyboard-operated curriculum accordions.
6. No horizontal overflow at 360, 390, 768, 1366 and 1920px; mobile navigation, dismissal and route selection.
7. A loaded static image with reduced motion and no canvas.
8. WebGL rendering, forward scrolling, pause/resume, repeated navigation and real `WEBGL_lose_context` fallback.
9. Missing-WebGL fallback with working navigation.
10. No serious or critical axe violations against WCAG 2 A/AA and 2.1 AA rules across the five routes.
11. Pausing the mobile scene preserves document height and scroll position.

The visual pass additionally covered all four scene stages, the mobile story layout, interior page layouts and the reduced-motion hero. The gold text contrast and a mobile pause layout shift found during testing were corrected.

## Local performance observations

Production server on localhost, Chromium headless with software WebGL, no network or CPU throttling. These figures are lab observations, not field Core Web Vitals or physical-device performance guarantees.

| Profile | LCP | CLS | JS transferred | 3D renderer |
| --- | ---: | ---: | ---: | --- |
| Desktop 1366 × 768 | 96 ms | 0.0012 | 457 KB | Loaded |
| Mobile viewport 390 × 844 | 56 ms | 0.0037 | 454 KB | Loaded |
| Reduced motion 390 × 844 | 48 ms | 0 | 213 KB | Not loaded |

Initial long-task time over the 50ms threshold was 192ms desktop, 115ms mobile emulation, and 0ms with reduced motion. The canvas uses on-demand rendering; physical mobile frame rate is not measured. Raw measurements are in `artifacts/performance.json` and can be regenerated with `pnpm review:performance`.

## Boundaries

- Physical phones, Safari and Firefox were not tested. The in-app browser connector was unavailable; verification used installed Playwright Chromium.
- Form submission, Google Forms, exact office Maps, WhatsApp, payment processing, email delivery and live registrations are intentionally not integrated.
- No public deployment, domain changes or remote Git publication was performed.
- Phone, full office address/map pin, founder photograph, event dates and final policy content remain explicitly pending.
- The programme/EMI/referral descriptions follow the supplied brief and still need the client's final production confirmation.

## Handoff

Start locally with `pnpm dev`, then visit http://localhost:3000. Setup, content locations and production prerequisites are documented in `README.md`. Representative screenshots are under `artifacts/`.
