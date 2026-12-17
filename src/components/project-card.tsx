"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { EyeOff, Lock, Sparkle } from "lucide-react";
import type { Project } from "@/data/portfolio";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function ProjectCard({
  project,
  index,
  accent,
}: {
  project: Project;
  index: number;
  accent: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ rx: -py * 2.4, ry: px * 3 });
  };

  return (
    <motion.article
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px -8% 0px" }}
      transition={{ duration: 1, ease: EASE }}
      className="relative overflow-hidden rounded-4xl bg-[#242c34] text-white shadow-[0_40px_90px_-40px_rgba(0,0,0,0.9)] ring-1 ring-white/10 dark:bg-[#151b24]"
      style={{ transformPerspective: 1400 }}
      data-cursor="View"
    >
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full blur-[100px]"
        style={{ backgroundColor: `rgb(${accent} / 0.35)` }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-16 h-72 w-72 rounded-full blur-[100px]"
        style={{ backgroundColor: `rgb(${accent} / 0.22)` }}
        aria-hidden
      />

      <div className="relative grid gap-8 p-7 sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:p-14">
        <div>
          <div className="flex items-center gap-3">
            <span
              className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.2em] text-night"
              style={{ backgroundColor: `rgb(${accent})` }}
            >
              <Sparkle className="h-3 w-3" strokeWidth={2.2} />
              {project.label}
            </span>
            <span className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-white/40">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <h3 className="mt-5 text-3xl font-extrabold leading-[1.04] tracking-tightest sm:text-4xl lg:text-[2.75rem]">
            {project.title}
          </h3>
          <p className="mt-3 text-base font-semibold text-white/70 sm:text-lg">
            {project.strapline}
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/60 sm:text-[0.95rem]">
            {project.description}
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[0.7rem] font-semibold text-white/80 transition-colors hover:border-white/40 hover:text-white"
              >
                {tag}
              </span>
            ))}
          </div>

          {project.privateDemo ? (
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-white/60">
              <Lock className="h-3.5 w-3.5" />
              Private demo access available
            </p>
          ) : null}
        </div>

        <div className="relative">
          <motion.div
            style={{ y: imgY, rotateX: tilt.rx, rotateY: tilt.ry }}
            className="relative overflow-hidden rounded-3xl bg-white/5 ring-1 ring-white/10"
          >
            {project.image ? (
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={project.image}
                  alt={`${project.title} — project mockup`}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 92vw, 44vw"
                  className="object-cover object-top transition-transform duration-700 ease-out-expo hover:scale-[1.03]"
                />
              </div>
            ) : (
              <div className="grid aspect-[4/3] w-full place-items-center bg-gradient-to-br from-white/10 to-white/[0.02]">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                  <EyeOff className="h-4 w-4" />
                  Case study in progress
                </span>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </motion.article>
  );
}
