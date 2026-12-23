"use client";

import { useEffect, useId, useRef, useState, type ReactNode, type RefObject } from "react";
import { LazyMotion, useInView } from "motion/react";
import * as m from "motion/react-m";
import { motionReduced } from "@/lib/prefs";
import { cn } from "@/lib/utils";

const loadFeatures = () => import("@/lib/motion-features").then((mod) => mod.default);

type NodeRef = RefObject<HTMLDivElement | null>;

/**
 * A line between two boxes with a pulse of light running along it.
 * Adapted from Magic UI's Animated Beam (magicui.design): the pulse runs
 * twice and stops, and the plain line is all you get with reduced motion.
 * Lines run left to right, or top to bottom when the boxes are stacked.
 */
function Beam({
  containerRef,
  fromRef,
  toRef,
  play,
  twoWay = false,
}: {
  containerRef: NodeRef;
  fromRef: NodeRef;
  toRef: NodeRef;
  play: boolean;
  /** Data goes both ways, so the second pulse runs back. */
  twoWay?: boolean;
}) {
  const id = useId();
  const [line, setLine] = useState({ d: "", w: 0, h: 0, vertical: false });

  useEffect(() => {
    const container = containerRef.current;
    const from = fromRef.current;
    const to = toRef.current;
    if (!container || !from || !to) return;
    const update = () => {
      const c = container.getBoundingClientRect();
      const a = from.getBoundingClientRect();
      const b = to.getBoundingClientRect();
      if (b.left < a.right) {
        const x1 = a.left - c.left + a.width / 2;
        const y1 = a.bottom - c.top;
        const x2 = b.left - c.left + b.width / 2;
        const y2 = b.top - c.top;
        const mid = (y1 + y2) / 2;
        setLine({ d: `M${x1},${y1} C${x1},${mid} ${x2},${mid} ${x2},${y2}`, w: c.width, h: c.height, vertical: true });
        return;
      }
      const x1 = a.right - c.left;
      const y1 = a.top - c.top + a.height / 2;
      const x2 = b.left - c.left;
      const y2 = b.top - c.top + b.height / 2;
      const mid = (x1 + x2) / 2;
      setLine({ d: `M${x1},${y1} C${mid},${y1} ${mid},${y2} ${x2},${y2}`, w: c.width, h: c.height, vertical: false });
    };
    const observer = new ResizeObserver(update);
    [container, from, to].forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [containerRef, fromRef, toRef]);

  return (
    <svg
      aria-hidden="true"
      fill="none"
      width={line.w}
      height={line.h}
      viewBox={`0 0 ${line.w} ${line.h}`}
      className="pointer-events-none absolute left-0 top-0"
    >
      <path d={line.d} strokeWidth="2" style={{ stroke: "var(--input)" }} />
      {play && (
        <>
          <path d={line.d} strokeWidth="4" strokeLinecap="round" stroke={`url(#${id})`} />
          <defs>
            <m.linearGradient
              key={line.vertical ? "down" : "across"}
              id={id}
              gradientUnits="userSpaceOnUse"
              {...(line.vertical
                ? { x1: "0%", x2: "0%", initial: { y1: "0%", y2: "-20%" }, animate: { y1: "120%", y2: "100%" } }
                : { y1: "0%", y2: "0%", initial: { x1: "0%", x2: "-20%" }, animate: { x1: "120%", x2: "100%" } })}
              transition={{
                duration: 2.2,
                ease: "easeInOut",
                repeat: 1,
                repeatType: twoWay ? "reverse" : "loop",
                repeatDelay: 0.4,
              }}
            >
              <stop style={{ stopColor: "var(--beam)", stopOpacity: 0 }} />
              <stop offset="50%" style={{ stopColor: "var(--beam)" }} />
              <stop offset="100%" style={{ stopColor: "var(--beam)", stopOpacity: 0 }} />
            </m.linearGradient>
          </defs>
        </>
      )}
    </svg>
  );
}

function Box({
  ref,
  className,
  title,
  detail,
  showDetail = false,
}: {
  ref: NodeRef;
  className?: string;
  title: string;
  detail?: string;
  /** Keep the detail line on phones, where it's hidden by default to save room. */
  showDetail?: boolean;
}) {
  return (
    <div
      ref={ref}
      className={cn("relative z-10 rounded-xl border-2 bg-background px-2 py-2.5 text-center sm:px-4 sm:py-3", className)}
    >
      <p className="text-sm font-bold leading-snug sm:text-base">{title}</p>
      {detail && (
        <p className={cn("mt-1 text-sm leading-snug text-muted-foreground", !showDetail && "hidden sm:block")}>{detail}</p>
      )}
    </div>
  );
}

/** The frame, the caption, and the cue to play once the diagram is on screen. */
function Flow({
  className,
  caption,
  children,
}: {
  className: string;
  caption: ReactNode;
  children: (beam: { containerRef: NodeRef; play: boolean }) => ReactNode;
}) {
  const container = useRef<HTMLDivElement>(null);
  const inView = useInView(container, { once: true, amount: 0.5 });
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (inView && !motionReduced()) setPlay(true);
  }, [inView]);

  return (
    <LazyMotion features={loadFeatures} strict>
      <figure className="rounded-2xl border-2 bg-card p-4 sm:p-8">
        <div ref={container} className={cn("relative grid items-center", className)}>
          {children({ containerRef: container, play })}
        </div>
        <figcaption className="mt-6 max-w-prose text-base text-muted-foreground">{caption}</figcaption>
      </figure>
    </LazyMotion>
  );
}

