# Part C — Social Handle Card Marquee Research and Plan

## Goal

Add a separate social-discovery section between Projects and Skills using all five owner-supplied real handles, Tweet Card-inspired identity cards, and a seamless marquee that auto-runs while idle and responds to page scroll direction and velocity.

## Live reference findings

### Magic UI Tweet Card

The current live page and official `apps/www/registry/magicui/tweet-card.tsx` were inspected on 2026-08-02.

- The core visual is a restrained `rounded-xl border p-5` card.
- The header places a circular profile image beside the author name and handle, with the platform mark aligned opposite.
- Content uses compact hierarchy and neutral surfaces rather than a heavy decorative shell.

The social cards will reuse that header logic—platform icon/avatar, Shubh Saxena, exact handle, and an outbound mark—without importing `react-tweet` or pretending the cards contain tweets.

Reference artifact: `output/playwright/part-c-reference/magic-ui-tweet-card.png`.

### Magic UI Marquee

The current live page and official `apps/www/registry/magicui/marquee.tsx` were read before design.

- The component repeats identical `shrink-0` flex groups.
- A shared `--gap` keeps the seam equal to every internal card gap.
- The official CSS loop translates one complete group by `calc(-100% - var(--gap))` with linear timing.
- The default duration is 40 seconds and the reference preview uses masked/faded viewport edges.

This implementation will use two pixel-identical groups and a `-50%` GSAP loop, matching the same seamless-repeat principle while allowing direction and speed to be changed at runtime.

Reference artifact: `output/playwright/part-c-reference/magic-ui-marquee.png`.

### Existing project motion pattern

`src/components/scroll-marquee.tsx` registers GSAP `ScrollTrigger` inside `useLayoutEffect`, scopes work with `gsap.context`, uses `force3D`, and reverses naturally when scroll progress reverses. The new section will reuse those lifecycle and cleanup conventions without editing the protected component.

## Real handles

Only these owner-supplied values will be rendered:

| Platform | Display handle | Exact URL |
| --- | --- | --- |
| WhatsApp | `+91 97925 44925` | `https://wa.me/919792544925` |
| Instagram | `@shubh_builds_` | `https://instagram.com/shubh_builds_` |
| LinkedIn | `/in/shubh-saxena-a80376296` | `https://linkedin.com/in/shubh-saxena-a80376296` |
| GitHub | `@shubhsaxena2020` | `https://github.com/shubhsaxena2020` |
| X | `@Ghostmanhanuyt` | `https://x.com/Ghostmanhanuyt` |

## Placement decision

The section will be rendered after the complete Projects section and before `SkillsSection`. This keeps the GitHub contribution graph and project handoff intact, then offers a compact “continue elsewhere” layer before the deeper capabilities inventory.

`src/components/contact-section.tsx` remains unchanged. Its existing four-card block is task-oriented (“get in touch”) and already has its own hierarchy. The new section is intentionally a separate ambient/social presentation, and it includes X plus the exact five-channel set requested here.

## Design direction

- **Subject:** Shubh Saxena’s real cross-platform builder identity.
- **Audience:** Portfolio visitors who want a verified next place to follow or contact the owner.
- **Job:** Make all five real destinations legible and reachable without competing with the Contact conversion block.
- **Palette:** Existing `--background`, `--foreground`, `--muted`, `--border`, and `--accent` tokens across light/dark/jungle; platform branding appears only as a narrow card accent and icon color.
- **Type:** Existing display face for the section heading, Geist for names/handles, Geist Mono for platform labels.
- **Layout:** Quiet heading above one edge-masked horizontal stream. Cards are 17–20 rem wide, compact enough to show multiple identities on desktop and one-plus-peek on mobile.
- **Signature:** The same identity row behaves like an ambient ticker at rest, accelerates right-to-left while scrolling down, and reverses while scrolling up.

## Motion architecture

