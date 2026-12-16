import Link from "next/link";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { siteConfig } from "@/data/site";

const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Featured", href: "#featured-project" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Leadership", href: "#leadership" },
  { label: "Certifications", href: "#certifications" },
  { label: "Journey", href: "#journey" },
];

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto w-full max-w-6xl px-6 py-16 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-xl font-semibold tracking-tight">
              {siteConfig.name}
            </p>
            <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-muted">
              {siteConfig.degree} candidate at {siteConfig.university}, building AI
              pipelines and production-minded software.
            </p>
            <div className="mt-6 flex items-center gap-2">
              <SocialIcon href={siteConfig.socials.github} label="GitHub">
                <GithubIcon className="h-4 w-4" />
              </SocialIcon>
              <SocialIcon href={siteConfig.socials.linkedin} label="LinkedIn">
                <LinkedinIcon className="h-4 w-4" />
              </SocialIcon>
              <SocialIcon href={`mailto:${siteConfig.email}`} label="Email">
                <Mail className="h-4 w-4" strokeWidth={1.75} />
              </SocialIcon>
            </div>
          </div>

          <nav aria-label="Footer">
            <p className="font-mono text-[12px] uppercase tracking-wider text-subtle">
              Navigate
            </p>
            <ul className="mt-4 space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[14px] text-muted transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-[12px] uppercase tracking-wider text-subtle">
              Status
            </p>
            <div className="mt-4 flex items-center gap-2 text-[14px] text-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
              </span>
              Open to internships &amp; collaborations
            </div>
            <p className="mt-4 text-[14px] text-muted">{siteConfig.location}</p>
          </div>
        </div>

        <div className="mt-16 border-t border-border pt-8">
          <div className="flex flex-col items-start justify-between gap-3 text-[13px] text-muted md:flex-row md:items-center">
            <p>© 2026 {siteConfig.name}. All rights reserved.</p>
            <p className="font-mono text-[12px] text-subtle">Next.js · TypeScript · Tailwind CSS</p>
          </div>
          <p className="mt-4 border-t border-border/70 pt-4 text-xs leading-relaxed text-muted">
            Privacy Notice: This portfolio operates with zero third-party trackers, cookies, or behavioral analytics.
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-border-strong text-muted transition-colors hover:border-accent hover:text-accent"
    >
      {children}
    </a>
  );
}
