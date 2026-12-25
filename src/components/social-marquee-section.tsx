'use client';

import {
  ArrowUpRight,
  MessageCircle,
} from 'lucide-react';
import {
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
  type ComponentType,
} from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { cn } from '@/lib/utils';

const LOOP_DURATION_SECONDS = 30;
const IDLE_RESUME_DELAY_SECONDS = 0.22;
const MIN_SCROLL_TIME_SCALE = 1.35;
const MAX_SCROLL_TIME_SCALE = 6;

type PlatformIcon = ComponentType<{ className?: string }>;

type SocialLink = {
  platform: string;
  handle: string;
  href: string;
  color: string;
  Icon: PlatformIcon;
};

function XIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.657l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.25" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V8.98h3.42v1.57h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.29ZM5.32 7.41a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM7.1 20.45H3.54V8.98H7.1v11.47Z" />
    </svg>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.79-.26.79-.58v-2.23c-3.34.72-4.03-1.42-4.03-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.21.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.11-3.18 0 0 1.01-.32 3.3 1.23A11.5 11.5 0 0 1 12 6.8c1.02 0 2.05.14 3.01.4 2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.62-5.48 5.92.43.38.82 1.11.82 2.23v3.29c0 .32.19.7.8.58A12 12 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
    </svg>
  );
}

const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: 'WhatsApp',
    handle: '+91 97925 44925',
    href: 'https://wa.me/919792544925',
    color: '#25d366',
    Icon: MessageCircle,
  },
  {
    platform: 'Instagram',
    handle: '@shubh_builds_',
    href: 'https://instagram.com/shubh_builds_',
    color: '#e4405f',
    Icon: InstagramIcon,
  },
  {
    platform: 'LinkedIn',
    handle: '/in/shubh-saxena-a80376296',
    href: 'https://linkedin.com/in/shubh-saxena-a80376296',
    color: '#0a66c2',
    Icon: LinkedInIcon,
  },
  {
    platform: 'GitHub',
    handle: '@shubhsaxena2020',
    href: 'https://github.com/shubhsaxena2020',
    color: '#8b8b93',
    Icon: GitHubIcon,
  },
  {
    platform: 'X',
    handle: '@Ghostmanhanuyt',
    href: 'https://x.com/Ghostmanhanuyt',
    color: '#71717a',
    Icon: XIcon,
  },
];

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

function SocialCard({ link, duplicate }: { link: SocialLink; duplicate: boolean }) {
  const Icon = link.Icon;

  return (
    <a
      data-social-card={link.platform.toLowerCase()}
      href={link.href}
      target="_blank"
      rel="noreferrer"
      tabIndex={duplicate ? -1 : undefined}
      aria-label={`Open ${link.platform}: ${link.handle}`}
      className={cn(
        'group/card relative flex w-[min(19rem,calc(100vw-4rem))] shrink-0 flex-col overflow-hidden rounded-[1.25rem] border border-border bg-background/90 p-5 shadow-[0_22px_55px_-42px_var(--foreground)] backdrop-blur-sm',
        'transition-[border-color,transform,box-shadow] duration-300 motion-reduce:transition-none',
        'hover:-translate-y-1 hover:border-accent/45 hover:shadow-[0_28px_65px_-38px_var(--foreground)]',
        'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent',
      )}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-0.5"
        style={{ backgroundColor: link.color }}
      />

      <span className="flex items-start justify-between gap-5">
        <span className="flex min-w-0 items-center gap-3">
          <span
            aria-hidden="true"
            className="grid size-11 shrink-0 place-items-center rounded-full border border-current/20 bg-foreground/[0.035]"
            style={{ color: link.color }}
          >
            <Icon className="size-5" />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-semibold tracking-[-0.015em]">
              Shubh Saxena
            </span>
            <span className="mt-0.5 block truncate text-xs text-muted">
              {link.handle}
            </span>
          </span>
        </span>

        <ArrowUpRight
          aria-hidden="true"
          className="mt-1 size-4 shrink-0 text-muted transition-transform duration-200 motion-reduce:transition-none group-hover/card:-translate-y-0.5 group-hover/card:translate-x-0.5 group-hover/card:text-foreground"
        />
      </span>

      <span className="mt-6 flex items-center gap-3 border-t border-border pt-3 font-mono text-[0.58rem] tracking-[0.15em] uppercase">
        <span style={{ color: `var(--social-label-${link.platform.toLowerCase()})` }}>{link.platform}</span>
        <span className="h-px flex-1 bg-border" />
        <span className="text-muted">Open link</span>
      </span>
    </a>
  );
}

