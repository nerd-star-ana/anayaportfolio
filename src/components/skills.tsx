"use client";

import { SKILL_GROUPS } from "@/data/portfolio";
import { Eyebrow } from "./reveal";

const ACCENTS: Record<string, string> = {
  royal: "hover:border-royal hover:bg-royal hover:text-white",
  lavender: "hover:border-lavender hover:bg-lavender hover:text-white",
  mint: "hover:border-mint hover:bg-mint hover:text-night",
  burnt: "hover:border-burnt hover:bg-burnt hover:text-white",
  gold: "hover:border-gold hover:bg-gold hover:text-night",
};

const DOT: Record<string, string> = {
  royal: "bg-royal",
  lavender: "bg-lavender",
  mint: "bg-mint",
  burnt: "bg-burnt",
  gold: "bg-gold",
};

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-24 lg:py-32">
      <div className="shell mb-12">
        <Eyebrow className="mb-4" dot>
          What I bring
        </Eyebrow>
        <h2 className="max-w-3xl text-[clamp(2.1rem,5.4vw,4rem)] font-extrabold leading-[1.02] tracking-tightest text-ink">
          A toolkit built across code, design and leadership.
        </h2>
      </div>

      <div className="space-y-10">
        {SKILL_GROUPS.map((group, gi) => (
          <div key={group.title} className="marquee-paused">
            <div className="shell mb-4 flex items-center gap-4">
              <span
                className={`h-2 w-2 rounded-full ${DOT[group.accent]}`}
                aria-hidden
              />
              <h3 className="text-[0.7rem] font-bold uppercase tracking-[0.24em] text-muted">
                {group.title}
              </h3>
              <span className="h-px flex-1 bg-ink/10" />
            </div>
            <div className="mask-fade-x overflow-hidden">
              <div
                className="marquee-track flex w-max gap-3 py-1"
                style={{
                  animationDuration: `${30 + gi * 6}s`,
                  animationDirection: gi % 2 ? "reverse" : "normal",
                }}
              >
                {[...group.items, ...group.items].map((item, i) => (
                  <span
                    key={`${item}-${i}`}
                    data-cursor="View"
                    className={`whitespace-nowrap rounded-full border border-ink/12 bg-surface px-5 py-2.5 text-sm font-semibold text-ink shadow-sm transition-all duration-300 ease-out-expo hover:-translate-y-1 hover:shadow-md ${ACCENTS[group.accent]}`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
