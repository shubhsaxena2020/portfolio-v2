import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const [component, page, contact] = await Promise.all([
  readFile(new URL('../src/components/social-marquee-section.tsx', import.meta.url), 'utf8').catch(() => ''),
  readFile(new URL('../src/app/page.tsx', import.meta.url), 'utf8'),
  readFile(new URL('../src/components/contact-section.tsx', import.meta.url), 'utf8'),
]);

const realHandles = [
  'https://wa.me/919792544925',
  'https://instagram.com/shubh_builds_',
  'https://linkedin.com/in/shubh-saxena-a80376296',
  'https://github.com/shubhsaxena2020',
  'https://x.com/Ghostmanhanuyt',
];

test('social marquee contains exactly the five supplied real handles', () => {
  for (const href of realHandles) {
    assert.equal(component.split(href).length - 1, 1, `${href} must appear once in source data`);
  }
  assert.match(component, /SOCIAL_LINKS\.map/);
});

test('social marquee uses a seamless duplicate group and GSAP ScrollTrigger velocity control', () => {
  assert.match(component, /data-social-marquee-track/);
  assert.match(component, /data-social-marquee-group/);
  assert.match(component, /gsap\.context/);
  assert.match(component, /ScrollTrigger\.create/);
  assert.match(component, /getVelocity\(\)/);
  assert.match(component, /self\.direction/);
  assert.match(component, /timeScale/);
});

test('social marquee follows the established reduced-motion store and static fallback', () => {
  assert.match(component, /useSyncExternalStore/);
  assert.match(component, /prefers-reduced-motion: reduce/);
  assert.match(component, /shouldReduceMotion \? 1 : 2/);
  assert.match(component, /data-reduced-motion/);
});

test('social marquee is placed after Projects and before Skills', () => {
  const projectsIndex = page.indexOf('<ProjectShowcase');
  const socialIndex = page.indexOf('<SocialMarqueeSection />');
  const skillsIndex = page.indexOf('<SkillsSection />');

  assert.ok(projectsIndex >= 0);
  assert.ok(socialIndex > projectsIndex);
  assert.ok(skillsIndex > socialIndex);
});

test('the existing Contact section keeps its original contact destinations', () => {
  assert.match(contact, /https:\/\/wa\.me\/919792544925/);
  assert.match(contact, /https:\/\/instagram\.com\/shubh_builds_/);
  assert.match(contact, /https:\/\/linkedin\.com\/in\/shubh-saxena-a80376296/);
});
