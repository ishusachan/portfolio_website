import { Download } from "lucide-react";

const links = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#credentials", label: "Credentials" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <a href="#top" className="group flex items-center gap-3 font-mono text-sm font-semibold tracking-wider text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
          <span className="flex size-8 items-center justify-center border border-accent text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">IS</span>
          <span className="hidden sm:inline">ISHU SACHAN</span>
        </a>
        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="font-mono text-xs tracking-widest text-muted transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
              {link.label.toUpperCase()}
            </a>
          ))}
        </nav>
        <a href="/ishu-sachan-resume.pdf" download className="inline-flex h-9 items-center gap-2 border border-line px-3 font-mono text-xs font-semibold tracking-wider text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
          <Download aria-hidden="true" className="size-4" />
          RESUME
        </a>
      </div>
    </header>
  );
}
