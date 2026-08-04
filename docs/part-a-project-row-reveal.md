# Part A — Project Row Reveal Research and Implementation Plan

## Goal

Make the existing project row list reveal its plain screenshot from scrolling, hovering, or keyboard focus, while eliminating the rapid-swap flicker reported in the live review.

## Current-state findings

- `src/components/project-showcase.tsx` derives `activeIndex` only from `hoveredIndex ?? focusedIndex`; ordinary scrolling therefore leaves every row inactive and renders no desktop preview.
- The desktop preview uses `AnimatePresence` around a `motion.figure` keyed by `activeIndex`. A rapid row change keeps the outgoing keyed figure alive while mounting the incoming figure at opacity `0`. Browser sampling showed the old figure at opacity `1` and the new figure at opacity `0` on the first frame, followed by overlapping exit/enter animations. This is the visible flash.
- Leaving one row before entering another also temporarily sets `hoveredIndex` to `null`, so the preview exits completely before returning.
- `PreviewArtwork` currently adds a black gradient and a `figcaption` containing the project name and tags. Both treatments conflict with the owner’s request for an unedited screenshot.
- Baseline artifact: `output/playwright/part-a-before/projects-scroll-no-reveal.png` shows the project list after scrolling with no active preview.

## Live reference verification

The current `matthisgarnier.webflow.io` Projects table was inspected in a real Chromium session at 1440 × 900. Its ten `.image-wrapper` elements occupy the same sticky image position. While scrolling from `scrollY=2200` to `2900` in 25 px increments, exactly one wrapper had opacity `1` at every sample and the active index advanced as rows crossed the viewport’s center. The swap was immediate and scroll-driven; it did not require hover.

Reference artifacts:

- `output/playwright/part-a-reference/matthis-projects-start.png`
- `output/playwright/part-a-reference/matthis-projects-scroll-2500.png`

## Approaches considered

1. Add `whileInView` independently to each row and keep the keyed `AnimatePresence` preview. This is small, but multiple rows can claim visibility and it leaves the diagnosed remount race intact.
2. Use one `IntersectionObserver` for all row elements, choose the intersecting row nearest the viewport center, and render persistent stacked preview layers. This matches the reference’s centered-row behavior and removes keyed remounts. **Chosen.**
3. Add a page-level `scroll` listener and calculate the nearest row on every event. This is precise but does unnecessary work on every scroll frame when `IntersectionObserver` already provides the required signal.

## Design decision

Each `ProjectRow` exposes its anchor through a callback ref. A single observer uses a narrow center-band `rootMargin`, tracks intersecting row indices, and selects the row whose center is closest to the viewport center. Active-state priority is `hoveredIndex ?? focusedIndex ?? scrolledIndex`, preserving desktop pointer and keyboard control while making scroll the stable fallback.

The desktop preview container remains mounted. Every local screenshot is rendered once as an absolutely stacked layer; only the active layer changes opacity. Stable project-title keys avoid image remounts, and the outgoing image remains behind the incoming fade so no blank frame appears. Reduced motion changes the same state instantly.

`PreviewArtwork` becomes image-only. It has no project or tag props, no gradient, and no caption.

## Verification plan

- Add source regressions for `IntersectionObserver`, scroll fallback priority, persistent stacked layers, absence of `AnimatePresence`/`key={activeIndex}`, and absence of `figcaption`/dark gradient.
- Run the regressions once before implementation and confirm they fail for the missing behavior.
- Implement only the row refs, observer state, persistent preview layers, and plain image artwork.
- Run `npx tsc --noEmit`, `npm run lint`, and `npm run build`.
- In dev mode, scroll through the rows at a normal pace, then rapidly sweep the pointer across all rows while sampling active index, layer opacity, and console output.
- Capture desktop and 390 px mobile evidence and inspect light, dark, and jungle themes.

## Self-review checklist

- Scrolling alone activates the centered row.
- Hover and focus override the scroll fallback without clearing it.
- Rapid hover and normal scrolling never produce an empty preview frame.
- Preview screenshots contain no overlaid text or scrim.
- Reduced motion retains correct state changes without animated transitions.
- No unrelated source files are changed.

## Completed self-review — 2026-08-02

- **Scroll reveal:** A real wheel-scroll sequence at 1440 × 900 advanced the centered active row through indices `0, 1, 2, 3, 4`. The active preview layer matched each row without hover input.
- **Rapid hover:** Four visible rows were swept in quick succession and sampled every 18 ms. During every handoff after the first reveal, composite preview opacity stayed between `0.9965` and `1.0000`; the outgoing layer remained opaque behind the incoming fade until the replacement was visible. No empty or remounted frame occurred.
- **Plain screenshots:** Runtime inspection returned `figcaptions: 0` and `gradients: 0` inside the showcase. The desktop screenshot shows the unmodified FBC Arena page capture with no portfolio-added label or scrim.
- **Responsive and reduced motion:** At 390 × 844, the document `scrollWidth` was exactly `390`. With `prefers-reduced-motion: reduce`, the showcase reported `data-reduced-motion="true"`, row index `2` and preview index `2` were active, and the preview stack exposed `0` running animations.
- **Console:** The dev-mode browser reported `Errors: 0, Warnings: 0`.
- **Regression test:** `node --test tests/projects-visual-system.test.mjs` passed all 9 tests after first recording the 3 expected failures against the original behavior.
- **Required commands:** `npx tsc --noEmit`, `npm run lint`, and `npm run build` all exited `0`. The build used `next build --webpack`, compiled in `9.9s`, completed TypeScript in `6.0s`, and statically generated all 4 pages.

Evidence artifacts:

- Before: `output/playwright/part-a-before/projects-scroll-no-reveal.png`
- After desktop: `output/playwright/part-a-after/projects-scroll-reveal-light-desktop.png`
- After mobile reduced motion: `output/playwright/part-a-after/projects-plain-mobile-reduced.png`
