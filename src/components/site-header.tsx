import { Link } from "@tanstack/react-router";
import { ThemeToggle } from "./theme-toggle";

const nav = [
  { to: "/", label: "Home" },
  { to: "/research", label: "Research" },
  { to: "/publications", label: "Publications" },
  { to: "/blog", label: "Blog" },
  { to: "/resources", label: "Resources" },
] as const;

const footerLinks = [
  { href: "mailto:mridulsharma3301@gmail.com", label: "Email" },
  { href: "/Mridul_CV.pdf", label: "CV" },
  { href: "https://scholar.google.com/citations?hl=en&user=TSC8VqkAAAAJ", label: "Google Scholar" },
  {
    href: "https://www.semanticscholar.org/author/Mridul-Sharma/2332894534",
    label: "Semantic Scholar",
  },
  { href: "https://github.com/mridul3301", label: "GitHub" },
  { href: "https://x.com/mriiidullll", label: "X / Twitter" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <Link to="/" className="font-serif text-xl tracking-tight text-foreground">
          Mridul Sharma
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              activeProps={{ className: "text-foreground bg-accent/60" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
        </div>
      </div>
      <nav className="flex items-center gap-1 overflow-x-auto border-t border-border/60 px-4 py-2 md:hidden">
        {nav.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="whitespace-nowrap rounded-md px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground"
            activeProps={{ className: "text-foreground bg-accent/60" }}
            activeOptions={{ exact: item.to === "/" }}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/60">
      <div className="mx-auto max-w-5xl px-6 py-10 text-sm text-muted-foreground">
        <div className="flex flex-col gap-6">
          <nav
            className="flex flex-wrap gap-x-5 gap-y-2"
            aria-label="Academic profiles and contact"
          >
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "me noopener noreferrer" : undefined}
                className="transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex flex-col items-start justify-between gap-2 border-t border-border/60 pt-4 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} Mridul Sharma. All rights reserved.</p>
            <p>World models · Causal and probabilistic reasoning · Cooperative AI</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
