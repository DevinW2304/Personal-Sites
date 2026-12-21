"use client";

import { useEffect, useState } from "react";
import { Expand } from "lucide-react";
import {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export type Shot = {
  webp: string;
  fallback: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

/** Phone screenshots in a shadcn carousel; each opens full size in a dialog. */
export function ScreenshotCarousel({ shots, label }: { shots: Shot[]; label: string }) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setCurrent(api.selectedScrollSnap());
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  return (
    <Carousel setApi={setApi} aria-label={label} className="mx-auto w-full max-w-[20rem]" opts={{ loop: false }}>
      <CarouselContent>
        {shots.map((shot, i) => (
          // Off-screen slides are inert so keyboard focus never lands somewhere invisible.
          <CarouselItem key={shot.webp} inert={i !== current}>
            <figure>
              <Dialog>
                <DialogTrigger asChild>
                  <button
                    type="button"
                    className="group relative block w-full overflow-hidden rounded-2xl border-2 bg-card"
                    aria-label={`View screenshot ${i + 1} of ${shots.length} full size: ${shot.alt}`}
                  >
                    <picture>
                      <source srcSet={shot.webp} type="image/webp" />
                      <img
                        src={shot.fallback}
                        alt=""
                        width={shot.width}
                        height={shot.height}
                        loading="lazy"
                        decoding="async"
                        className="block h-auto w-full"
                      />
                    </picture>
                    <span className="absolute left-3 top-3 grid size-9 place-items-center rounded-full bg-primary text-primary-foreground opacity-90 group-hover:opacity-100">
                      <Expand aria-hidden="true" className="size-4" />
                    </span>
                  </button>
                </DialogTrigger>
                <DialogContent className="max-h-[92vh] w-auto max-w-[min(92vw,28rem)] overflow-auto p-3">
                  <DialogTitle className="sr-only">Screenshot {i + 1}</DialogTitle>
                  <DialogDescription className="px-1 pt-1 text-base text-foreground">{shot.caption}</DialogDescription>
                  <picture>
                    <source srcSet={shot.webp} type="image/webp" />
                    <img src={shot.fallback} alt={shot.alt} width={shot.width} height={shot.height} className="h-auto w-full rounded-lg" />
                  </picture>
                </DialogContent>
              </Dialog>
              <figcaption className="mt-3 text-base text-muted-foreground">{shot.caption}</figcaption>
            </figure>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious aria-label="Previous screenshot" className="-left-4 md:-left-14" />
      <CarouselNext aria-label="Next screenshot" className="-right-4 md:-right-14" />
      <p className="mt-2 text-center text-base text-muted-foreground" aria-live="polite">
        Screenshot {current + 1} of {shots.length}
      </p>
    </Carousel>
  );
}