1. Render two identical `shrink-0` card groups inside one `w-max` track. The second group is `aria-hidden` and removed from keyboard tab order while retaining pointer links.
2. GSAP animates the complete track from `xPercent: 0` to `xPercent: -50` with `repeat: -1`, linear easing, and `force3D`.
3. `ScrollTrigger.create` is scoped to the section. `self.getVelocity()` maps scroll speed to a clamped loop `timeScale`.
4. Down (`self.direction === 1`) uses positive timeScale, preserving right-to-left travel. Up uses negative timeScale, reversing the cards left-to-right.
5. A short delayed call restores `timeScale(1)` after scroll input stops, providing the idle auto-marquee.
6. Under `prefers-reduced-motion: reduce`, no GSAP context or ScrollTrigger is created. Only one group renders in a static horizontally scrollable row.

## Implementation plan

1. Add a failing source regression for the five exact URLs, GSAP/ScrollTrigger velocity control, duplicate-group seam, reduced-motion static mode, and Projects → Social → Skills placement.
2. Create `src/components/social-marquee-section.tsx` with local data, platform icon components, social cards, reduced-motion store helpers, and the GSAP loop.
3. Import and render `SocialMarqueeSection` in `src/app/page.tsx` after the Projects section and before `SkillsSection`.
4. Run the regression, typecheck, lint, and webpack build.
5. In dev mode, sample track transforms during idle, downward wheel input, and upward wheel input; confirm the sign of movement changes correctly.
6. Emulate reduced motion and confirm one group, no running animations, and no ScrollTrigger-driven transform changes.
7. Verify all five exact `href` values, keyboard focus, 390 px width, all three themes, and console output.

## Self-review checklist

- Five cards and only the five supplied URLs are present.
- Card hierarchy visibly follows the Tweet Card reference without rendering fake tweet content.
- Idle track movement loops without a seam.
- Down scroll moves right-to-left; up scroll moves left-to-right.
- Reduced motion renders a static, horizontally scrollable single group.
- All themes remain readable and 390 px has no page-level horizontal overflow.
- The existing Contact section is unchanged.

## Completed self-review — 2026-08-02

- **Real destinations:** the rendered primary group contains exactly five cards in the requested order. Browser inspection returned the exact WhatsApp, Instagram, LinkedIn, GitHub, and X `href` values; direct requests resolved with HTTP 200 responses (WhatsApp followed its official `api.whatsapp.com` redirect).
- **Idle loop:** two measured groups were pixel-matched at 1600 px each. A continuous 31-second sample crossed one complete wrap with zero empty frames; the inter-group seam stayed at 16 px (15.99988–16.00012 px under subpixel transforms).
- **Scroll response:** during an idle sample, the track moved from `x=-40.2784` to `x=-67.9648` (right-to-left). A downward wheel sample continued right-to-left (`-68.816` to `-100.339`); an upward sample reversed left-to-right (`-158.941` to `-122.317`).
- **Reduced motion:** at 390 × 844 with `prefers-reduced-motion: reduce`, the component reported one group, five cards, no transform, and zero running animations before and after both upward and downward page scrolls. Horizontal overflow stayed inside the card viewport; the page itself remained exactly 390 px wide.
- **Keyboard and console:** focusing the first card produced a solid outline on the exact WhatsApp link. The final dev-mode console check reported 0 errors and 0 warnings.
- **Themes and responsive layout:** light, dark, and jungle screenshots were reviewed at 1440 × 1000 and 390 × 844. Text, borders, platform accents, and masked edges remained readable in every frame, with no page-level overflow.
- **Existing contact surface:** `src/components/contact-section.tsx` has no diff; the existing contact links remain intact and the new section stays a separate social-discovery surface.

Evidence folders: `output/playwright/part-c-after/` and `output/playwright/final/{light,dark,jungle}/{desktop,mobile}/`.

## Verification gate

All Part C checks passed after implementation:

- `node --test tests/projects-visual-system.test.mjs tests/social-marquee-section.test.mjs`: 16 passed, 0 failed.
- `npx tsc --noEmit`: exit 0, no diagnostics.
- `npm run lint`: exit 0, no warnings.
- `npm run build`: exit 0 using the required `next build --webpack`; four static pages generated successfully.
