import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Eyebrow — rendered like a JSON key, e.g. "work": — the site's signature
 * typographic motif, tying every section label back to the structured,
 * pipeline-shaped work Maryam actually does.
 */
export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 font-mono text-[13px] tracking-tight text-accent",
        className
      )}
    >
      <span aria-hidden className="text-subtle">{"{"}</span>
      <span>{children}</span>
      <span aria-hidden className="text-subtle">{"}"}</span>
    </div>
  );
}

export function Section({
  id,
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLElement> & { id?: string }) {
  return (
    <section
      id={id}
      className={cn("relative mx-auto w-full max-w-6xl px-6 py-24 md:py-32 md:px-10", className)}
      {...props}
    >
      {children}
    </section>
  );
}

export function Tag({
  children,
  tone = "default",
  className,
}: {
  children: React.ReactNode;
  tone?: "default" | "signal" | "accent";
  className?: string;
}) {
  const toneClasses = {
    default: "border-border-strong text-muted bg-surface-2",
    signal: "border-signal/30 text-signal bg-signal-soft",
    accent: "border-accent/30 text-accent bg-accent-soft",
  } as const;

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 font-mono text-[12px] leading-none",
        toneClasses[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
