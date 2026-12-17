"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { ABOUT_STATS, SUBJECTS } from "@/data/portfolio";
import { Eyebrow, MaskedLines, Reveal } from "./reveal";
import Counter from "./counter";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <Eyebrow className="mb-4" dot>
              Who I am
            </Eyebrow>
            <MaskedLines
              lines={<>Who I Am</>}
              className="text-[clamp(2.1rem,5vw,3.8rem)] font-extrabold leading-[1.02] tracking-tightest text-ink"
            />
            <Reveal delay={0.2} className="mt-8 flex flex-wrap gap-3">
              {SUBJECTS.map((s) => (
                <span
                  key={s}
                  className="pill border-ink/15 text-ink transition-colors hover:border-royal hover:bg-royal hover:text-white"
                >
                  {s}
                </span>
              ))}
            </Reveal>
          </div>

          <div>
            <Reveal delay={0.1}>
              <p className="text-lg leading-relaxed text-muted sm:text-xl sm:leading-relaxed">
                I&apos;m an A-Level student from APSACS Fort Road with a passion
                for combining technology, advocacy, and leadership to create
                meaningful change. My journey spans to founding youth-led
                initiatives that challenge social stigmas. What drives me is the
                belief that every voice matters, that technology can amplify
                important conversations, and that young people have the power to
                reshape conversations on critical issues.
              </p>
            </Reveal>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5">
              {ABOUT_STATS.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-15% 0px" }}
                  transition={{ duration: 0.8, delay: i * 0.08, ease: EASE }}
                  className="rounded-3xl border border-ink/10 bg-surface p-5 shadow-sm sm:p-6"
                >
                  <div className="flex items-center gap-2 text-royal">
                    <Sparkles className="h-4 w-4" strokeWidth={1.8} />
                    <span className="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-muted">
                      {stat.label}
                    </span>
                  </div>
                  <Counter
                    value={stat.value}
                    suffix={stat.suffix}
                    className="mt-3 block text-4xl font-extrabold tracking-tightest text-ink sm:text-5xl"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
