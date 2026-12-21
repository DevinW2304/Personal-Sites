"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The Whole Foods prototype is a separate site that runs Microsoft Clarity
 * and sets cookies, so it only loads when someone asks for it.
 */
export function DemoEmbed({ src, title, poster }: { src: string; title: string; poster: string }) {
  const [loaded, setLoaded] = useState(false);
  const frameRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (loaded) frameRef.current?.focus();
  }, [loaded]);

  return (
    <div className="mx-auto w-full max-w-[22rem]">
      <div className="overflow-hidden rounded-[2rem] border-[10px] border-foreground bg-foreground">
        <div className="relative aspect-[9/19.5] bg-card">
          {loaded ? (
            <iframe
              ref={frameRef}
              src={src}
              title={title}
              loading="lazy"
              className="absolute inset-0 size-full border-0"
            />
          ) : (
            <button
              type="button"
              onClick={() => setLoaded(true)}
              aria-describedby="demo-note"
              className="group absolute inset-0 grid place-items-center focus-visible:outline-offset-[-6px]"
            >
              <img
                src={poster}
                alt=""
                width={373}
                height={837}
                loading="lazy"
                className="absolute inset-0 size-full object-cover object-top opacity-45"
              />
              <span className="relative rounded-lg bg-primary px-5 py-3 font-bold text-primary-foreground group-hover:bg-foreground group-hover:text-background">
                Load the interactive demo
              </span>
            </button>
          )}
        </div>
      </div>
      <p id="demo-note" className="mt-3 text-base text-muted-foreground">
        Loads from itis-4390.vercel.app, a separate site that uses Microsoft Clarity analytics and sets
        cookies.
      </p>
      <p className="mt-2">
        <a
          href={src}
          target="_blank"
          rel="noreferrer"
          className="font-bold text-link underline underline-offset-4 hover:decoration-2"
        >
          Open the demo full screen<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </p>
    </div>
  );
}
