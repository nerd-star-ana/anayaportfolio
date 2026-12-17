"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { EMAIL } from "@/data/portfolio";
import { Eyebrow } from "./reveal";
import { useLenis } from "./smooth-scroll";

export default function Contact() {
  const lenis = useLenis();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  const toDoors = () =>
    lenis
      ? lenis.scrollTo("#doors", { duration: 1.3, offset: -40 })
      : document.querySelector("#doors")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="contact" className="relative pb-24 pt-4 lg:pb-32">
      <div className="shell">
        <motion.div
          initial={{ opacity: 0, y: 90 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px -6% 0px" }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="grain relative overflow-hidden rounded-5xl bg-night px-6 py-14 text-white sm:px-12 sm:py-20 lg:px-20"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-royal/30 blur-[110px]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-mint/20 blur-[110px]"
          />

          <div className="relative">
            <Eyebrow className="text-mint" dot>
              Available for new work
            </Eyebrow>

            <h2 className="mt-5 text-[clamp(2.4rem,6vw,5rem)] font-extrabold leading-[0.98] tracking-tightest">
              Got a project?
              <span className="block text-sage">Let&apos;s build it together.</span>
            </h2>

            <p className="mt-7 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
              I&apos;d love to hear from you. I&apos;m always interested in new
              opportunities, collaborations, and conversations about technology,
              advocacy, and leadership. Feel free to reach out!
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${EMAIL}`}
                className="group inline-flex items-center gap-3 rounded-full bg-white py-2 pl-6 pr-2 text-sm font-semibold text-black transition-colors hover:bg-mint"
                data-cursor="Enter"
              >
                Start a project
                <span className="grid h-9 w-9 place-items-center rounded-full bg-night text-white transition-colors group-hover:bg-royal">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                </span>
              </a>
              <button
                type="button"
                onClick={toDoors}
                className="inline-flex items-center rounded-full border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-night"
                data-cursor="View"
              >
                See my work
              </button>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-white/12 pt-8">
              <a
                href={`mailto:${EMAIL}`}
                className="text-xl font-bold text-white underline decoration-amber decoration-2 underline-offset-8 transition-colors hover:text-amber sm:text-3xl"
              >
                {EMAIL}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white/80 transition-colors hover:border-amber hover:text-amber"
                aria-label="Copy email address to clipboard"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-mint" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
