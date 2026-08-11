"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const cursor = cursorRef.current;

    if (!hero || !cursor) return;

    const moveCursor = (event: MouseEvent) => {
      gsap.to(cursor, {
        x: event.clientX,
        y: event.clientY,
        duration: 0.35,
        ease: "power3.out",
      });
    };

    window.addEventListener("mousemove", moveCursor);

    const intro = gsap.timeline({
      defaults: {
        ease: "power3.out",
      },
    });

    intro
      .fromTo(
        ".hero-om",
        {
          opacity: 0,
          scale: 0.7,
          y: 20,
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.4,
        },
      )
      .fromTo(
        ".hero-eyebrow",
        {
          opacity: 0,
          y: 20,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
        },
        "-=0.7",
      )
      .fromTo(
        ".hero-title",
        {
          opacity: 0,
          y: 45,
          clipPath: "inset(100% 0 0 0)",
        },
        {
          opacity: 1,
          y: 0,
          clipPath: "inset(0% 0 0 0)",
          duration: 1.2,
        },
        "-=0.45",
      )
      .fromTo(
        ".hero-tagline",
        {
          opacity: 0,
          y: 25,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
        },
        "-=0.6",
      )
      .fromTo(
        ".hero-concept",
        {
          opacity: 0,
          scale: 0.96,
        },
        {
          opacity: 1,
          scale: 1,
          duration: 0.8,
        },
        "-=0.45",
      )
      .fromTo(
        ".hero-actions",
        {
          opacity: 0,
          y: 25,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
        },
        "-=0.4",
      )
      .fromTo(
        ".hero-events",
        {
          opacity: 0,
          y: 25,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
        },
        "-=0.45",
      );

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      intro.kill();
    };
  }, []);

  return (
    <main
      ref={heroRef}
      className="relative min-h-screen overflow-hidden bg-[#07111f]"
    >
      {/* Mouse-following cursor */}
      <div
        ref={cursorRef}
        className="cursor-glow hidden md:block"
        aria-hidden="true"
      />

      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(201,162,74,0.11),transparent_32%)]" />

        <div className="absolute left-1/2 top-1/2 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#c9a24a]/10 shadow-[0_0_0_35px_rgba(201,162,74,0.025),0_0_0_80px_rgba(201,162,74,0.018)]" />

        <div className="gold-dust absolute inset-0" />

        <div className="sacred-glow left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
      </div>

      {/* Navigation */}
      <header className="relative z-20 flex items-center justify-between px-6 py-6 md:px-12 lg:px-16">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c9a24a]/50 text-lg text-[#e5c76b]">
            ॐ
          </div>

          <div className="hidden text-[10px] font-semibold uppercase tracking-[0.25em] text-[#f7f1e3] sm:block">
            Bhagavadgita
            <span className="block text-[#c9a24a]">
              Vishwa Mahotsav
            </span>
          </div>
        </div>

        <nav className="hidden items-center gap-8 text-[10px] font-medium uppercase tracking-[0.25em] text-[#d9d0bd] lg:flex">
          <a className="transition-colors hover:text-[#e5c76b]" href="#vision">
            Vision
          </a>

          <a className="font-medium uppercase tracking-[0.25em] text-[#f7f1e3] sm:block" href="#journey">
  GLOBAL JOURNEY
</a>

          <a className="font-medium uppercase tracking-[0.25em] text-[#f7f1e3] sm:block" href="#programme">
  PROGRAMME
</a>

         <a className="font-medium uppercase tracking-[0.25em] text-[#f7f1e3] sm:block" href="#participate">
  PARTICIPATE
</a>
        </nav>

        <button className="premium-button hidden sm:inline-flex">
          Become a Patron
        </button>
      </header>

      {/* Hero */}
      <section className="relative z-10 flex min-h-[calc(100vh-90px)] items-center justify-center px-6 pb-20 pt-10 text-center overflow-hidden">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center">
          <div className="hero-om mb-7 text-5xl font-light text-[#e5c76b] md:text-6xl">
            ॐ
          </div>

          <div className="hero-eyebrow section-label font-cinzel mb-6">
            A Global Spiritual & Cultural Movement
          </div>

          <h1 className="hero-title font-display max-w-5xl text-5xl font-semibold uppercase leading-[0.92] tracking-[-0.035em] text-[#f7f1e3] md:text-7xl">
            Bhagavadgita
            <span className="mt-2 block bg-gradient-to-r from-[#f0d99a] via-[#c9a24a] to-[#e5c76b] bg-clip-text text-transparent">
              Vishwa Mahotsav
            </span>
            <span className="font-cinzel mt-3 block text-2xl font-medium tracking-[0.45em] text-[#d9d0bd] sm:text-3xl md:text-4xl">
  2027
</span>
          </h1>

          <p className="hero-tagline font-display mt-8 text-lg font-light tracking-[0.12em] text-[#f0d99a] md:text-2xl">
  One Journey — Recitation to Realization
</p>

          <div className="hero-concept mt-8 flex flex-wrap items-center justify-center gap-4 text-[15px] font-medium uppercase tracking-[0.28em] text-[#d9d0bd]">
            <span>18 Countries</span>
            <span className="text-[#c9a24a]">•</span>
            <span>18 Languages</span>
            <span className="text-[#c9a24a]">•</span>
            <span>18 Chapters</span>
          </div>

          <div className="hero-actions mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button className="premium-button px-8">
              Become a Patron
              <span aria-hidden="true">↗</span>
            </button>

            <button className="premium-button-outline px-8">
              Explore the Journey
              <span aria-hidden="true">↓</span>
            </button>
          </div>

          <div className="hero-events mt-14 grid w-full max-w-3xl gap-4 md:grid-cols-2">
            <div className="glass p-6 text-left">
              <p className="text-[9px] font-bold uppercase tracking-[0.28em] text-[#c9a24a]">
                Global Curtain Raiser
              </p>

              <p className="mt-3 text-2xl font-light text-[#f7f1e3]">
                20 December 2026
              </p>

              <p className="mt-2 text-xs uppercase tracking-[0.15em] text-[#a9a18f]">
                The global journey begins
              </p>
            </div>

            <div className="glass p-6 text-left">
              <p className="text-[9px] font-bold uppercase tracking-[0.28em] text-[#c9a24a]">
                Main Global Event
              </p>

              <p className="mt-3 text-2xl font-light text-[#f7f1e3]">
                06 February 2027
              </p>

              <p className="mt-2 text-xs uppercase tracking-[0.15em] text-[#a9a18f]">
                Hyderabad • India
              </p>
            </div>
          </div>

          <div className="mt-16 flex flex-col items-center gap-3 text-[9px] uppercase tracking-[0.3em] text-[#8e8778]">
            <span>Scroll to begin the journey</span>

            <span className="animate-bounce text-lg text-[#c9a24a]">
              ↓
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}