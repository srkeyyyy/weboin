import type { ReactElement } from "react";
import FloatingBubbles from "./FloatingBubbles";

type Service = {
  title: string;
  description: string;
  Icon: () => ReactElement;
};

function InterfaceIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-7 w-7"
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    >
      <rect x="5" y="6" width="22" height="20" rx="3" />
      <path d="M5 12h22M11 18h5M11 22h10M20 18h2" />
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-7 w-7"
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m12 10-6 6 6 6M20 10l6 6-6 6M18 7l-4 18" />
    </svg>
  );
}

function BrandIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-7 w-7"
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 5 27 11v10l-11 6L5 21V11l11-6Z" />
      <path d="m5 11 11 6 11-6M16 17v10" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-7 w-7"
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="14" cy="14" r="7" />
      <path d="m19.5 19.5 6 6M10 14h8M14 10v8" />
    </svg>
  );
}

const services: Service[] = [
  {
    title: "UI/UX Design",
    description:
      "Research-led flows, wireframes, and polished interfaces that make products feel obvious to use.",
    Icon: InterfaceIcon,
  },
  {
    title: "Web Development",
    description:
      "Responsive, fast, accessible websites built with modern frontend systems and clean handoff logic.",
    Icon: CodeIcon,
  },
  {
    title: "Branding",
    description:
      "Identity systems, launch visuals, and design rules that help teams show up with clarity everywhere.",
    Icon: BrandIcon,
  },
  {
    title: "SEO Optimization",
    description:
      "Technical foundations, page structure, and metadata that help the right audience discover the brand.",
    Icon: SearchIcon,
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative isolate overflow-hidden bg-white py-20 transition-colors sm:py-24 dark:bg-zinc-900"
    >
      <FloatingBubbles count={12} theme="services" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-10 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div className="reveal-up">
            <p className="text-sm font-semibold uppercase tracking-normal text-blue-700 dark:text-cyan-200">
              Services
            </p>
            <h2 className="mt-4 max-w-xl text-4xl font-semibold leading-tight tracking-normal text-zinc-950 sm:text-5xl dark:text-white">
              Strategy, interface, and build quality in one focused studio.
            </h2>
          </div>
          <p className="reveal-up max-w-2xl text-base leading-8 text-zinc-600 lg:justify-self-end dark:text-zinc-300">
            Weboin keeps the offer tight: the parts of digital presence that
            directly shape trust, conversion, performance, and brand recall.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <article
              key={service.title}
              className="reveal-up group rounded-lg border border-zinc-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/10 dark:border-white/10 dark:bg-zinc-950/80 dark:shadow-none dark:hover:border-cyan-300/40 dark:hover:bg-zinc-950"
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-blue-700 transition group-hover:bg-blue-700 group-hover:text-white dark:bg-cyan-300/10 dark:text-cyan-200 dark:group-hover:bg-cyan-300 dark:group-hover:text-zinc-950">
                <service.Icon />
              </div>
              <h3 className="mt-6 text-xl font-semibold tracking-normal text-zinc-950 dark:text-white">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-300">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
