# Portfolio UI/UX fixes

## Bugs
- [x] Section headings ("Building digital experiences…", "Languages & Tools") never animate in
- [x] Nav not centered (Framer Motion overrides translateX) and overflows on small screens
- [x] Contact availability note says "early 2025"
- [x] Hero "View My Work" points at #about instead of #works

## Mobile
- [x] Hero stats overlap headline — move to a flex layout that stacks
- [x] Contact layout doesn't stack
- [x] Project previews unreachable on touch — rows open a modal with the image

## UX
- [x] Home project rows clickable (shared ProjectList + ProjectModal with Projects page)
- [x] Floating preview card offset so it doesn't cover the hovered title
- [x] Home page ends abruptly — add a contact CTA + footer
- [x] Remove the contact form; keep "Reach out directly" + "Find me on"
- [ ] LinkedIn instead of Facebook (needs URL from user)
- [x] CV as PDF instead of .txt

## Polish
- [x] Hero headline font: Courier New → JetBrains Mono (and use it for all mono text)
- [x] Unhovered category/year labels at 35% opacity → readable
- [x] Tighter section spacing
- [x] SVG icons instead of text glyphs (inline, since node_modules is committed)

## Performance / a11y
- [x] Shrink galerie-jose.png (6.9 MB), gallery-pos.png, hero-bg.jpg → WebP
- [x] Respect prefers-reduced-motion (Framer, Matrix rain, tilt, pulse, smooth scroll)
- [x] Modal: aria-label on close, Escape closes, dialog role, focus

## Review
- Headings: the in-view trigger moved to a wrapper (`SectionHeader`); the clipped h2 can no longer block its own reveal. Verified both headings reach opacity 1.
- Nav: full-width flex wrapper does the centering, so Framer's `y` animation no longer clobbers `translateX(-50%)`. Measured centered at 526px and 1280px; section anchors hidden under 640px.
- Projects: Works and Projects now share `ProjectList` + `ProjectModal`. Overlays are portaled to `<body>` — inside the section's `z-index: 1` wrapper the modal was painted under later sections and the nav. Card floats above the cursor (flips below / left at edges). Hover card disabled on touch.
- Modal: Escape and backdrop close, focus moves to Close and returns to the row, page scroll locked while open — all verified.
- Images: 8.7 MB → 97 KB (WebP). CV now `public/Joaquin_Juanico_CV.pdf`, generated from `CV.html` (same content as CV.txt).
- Reduced motion: verified in Playwright — Matrix canvas paints once and stays static; headings appear without sliding.
- Checked at 375px (Home, Projects, Contact, modal) with no horizontal scroll; `vite build` passes.
- Lint: remaining errors are pre-existing — ESLint 9 core doesn't count `<motion.div>` as a use of `motion`, plus the existing setState-in-effect in Nav.
- Not done: LinkedIn link (no URL in CV); `dist/` not rebuilt (it was already stale).
