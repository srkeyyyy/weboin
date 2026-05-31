import Image from "next/image";
import FloatingBubbles from "./FloatingBubbles";

const projects = [
  {
    title: "Acko Paid Ads: Conversion Growth",
    category: "Performance design",
    image: "/images/portfolio-acko.png",
    alt: "Performance marketing dashboard and campaign interface mockups",
  },
  {
    title: "Casagrand Lead Generation: Conversion Flow",
    category: "Landing pages",
    image: "/images/portfolio-casagrand.png",
    alt: "Real estate landing page and lead capture interface mockups",
  },
  {
    title: "Nithya Amirtham: Sweet Success",
    category: "Local SEO and ecommerce",
    image: "/images/portfolio-nithya.png",
    alt: "Food brand ecommerce and search marketing interface mockups",
  },
  {
    title: "Belford England: Digital Renaissance",
    category: "Ecommerce redesign",
    image: "/images/portfolio-belford.png",
    alt: "Fashion ecommerce website redesign mockups across desktop and mobile",
  },
];

export default function PortfolioSection() {
  return (
    <section
      id="portfolio"
      className="relative isolate overflow-hidden bg-zinc-950 py-20 text-white transition-colors sm:py-24 dark:bg-black"
    >
      <FloatingBubbles count={8} theme="portfolio" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-10 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div className="reveal-up">
            <p className="text-sm font-semibold uppercase tracking-normal text-cyan-300">
              Portfolio
            </p>
            <h2 className="mt-4 max-w-xl text-4xl font-semibold leading-tight tracking-normal sm:text-5xl">
              Selected work shaped for sharper business outcomes.
            </h2>
          </div>
          <p className="reveal-up max-w-2xl text-base leading-8 text-zinc-300 lg:justify-self-end">
            These case-study directions are based on public Weboin portfolio
            naming, presented with fresh local visuals for this homepage build.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="reveal-up group overflow-hidden rounded-lg border border-white/10 bg-white/[0.04] transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-white/[0.07]"
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-zinc-900">
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5 sm:p-6">
                <p className="text-sm font-medium text-cyan-300">
                  {project.category}
                </p>
                <h3 className="mt-2 text-xl font-semibold leading-snug tracking-normal text-white">
                  {project.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
