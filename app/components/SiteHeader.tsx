import ThemeToggle from "./ThemeToggle";

const navItems = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

export default function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-zinc-950/10 bg-white/90 backdrop-blur-md transition-colors dark:border-white/10 dark:bg-zinc-950/90">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-5 md:px-10 lg:px-12"
      >
        <a
          href="#home"
          className="font-sans text-lg font-semibold tracking-normal text-zinc-950 transition-colors hover:text-blue-700 dark:text-white dark:hover:text-cyan-200"
        >
          Weboin
        </a>
        <div className="hidden items-center gap-8 text-sm font-medium text-zinc-700 sm:flex dark:text-zinc-300">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-zinc-950 dark:hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href="#contact"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-zinc-950 px-4 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-white dark:text-zinc-950 dark:hover:bg-cyan-100"
          >
            Let&apos;s Talk
          </a>
        </div>
      </nav>
    </header>
  );
}
