# Part B — Real GitHub Project Expansion Research and Plan

## Goal

Expand the current five-project row list using only additional repositories that are genuinely present on `github.com/shubhsaxena2020`, have inspectable implementation content, and can be described without invented outcomes.

## Live account inventory

The GitHub REST API returned nine public repositories for the account on 2026-08-02. Four are already represented in the portfolio (`cortex`, `furniture-3d-viewer`, `ai-tools-monitor`, and `multi-ai-framework`). FBC Arena remains the fifth existing project but links to its live Netlify site.

Five GitHub repositories remain outside the current list. Four are original projects with real code; the fifth is an unchanged fork:

| Repository | Evidence | Decision |
| --- | --- | --- |
| `claude-code-save-to-obsidian` | Original MIT repository; README, installable skill, and a 6,999-byte dependency-free Python converter. | Add |
| `sparkclean-demo` | Original repository; 46 commits visible on the captured page; Next.js application, calculator, quote form/API route, research docs, and live Vercel link. | Add |
| `Portfolio` | Original repository; 15 commits visible on the captured page; substantial Next.js/React code, a 30 KB canvas solar-system component, services/work/contact sections, and a live Vercel link. | Add |
| `satya-nath-reply-generator` | Original repository; README and a 68,537-byte single-file HTML application with three documented input modes. | Add |
| `hermes-agent` | Fork of `NousResearch/hermes-agent`; GitHub compare reports `ahead_by: 0`, no account-authored commits, and `behind_by: 7618`. | Reject |

The correct honest target is therefore **nine total projects**, not ten. Adding the unchanged Hermes fork would violate the explicit rule against padding with a fork that has no owner changes.

## Selected project records and traceability

### 1. Claude Code Save to Obsidian

- Repository: <https://github.com/shubhsaxena2020/claude-code-save-to-obsidian>
- Screenshot: `public/assets/projects/claude-code-save-to-obsidian-github.png`
- Tagline: “A Claude Code skill and dependency-free Python script that converts JSONL session transcripts into clean, redacted Markdown notes for Obsidian.”
- Trace: README introduction, standalone-use section, and feature list; repository language API reports Python 100%.
- Discipline: Developer Tool, Knowledge Management
- Tools: Python, Claude Code Skills, Obsidian, Markdown

### 2. SparkClean Demo

- Repository: <https://github.com/shubhsaxena2020/sparkclean-demo>
- Screenshot: `public/assets/projects/sparkclean-demo-github.png`
- Tagline: “A researched Next.js cleaning-service demo centered on an instant price calculator and validated quote-request flow.”
- Trace: README calls the calculator the core product; `components/Calculator.tsx` implements tier, bedroom, bathroom, and frequency pricing; `app/api/quote/route.ts` validates submissions and handles delivery failure; `package.json` identifies Next.js 16, React 19, TypeScript, Tailwind CSS, and Motion.
- Discipline: Web Development, Conversion Design
- Tools: Next.js, React, TypeScript, Tailwind CSS, Motion

### 3. Portfolio

- Repository: <https://github.com/shubhsaxena2020/Portfolio>
- Screenshot: `public/assets/projects/portfolio-github.png`
- Tagline: “A Next.js developer portfolio with a canvas-rendered solar system, animated project records, services, and contact flows.”
- Trace: `app/page.tsx` composes Hero, About, Services, Work, Contact, and GridBg; `components/GridBg.tsx` implements the canvas solar system; `components/Work.tsx` implements animated build records; `package.json` identifies Next.js 16, React 19, TypeScript, Tailwind CSS, GSAP, and Motion.
- Discipline: Web Development, Interactive Design
- Tools: Next.js, React, TypeScript, Tailwind CSS, GSAP, Motion, Canvas

### 4. Satya Nath Reply Generator

- Repository: <https://github.com/shubhsaxena2020/satya-nath-reply-generator>
- Screenshot: `public/assets/projects/satya-nath-reply-generator-github.png`
- Tagline: “A single-file browser tool that generates Vedic astrology Facebook replies from chart images, birth details, or pasted questions.”
- Trace: README feature list and pipeline architecture; the repository contains `satya-nath-v6.html` and reports HTML 100%.
- Discipline: AI Application, Domain Workflow
- Tools: HTML, JavaScript, Claude, VedAstro API

