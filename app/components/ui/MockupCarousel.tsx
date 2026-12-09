"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { IconChevronLeft, IconChevronRight, IconPlayerPauseFilled, IconPlayerPlayFilled } from "@tabler/icons-react";

const AUTOPLAY_MS = 4000;
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}
const prefersReducedMotion = () => window.matchMedia(REDUCED_MOTION).matches;

export interface Mockup {
  src: string;
  alt: string;
}

// One mockup at a time: swipe or scroll on touch, arrows and dots everywhere else.
// Built on CSS scroll-snap, so it still works if JavaScript fails.
// Autoplays every 4 s, pauses on hover, focus or the pause button, and stays still
// for visitors who prefer reduced motion.
export default function MockupCarousel({ name, mockups }: { name: string; mockups: Mockup[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  // Server render and first paint assume reduced motion, so nothing moves before we know.
  const reduced = useSyncExternalStore(subscribeReducedMotion, prefersReducedMotion, () => true);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => setIndex(Math.round(el.scrollLeft / el.clientWidth));
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const go = useCallback(
    (i: number) => {
      const el = track.current;
      if (!el) return;
      const next = (i + mockups.length) % mockups.length;
      el.scrollTo({ left: next * el.clientWidth, behavior: prefersReducedMotion() ? "auto" : "smooth" });
      setIndex(next);
    },
    [mockups.length],
  );

  const autoplay = playing && !held && !reduced;
  useEffect(() => {
    if (!autoplay) return;
    const id = window.setTimeout(() => {
      if (!document.hidden) go(index + 1);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [autoplay, index, go]);

  const button =
    "absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-brand-border bg-brand-bg/80 text-brand-text backdrop-blur transition-colors hover:border-brand-accent-end hover:text-brand-accent-end focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-accent-end";

  return (
    <div className="mt-8" role="region" aria-roledescription="carousel" aria-label={`${name} screenshots`}>
      <div
        className="relative"
        onMouseEnter={() => setHeld(true)}
        onMouseLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={() => setHeld(false)}
        onTouchStart={() => setHeld(true)}
        onTouchEnd={() => setHeld(false)}
      >
        <ul
          ref={track}
          aria-live={autoplay ? "off" : "polite"}
          className="flex snap-x snap-mandatory overflow-x-auto rounded-brand-lg border border-brand-border [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") { e.preventDefault(); go(index + 1); }
            if (e.key === "ArrowLeft") { e.preventDefault(); go(index - 1); }
          }}
        >
          {mockups.map((m, i) => (
            <li
              key={m.src}
              className="w-full shrink-0 snap-center"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${mockups.length}`}
            >
              <Image
                src={m.src}
                alt={m.alt}
                width={1270}
                height={760}
                sizes="(min-width: 1280px) 1100px, 100vw"
                className="h-auto w-full"
                priority={false}
              />
            </li>
          ))}
        </ul>
        <button type="button" className={`${button} left-3`} onClick={() => go(index - 1)} aria-label="Previous screenshot">
          <IconChevronLeft size={20} aria-hidden="true" />
        </button>
        <button type="button" className={`${button} right-3`} onClick={() => go(index + 1)} aria-label="Next screenshot">
          <IconChevronRight size={20} aria-hidden="true" />
        </button>
      </div>
      <div className="mt-4 flex items-center justify-center gap-1">
        {!reduced && (
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause slideshow" : "Play slideshow"}
            className="mr-2 flex h-11 w-11 items-center justify-center rounded-full text-brand-muted transition-colors hover:text-brand-accent-end"
          >
            {playing ? <IconPlayerPauseFilled size={16} aria-hidden="true" /> : <IconPlayerPlayFilled size={16} aria-hidden="true" />}
          </button>
        )}
        {mockups.map((m, i) => (
          <button
            key={m.src}
            type="button"
            onClick={() => go(i)}
            aria-label={`Show screenshot ${i + 1}`}
            aria-current={i === index ? "true" : undefined}
            className="flex h-11 w-8 items-center justify-center"
          >
            <span
              className={`block h-2 rounded-full transition-all ${i === index ? "w-6 bg-brand-accent-end" : "w-2 bg-brand-border"}`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
