import { Download } from "lucide-react";

const links = [
  { href: "#work", label: "work" },
  { href: "#experience", label: "experience" },
  { href: "#credentials", label: "credentials" },
  { href: "#contact", label: "contact" },
];

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-background/92 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 md:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span className="flex items-center gap-1.5" aria-hidden="true">
            <span className="terminal-dot bg-red" />
            <span className="terminal-dot bg-amber" />
            <span className="terminal-dot bg-accent" />
          </span>
          <span className="ml-1 text-muted">
            <span className="text-accent">ishu</span>@sachan:<span className="text-foreground">~</span>$
          </span>
        </a>
        <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs tracking-wider text-muted transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span className="text-accent/60">./</span>
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="/ishu-sachan-resume.pdf"
          download
          className="inline-flex h-8 items-center gap-2 border border-line px-3 text-xs font-semibold tracking-wider text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <Download aria-hidden="true" className="size-3.5" />
          resume.pdf
        </a>
      </div>
    </header>
  );
}
