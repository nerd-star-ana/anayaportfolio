"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useAnimationControls } from "framer-motion";
import { PenLine } from "lucide-react";

const ROLES = [
  "Web Developer",
  "Graphic Designer",
  "MUN Director",
  "Leadership Advocate",
];

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Notebook() {
  const [index, setIndex] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const controls = useAnimationControls();
  const busy = useRef(false);

  const flipTo = useCallback(
    async (next: number) => {
      if (busy.current) return;
      busy.current = true;
      await controls.start({
        rotateX: -168,
        opacity: 0,
        transition: { duration: 0.34, ease: EASE },
      });
      setIndex(((next % ROLES.length) + ROLES.length) % ROLES.length);
      await controls.start({
        rotateX: 0,
        opacity: 1,
        transition: { type: "spring", stiffness: 180, damping: 19 },
      });
      busy.current = false;
    },
    [controls]
  );

  const next = useCallback(() => flipTo(index + 1), [flipTo, index]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    let hidden = false;
    const onVis = () => {
      hidden = document.hidden;
    };
    document.addEventListener("visibilitychange", onVis);
    const id = window.setInterval(() => {
      if (!hidden && !busy.current) next();
    }, 2500);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [next]);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ rx: -py * 6, ry: px * 9 });
  };

  return (
    <div
      className="perspective-1600 w-full max-w-[440px]"
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
    >
      <motion.div
        className="relative preserve-3d"
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={{ type: "spring", stiffness: 120, damping: 18 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* layered page edges underneath */}
        <div className="absolute inset-x-2 -bottom-2 h-full rotate-[-2.5deg] rounded-2xl bg-raise" />
        <div className="absolute inset-x-1 -bottom-1 h-full rotate-[1.4deg] rounded-2xl bg-surface shadow-sm ring-1 ring-ink/5" />

        {/* the card */}
        <div className="relative rounded-2xl bg-surface shadow-[0_34px_70px_-30px_rgb(0_0_0/var(--shadow-strong))] ring-1 ring-ink/5">
          {/* spiral binding */}
          <div className="absolute -top-3 left-4 right-4 flex items-end justify-between px-2">
            {Array.from({ length: 11 }).map((_, i) => (
              <span
                key={i}
                className="block h-5 w-2.5 rounded-full border-2 border-ink/25 bg-gradient-to-b from-white to-raise shadow-sm"
                style={{ transform: `translateY(${i % 2 ? 1 : 0}px)` }}
              />
            ))}
          </div>

          <div className="px-7 pb-6 pt-9 sm:px-9">
            <div className="mb-5 flex items-center justify-between">
              <span className="text-[0.6rem] font-bold uppercase tracking-[0.24em] text-faint">
                Current role
              </span>
              <PenLine className="h-3.5 w-3.5 text-faint" strokeWidth={1.6} />
            </div>

            {/* flip page */}
            <div className="perspective-1200">
              <motion.div
                className="notebook-lines relative origin-top rounded-lg bg-gradient-to-b from-white/0 to-royal/5 px-2 py-4 preserve-3d"
                animate={controls}
                initial={{ rotateX: 0, opacity: 1 }}
                onClick={next}
                role="button"
                tabIndex={0}
                aria-label={`Current role: ${ROLES[index]}. Activate to see the next role.`}
                data-cursor="Flip"
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    next();
                  }
                }}
              >
                <motion.h3
                  key={index}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.12, ease: EASE }}
                  className="text-3xl font-extrabold leading-[1.05] tracking-tightest text-ink sm:text-4xl"
                >
                  {ROLES[index]}
                </motion.h3>
              </motion.div>
            </div>

            <div className="mt-5 flex items-center justify-between">
              <span className="text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-faint">
                Tap the page
              </span>
              <span className="text-[0.66rem] font-bold tabular-nums tracking-[0.18em] text-muted">
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(ROLES.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