## Screenshot verification

All four pages were loaded in a real Chromium session at 1440 × 1000 before capture. Each screenshot visibly contains the correct owner/repository path and a populated file table. Three show their real README content in the same viewport; `Portfolio` has no README, but its populated folders, package files, commit count, language breakdown, and live deployment link are visible. None is a 404, private prompt, or blank page.

## Implementation plan

1. Add a regression test that requires nine case studies, nine industry rows, all four exact repository URLs/image paths, nine theme color keys, and a dynamic evidence count.
2. Run the test before implementation and confirm it fails on the five-project data.
3. Append four complete `ProjectCaseStudy` records and four `projectIndustries` entries in `src/app/page.tsx`.
4. Append four matching `ProjectEvidence` records and color keys in `src/components/project-showcase.tsx`.
5. Replace the hard-coded `05 / 05` outro and five-column accent strip with values derived from `projects.length` and the color-key array.
6. Add one project-specific accent variable per new project to each existing light, dark, and jungle theme block in `src/app/globals.css`.
7. Run the source regression, typecheck, lint, and webpack build.
8. In dev mode, inspect all nine links, images, tags, count labels, desktop scroll/hover behavior, 390 px layout, and console output.

## Self-review checklist

- Every added URL resolves to the intended public repository.
- Every screenshot is a real 1440 × 1000 GitHub page capture with nonblank repository content.
- Every tagline, discipline, and tool is traceable to README, package/source files, or GitHub language metadata.
- The UI says nine everywhere and contains no stale `05 / 05` copy.
- The four additions preserve the existing data shape and row behavior.
- The unchanged Hermes fork is not presented as owner work.

## Completed self-review — 2026-08-02

- **Repository truth:** The live account API returned nine public repositories. The four selected additions are original repositories. The rejected Hermes fork was confirmed `ahead_by: 0` with no account-authored commits.
- **Screenshot content:** All four 1440 × 1000 captures were visually inspected. Each shows `shubhsaxena2020/<repository>`, a populated file table, language metadata, and real content. None shows a 404, sign-in wall, private page, or blank viewport.
- **Source traceability:** The Claude/Obsidian and Satya descriptions come from their READMEs; SparkClean’s calculator, quote validation, and stack were checked in `components/Calculator.tsx`, `app/api/quote/route.ts`, and `package.json`; Portfolio’s sections, canvas solar system, animated work records, and stack were checked in `app/page.tsx`, `components/GridBg.tsx`, `components/Work.tsx`, and `package.json`.
- **Rendered counts and links:** The app returned `rowCount: 9`, all four exact new URLs, `9 public projects`, and `09 / 09 evidence logged`. The protected `projects-header.tsx` was not edited; its date-formatted `05 / 2026` remains outside the row-list count surfaces.
- **Image loading:** A real 390 px browser pass scrolled every row into view and waited for its inline screenshot. All nine completed with nonzero dimensions (`342 × 237` in the rendered viewport).
- **Responsiveness:** Both desktop and mobile reported document width equal to viewport width (`1440` and `390` respectively). The ninth row became active at the mobile viewport center.
- **Console:** The dev-mode browser reported `Errors: 0, Warnings: 0`.
- **Regression test:** `node --test tests/projects-visual-system.test.mjs` passed all 11 tests after first recording the 3 expected Part B failures.
- **Required commands:** `npx tsc --noEmit`, `npm run lint`, and `npm run build` all exited `0`. The webpack build compiled in `4.0s`, completed TypeScript in `5.3s`, and statically generated all 4 pages.

Evidence artifacts:

- Repository captures: `public/assets/projects/claude-code-save-to-obsidian-github.png`, `public/assets/projects/sparkclean-demo-github.png`, `public/assets/projects/portfolio-github.png`, `public/assets/projects/satya-nath-reply-generator-github.png`
- Rendered desktop: `output/playwright/part-b-after/nine-projects-desktop.png`
- Rendered mobile: `output/playwright/part-b-after/nine-projects-mobile.png`
