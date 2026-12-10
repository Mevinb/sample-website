# Verification — scroll cinematic and mobile revision

Verified on 10 December 2026. This remains a client-review demo; enquiry and payment integrations are intentionally inactive.

## First-screen usability correction

The opening now explains the consultancy and offers direct service/contact navigation at zero scroll, before WebGL finishes loading. The explanation has a visible CSS default and is independent of the animated captions. The initial camera shows an assembled object rather than an extreme close-up. Scroll interaction remains available with explicit directions.

New regression checks cover the untouched first screen at 1920×1080, 1366×768, 390×844 and 360×640; both actions remain inside the viewport. They also verify reversing to the initial state restores the actions and clicking either action navigates without completing the intro. Desktop and both phone-size first-screen screenshots were reviewed.

The expanded suite has 19 cases. Eighteen passed in the first run; an ambiguous test locator was narrowed to the named scroll region and its test was rerun successfully. No application defect was hidden by that locator change.

## Build and automated checks

- Production build and generated-route TypeScript checks passed.
- Playwright Chromium: **17 tests passed**, final functional run 50.1 seconds.
- Desktop and portrait screenshot/recording scripts completed with **zero JavaScript page errors**.
- Both cinematic and main-site screenshots were visually inspected. The mobile model/brand separation and fixed-toolbar backgrounds were refined after inspection.

## Cinematic behaviour checked

- Native scroll advances and reverses the camera, geometry and caption timeline.
- Progress remains stationary when scrolling stops; the intro does not autoplay.
- Keyboard Page Down advances the introduction.
- A simulated finger swipe advances it in a touch-enabled mobile context.
- The final reveal offers entry to the website; Skip and Escape release it immediately.
- Replay, focus restoration, one-tab dismissal memory, disabled storage, reduced motion, missing WebGL and actual WebGL context loss are covered.
- Only one canvas is mounted while the introduction is open.
- No serious/critical axe accessibility violations in the intro.

## Main-site behaviour checked

- All five routes, local links, images and noindex metadata.
- Service preselection, whitespace/invalid-field validation and local-only enquiry previews.
- No submission request or stored enquiry information. Session storage contains only the intro-dismissed flag.
- Separate ₹25,000 programme / ₹99 webinar flows and modal focus restoration.
- Carousel and keyboard accordions.
- No horizontal overflow at 360, 390, 768, 1366 and 1920px; mobile navigation works.
- The mobile main page uses a compact, non-pinned 3D view and a keyboard/touch-accessible stage selector.
- Reduced-motion and WebGL fallback behaviour, desktop scroll stages and manual model rotation.
- No serious/critical axe accessibility violations across the five routes.

## Mobile implementation

The mobile page no longer repeats four full-height pinned story sections. It uses four stage buttons below a compact model. Text, service detail, form labels, inputs, choice controls and footer links use larger mobile sizing. An enquiry CTA stays within reach except on the contact form page.

Mobile scene DPR is capped at 1.2. The intro uses 70 particles, lower ring tessellation and a 64px environment map; the home scene uses 512px shadow maps. Rendering happens on demand during interaction rather than in a continuous idle loop. Reduced motion avoids loading the renderer.

## Local lab observations

Production server, Chromium headless, software WebGL, no network/CPU throttling. The intro was marked seen for these **main-site** measurements; they do not measure first-visit intro loading or physical-device frame rate.

| Profile                   |    LCP |    CLS | JS transferred |
| ------------------------- | -----: | -----: | -------------: |
| Desktop 1366 × 768        | 124 ms | 0.0032 |         465 KB |
| Mobile viewport 390 × 844 |  60 ms | 0.0341 |         465 KB |
| Reduced motion 390 × 844  |  60 ms | 0.0012 |         221 KB |

These are local lab observations, not field Core Web Vitals. Raw measurements and screenshots are under the ignored `artifacts/` directory; cinematic videos are under `artifacts/cinematic/`.

## Verification limits and publication

Physical Android/iPhone hardware, Safari and Firefox remain untested. The touch test uses Chromium mobile emulation and CDP touch input, not a real handset.

Phone, office pin, founder photograph, event dates, policies and live integrations remain pending client details. No hosting deployment or domain change was performed.

The existing website was pushed first as `a3f25af`. The cinematic/mobile changes are a subsequent Git checkpoint. Client PDFs, screenshots, videos, dependency/build folders and local reports are excluded from Git. Website images were visually reviewed and outgoing source scanned for credentials and private local paths before publication.
