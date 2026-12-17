"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EMAIL } from "@/data/portfolio";

export default function Portrait() {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="relative" data-cursor="View">
      {/* arch backdrop */}
      <div
        className="absolute inset-x-6 bottom-0 top-10 rounded-t-[999px] rounded-b-[2rem] bg-gradient-to-b from-royal/25 via-lavender/20 to-transparent ring-1 ring-ink/10"
        aria-hidden
      />
      <div
        className="absolute inset-x-10 bottom-2 top-20 rounded-t-[999px] rounded-b-[1.6rem] bg-surface/60"
        aria-hidden
      />

      <div className="relative flex h-[46vh] items-end justify-center overflow-visible sm:h-[58vh] lg:h-[74vh]">
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-full w-full max-w-[420px]"
        >
          <Image
            src="/images/anaya-cutout.png"
            alt="Anaya Awais standing outdoors in a yellow floral kurta and floral shalwar, sunglasses resting on her head"
            fill
            priority
            sizes="(max-width: 640px) 78vw, (max-width: 1024px) 44vw, 38vw"
            className="object-contain object-bottom drop-shadow-[0_30px_40px_rgba(0,0,0,0.28)]"
          />
        </motion.div>

        {/* visiting card */}
        <div className="absolute -left-2 bottom-10 sm:left-0">
          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setFlipped((f) => !f);
              }
            }}
            aria-label="My visiting card — activate to reveal email address"
            className="block [perspective:900px]"
          >
            <motion.div
              className="relative preserve-3d"
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
            >
              <div className="backface-hidden flex items-center gap-2 rounded-full bg-night px-4 py-2.5 text-left text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-white shadow-xl ring-1 ring-white/10">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                My visiting card
              </div>
              <div
                className="backface-hidden absolute inset-0 flex -translate-y-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-night px-4 py-2.5 text-[0.72rem] font-semibold tracking-tight text-white shadow-xl ring-1 ring-white/10"
                style={{ transform: "rotateY(180deg)" }}
              >
                {EMAIL}
                <ArrowUpRight className="h-3.5 w-3.5 text-gold" />
              </div>
            </motion.div>
          </button>
        </div>
      </div>
    </div>
  );
}
