import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const [globals, showcase, header, page] = await Promise.all([
  readFile(new URL('../src/app/globals.css', import.meta.url), 'utf8'),
  readFile(new URL('../src/components/project-showcase.tsx', import.meta.url), 'utf8'),
  readFile(new URL('../src/components/projects-header.tsx', import.meta.url), 'utf8'),
  readFile(new URL('../src/app/page.tsx', import.meta.url), 'utf8'),
]);

const projectKeys = [
  'cortex',
  'furniture-3d',
  'ai-tools-monitor',
  'multi-ai-framework',
  'fbc-arena',
  'claude-obsidian',
];

test('defines every project color in the light, dark, and jungle theme blocks', () => {
  for (const key of projectKeys) {
    const declarations = globals.match(new RegExp(`--project-${key}:`, 'g')) ?? [];
    assert.equal(declarations.length, 3, `${key} must have one color per theme`);
  }
});

test('projects render as linked rows with a shared fixed preview', () => {
  assert.match(showcase, /data-project-list/);
  assert.match(showcase, /data-project-row=/);
  assert.match(showcase, /data-project-preview/);
  assert.match(showcase, /fixed[^"']*top-1\/2/);
});

test('the Projects heading renders staggered animated characters', () => {
  assert.match(header, /staggerChildren/);
  assert.match(header, /data-projects-heading-char/);
  assert.match(header, /["']Projects["']\.split\(["']["']\)/);
});

test('the Projects heading has a CSS reduced-motion fallback', () => {
  assert.match(globals, /prefers-reduced-motion:[\s\S]*data-projects-heading-char/);
});

test('project previews support pointer, keyboard, mobile, and reduced motion', () => {
  assert.match(showcase, /onMouseEnter/);
  assert.match(showcase, /onFocus/);
  assert.match(showcase, /onBlur/);
  assert.match(showcase, /data-project-inline-preview/);
  assert.match(showcase, /duration: shouldReduceMotion \? 0/);
});

test('project previews add a centered-row IntersectionObserver scroll trigger', () => {
  assert.match(showcase, /new IntersectionObserver/);
  assert.match(showcase, /scrolledIndex/);
  assert.match(showcase, /hoveredIndex \?\? focusedIndex \?\? scrolledIndex/);
  assert.match(showcase, /rootMargin:/);
});

test('desktop preview uses stable stacked layers instead of keyed presence remounts', () => {
  assert.doesNotMatch(showcase, /AnimatePresence/);
  assert.doesNotMatch(showcase, /key=\{activeIndex\}/);
  assert.match(showcase, /data-project-preview-layer/);
  assert.match(showcase, /projectEvidence\.map/);
  assert.match(showcase, /delay: shouldReduceMotion \|\| isPreviewActive \? 0 : 0\.1/);
});

test('preview artwork is the plain source image without a name or dark overlay', () => {
  assert.doesNotMatch(showcase, /<figcaption/);
  assert.doesNotMatch(showcase, /from-black\/90/);
  assert.match(showcase, /data-project-preview-image/);
});

test('project data keeps the approved repository and exactly six total records', () => {
  const caseStudyBlock = page.match(/const caseStudies:[\s\S]*?const projectIndustries/)?.[0] ?? '';
  const industryBlock = page.match(/const projectIndustries:[\s\S]*?function getSpecValue/)?.[0] ?? '';

  assert.equal((caseStudyBlock.match(/\n\s+title:/g) ?? []).length, 6);
  assert.equal((industryBlock.match(/\n\s+\[/g) ?? []).length, 6);

  assert.match(showcase, /github\.com\/shubhsaxena2020\/claude-code-save-to-obsidian/);
  assert.match(page, /claude-code-save-to-obsidian/);

  for (const removedProject of [
    'sparkclean-demo',
    'Portfolio',
    'satya-nath-reply-generator',
  ]) {
    assert.doesNotMatch(showcase, new RegExp(removedProject));
    assert.doesNotMatch(page, new RegExp(removedProject));
  }
});

test('project evidence count and accent strip derive from the real project total', () => {
  assert.doesNotMatch(showcase, /05 \/ 05 evidence logged/);
  assert.match(showcase, /projects\.length/);
  assert.match(showcase, /projectColorKeys\.map/);
});

test('the Projects outro includes a reduced-motion-aware sticky handoff', () => {
  assert.match(showcase, /data-projects-handoff/);
  assert.match(showcase, /useScroll\(/);
  assert.match(showcase, /shouldReduceMotion \? 0 : handoff/);
});
