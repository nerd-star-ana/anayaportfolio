"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import Notebook from "./notebook";
import Portrait from "./portrait";
import MagneticButton from "./magnetic-button";
import { MaskedLines } from "./reveal";
import { useLenis } from "./smooth-scroll";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const lenis = useLenis();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative overflow-hidden pt-24 lg:pt-28"
    >
      {/* soft background wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-10 h-[420px] w-[420px] rounded-full bg-lavender/20 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-64 h-[380px] w-[380px] rounded-full bg-mint/20 blur-[120px]"
      />

      <div className="shell relative">
        <div className="grid items-end gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-4">
          {/* left */}
          <motion.div style={{ y: textY }} className="relative z-10 pb-6">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.05, ease: EASE }}
              className="eyebrow mb-6"
            >
              <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-royal align-middle" />
              Leadership Advocate · MUN Director · Graphic Designer · Web
              Developer
            </motion.p>

            <MaskedLines
              as="h1"
              delay={0.12}
              className="text-[clamp(2.9rem,8.2vw,6.6rem)] font-extrabold leading-[0.94] tracking-tightest text-ink"
              lines={[
                <>Hi, I&apos;m Anaya.</>,
                <span className="text-sage">I am a</span>,
              ]}
            />

            <motion.div
              initial={{ opacity: 0, y: 40, rotate: -3 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 1, delay: 0.5, ease: EASE }}
              className="mt-8"
            >
              <Notebook />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.85, ease: EASE }}
              className="mt-8 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            >
              Combining technology, advocacy, and leadership to create
              meaningful impact while inspiring the next generation.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1, ease: EASE }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                href="mailto:anayawais@gmail.com"
                arrow
                dataCursor="Enter"
              >
                Start a project
              </MagneticButton>
              <MagneticButton
                variant="outline"
                dataCursor="View"
                onClick={() =>
                  lenis
                    ? lenis.scrollTo("#doors", { duration: 1.3, offset: -40 })
                    : document
                        .querySelector("#doors")
                        ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                See my work
              </MagneticButton>
            </motion.div>
          </motion.div>

          {/* right */}
          <motion.div
            style={{ y: portraitY }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.1, delay: 0.3 }}
            className="relative lg:-mb-10"
          >
            <Portrait />
          </motion.div>
        </div>
      </div>

      {/* bottom strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="relative mt-10 border-t hairline"
      >
        <div className="shell grid grid-cols-1 items-center gap-3 py-4 text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-muted sm:grid-cols-3 sm:gap-0">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-mint" />
            Available for work
          </span>
          <span className="sm:text-center">APSACS Fort Road · Pakistan</span>
          <button
            type="button"
            onClick={() =>
              lenis
                ? lenis.scrollTo("#doors", { duration: 1.4 })
                : document
                    .querySelector("#doors")
                    ?.scrollIntoView({ behavior: "smooth" })
            }
            className="flex items-center gap-2 sm:justify-end"
            data-cursor="Drag"
          >
            Scroll to explore
            <ArrowDown className="h-3.5 w-3.5 animate-bounce-soft" />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
