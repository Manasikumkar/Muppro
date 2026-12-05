"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Trees, Sun, Sparkles } from "lucide-react";
import { getGsap } from "@/lib/gsap";
import { RETREAT_IMAGES } from "@/data/retreat";

const PILLARS = [
  {
    icon: Trees,
    title: "25–27 Acre Green Campus",
    text: "Set amidst lush greenery in Khatpewadi, Bhukum—just 20–30 minutes from Pune's Chandni Chowk.",
  },
  {
    icon: Sun,
    title: "Quiet Digital Detox",
    text: "No loud parties, swimming pools, or alcohol. Trade city rush for morning birdwatching, cool breezes, and deep rest.",
  },
  {
    icon: Sparkles,
    title: "Trusted Heritage Since 1940",
    text: "Stewarded by MUPPRA—rooted in Kerala since 1940 and Pune since 1997—welcoming healthy holidaymakers too.",
  },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".about-reveal", {
          y: 36,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        });

        // Clip-path editorial reveal for primary & overlapping images
        gsap.fromTo(
          ".about-mask-main",
          { clipPath: "inset(14% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.25,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".about-mask-main",
              start: "top 80%",
              once: true,
            },
          }
        );

        gsap.fromTo(
          ".about-mask-offset",
          { clipPath: "inset(0% 0% 18% 0%)", y: 40 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            y: 0,
            duration: 1.25,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".about-mask-offset",
              start: "top 85%",
              once: true,
            },
          }
        );

        // Subtle vertical depth parallax between the overlapping frames
        gsap.to(".about-parallax-slow", {
          y: -28,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(".about-parallax-fast", {
          y: 26,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="paper-grain relative overflow-hidden bg-cream py-16 sm:py-28 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Narrative */}
          <div className="lg:col-span-6">
            <p className="about-reveal text-xs font-semibold uppercase tracking-[0.26em] text-clay">
              About the Retreat
            </p>
            <h2 className="about-reveal mt-4 font-serif text-4xl font-normal leading-[1.1] text-forest sm:text-5xl lg:text-[3.4rem]">
              A quiet pause in Bhukum, crafted for{" "}
              <span className="italic text-olive">unhurried days.</span>
            </h2>

            <div className="about-reveal mt-7 space-y-5 text-base leading-relaxed text-ink-secondary sm:text-[17px]">
              <p>
                Nestled inside a serene 25–27 acre green campus in Khatpewadi,
                Bhukum, MUPPRA offers a restorative escape just 20–30 minutes
                from Pune&apos;s Chandni Chowk. Mornings here open to birdsong,
                herb plantations, cool breezes, and wide hill views.
              </p>
              <p>
                Alongside MUPPRA&apos;s dedicated clinical hospital and city
                clinics on muppra.com, the Bhukum campus welcomes families,
                couples, and weekend visitors for non-medical cottage staycations,
                Satvik thalis at Pathyam restaurant, and 2-to-5-day rejuvenation
                breaks.
              </p>
            </div>

            {/* Editorial Highlights Strip */}
            <div className="about-reveal mt-10 grid grid-cols-1 gap-6 border-t border-ink/12 pt-8 sm:grid-cols-3">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="space-y-2.5">
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-sage/55 text-forest">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="font-serif text-xl font-medium text-forest">
                      {pillar.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-ink-secondary">
                      {pillar.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Overlapping Asymmetrical Photography */}
          <div className="relative lg:col-span-6 lg:pl-8">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Primary Tall Frame */}
              <div className="about-parallax-slow about-mask-main relative ml-auto w-[86%] overflow-hidden bg-sage/30 sm:w-[78%]">
                <div className="relative aspect-[3/4] w-full">
                  <Image
                    src={RETREAT_IMAGES.aboutCourtyard.src}
                    alt={RETREAT_IMAGES.aboutCourtyard.alt}
                    fill
                    sizes="(max-width: 1024px) 85vw, 38vw"
                    className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>

              {/* Overlapping Offset Botanical Frame */}
              <div className="about-parallax-fast about-mask-offset relative -mt-32 w-[56%] border-8 border-cream bg-cream shadow-xl sm:-mt-44 sm:w-[52%]">
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <Image
                    src={RETREAT_IMAGES.aboutCanopy.src}
                    alt={RETREAT_IMAGES.aboutCanopy.alt}
                    fill
                    sizes="(max-width: 1024px) 55vw, 24vw"
                    className="object-cover transition-transform duration-700 hover:scale-[1.04]"
                  />
                </div>
              </div>

              {/* Subtle Architectural Caption Badge */}
              <div className="about-reveal mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-ink/10 pt-4 text-[11px] uppercase tracking-[0.18em] text-ink-secondary sm:tracking-[0.2em]">
                <span>Khatpewadi Campus · Bhukum</span>
                <span>20–30 min from Chandni Chowk</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
