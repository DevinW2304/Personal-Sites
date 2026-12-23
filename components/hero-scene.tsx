"use client";

import { useCallback, useEffect, useRef, type ReactNode, type CSSProperties } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { buildRidges, buildStars, buildTrees, SCENE_H, SCENE_W } from "@/lib/ridges";
import { motionReduced, toggleTheme } from "@/lib/prefs";
import { revealTheme } from "@/lib/theme-reveal";

const RIDGES = buildRidges();
const TREES = buildTrees(RIDGES[RIDGES.length - 1].crest);
const STARS = buildStars();

/**
 * The Blue Ridge hero: sky, sun or moon, and six layers of ridges.
 * Light theme is daytime, dark theme is night (colors come from CSS
 * variables, so switching themes never re-renders the scene).
 *
 * Small surprises: the ridges shift with the pointer, the far ones lag
 * behind on scroll while the sun sinks, and clicking the sun or moon sets
 * it and switches the theme. The header's theme button does the same job
 * for everyone, and all motion stops when reduced motion is on.
 */
export function HeroScene({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const celestialRef = useRef<SVGSVGElement>(null);
  const frame = useRef<number | null>(null);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    sectionRef.current?.style.setProperty("--scroll", motionReduced() ? "0" : p.toFixed(4));
  });

  const onPointerMove = useCallback((e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || motionReduced()) return;
    const el = sectionRef.current;
    if (!el) return;
    const { clientX, clientY } = e;
    if (frame.current) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const box = el.getBoundingClientRect();
      el.style.setProperty("--px", ((clientX - box.left) / box.width - 0.5).toFixed(3));
      el.style.setProperty("--py", ((clientY - box.top) / box.height - 0.5).toFixed(3));
    });
  }, []);

  const onPointerLeave = useCallback(() => {
    const el = sectionRef.current;
    if (!el) return;
    el.style.setProperty("--px", "0");
    el.style.setProperty("--py", "0");
  }, []);

  const onCelestialClick = useCallback(() => {
    const body = celestialRef.current;
    if (!body || motionReduced()) {
      toggleTheme();
      return;
    }
    if (body.classList.contains("is-setting")) return;
    body.classList.add("is-setting");
    window.setTimeout(() => revealTheme(body, () => body.classList.remove("is-setting")), 600);
  }, []);

  useEffect(() => () => {
    if (frame.current) cancelAnimationFrame(frame.current);
  }, []);

  // Pointer movement uses `transform` (eased in CSS); scroll uses `translate`,
  // which has no transition, so it stays locked to the scrollbar.
  const layer = (depth: number): CSSProperties => ({
    transform: `translate3d(calc(var(--px, 0) * ${depth} * -7px), calc(var(--py, 0) * ${depth} * -2px), 0)`,
  });

  return (
    <section
      ref={sectionRef}
      aria-label="Introduction"
      className="sky relative -mt-16 overflow-hidden pt-16"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {/* Stars (night only) */}
      <svg className="scene-stars pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
        {STARS.map((s, i) => (
          <circle key={i} cx={`${s.x}%`} cy={`${s.y}%`} r={s.r} fill="#ffffff" opacity={s.o} />
        ))}
      </svg>

      {/* Sun by day, moon by night */}
      <div
        className="scene-layer scene-sink absolute right-[5%] top-[76px] z-[15] size-11 cursor-pointer lg:right-[12%] lg:top-[22%] lg:size-28"
        style={layer(0.6)}
        aria-hidden="true"
      >
        <svg
          ref={celestialRef}
          viewBox="0 0 100 100"
          className="scene-celestial size-full"
          onClick={onCelestialClick}
        >
          <circle cx="50" cy="50" r="48" style={{ fill: "var(--celestial)" }} />
          <circle cx="36" cy="38" r="8" style={{ fill: "var(--crater)" }} />
          <circle cx="64" cy="62" r="6" style={{ fill: "var(--crater)" }} />
          <circle cx="60" cy="30" r="3.5" style={{ fill: "var(--crater)" }} />
        </svg>
      </div>

      {/* Birds (day only) */}
      <svg
        className="scene-birds scene-layer pointer-events-none absolute right-[24%] top-[18%] hidden h-10 w-24 lg:block"
        viewBox="0 0 96 40"
        aria-hidden="true"
        style={layer(1.6)}
      >
        <g fill="none" style={{ stroke: "var(--bird)" }} strokeWidth="2.4" strokeLinecap="round">
          <path d="M6 22 q6 -7 12 0 q6 -7 12 0" />
          <path d="M38 10 q6 -7 12 0 q6 -7 12 0" />
          <path d="M60 30 q5 -6 10 0 q5 -6 10 0" />
        </g>
      </svg>

      <div className="relative z-10">{children}</div>

      <div className="pointer-events-none relative z-20 -mb-px -mt-10 md:-mt-28">
        <svg
          viewBox={`0 0 ${SCENE_W} ${SCENE_H}`}
          preserveAspectRatio="xMidYMax slice"
          className="block h-[clamp(190px,36vw,520px)] w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="mist" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" style={{ stopColor: "var(--haze)", stopOpacity: 0 }} />
              <stop offset="1" style={{ stopColor: "var(--haze)", stopOpacity: 1 }} />
            </linearGradient>
          </defs>
          {RIDGES.map((r, i) => (
            <g key={i} className="scene-layer" style={{
                ...layer(r.depth * 1.4),
                translate: `0 calc(var(--scroll, 0) * ${(RIDGES.length - 1 - i) * 26}px)`,
              }}>
              <path d={r.d} style={{ fill: `var(--ridge-${i + 1})` }} />
              {r.mist > 0 && <path d={r.d} fill="url(#mist)" opacity={r.mist} />}
              {i === RIDGES.length - 1 && <path d={TREES} style={{ fill: `var(--ridge-${i + 1})` }} />}
            </g>
          ))}
        </svg>
        <p className="absolute bottom-3 right-4 text-sm text-[#eef2fa] md:bottom-5 md:right-8">
          The view from Blacksburg, Virginia
        </p>
      </div>
    </section>
  );
}
