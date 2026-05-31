"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import FloatingBubbles from "./FloatingBubbles";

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
  const containerRef = useRef<HTMLDivElement>(null);
  const titleText = "Weboin";

  useEffect(() => {
    // Skip animation if prefers-reduced-motion is active
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      // Pre-query global header elements to bypass container scoping
      const headerEl = document.querySelector("header");
      const headerNavItems = document.querySelectorAll("header nav > *");

      // Initial state setup to prevent flashes before GSAP runs
      tl.set(".title-char", { yPercent: 105, opacity: 0 });
      tl.set(".hero-badge", { y: 22, opacity: 0 });
      tl.set(".hero-sub", { y: 35, opacity: 0 });
      tl.set(".hero-desc", { y: 22, opacity: 0 });
      tl.set(".hero-buttons", { y: 22, opacity: 0 });
      tl.set(".hero-bg-overlay", { opacity: 0 });
      tl.set(".hero-bg-img", { scale: 1.15 });

      if (headerEl) {
        tl.set(headerEl, { y: -82, opacity: 0 });
      }
      if (headerNavItems.length > 0) {
        tl.set(headerNavItems, { opacity: 0, y: -12 });
      }

      // Creative entrance timeline sequence
      tl.to(".hero-bg-img", { scale: 1, duration: 2.4, ease: "power3.out" })
        .to(".hero-bg-overlay", { opacity: 1, duration: 1.6, ease: "power2.out" }, "<")
        .to(".hero-badge", { y: 0, opacity: 1, duration: 0.8 }, "-=1.5")
        .to(
          ".title-char",
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.1,
            stagger: 0.07,
            ease: "back.out(1.5)",
          },
          "-=0.9"
        )
        .to(".hero-sub", { y: 0, opacity: 1, duration: 0.8 }, "-=0.6")
        .to(".hero-desc", { y: 0, opacity: 1, duration: 0.8 }, "-=0.6")
        .to(".hero-buttons", { y: 0, opacity: 1, duration: 0.8 }, "-=0.6");

      // Header navigation fades & slides down staggered globally
      if (headerEl) {
        tl.to(headerEl, { y: 0, opacity: 1, duration: 1.0, ease: "power3.out" }, "-=0.9");
      }
      if (headerNavItems.length > 0) {
        tl.to(headerNavItems, { opacity: 1, y: 0, duration: 0.8, stagger: 0.12 }, "-=0.6");
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative isolate min-h-[86vh] overflow-hidden bg-white pt-16 transition-colors dark:bg-zinc-950"
    >
      <FloatingBubbles count={12} theme="hero" />
      <div className="hero-bg-img absolute inset-0 -z-20 scale-[1.15] will-change-transform">
        <Image
          src="/images/hero-studio.png"
          alt="Layered design system screens and website mockups on a bright studio desk"
          fill
          priority
          sizes="100vw"
          className="hero-image object-cover object-center"
        />
      </div>
      <div className="hero-bg-overlay absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(255,255,255,0.98)_0%,rgba(255,255,255,0.92)_30%,rgba(255,255,255,0.62)_58%,rgba(255,255,255,0.22)_100%)] opacity-0 dark:bg-[linear-gradient(90deg,rgba(9,9,11,0.98)_0%,rgba(9,9,11,0.93)_38%,rgba(9,9,11,0.70)_70%,rgba(9,9,11,0.46)_100%)]" />
      
      <div className="relative z-10 mx-auto flex min-h-[calc(86vh-4rem)] w-full max-w-7xl items-center px-5 py-14 md:px-10 lg:px-12">
        <div className="max-w-3xl">
          <p className="hero-badge inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-normal text-blue-700 opacity-0 dark:text-cyan-200">
            <span className="blinking-dot h-2 w-2 rounded-full bg-emerald-400" />
            Digital design agency
          </p>
          <h1 className="mt-6 text-6xl font-semibold leading-none tracking-normal text-zinc-950 sm:text-7xl lg:text-8xl dark:text-white">
            {titleText.split("").map((char, index) => (
              <span key={index} className="inline-block overflow-hidden">
                <span className="title-char inline-block">
                  {char}
                </span>
              </span>
            ))}
          </h1>
          <p className="hero-sub mt-6 max-w-2xl text-2xl font-medium leading-tight text-zinc-900 opacity-0 sm:text-3xl dark:text-zinc-100">
            Design, development, and strategy for ambitious brands.
          </p>
          <p className="hero-desc mt-5 max-w-xl text-base leading-8 text-zinc-700 opacity-0 sm:text-lg dark:text-zinc-300">
            We shape clean interfaces, conversion-ready websites, and brand
            systems that help digital businesses look sharper and move faster.
          </p>
          <div className="hero-buttons mt-9 flex flex-col gap-3 opacity-0 sm:flex-row">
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
