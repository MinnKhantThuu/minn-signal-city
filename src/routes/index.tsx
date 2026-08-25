import { ClientOnly, Link, createFileRoute } from '@tanstack/react-router';
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Compass,
  PauseCircle,
  PlayCircle,
  Sparkles,
} from 'lucide-react';
import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { DistrictMap } from '@/components/district-map';
import { DistrictPanel } from '@/components/district-panel';
import { Button } from '@/components/ui/button';
import { WorldPoster } from '@/components/world-poster';
import {
  districts,
  profile,
  type DistrictId,
} from '@/data/portfolio';

const SignalWorld = lazy(() => import('@/components/signal-world'));

export const Route = createFileRoute('/')({
  component: SignalCity,
});

function SignalCity() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [exploreMode, setExploreMode] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [motionReady, setMotionReady] = useState(false);
  const [coarsePointer, setCoarsePointer] = useState(false);
  const [webglAvailable, setWebglAvailable] = useState(true);
  const stageRef = useRef<HTMLElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const activeDistrict = districts[activeIndex] ?? districts[0];

  const selectDistrict = useCallback((id: DistrictId) => {
    const nextIndex = districts.findIndex((district) => district.id === id);
    if (nextIndex >= 0) setActiveIndex(nextIndex);
  }, []);

  const exitExplore = useCallback(() => {
    if (typeof document !== 'undefined' && document.pointerLockElement) {
      document.exitPointerLock();
    }
    setExploreMode(false);
  }, []);

  const goNext = useCallback(() => {
    exitExplore();
    setActiveIndex((index) => (index + 1) % districts.length);
  }, [exitExplore]);

  const goPrevious = useCallback(() => {
    exitExplore();
    setActiveIndex((index) => (index - 1 + districts.length) % districts.length);
  }, [exitExplore]);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerQuery = window.matchMedia('(pointer: coarse)');
    const syncMotion = () => setReducedMotion(motionQuery.matches);
    const syncPointer = () => setCoarsePointer(pointerQuery.matches);

    syncMotion();
    syncPointer();
    setMotionReady(true);
    motionQuery.addEventListener('change', syncMotion);
    pointerQuery.addEventListener('change', syncPointer);

    try {
      const canvas = document.createElement('canvas');
      const available = Boolean(canvas.getContext('webgl2'));
      setWebglAvailable(available);
      if (!available) exitExplore();
    } catch {
      setWebglAvailable(false);
    }

    return () => {
      motionQuery.removeEventListener('change', syncMotion);
      pointerQuery.removeEventListener('change', syncPointer);
    };
  }, [exitExplore]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;

      if (event.key === 'Escape' && exploreMode) {
        exitExplore();
        return;
      }

      if (target?.closest('button, a, input, textarea, select, [contenteditable="true"]')) return;

      if (exploreMode) return;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        event.preventDefault();
        goNext();
      }
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        event.preventDefault();
        goPrevious();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [exitExplore, exploreMode, goNext, goPrevious]);

  useEffect(() => {
    let cancelled = false;
    let context: { revert: () => void } | undefined;

    if (!motionReady) return;

    void import('gsap').then((module) => {
      if (cancelled || !stageRef.current) return;
      const gsap = module.gsap ?? module.default;
      const storyContent = storyRef.current?.firstElementChild;
      const progress = stageRef.current?.querySelector('.tour-progress-fill');

      context = gsap.context(() => {
        if (reducedMotion) {
          if (progress) gsap.set(progress, { scaleX: (activeIndex + 1) / districts.length });
          return;
        }
        if (!storyContent) return;
        gsap.fromTo(
          storyContent,
          { autoAlpha: 0, y: 24, filter: 'blur(10px)' },
          {
            autoAlpha: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.72,
            ease: 'power3.out',
            clearProps: 'transform,opacity,visibility,filter',
          },
        );
        if (progress) {
          gsap.fromTo(
            progress,
            { scaleX: Math.max(activeIndex / districts.length, 0.04) },
            {
              scaleX: (activeIndex + 1) / districts.length,
              duration: 0.8,
              ease: 'power2.inOut',
            },
          );
        }
      }, stageRef.current);
    });

    return () => {
      cancelled = true;
      context?.revert();
    };
  }, [activeIndex, motionReady, reducedMotion]);

  const beginTour = () => {
    exitExplore();
    setActiveIndex(1);
  };

  const selectWorldDistrict = (id: DistrictId) => {
    selectDistrict(id);
    exitExplore();
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLElement>) => {
    if ((event.target as HTMLElement).closest('button, a')) return;
    if (event.touches.length !== 1) {
      touchStart.current = null;
      return;
    }
    const touch = event.changedTouches[0];
    touchStart.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
    if (exploreMode || touchStart.current === null) return;
    const touch = event.changedTouches[0];
    if (!touch) return;
    const deltaX = touch.clientX - touchStart.current.x;
    const deltaY = touch.clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(deltaX) < 54 || Math.abs(deltaX) <= Math.abs(deltaY) * 1.25) return;
    if (deltaX < 0) goNext();
    else goPrevious();
  };

  return (
    <main className={`signal-city-shell${reducedMotion ? ' reduce-motion' : ''}`}>
      <Link className="skip-link" to="/resume">
        Skip 3D experience
      </Link>

      <header className="signal-header">
        <button
          type="button"
          className="brand-lockup"
          aria-label="Return to Minn Khant Thu identity beacon"
          onClick={() => {
            exitExplore();
            setActiveIndex(0);
          }}
        >
          <span className="brand-mark">MK</span>
          <span>
            <strong>Signal City</strong>
            <small>Systems in motion</small>
          </span>
        </button>
        <div className="system-status" aria-label="Portfolio system online">
          <span className="status-light" />
          <span>System online</span>
          <span className="status-code">BKK · 13°45′N</span>
        </div>
        <div className="header-actions">
          <Button asChild variant="ghost" size="sm">
            <Link to="/resume">Resume</Link>
          </Button>
          <Button asChild variant="ghost" size="sm" className="contact-link">
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
              Let&apos;s connect <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
        </div>
      </header>

      <section
        id="world-stage"
        ref={stageRef}
        className={`identity-deck${exploreMode ? ' is-exploring' : ''}`}
        aria-labelledby={activeIndex === 0 ? 'identity-title' : 'district-title'}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={() => { touchStart.current = null; }}
      >
        <div className="world-layer" aria-hidden="true">
          {webglAvailable ? (
            <ClientOnly fallback={<WorldPoster />}>
              <Suspense fallback={<WorldPoster />}>
                <SignalWorld
                  activeId={activeDistrict.id}
                  exploreMode={exploreMode}
                  reducedMotion={reducedMotion}
                  onSelect={selectWorldDistrict}
                  onExitExplore={exitExplore}
                />
              </Suspense>
            </ClientOnly>
          ) : (
            <WorldPoster />
          )}
        </div>
        <div className="world-vignette" aria-hidden="true" />

        <div
          ref={storyRef}
          className="story-panel"
          aria-hidden={exploreMode}
          inert={exploreMode ? true : undefined}
        >
          {activeIndex === 0 ? (
            <div className="identity-copy">
              <div className="eyebrow">
                <Sparkles aria-hidden="true" />
                <span>Arrival beacon / Portfolio 2026</span>
              </div>
              <p className="identity-kicker">{profile.name} · Senior Flutter Developer · Bangkok</p>
              <h1 id="identity-title">
                I build the <span>surface</span>
                <br />
                and the systems <em>behind it.</em>
              </h1>
              <p className="identity-summary">
                Mobile craft, streaming platforms, device integrations, and web systems—connected into products people can actually use.
              </p>

              <div className="hero-actions">
                <Button size="lg" onClick={beginTour}>
                  Start guided tour <ArrowDownRight aria-hidden="true" />
                </Button>
                {webglAvailable ? (
                  <Button
                    size="lg"
                    variant="outline"
                    aria-pressed={exploreMode}
                    onClick={() => setExploreMode(true)}
                  >
                    <Compass aria-hidden="true" />
                    Explore freely
                  </Button>
                ) : null}
              </div>

              <ul className="stack-signal" aria-label="Primary technology stack">
                {profile.stack.map((item, index) => (
                  <li key={item}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <DistrictPanel district={activeDistrict} onNext={goNext} />
          )}
        </div>

        {!exploreMode ? (
          <>
            <DistrictMap activeId={activeDistrict.id} onSelect={selectDistrict} />

            <div className="mode-toolbar" aria-label="Experience controls">
              {webglAvailable ? (
                <Button variant="outline" size="sm" onClick={() => setExploreMode(true)}>
                  <Compass aria-hidden="true" /> Explore city
                </Button>
              ) : null}
              <Button
                variant="ghost"
                size="sm"
                aria-label="Reduce motion"
                aria-pressed={reducedMotion}
                onClick={() => setReducedMotion((value) => !value)}
              >
                {reducedMotion ? <PlayCircle aria-hidden="true" /> : <PauseCircle aria-hidden="true" />}
                {reducedMotion ? 'Enable motion' : 'Reduce motion'}
              </Button>
            </div>

            <div className="tour-controls" aria-label="Guided tour navigation">
              <Button variant="ghost" size="icon" onClick={goPrevious} aria-label="Previous district">
                <ArrowLeft aria-hidden="true" />
              </Button>
              <span>{activeDistrict.shortTitle}</span>
              <Button variant="ghost" size="icon" onClick={goNext} aria-label="Next district">
                <ArrowRight aria-hidden="true" />
              </Button>
            </div>

            <div className="tour-rail" aria-hidden="true">
              <span className="tour-progress"><span className="tour-progress-fill" /></span>
              <span>{activeDistrict.number}</span>
              <p>{activeDistrict.eyebrow}</p>
              <span>{districts.length.toString().padStart(2, '0')}</span>
            </div>
          </>
        ) : (
          <>
            <div className="explore-hud" role="status">
              <Compass aria-hidden="true" />
              <span>Free exploration active</span>
              <small>
                {coarsePointer
                  ? 'Drag to orbit · pinch to zoom · tap a district to inspect'
                  : 'Click to look · WASD to walk · select a district to inspect'}
              </small>
              <div className="explore-actions">
                {!coarsePointer ? (
                  <Button
                    size="sm"
                    onClick={() => document.querySelector<HTMLCanvasElement>('#world-stage canvas')?.requestPointerLock()}
                  >
                    Enter navigation
                  </Button>
                ) : null}
                <Button size="sm" variant="outline" onClick={exitExplore}>
                  Exit explore
                </Button>
              </div>
            </div>
            {!coarsePointer ? <span className="explore-reticle" aria-hidden="true" /> : null}
          </>
        )}

        <p className="sr-only" aria-live="polite">
          Viewing district {activeDistrict.number}: {activeDistrict.shortTitle}.
        </p>
      </section>
    </main>
  );
}
