'use client';

import Image from 'next/image';
import { ArrowUpRight, Code2, ExternalLink, GitBranch } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

import { BorderBeam } from '@/components/ui/border-beam';
import { NoiseTexture } from '@/components/ui/noise-texture';
import { cn } from '@/lib/utils';

export type ProjectCaseStudy = {
  title: string;
  tagline: string;
  problem: string;
  process: string;
  outcome: string;
  specs: [string, string][];
};

type ProjectEvidence = {
  href: string;
  image: string;
  alt: string;
  sourceLabel: string;
  sourceHost: string;
};

const projectEvidence: ProjectEvidence[] = [
  {
    href: 'https://github.com/shubhsaxena2020/cortex',
    image: '/assets/projects/cortex-github.png',
    alt: 'Public GitHub repository page for shubhsaxena2020/cortex',
    sourceLabel: 'View repository',
    sourceHost: 'github.com/shubhsaxena2020/cortex',
  },
  {
    href: 'https://github.com/shubhsaxena2020/furniture-3d-viewer',
    image: '/assets/projects/furniture-3d-viewer-github.png',
    alt: 'Public GitHub repository page for shubhsaxena2020/furniture-3d-viewer',
    sourceLabel: 'View repository',
    sourceHost: 'github.com/shubhsaxena2020/furniture-3d-viewer',
  },
  {
    href: 'https://github.com/shubhsaxena2020/ai-tools-monitor',
    image: '/assets/projects/ai-tools-monitor-github.png',
    alt: 'Public GitHub repository page for shubhsaxena2020/ai-tools-monitor',
    sourceLabel: 'View repository',
    sourceHost: 'github.com/shubhsaxena2020/ai-tools-monitor',
  },
  {
    href: 'https://github.com/shubhsaxena2020/multi-ai-framework',
    image: '/assets/projects/multi-ai-framework-github.png',
    alt: 'Public GitHub repository page for shubhsaxena2020/multi-ai-framework',
    sourceLabel: 'View repository',
    sourceHost: 'github.com/shubhsaxena2020/multi-ai-framework',
  },
  {
    href: 'https://friendly-travesseiro-4b4121.netlify.app',
    image: '/assets/projects/fbc-arena-live.png',
    alt: 'Live Fit Body Club Arena website showing its gym homepage hero',
    sourceLabel: 'View live site',
    sourceHost: 'friendly-travesseiro-4b4121.netlify.app',
  },
  {
    href: 'https://github.com/shubhsaxena2020/claude-code-save-to-obsidian',
    image: '/assets/projects/claude-code-save-to-obsidian-github.png',
    alt: 'Public GitHub repository page for shubhsaxena2020/claude-code-save-to-obsidian',
    sourceLabel: 'View repository',
    sourceHost: 'github.com/shubhsaxena2020/claude-code-save-to-obsidian',
  },
];

const projectColorKeys = [
  'cortex',
  'furniture-3d',
  'ai-tools-monitor',
  'multi-ai-framework',
  'fbc-arena',
  'claude-obsidian',
] as const;

const contributionPulsePoints = [
  [7, 24, 0],
  [14, 72, 0.8],
  [31, 15, 1.6],
  [68, 18, 0.5],
  [84, 65, 1.3],
  [94, 30, 2.1],
] as const;

