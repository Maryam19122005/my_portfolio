import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto w-full max-w-6xl px-6 py-10 md:px-10">
        <div className="flex flex-col items-center justify-between gap-3 text-center text-[13px] text-muted md:flex-row md:text-left">
          <p>© 2026 {siteConfig.name}. All rights reserved.</p>
          <p className="font-mono text-[12px] text-accent">
            AI Engineer · Deep Learning &amp; Systems
          </p>
        </div>
        <p className="mt-7 border-t border-border/70 pt-5 text-center text-xs leading-relaxed text-muted md:text-left">
          Privacy Notice: This site operates with zero third-party trackers, cookies, or data harvesting.
        </p>
      </div>
    </footer>
  );
}
