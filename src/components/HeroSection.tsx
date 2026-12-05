"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { getGsap } from "@/lib/gsap";
import { RETREAT_BRAND, RETREAT_IMAGES } from "@/data/retreat";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Initial subtle curtain fade + hero typography & image entry
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        if (curtainRef.current) {
          tl.to(curtainRef.current, {
            yPercent: -100,
            duration: 0.95,
            ease: "expo.inOut",
          });
        }

        tl.fromTo(
          ".hero-image-scale",
          { scale: 1.12 },
          { scale: 1.02, duration: 1.8, ease: "power2.out" },
          "-=0.65"
        )
          .from(
            ".hero-stagger",
            {
              y: 34,
              opacity: 0,
              duration: 0.95,
              stagger: 0.12,
            },
            "-=1.25"
          )
          .from(
            ".hero-scroll-cue",
            {
              opacity: 0,
              y: 12,
              duration: 0.7,
            },
            "-=0.5"
          );

        // Gentle continuous scroll parallax on hero background
        if (bgRef.current && sectionRef.current) {
          gsap.to(bgRef.current, {
            yPercent: 16,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        if (curtainRef.current) {
          gsap.set(curtainRef.current, { display: "none" });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-forest-deep text-ivory"
    >
      {/* Initial Page-Loading Curtain */}
      <div
        ref={curtainRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[60] flex items-center justify-center bg-ivory text-forest"
      >
        <div className="flex items-center justify-center">
          <Image
            src={RETREAT_BRAND.logo}
            alt="MUPPRA logo"
            width={640}
            height={586}
            className="h-24 w-auto object-contain sm:h-28"
            priority
          />
        </div>
      </div>

      {/* Full-bleed Parallax Background */}
      <div
        ref={bgRef}
        className="hero-image-scale pointer-events-none absolute inset-0 -top-[8%] h-[116%] w-full will-change-transform"
      >
        <Image
          src={RETREAT_IMAGES.hero.src}
          alt={RETREAT_IMAGES.hero.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Layered cinematic scrim for crisp editorial contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/40 to-forest-deep/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-deep/75 via-forest-deep/25 to-transparent" />
      </div>

      {/* Hero Editorial Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-9 pt-24 sm:px-8 sm:pb-20 sm:pt-32 lg:px-12 lg:pb-24">
        <div className="max-w-3xl">
          <div className="hero-stagger mb-4 inline-flex items-center gap-2 rounded-full border border-ivory/25 bg-forest-deep/45 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-ivory/90 backdrop-blur-sm sm:mb-5 sm:px-4 sm:text-[11px] sm:tracking-[0.22em]">
            <MapPin className="h-3.5 w-3.5 text-sage" />
            <span>{RETREAT_BRAND.locationLabel}</span>
          </div>

          <h1 className="hero-stagger font-serif text-[2.6rem] font-normal leading-[1.05] tracking-tight text-ivory sm:text-6xl md:text-7xl lg:text-[5.25rem]">
            Escape the Ordinary.
            <span className="mt-1 block font-serif italic text-sage">
              Reconnect with Nature.
            </span>
          </h1>

          <p className="hero-stagger mt-4 max-w-xl text-[15px] font-light leading-relaxed text-ivory/85 sm:mt-6 sm:text-lg">
            Discover a peaceful 25-acre agro-wellness retreat at MUPPRA&apos;s
            Bhukum campus in Pune—with hill-view cottages, morning birdwatching,
            a 100+ cow Gaushala, and farm-to-table Satvik dining.
          </p>

          <div className="hero-stagger mt-6 flex flex-wrap items-center gap-3 sm:mt-9 sm:gap-4">
            <a
              href="#plan-visit"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("plan-visit");
              }}
              className="group inline-flex items-center gap-2 rounded-full bg-ivory px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-forest transition-all duration-300 hover:bg-cream sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-xs sm:tracking-[0.18em]"
            >
              Plan Your Stay
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("about");
              }}
              className="inline-flex items-center gap-2 rounded-full border border-ivory/40 bg-forest-deep/30 px-5 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-ivory backdrop-blur-sm transition-all duration-300 hover:border-ivory hover:bg-ivory/15 sm:px-7 sm:py-3.5 sm:text-xs sm:tracking-[0.18em]"
            >
              Explore the Retreat
            </a>
          </div>
        </div>

        {/* Minimal Scroll Indicator */}
        <div className="hero-scroll-cue mt-8 flex items-center justify-between border-t border-ivory/15 pt-4 sm:mt-16 sm:pt-6">
          <span className="text-[11px] uppercase tracking-[0.24em] text-ivory/65">
            Scroll to discover the sanctuary
          </span>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("about");
            }}
            aria-label="Scroll down to About section"
            className="group flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-ivory/80 hover:text-ivory"
          >
            <span className="hidden sm:inline">Explore</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/30 transition-transform duration-300 group-hover:translate-y-1">
              <ArrowDown className="h-4 w-4 animate-bounce" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