/** How data moves through the Whole Foods prototype. */
export function WholeFoodsFlow() {
  const json = useRef<HTMLDivElement>(null);
  const api = useRef<HTMLDivElement>(null);
  const shop = useRef<HTMLDivElement>(null);
  const search = useRef<HTMLDivElement>(null);
  const product = useRef<HTMLDivElement>(null);
  const supabase = useRef<HTMLDivElement>(null);
  const login = useRef<HTMLDivElement>(null);
  const orders = useRef<HTMLDivElement>(null);

  return (
    <Flow
      className="grid-cols-3 gap-x-6 sm:gap-x-16 lg:gap-x-28"
      caption="The catalog is read from JSON files through the DataAPI, which feeds the shop, search, and product screens. Login and orders read from and write to Supabase."
    >
      {(beam) => (
        <>
          <Beam {...beam} fromRef={json} toRef={api} />
          <Beam {...beam} fromRef={api} toRef={shop} />
          <Beam {...beam} fromRef={api} toRef={search} />
          <Beam {...beam} fromRef={api} toRef={product} />
          <Beam {...beam} fromRef={supabase} toRef={login} twoWay />
          <Beam {...beam} fromRef={supabase} toRef={orders} twoWay />

          <Box ref={json} title="JSON files" detail="Products, categories, stores, promotions" />
          <Box ref={api} title="DataAPI" detail="Loads and queries the catalog" />
          <div className="grid gap-3">
            <Box ref={shop} title="Shop" />
            <Box ref={search} title="Search" />
            <Box ref={product} title="Product detail" />
          </div>

          <Box ref={supabase} title="Supabase" detail="Auth and Postgres" className="mt-8" />
          <div className="col-start-3 mt-8 grid gap-3">
            <Box ref={login} title="Login" />
            <Box ref={orders} title="Orders" />
          </div>
        </>
      )}
    </Flow>
  );
}

/** How NBA data becomes a BIQ score: five stages across, or stacked on small screens. */
export function BiqFlow() {
  const stats = useRef<HTMLDivElement>(null);
  const nba = useRef<HTMLDivElement>(null);
  const load = useRef<HTMLDivElement>(null);
  const roster = useRef<HTMLDivElement>(null);
  const db = useRef<HTMLDivElement>(null);
  const api = useRef<HTMLDivElement>(null);
  const site = useRef<HTMLDivElement>(null);

  return (
    <Flow
      className="grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-5 lg:gap-x-12 lg:gap-y-8"
      caption="Stats and rosters load on a schedule and land in one database. The back end reads from there, works out the scores, and hands them to the site. Live box scores skip all that and come straight from NBA.com."
    >
      {(beam) => (
        <>
          <Beam {...beam} fromRef={stats} toRef={load} />
          <Beam {...beam} fromRef={nba} toRef={roster} />
          <Beam {...beam} fromRef={load} toRef={db} />
          <Beam {...beam} fromRef={roster} toRef={db} />
          <Beam {...beam} fromRef={db} toRef={api} />
          <Beam {...beam} fromRef={api} toRef={site} />

          <Box ref={stats} title="pbpstats and Basketball-Reference" detail="Season stats, award voting" showDetail />
          <Box ref={nba} title="NBA.com" detail="Rosters" showDetail className="lg:col-start-1 lg:row-start-2" />
          <Box ref={load} title="Data load" detail="Checks and saves the season" showDetail className="lg:col-start-2 lg:row-start-1" />
          <Box ref={roster} title="Roster sync" detail="Signings and waivers" showDetail className="lg:col-start-2 lg:row-start-2" />
          <Box ref={db} title="Supabase" detail="Postgres" showDetail className="col-span-2 lg:col-span-1 lg:col-start-3 lg:row-span-2 lg:row-start-1" />
          <Box ref={api} title="FastAPI" detail="Computes the BIQ scores" showDetail className="col-span-2 lg:col-span-1 lg:col-start-4 lg:row-span-2 lg:row-start-1" />
          <Box ref={site} title="Next.js site" detail="Profiles, leaderboard, comparisons" showDetail className="col-span-2 lg:col-span-1 lg:col-start-5 lg:row-span-2 lg:row-start-1" />
        </>
      )}
    </Flow>
  );
}
