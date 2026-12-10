# Verification — real-logo redesign and client showcase

Verified on 11 December 2026.

## Current redesign

All five routes now use the supplied Prime Axis compass identity and teal/silver palette. Header, footer, favicon, home story, service overview, consulting, Academy, About, Contact and registration dialogs have been updated. The fictional H mark and navy/gold photography have been removed from the current site.

Both Three.js scenes now contain a faceted compass rose, interrupted circular band and northeast arrow inspired by the actual artwork. Scroll assembly, idle animation, pause, rotation, reduced motion and WebGL fallbacks retain their existing behaviour. The static poster was regenerated from the new scene.

Eight client logo copies supplied by the user are published in an interactive Home client wall. Each opens an accessible larger preview with focus restoration. Brand colours/backgrounds are preserved and metadata stripped. There are no fabricated quotations, ratings, people or project results.

## Checks and visual inspection

- Production build and route-aware TypeScript checks passed.
- Nine cinematic cases passed, covering first-screen CTA visibility at desktop and phone widths, scrolling/reversing, touch input, idle animation, complete pause, replay, disabled storage, reduced motion and context loss.
- Thirteen site cases cover all routes, image/link loading, enquiry preselection and validation, local-only data handling, prices, accordions, carousel, mobile navigation, responsive widths, reduced motion, context loss and the new client-logo viewer.
- The final axe audit checks all five routes for serious/critical WCAG A/AA issues. Label colours were darkened where the new teal/silver palette initially fell below required contrast.
- Screenshot and recording scripts completed with no JavaScript page errors. Home, cinematic stages, all interior desktop/mobile layouts, supplied artwork and client wall were visually reviewed.
- Horizontal overflow was checked at 360, 390, 768, 1366 and 1920 pixels. The original fast mobile opening fade and compact tap-driven home stages remain in place.
- Physical phones, Safari and Firefox remain unverified; mobile testing uses Chromium emulation and simulated touch.

## Publication and data boundaries

Original client uploads and the source PDF stay ignored. Only reviewed logo web copies are published. Outgoing source and images are checked for private paths, credentials and image metadata before Git publication.

The review site remains noindex. Enquiry and payment controls remain demo-only; entered personal details are not transmitted or stored. One session flag remembers intro dismissal. Phone number, exact office map, founder portrait, event dates and approved legal content still await client details.
