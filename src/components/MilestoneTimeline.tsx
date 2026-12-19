import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { Milestone } from '../data/about';

export type EraFilter = 'all' | 'early' | 'recent';

interface MilestoneTimelineProps {
  milestones: Milestone[];
  eraFilter: EraFilter;
  onEraChange: (next: EraFilter) => void;
  totalCount: number;
}

function getMilestoneYearBadge(date: string): string {
  const yearMatch = date.match(/\b(\d{4})\b/);
  return yearMatch ? yearMatch[1] : date;
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function clampNumber(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/**
 * Scroll-driven vertical flex carousel that lays club milestones along a wide
 * alternating zig-zag spine with sticky dwell spacing so each item pauses cleanly
 * in the reading band before gliding upward.
 */
export function MilestoneTimeline({
  milestones,
  eraFilter,
  onEraChange,
  totalCount,
}: MilestoneTimelineProps) {
  const gradientId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const basePathRef = useRef<SVGPathElement>(null);
  const beamPathRef = useRef<SVGPathElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [useJsRevealFallback, setUseJsRevealFallback] = useState(false);

  const clampedActiveIndex =
    milestones.length > 0 ? Math.min(activeIndex, milestones.length - 1) : 0;
  const activeMilestone = milestones[clampedActiveIndex];

  useEffect(() => {
    setActiveIndex(0);
  }, [eraFilter, milestones.length]);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof CSS === 'undefined') return undefined;
    const supportsNativeView = CSS.supports(
      '(animation-timeline: view()) and (animation-range: entry)',
    );
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncFallbackFlag = () => {
      setUseJsRevealFallback(!supportsNativeView && !motionQuery.matches);
    };
    syncFallbackFlag();
    motionQuery.addEventListener('change', syncFallbackFlag);
    return () => motionQuery.removeEventListener('change', syncFallbackFlag);
  }, []);

  const syncGeometry = useCallback(() => {
    const wrapEl = wrapRef.current;
    const hudEl = hudRef.current;
    const carouselEl = carouselRef.current;
    const basePathEl = basePathRef.current;
    const beamPathEl = beamPathRef.current;
    if (!wrapEl || !carouselEl || !basePathEl || !beamPathEl) return;

    const hudIsSticky = hudEl ? window.getComputedStyle(hudEl).position === 'sticky' : false;
    if (hudEl) {
      const hudHeight = Math.ceil(hudEl.getBoundingClientRect().height);
      wrapEl.style.setProperty('--timeline-hud-h', `${hudIsSticky ? hudHeight : 0}px`);
    }

    const carouselRect = carouselEl.getBoundingClientRect();
    const points: { x: number; y: number }[] = [];

    for (let i = 0; i < milestones.length; i += 1) {
      const dotEl = dotRefs.current[i];
      if (!dotEl) continue;
      const dotRect = dotEl.getBoundingClientRect();
      points.push({
        x: dotRect.left + dotRect.width / 2 - carouselRect.left,
        y: dotRect.top + dotRect.height / 2 - carouselRect.top,
      });
    }

    if (points.length < 2) {
      basePathEl.setAttribute('d', '');
      beamPathEl.setAttribute('d', '');
    } else {
      const fullD = points
        .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
        .join(' ');
      basePathEl.setAttribute('d', fullD);

      // Compute progressive glowing trace down the zig-zag segments up to viewport focus
      const focusClientY = window.innerHeight * 0.44;
      const focusRelY = focusClientY - carouselRect.top;

      if (focusRelY <= points[0].y) {
        beamPathEl.setAttribute('d', '');
      } else {
        const beamSegments: string[] = [`M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`];
        for (let i = 0; i < points.length - 1; i += 1) {
          const a = points[i];
          const b = points[i + 1];
          if (focusRelY >= b.y) {
            beamSegments.push(`L ${b.x.toFixed(1)} ${b.y.toFixed(1)}`);
          } else {
            const spanY = Math.max(1, b.y - a.y);
            const t = Math.max(0, Math.min(1, (focusRelY - a.y) / spanY));
            const tipX = a.x + (b.x - a.x) * t;
            const tipY = a.y + (b.y - a.y) * t;
            beamSegments.push(`L ${tipX.toFixed(1)} ${tipY.toFixed(1)}`);
            break;
          }
        }
        beamPathEl.setAttribute('d', beamSegments.join(' '));
      }
    }

    // Track active sticky milestone & overall scroll traversal ratio based on actual card boxes
    const stickyFloorY =
      hudEl && hudIsSticky ? hudEl.getBoundingClientRect().bottom : 70;
    const targetBandY = stickyFloorY + clampNumber(window.innerHeight * 0.12, 32, 96);

    let nextActive = 0;
    let bestScore = Number.POSITIVE_INFINITY;
    for (let i = 0; i < milestones.length; i += 1) {
      const cardEl = cardRefs.current[i];
      if (!cardEl) continue;
      const rect = cardEl.getBoundingClientRect();
      // Ignore cards already scrolled past the sticky top obstruction boundary
      if (rect.bottom <= stickyFloorY + 24) continue;
      const dist = Math.abs(rect.top - targetBandY);
      if (dist < bestScore) {
        bestScore = dist;
        nextActive = i;
      }
    }
    if (bestScore === Number.POSITIVE_INFINITY && milestones.length > 0) {
      nextActive = milestones.length - 1;
    }

    const firstTop = stepRefs.current[0]?.getBoundingClientRect().top ?? carouselRect.top;
    const lastStage =
      stepRefs.current[milestones.length - 1]?.querySelector('.timeline-step-stage') ??
      stepRefs.current[milestones.length - 1];
    const lastBottom = lastStage?.getBoundingClientRect().top ?? carouselRect.bottom;
    const totalScrollable = Math.max(1, lastBottom - firstTop);
    const ratio = Math.max(0, Math.min(1, (targetBandY - firstTop) / totalScrollable));

    setActiveIndex((prev) => (prev === nextActive ? prev : nextActive));
    setScrollProgress((prev) => (Math.abs(prev - ratio) < 0.008 ? prev : ratio));
  }, [milestones]);

  useLayoutEffect(() => {
    syncGeometry();
  }, [syncGeometry, milestones]);

  useEffect(() => {
    let rafId = 0;
    const scheduleSync = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        syncGeometry();
      });
    };

    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(scheduleSync);
      if (carouselRef.current) ro.observe(carouselRef.current);
      if (hudRef.current) ro.observe(hudRef.current);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
      ro?.disconnect();
    };
  }, [syncGeometry]);

  // Fallback reveal observer for browsers without native CSS scroll-driven view() animations
  useEffect(() => {
    if (!useJsRevealFallback) return undefined;
    const steps = stepRefs.current.filter((el): el is HTMLDivElement => el !== null);
    if (steps.length === 0) return undefined;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    steps.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [useJsRevealFallback, milestones]);

  const jumpToMilestone = useCallback((index: number) => {
    const targetStep = stepRefs.current[index];
    if (!targetStep) return;

    const hudEl = hudRef.current;
    const hudIsSticky = hudEl ? window.getComputedStyle(hudEl).position === 'sticky' : false;
    const hudHeight = hudIsSticky && hudEl ? hudEl.getBoundingClientRect().height : 0;
    const navOffset = 70 + hudHeight + 24;
    const targetTop = targetStep.getBoundingClientRect().top + window.scrollY - navOffset;

    window.scrollTo({
      top: Math.max(0, targetTop),
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  }, []);

  const eraButtons = useMemo(
    () => [
      { id: 'all' as const, label: `All (${totalCount})` },
      { id: 'early' as const, label: '2021–2024' },
      { id: 'recent' as const, label: '2025–2027' },
    ],
    [totalCount],
  );

  return (
    <div ref={wrapRef} className="timeline-stage-wrap">
      <div ref={hudRef} className="timeline-hud">
        <div className="timeline-hud-top">
          <div className="timeline-hud-status">
            <span className="eyebrow">// milestone log · {milestones.length} entries</span>
            {activeMilestone ? (
              <span className="timeline-hud-active" aria-live="polite">
                <span
                  className={`timeline-hud-dot ${activeMilestone.upcoming ? 'is-upcoming' : ''}`}
                  aria-hidden="true"
                />
                <span className="timeline-hud-date">{activeMilestone.date}</span>
                <span className="timeline-hud-title">{activeMilestone.title}</span>
              </span>
            ) : null}
          </div>

          <div className="timeline-hud-actions">
            <div className="filter-tabs" role="group" aria-label="Filter milestones by era">
              {eraButtons.map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  className="filter-tab"
                  aria-pressed={eraFilter === btn.id}
                  onClick={() => onEraChange(btn.id)}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            <div className="timeline-step-nav" role="group" aria-label="Step through milestones">
              <button
                type="button"
                className="timeline-nav-btn"
                aria-label="Previous milestone"
                disabled={clampedActiveIndex <= 0}
                onClick={() => jumpToMilestone(Math.max(0, clampedActiveIndex - 1))}
              >
                <ChevronUp size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="timeline-nav-btn"
                aria-label="Next milestone"
                disabled={clampedActiveIndex >= milestones.length - 1}
                onClick={() =>
                  jumpToMilestone(Math.min(milestones.length - 1, clampedActiveIndex + 1))
                }
              >
                <ChevronDown size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="timeline-hud-rail">
          <div className="timeline-dots" aria-label="Jump to milestone">
            {milestones.map((m, idx) => {
              const isActive = idx === clampedActiveIndex;
              const isPassed = idx < clampedActiveIndex;
              return (
                <button
                  key={m.id}
                  type="button"
                  className={[
                    'timeline-dot-btn',
                    isActive ? 'is-active' : '',
                    isPassed ? 'is-passed' : '',
                    m.upcoming ? 'is-upcoming' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  aria-label={`Jump to ${m.date}: ${m.title}`}
                  aria-current={isActive ? 'step' : undefined}
                  title={`${m.date} — ${m.title}`}
                  onClick={() => jumpToMilestone(idx)}
                />
              );
            })}
          </div>
          <div className="timeline-progress-track" aria-hidden="true">
            <div
              className="timeline-progress-fill"
              style={{ transform: `scaleX(${scrollProgress.toFixed(3)})` }}
            />
          </div>
        </div>
      </div>

      <div
        ref={carouselRef}
        className={`timeline-carousel ${useJsRevealFallback ? 'has-scroll-fallback' : ''}`}
        role="list"
        aria-label="CyberCell BCET historical milestone carousel"
      >
        <svg className="timeline-zigzag-svg" aria-hidden="true">
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--cool)" />
              <stop offset="100%" stopColor="var(--warm)" />
            </linearGradient>
          </defs>
          <path ref={basePathRef} className="timeline-zigzag-base" />
          <path
            ref={beamPathRef}
            className="timeline-zigzag-beam"
            stroke={`url(#${gradientId})`}
          />
        </svg>

        {milestones.map((milestone, idx) => {
          const side = idx % 2 === 0 ? 'left' : 'right';
          const isActive = idx === clampedActiveIndex;
          const isPassed = idx < clampedActiveIndex;
          const isLast = idx === milestones.length - 1;
          const yearBadge = getMilestoneYearBadge(milestone.date);

          return (
            <div
              key={milestone.id}
              ref={(el) => {
                stepRefs.current[idx] = el;
              }}
              data-side={side}
              role="listitem"
              className={[
                'timeline-step',
                isActive ? 'is-active' : '',
                isPassed ? 'is-passed' : '',
                milestone.upcoming ? 'is-upcoming' : '',
                isLast ? 'is-last' : '',
              ]
                .filter(Boolean)
                .join(' ')}
            >
              <div className="timeline-step-stage">
                <div className="timeline-card-slot">
                  <article
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    className={`cyber-card timeline-zig-card ${milestone.upcoming ? 'is-upcoming' : ''}`}
                  >
                    <div className="timeline-card-top">
                      <span className="eyebrow">{milestone.date}</span>
                      {milestone.upcoming ? (
                        <span className="status-pill is-live">
                          <span className="status-dot is-pulsing" aria-hidden="true" />
                          <span>Upcoming</span>
                        </span>
                      ) : null}
                    </div>
                    <h3 className="timeline-card-title">{milestone.title}</h3>
                    <p className="pillar-desc">{milestone.description}</p>
                  </article>
                </div>

                <div className="timeline-spine-cell" aria-hidden="true">
                  <span
                    ref={(el) => {
                      dotRefs.current[idx] = el;
                    }}
                    className={`timeline-node-dot ${milestone.upcoming ? 'is-upcoming' : ''}`}
                  />
                </div>

                <div className="timeline-echo-slot" aria-hidden="true">
                  <div className="timeline-era-echo">
                    <span className="timeline-era-year">{yearBadge}</span>
                    <span className="timeline-era-caption">
                      {milestone.upcoming ? '// upcoming flagship' : `// ${milestone.date}`}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
