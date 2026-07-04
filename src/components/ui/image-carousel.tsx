"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function ImageCarousel({
  images,
  className,
  priority = false,
}: {
  images: { src: string; alt: string }[];
  className?: string;
  priority?: boolean;
}) {
  const [index, setIndex] = React.useState(0);
  const [direction, setDirection] = React.useState(0);

  const go = React.useCallback(
    (dir: number) => {
      setDirection(dir);
      setIndex((i) => (i + dir + images.length) % images.length);
    },
    [images.length]
  );

  if (images.length === 0) return null;

  return (
    <div
      className={cn(
        "group relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-border bg-surface-2",
        className
      )}
      role="group"
      aria-roledescription="carousel"
      aria-label="Project screenshots"
    >
      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={index}
          custom={direction}
          initial={{ opacity: 0, x: direction >= 0 ? 40 : -40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction >= 0 ? -40 : 40 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={images[index].src}
            alt={images[index].alt}
            fill
            priority={priority}
            className="object-cover"
            sizes="(min-width: 1024px) 1024px, 100vw"
          />
        </motion.div>
      </AnimatePresence>

      {images.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous screenshot"
            onClick={() => go(-1)}
            className="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border-strong bg-surface/80 text-foreground opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100 focus-visible:opacity-100"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            aria-label="Next screenshot"
            onClick={() => go(1)}
            className="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border-strong bg-surface/80 text-foreground opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100 focus-visible:opacity-100"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
          </button>
          <div className="absolute inset-x-0 bottom-3 z-10 flex justify-center gap-1.5">
            {images.map((img, i) => (
              <button
                key={img.src}
                type="button"
                aria-label={`Show screenshot ${i + 1}`}
                aria-current={i === index}
                onClick={() => {
                  setDirection(i > index ? 1 : -1);
                  setIndex(i);
                }}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  i === index ? "w-6 bg-accent" : "w-1.5 bg-surface/70 ring-1 ring-border-strong"
                )}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
