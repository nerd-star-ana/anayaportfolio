"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useRouter } from "next/navigation";
import type { DoorCategory, Project } from "@/data/portfolio";
import { EMAIL, MUN_STATS } from "@/data/portfolio";
import ProjectCard from "./project-card";
import Counter from "./counter";
import { Eyebrow, MaskedLines } from "./reveal";
import { useLenis } from "./smooth-scroll";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function CategoryView({
  door,
  projects,
}: {
  door: DoorCategory;
  projects: Project[];
}) {
  const lenis = useLenis();
  const router = useRouter();

  const backToDoors = () => {
    const scroll = () =>
      lenis
        ? lenis.scrollTo("#doors", { duration: 1.2, offset: -40 })
        : document
            .querySelector("#doors")
            ?.scrollIntoView({ behavior: "smooth" });

    if (window.location.pathname !== "/") {
      router.push("/");
      window.setTimeout(scroll, 160);
    } else {
      scroll();
    }
  };

  const headingLines = door.heading.split(" ");

  return (
    <article className="relative">
      {/* header */}
      <section className="relative overflow-hidden pb-6 pt-28 lg:pt-36">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 -top-24 h-[420px] w-[420px] rounded-full blur-[130px]"
          style={{ backgroundColor: `rgb(${door.rgb} / 0.22)` }}
        />
        <div className="shell relative">
          <button
            type="button"
            onClick={backToDoors}
            data-cursor="Drag"
            className="group inline-flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-muted transition-colors hover:border-ink hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
            Back to the doors
          </button>

          <Eyebrow className="mt-12" dot>
            {door.short}
          </Eyebrow>

          <MaskedLines
            as="h1"
            className="mt-4 text-[clamp(2.6rem,7.5vw,5.8rem)] font-extrabold leading-[0.98] tracking-tightest text-ink"
            lines={headingLines.map((line, i) => (
              <span key={line} className={i === 0 ? "" : "text-sage"}>
                {line}
              </span>
            ))}
          />

          <p className="mt-5 text-[0.68rem] font-bold uppercase tracking-[0.24em] text-muted">
            {door.strapline}
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {door.intro}
          </p>
        </div>
      </section>

      {/* MUN stats */}
      {door.slug === "mun-leadership" ? (
        <section className="relative pb-4 pt-10">
          <div className="shell">
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {MUN_STATS.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-15% 0px" }}
                  transition={{ duration: 0.8, delay: i * 0.08, ease: EASE }}
                  className="rounded-3xl border border-ink/10 bg-surface p-6 shadow-sm"
                >
                  <Counter
                    value={stat.value}
                    suffix={stat.suffix}
                    className="block text-5xl font-extrabold tracking-tightest text-ink"
                  />
                  <p className="mt-2 text-[0.66rem] font-bold uppercase tracking-[0.2em] text-muted">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* stacking project cards */}
      <section className="relative mt-16 pb-10 lg:mt-24">
        <div className="shell">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <Eyebrow className="mb-3" dot>
                Selected work
              </Eyebrow>
              <h2 className="text-2xl font-extrabold tracking-tightest text-ink sm:text-3xl">
                {projects.length} project
                {projects.length === 1 ? "" : "s"}
              </h2>
            </div>
            <p className="hidden text-[0.66rem] font-bold uppercase tracking-[0.2em] text-faint sm:block">
              Scroll — cards stack as you go
            </p>
          </div>

          <div className="stack">
            {projects.map((project, i) => (
              <div
                key={project.title}
                className="sticky"
                style={{
                  top: `calc(5rem + ${i * 0.75}rem)`,
                  zIndex: i + 1,
                }}
              >
                <ProjectCard
                  project={project}
                  index={i}
                  accent={door.rgb}
                />
              </div>
            ))}
            {/* room to scroll the final card into place */}
            <div className="h-[35vh]" aria-hidden />
          </div>
        </div>
      </section>

      {/* closing CTA */}
      <section className="relative pb-24 pt-4 lg:pb-32">
        <div className="shell">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 1, ease: EASE }}
            className="relative overflow-hidden rounded-5xl bg-night px-6 py-12 text-white sm:px-12 sm:py-16"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full blur-[110px]"
              style={{ backgroundColor: `rgb(${door.rgb} / 0.4)` }}
            />
            <div className="relative flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
              <div>
                <Eyebrow className="text-mint" dot>
                  Available for new work
                </Eyebrow>
                <h2 className="mt-4 text-3xl font-extrabold tracking-tightest sm:text-4xl">
                  Like what you see?
                </h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-white/65">
                  I&apos;m always up for new opportunities and conversations
                  about {door.name.toLowerCase()}.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${EMAIL}`}
                  data-cursor="Enter"
                  className="group inline-flex items-center gap-3 rounded-full bg-white py-2 pl-6 pr-2 text-sm font-semibold text-black transition-colors hover:bg-mint"
                >
                  Start a project
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-night text-white transition-colors group-hover:bg-royal">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                  </span>
                </a>
                <button
                  type="button"
                  onClick={backToDoors}
                  data-cursor="View"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-night"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to the doors
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </article>
  );
}
