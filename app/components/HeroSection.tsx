import Image from "next/image";

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export default function HeroSection() {
  return (
    <section
      id="home"
      className="section-bubbles section-bubbles--hero relative isolate min-h-[86vh] overflow-hidden bg-white pt-16 transition-colors dark:bg-zinc-950"
    >
      <Image
        src="/images/hero-studio.png"
        alt="Layered design system screens and website mockups on a bright studio desk"
        fill
        priority
        sizes="100vw"
        className="hero-image absolute inset-0 -z-20 object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(255,255,255,0.98)_0%,rgba(255,255,255,0.92)_30%,rgba(255,255,255,0.62)_58%,rgba(255,255,255,0.22)_100%)] dark:bg-[linear-gradient(90deg,rgba(9,9,11,0.98)_0%,rgba(9,9,11,0.93)_38%,rgba(9,9,11,0.70)_70%,rgba(9,9,11,0.46)_100%)]" />
      <div className="relative z-10 mx-auto flex min-h-[calc(86vh-4rem)] w-full max-w-7xl items-center px-5 py-14 md:px-10 lg:px-12">
        <div className="reveal-up max-w-3xl">
          <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-normal text-blue-700 dark:text-cyan-200">
            <span className="blinking-dot h-2 w-2 rounded-full bg-emerald-400" />
            Digital design agency
          </p>
          <h1 className="mt-6 text-6xl font-semibold leading-none tracking-normal text-zinc-950 sm:text-7xl lg:text-8xl dark:text-white">
            Weboin
          </h1>
          <p className="mt-6 max-w-2xl text-2xl font-medium leading-tight text-zinc-900 sm:text-3xl dark:text-zinc-100">
            Design, development, and strategy for ambitious brands.
          </p>
          <p className="mt-5 max-w-xl text-base leading-8 text-zinc-700 sm:text-lg dark:text-zinc-300">
            We shape clean interfaces, conversion-ready websites, and brand
            systems that help digital businesses look sharper and move faster.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#portfolio"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-blue-700 px-6 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 dark:bg-cyan-300 dark:text-zinc-950 dark:hover:bg-cyan-200"
            >
              View Work
              <ArrowIcon />
            </a>
            <a
              href="#contact"
              className="inline-flex h-12 items-center justify-center rounded-lg border border-zinc-300 bg-white px-6 text-sm font-semibold text-zinc-950 transition hover:-translate-y-0.5 hover:border-zinc-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 dark:border-white/20 dark:bg-zinc-950/70 dark:text-white dark:hover:border-cyan-200"
            >
              Start a Conversation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