function subscribeReducedMotion(callback: () => void) {
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  mediaQuery.addEventListener('change', callback);
  return () => mediaQuery.removeEventListener('change', callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

function subscribeFinePointer(callback: () => void) {
  const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
  mediaQuery.addEventListener('change', callback);
  return () => mediaQuery.removeEventListener('change', callback);
}

function getFinePointerSnapshot() {
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

function getFinePointerServerSnapshot() {
  return false;
}

function getSpecValue(project: ProjectCaseStudy, label: string) {
  return project.specs.find(([specLabel]) => specLabel === label)?.[1] ?? '—';
}

function getProjectName(project: ProjectCaseStudy) {
  return project.title.split(' — ')[0];
}

function getProjectTags(project: ProjectCaseStudy, industries: string[]) {
  const disciplines = getSpecValue(project, 'Discipline')
    .split(',')
    .map((item) => item.trim());

  return [...new Set([...disciplines, ...industries])].slice(0, 3);
}

function PreviewArtwork({
  evidence,
  decorative = false,
}: {
  evidence: ProjectEvidence;
  decorative?: boolean;
}) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-background">
      <Image
        data-project-preview-image
        src={evidence.image}
        alt={decorative ? '' : evidence.alt}
        fill
        sizes="(min-width: 1024px) 430px, calc(100vw - 3rem)"
        className="object-cover object-top"
      />
    </div>
  );
}

function ProjectRow({
  project,
  evidence,
  industries,
  index,
  hasFinePointer,
  shouldReduceMotion,
  isActive,
  onHoverChange,
  onFocus,
  onBlur,
  rowRef,
}: {
  project: ProjectCaseStudy;
  evidence: ProjectEvidence;
  industries: string[];
  index: number;
  hasFinePointer: boolean;
  shouldReduceMotion: boolean;
  isActive: boolean;
  onHoverChange: (isHovered: boolean) => void;
  onFocus: () => void;
  onBlur: () => void;
  rowRef: (element: HTMLAnchorElement | null) => void;
}) {
  const projectName = getProjectName(project);
  const tags = getProjectTags(project, industries);
  const colorKey = projectColorKeys[index];
  const SourceIcon = evidence.sourceLabel === 'View live site' ? ExternalLink : Code2;

  return (
    <li>
      <a
        ref={rowRef}
        data-project-row={index + 1}
        data-active={isActive ? 'true' : 'false'}
        href={evidence.href}
        target="_blank"
        rel="noreferrer"
        aria-label={`${projectName}: ${evidence.sourceLabel}`}
        onMouseEnter={() => hasFinePointer && onHoverChange(true)}
        onMouseLeave={() => hasFinePointer && onHoverChange(false)}
        onFocus={onFocus}
        onBlur={onBlur}
        className={cn(
          'group/row relative block border-b border-border py-5 text-foreground outline-none sm:px-3 sm:py-6',
          'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent',
          shouldReduceMotion
            ? 'scale-100 transition-none'
            : 'transition-[background-color,color,scale,box-shadow,padding] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]',
          isActive &&
            'z-20 scale-[1.006] border-transparent bg-foreground px-4 text-background shadow-[0_24px_55px_-38px_var(--foreground)] sm:px-4 lg:px-5',
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            'absolute inset-y-0 left-0 w-1 origin-center scale-y-0',
            shouldReduceMotion
              ? 'transition-none'
              : 'transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]',
            isActive && 'scale-y-100',
          )}
          style={{ backgroundColor: `var(--project-${colorKey})` }}
        />

        <span className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-6">
          <span className="flex min-w-0 items-start gap-3 sm:items-center sm:gap-4">
            <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border border-current/35 sm:mt-0">
              <SourceIcon className="size-3.5" strokeWidth={1.6} />
            </span>
            <span className="min-w-0 sm:flex sm:items-baseline sm:gap-3">
              <span className="block text-lg font-semibold tracking-[-0.025em] sm:inline sm:text-xl lg:text-[1.35rem]">
                {projectName}
              </span>
              <span aria-hidden="true" className="hidden opacity-45 sm:inline">—</span>
              <span className="mt-1 block text-sm leading-relaxed opacity-65 sm:mt-0 sm:inline">
                {tags.join(', ')}
              </span>
            </span>
          </span>

          <span className="ml-11 inline-flex w-fit items-center gap-2 rounded-full border border-current/40 px-3 py-2 font-mono text-[0.58rem] tracking-[0.1em] uppercase sm:ml-0 sm:px-3.5">
            {evidence.sourceLabel}
            <ArrowUpRight
              className={cn(
                'size-3.5',
                shouldReduceMotion ? 'transition-none' : 'transition-transform duration-200',
                isActive && '-translate-y-0.5 translate-x-0.5',
              )}
            />
          </span>
        </span>

        <span className="sr-only">
          {project.tagline} Outcome: {project.outcome}
        </span>

        <p className="mt-4 text-sm leading-relaxed opacity-70 lg:hidden">
          {project.tagline}
        </p>
        <figure
          data-project-inline-preview
          className="mt-4 overflow-hidden rounded-xl border border-current/15 shadow-[0_18px_45px_-32px_var(--foreground)] lg:hidden"
        >
          <PreviewArtwork evidence={evidence} />
        </figure>
      </a>
    </li>
  );
}

function LiveContributionGraph({ shouldReduceMotion }: { shouldReduceMotion: boolean }) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');

  return (
    <motion.aside
      data-github-contributions
      data-graph-status={status}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="group/graph relative mt-5 overflow-hidden rounded-[1.55rem] border border-border bg-foreground/[0.025] p-4 shadow-[0_26px_90px_-62px_var(--foreground)] motion-reduce:!transform-none motion-reduce:!opacity-100 sm:p-6"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,color-mix(in_srgb,var(--accent)_14%,transparent),transparent_36%),radial-gradient(circle_at_90%_100%,color-mix(in_srgb,var(--accent)_8%,transparent),transparent_32%)]" />
      <NoiseTexture noiseOpacity={0.1} className="opacity-30 mix-blend-soft-light" />
      {contributionPulsePoints.map(([left, top, delay]) => (
        <motion.span
          key={`${left}-${top}`}
          aria-hidden="true"
          className="pointer-events-none absolute size-1 rounded-full bg-accent shadow-[0_0_10px_var(--accent)]"
          style={{ left: `${left}%`, top: `${top}%` }}
          animate={shouldReduceMotion ? { opacity: 0.28 } : { opacity: [0.1, 0.75, 0.1], scale: [0.7, 1.5, 0.7] }}
          transition={{ duration: shouldReduceMotion ? 0 : 3.2, delay, repeat: shouldReduceMotion ? 0 : Infinity }}
        />
      ))}

      <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="flex items-center gap-2 font-mono text-[0.62rem] tracking-[0.18em] text-muted uppercase">
            <GitBranch className="size-3.5" />
            Live GitHub activity
            <span className="relative ml-1 flex size-2 items-center justify-center">
              <motion.span
                className="absolute size-2 rounded-full bg-accent/35"
                animate={shouldReduceMotion ? false : { scale: [1, 2.1], opacity: [0.7, 0] }}
                transition={{ duration: shouldReduceMotion ? 0 : 1.8, repeat: shouldReduceMotion ? 0 : Infinity }}
              />
              <span className="relative size-1 rounded-full bg-accent" />
            </span>
          </p>
          <h3 className="mt-1.5 text-xl font-semibold tracking-tight sm:text-2xl">Work leaves a trail.</h3>
        </div>
        <div className="flex flex-col items-start gap-1 sm:items-end">
          <span className="font-mono text-[0.54rem] tracking-[0.15em] text-muted uppercase">Live SVG · source intact</span>
          <a
            href="https://github.com/shubhsaxena2020"
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit items-center gap-2 text-xs font-medium underline decoration-border underline-offset-4 transition-colors motion-reduce:transition-none hover:text-accent hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            github.com/shubhsaxena2020
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </div>

      <div
        data-github-graph-frame
        className="relative z-10 mt-5 min-h-24 overflow-hidden rounded-xl border border-border bg-white p-3 shadow-[0_18px_45px_-30px_#000] transition-transform duration-500 motion-reduce:transition-none group-hover/graph:-translate-y-0.5 sm:p-4"
      >
        {status !== 'error' ? (
          <motion.div
            className="relative"
            initial={shouldReduceMotion ? false : { opacity: 0.35, scale: 0.985 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.65 }}
            transition={{ duration: shouldReduceMotion ? 0 : 1.25, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* The SVG remains the live contribution service; only its presentation animates. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://ghchart.rshah.org/shubhsaxena2020"
              alt="Live GitHub contribution graph for shubhsaxena2020"
              width={663}
              height={104}
              loading="lazy"
              decoding="async"
              onLoad={() => setStatus('loaded')}
              onError={() => setStatus('error')}
              className="h-auto w-full"
            />
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 origin-right bg-white"
              initial={shouldReduceMotion ? false : { scaleX: 1 }}
              whileInView={{ scaleX: 0 }}
              viewport={{ once: true, amount: 0.65 }}
              transition={{ duration: shouldReduceMotion ? 0 : 1.1, delay: shouldReduceMotion ? 0 : 0.12, ease: [0.16, 1, 0.3, 1] }}
            />
          </motion.div>
        ) : (
          <p className="flex min-h-16 items-center text-sm text-slate-700">
            Live activity is temporarily unavailable. The GitHub profile link remains available above.
          </p>
        )}
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-2 w-px bg-linear-to-b from-transparent via-emerald-500/70 to-transparent shadow-[0_0_12px_#22c55e]"
          animate={shouldReduceMotion ? { left: '50%', opacity: 0 } : { left: ['0%', '100%'], opacity: [0, 0.85, 0] }}
          transition={{ duration: shouldReduceMotion ? 0 : 3.8, repeat: shouldReduceMotion ? 0 : Infinity, ease: 'linear', repeatDelay: 1.2 }}
        />
      </div>

      <BorderBeam
        paused={shouldReduceMotion}
        duration={7.5}
        size={84}
        colorFrom="var(--accent)"
        colorTo="color-mix(in srgb, var(--accent) 32%, var(--foreground))"
        className="opacity-75"
      />
    </motion.aside>
  );
}

export function ProjectShowcase({
  projects,
  industries,
}: {
  projects: ProjectCaseStudy[];
  industries: string[][];
}) {
  const shouldReduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );
  const hasFinePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getFinePointerServerSnapshot,
  );
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const [scrolledIndex, setScrolledIndex] = useState<number | null>(null);
  const rowRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const handoffRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: handoffProgress } = useScroll({
    target: handoffRef,
    offset: ['start end', 'end end'],
  });
  const handoffLift = useTransform(handoffProgress, [0, 0.55, 1], [18, 0, -8]);
  const handoffOpacity = useTransform(handoffProgress, [0, 0.35, 1], [0.35, 1, 1]);
  const activeIndex = hoveredIndex ?? focusedIndex ?? scrolledIndex;

  useEffect(() => {
    const rows = rowRefs.current.slice(0, projects.length).filter((row) => row !== null);
    const centeredRows = new Set<number>();

    if (rows.length === 0) {
      return;
    }

    const selectCenteredRow = () => {
      if (centeredRows.size === 0) {
        setScrolledIndex(null);
        return;
      }

      const viewportCenter = window.innerHeight / 2;
      const closestIndex = [...centeredRows].reduce((closest, index) => {
        const row = rowRefs.current[index];
        const closestRow = rowRefs.current[closest];

        if (!row || !closestRow) {
          return closest;
        }

        const rowBox = row.getBoundingClientRect();
        const closestBox = closestRow.getBoundingClientRect();
        const rowDistance = Math.abs(rowBox.top + rowBox.height / 2 - viewportCenter);
        const closestDistance = Math.abs(
          closestBox.top + closestBox.height / 2 - viewportCenter,
        );

        return rowDistance < closestDistance ? index : closest;
      });

      setScrolledIndex(closestIndex);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const rowNumber = Number((entry.target as HTMLElement).dataset.projectRow);
          const index = rowNumber - 1;

          if (entry.isIntersecting) {
            centeredRows.add(index);
          } else {
            centeredRows.delete(index);
          }
        });

        selectCenteredRow();
      },
      {
        rootMargin: '-42% 0px -42% 0px',
        threshold: [0, 0.5, 1],
      },
    );

    rows.forEach((row) => observer.observe(row));

    return () => observer.disconnect();
  }, [projects.length]);

  return (
    <div
      data-project-showcase
      data-reduced-motion={shouldReduceMotion ? 'true' : 'false'}
      className="relative"
    >
      <motion.div
        data-showcase-intro
        className="mb-5 grid grid-cols-[auto_1fr_auto] items-center gap-3 font-mono text-[0.57rem] tracking-[0.15em] text-muted uppercase sm:gap-5 sm:text-[0.62rem]"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
      >
        <span className="text-foreground">Selected projects</span>
        <span className="relative h-px overflow-hidden bg-border">
          <motion.span
            className="absolute inset-y-0 left-0 w-20 bg-linear-to-r from-transparent via-accent to-transparent"
            animate={shouldReduceMotion ? { x: 0, opacity: 0.35 } : { x: ['-100%', '900%'], opacity: [0, 0.9, 0] }}
            transition={{ duration: shouldReduceMotion ? 0 : 4.5, repeat: shouldReduceMotion ? 0 : Infinity, ease: 'linear' }}
          />
        </span>
        <span>{projects.length} public projects</span>
      </motion.div>

      <div className="relative">
        <ul data-project-list className="border-t border-border">
          {projects.map((project, index) => (
            <ProjectRow
              key={project.title}
              project={project}
              evidence={projectEvidence[index]}
              industries={industries[index] ?? []}
              index={index}
              hasFinePointer={hasFinePointer}
              shouldReduceMotion={shouldReduceMotion}
              isActive={activeIndex === index}
              onHoverChange={(isHovered) => {
                setHoveredIndex(isHovered ? index : null);
              }}
              onFocus={() => setFocusedIndex(index)}
              onBlur={() => {
                setFocusedIndex((current) => (current === index ? null : current));
              }}
              rowRef={(element) => {
                rowRefs.current[index] = element;
              }}
            />
          ))}
        </ul>

        <div
          data-project-preview
          aria-hidden="true"
          className="pointer-events-none fixed right-[clamp(13rem,17vw,19rem)] top-1/2 z-50 hidden aspect-[16/10] w-[min(30vw,25rem)] -translate-y-1/2 lg:block"
        >
          {projectEvidence.map((evidence, index) => {
            const isPreviewActive = activeIndex === index;

            return (
              <motion.figure
                key={projects[index]?.title ?? evidence.href}
                data-project-preview-layer={index + 1}
                data-preview-active={isPreviewActive ? 'true' : 'false'}
                initial={false}
                animate={{ opacity: isPreviewActive ? 1 : 0 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.18,
                  delay: shouldReduceMotion || isPreviewActive ? 0 : 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={cn(
                  'absolute inset-0 overflow-hidden rounded-[1.25rem] border border-border bg-background shadow-[0_30px_90px_-24px_rgba(0,0,0,0.55)]',
                  isPreviewActive ? 'z-10' : 'z-0',
                )}
              >
                <PreviewArtwork evidence={evidence} decorative />
              </motion.figure>
            );
          })}
        </div>
      </div>

      <LiveContributionGraph shouldReduceMotion={shouldReduceMotion} />

      <div
        ref={handoffRef}
        data-projects-handoff
        data-reduced-motion={shouldReduceMotion ? 'true' : 'false'}
        className="relative mt-5 h-40 sm:h-48"
      >
        <motion.a
          data-showcase-outro
          href="#skills"
          className="sticky top-[calc(100dvh-5.25rem)] grid grid-cols-[auto_1fr_auto] items-center gap-3 overflow-hidden rounded-xl border border-border bg-background/95 px-3.5 pt-3.5 pb-3 font-mono text-[0.56rem] tracking-[0.14em] text-muted uppercase shadow-[0_22px_55px_-34px_var(--foreground)] backdrop-blur-xl transition-colors motion-reduce:transition-none hover:border-accent/45 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:gap-5 sm:text-[0.62rem]"
          style={{
            y: shouldReduceMotion ? 0 : handoffLift,
            opacity: shouldReduceMotion ? 1 : handoffOpacity,
          }}
        >
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 grid h-0.5"
            style={{ gridTemplateColumns: `repeat(${projectColorKeys.length}, minmax(0, 1fr))` }}
          >
            {projectColorKeys.map((colorKey) => (
              <span
                key={colorKey}
                style={{ backgroundColor: `var(--project-${colorKey})` }}
              />
            ))}
          </span>
          <span>
            {String(projects.length).padStart(2, '0')} /{' '}
            {String(projects.length).padStart(2, '0')} evidence logged
          </span>
          <span className="h-px bg-border" />
          <span className="text-accent">Continue to capabilities ↓</span>
        </motion.a>
      </div>
    </div>
  );
}