export function SocialMarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;

    if (!section || !track || shouldReduceMotion) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const loopTween = gsap.to(track, {
        xPercent: -50,
        duration: LOOP_DURATION_SECONDS,
        ease: 'none',
        repeat: -1,
        force3D: true,
      });
      loopTween.timeScale(1);

      const resumeIdleMotion = gsap
        .delayedCall(IDLE_RESUME_DELAY_SECONDS, () => {
          gsap.to(loopTween, {
            timeScale: 1,
            duration: 0.65,
            ease: 'power2.out',
            overwrite: true,
          });
        })
        .pause();

      ScrollTrigger.create({
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const velocityScale = gsap.utils.clamp(
            MIN_SCROLL_TIME_SCALE,
            MAX_SCROLL_TIME_SCALE,
            Math.abs(self.getVelocity()) / 320,
          );
          const directionalScale = self.direction > 0 ? velocityScale : -velocityScale;

          gsap.to(loopTween, {
            timeScale: directionalScale,
            duration: 0.18,
            ease: 'power2.out',
            overwrite: true,
          });
          resumeIdleMotion.restart(true);
        },
      });
    }, section);

    return () => context.revert();
  }, [shouldReduceMotion]);

  return (
    <section
      ref={sectionRef}
      id="social"
      data-social-marquee
      data-reduced-motion={shouldReduceMotion ? 'true' : 'false'}
      aria-labelledby="social-heading"
      className="relative z-20 overflow-hidden border-t border-border bg-background py-20 sm:py-24"
    >
      <div className="mx-auto mb-10 w-full max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="flex items-center gap-3 font-mono text-[0.6rem] tracking-[0.16em] text-muted uppercase">
          <span className="text-foreground">Across the web</span>
          <span className="h-px flex-1 bg-border" />
          <span>5 verified links</span>
        </div>
        <div className="mt-4 grid gap-3 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end lg:gap-12">
          <h2
            id="social-heading"
            className="font-display text-[clamp(2.75rem,6vw,5.75rem)] leading-[0.84] font-bold tracking-[-0.015em]"
          >
            More places to connect.
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-muted sm:text-base">
            Follow the build log, inspect the code, or start a direct conversation on the platform you already use.
          </p>
        </div>
      </div>

      <div
        data-social-marquee-viewport
        className={cn(
          'w-full px-2 sm:px-4',
          shouldReduceMotion ? 'overflow-x-auto pb-3' : 'overflow-hidden',
        )}
        style={
          shouldReduceMotion
            ? undefined
            : {
                maskImage:
                  'linear-gradient(to right, transparent, black 5%, black 95%, transparent)',
              }
        }
      >
        <div
          ref={trackRef}
          data-social-marquee-track
          className="flex w-max will-change-transform"
        >
          {Array.from({ length: shouldReduceMotion ? 1 : 2 }).map((_, groupIndex) => {
            const duplicate = groupIndex > 0;

            return (
              <div
                key={groupIndex}
                data-social-marquee-group={groupIndex + 1}
                aria-hidden={duplicate ? 'true' : undefined}
                className="flex shrink-0 gap-4 pr-4"
              >
                {SOCIAL_LINKS.map((link) => (
                  <SocialCard
                    key={`${groupIndex}-${link.platform}`}
                    link={link}
                    duplicate={duplicate}
                  />
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
