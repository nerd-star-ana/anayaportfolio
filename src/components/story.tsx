"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { STORY } from "@/data/portfolio";
import { Eyebrow } from "./reveal";
import { useLenis } from "./smooth-scroll";

gsap.registerPlugin(ScrollTrigger);

const PARTICLES = [
  { left: "8%", top: "22%", size: 3, delay: "0s" },
  { left: "18%", top: "68%", size: 2, delay: "1.2s" },
  { left: "32%", top: "38%", size: 4, delay: "0.6s" },
  { left: "47%", top: "12%", size: 2, delay: "2s" },
  { left: "58%", top: "78%", size: 3, delay: "0.3s" },
  { left: "71%", top: "28%", size: 2, delay: "1.6s" },
  { left: "84%", top: "58%", size: 4, delay: "0.9s" },
  { left: "92%", top: "18%", size: 2, delay: "2.4s" },
  { left: "38%", top: "86%", size: 3, delay: "1.9s" },
  { left: "66%", top: "8%", size: 2, delay: "0.2s" },
];

export default function Story() {
  const rightRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const lenis = useLenis();
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      setActive(STORY.length - 1);
      setProgress(1);
      return;
    }

    lenis?.on("scroll", ScrollTrigger.update);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".story-entry").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 44 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 84%",
              once: true,
            },
          }
        );
        const dot = el.querySelector(".story-dot");
        if (dot) {
          gsap.fromTo(
            dot,
            { scale: 0 },
            {
              scale: 1,
              duration: 0.6,
              ease: "back.out(2.4)",
              scrollTrigger: { trigger: el, start: "top 84%", once: true },
            }
          );
        }
      });

      gsap.fromTo(
        ".story-line-fill",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top center",
          scrollTrigger: {
            trigger: rightRef.current,
            start: "top 72%",
            end: "bottom 62%",
            scrub: 0.5,
          },
        }
      );

      ScrollTrigger.create({
        trigger: rightRef.current,
        start: "top 72%",
        end: "bottom 62%",
        onUpdate: (self) => {
          setProgress(self.progress);
          setActive(
            Math.min(STORY.length - 1, Math.floor(self.progress * STORY.length))
          );
        },
      });

      gsap.fromTo(
        ".story-clock",
        { opacity: 0, scale: 0.94 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
        }
      );
    }, sectionRef);

    const id = window.setTimeout(() => ScrollTrigger.refresh(), 120);

    return () => {
      window.clearTimeout(id);
      ctx.revert();
    };
  }, [lenis]);

  const entry = STORY[active];

  return (
    <section
      id="story"
      ref={sectionRef}
      className="story-glow relative overflow-hidden bg-night py-24 text-white lg:py-32"
    >
      {/* clock backdrop */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="story-clock relative h-[780px] w-[780px] max-w-none">
          <div className="story-rings absolute inset-0 animate-spin-slow rounded-full" />
          <div className="story-ticks absolute inset-0 rounded-full" />
        </div>
      </div>

      {/* particles */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className="absolute animate-drift rounded-full bg-amber/70"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              animationDelay: p.delay,
              boxShadow: "0 0 10px 2px rgb(var(--amber) / 0.55)",
            }}
          />
        ))}
      </div>

      <div className="shell relative">
        <div className="mb-16 max-w-2xl">
          <Eyebrow className="mb-4 text-amber" dot>
            My story
          </Eyebrow>
          <h2 className="text-[clamp(2.1rem,5.4vw,4rem)] font-extrabold leading-[1.02] tracking-tightest">
            Let&apos;s go back in time.
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* sticky left column */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="flex items-end gap-4">
              <span
                key={active}
                className="text-[clamp(4rem,10vw,7.5rem)] font-extrabold leading-none tracking-tightest text-white"
              >
                {entry.year}
              </span>
            </div>
            <p className="mt-2 text-[0.72rem] font-bold uppercase tracking-[0.24em] text-amber">
              {entry.range}
            </p>
            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-white/50">
              {String(active + 1).padStart(2, "0")} /{" "}
              {String(STORY.length).padStart(2, "0")}
            </p>

            <div className="mt-6 h-px w-full max-w-xs bg-white/15">
              <div
                className="h-px bg-amber shadow-[0_0_12px_2px_rgb(var(--amber)/0.8)] transition-[width] duration-200 ease-out"
                style={{ width: `${Math.max(0.02, progress) * 100}%` }}
              />
            </div>

            <p className="mt-8 max-w-sm text-sm leading-relaxed text-white/55">
              A short timeline of the roles, initiatives and projects that got
              me here — newest first.
            </p>
          </div>

          {/* timeline */}
          <div ref={rightRef} className="relative pl-8 sm:pl-10">
            <div className="absolute bottom-4 left-[7px] top-2 w-px bg-white/12 sm:left-[9px]" />
            <div className="story-line-fill absolute bottom-4 left-[7px] top-2 w-[2px] bg-gradient-to-b from-amber to-amber/40 shadow-[0_0_14px_2px_rgb(var(--amber)/0.5)] sm:left-[9px]" />

            <div className="space-y-12">
              {STORY.map((item, i) => (
                <article
                  key={item.role}
                  className="story-entry relative"
                  aria-current={i === active ? "true" : undefined}
                >
                  <span
                    className={`story-dot absolute -left-8 top-2 h-3.5 w-3.5 rounded-full border-2 sm:-left-10 ${
                      i === active
                        ? "border-amber bg-amber shadow-[0_0_16px_4px_rgb(var(--amber)/0.6)]"
                        : "border-white/40 bg-night"
                    }`}
                  />
                  <p className="text-[0.66rem] font-bold uppercase tracking-[0.24em] text-amber">
                    {item.range}
                  </p>
                  <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-white/60">
                    {item.org}
                  </p>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/65">
                    {item.description}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {item.achievements.map((a) => (
                      <li
                        key={a}
                        className="flex items-start gap-3 text-sm text-white/75"
                      >
                        <span className="mt-[0.55rem] h-px w-4 shrink-0 bg-amber/70" />
                        {a}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
