"use client";

import { useCallback, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ArrowLeft, Lock } from "lucide-react";
import { DOORS, type DoorCategory } from "@/data/portfolio";
import { MaskedLines, Eyebrow } from "./reveal";
import { useLenis } from "./smooth-scroll";

const EASE = [0.16, 1, 0.3, 1] as const;

function DoorCard({
  door,
  selected,
  dimmed,
  opening,
  onSelect,
  onEnter,
  registerRef,
}: {
  door: DoorCategory;
  selected: boolean;
  dimmed: boolean;
  opening: boolean;
  onSelect: () => void;
  onEnter: () => void;
  registerRef: (slug: string, el: HTMLButtonElement | null) => void;
}) {
  const router = useRouter();
  const lenis = useLenis();
  const isCoarse =
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: coarse)").matches;

  const handleClick = () => {
    if (isCoarse && !selected) {
      onSelect();
      return;
    }
    onEnter();
  };

  return (
    <div
      className={`relative flex h-full flex-col items-end justify-end transition-all duration-700 ease-out-expo ${
        selected ? "z-20" : "z-10"
      }`}
      style={{ flexGrow: selected ? 1.9 : 1, flexBasis: 0 }}
    >
      {/* speech bubble */}
      <AnimatePresence>
        {selected && !opening ? (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.94 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="absolute -top-3 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-3.5 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-night shadow-lg"
          >
            Click to enter!
            <span className="absolute -bottom-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 bg-white" />
          </motion.div>
        ) : null}
      </AnimatePresence>

      <button
        ref={(el) => registerRef(door.slug, el)}
        type="button"
        onMouseEnter={onSelect}
        onFocus={onSelect}
        onClick={handleClick}
        aria-label={`${door.name} — open the ${door.name} door`}
        aria-expanded={selected}
        data-cursor="Enter"
        className="group relative mx-auto block h-[36vh] w-full max-w-[240px] outline-none sm:h-[54vh]"
        style={{ perspective: "1400px" }}
      >
        {/* dark void revealed as the door opens */}
        <div className="absolute inset-0 overflow-hidden rounded-[inherit] bg-night">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(248,176,74,0.28),transparent_55%)]" />
        </div>

        {/* the door leaf */}
        <motion.div
          className="absolute inset-0 border-[3px] border-black/45 shadow-[0_26px_50px_-22px_rgba(0,0,0,0.8)]"
          style={{
            borderRadius: "50% 50% 14px 14px / 32% 32% 14px 14px",
            backgroundColor: door.color,
            transformOrigin: "left center",
          }}
          animate={{
            rotateY: opening ? -104 : 0,
            scale: selected ? 1.03 : 1,
            opacity: dimmed ? 0.28 : 1,
            filter: dimmed ? "saturate(0.4)" : "saturate(1)",
          }}
          transition={{
            rotateY: { duration: 0.85, ease: EASE },
            scale: { duration: 0.6, ease: EASE },
            opacity: { duration: 0.5 },
            filter: { duration: 0.5 },
          }}
          whileHover={{ scale: selected ? 1.03 : 1.015 }}
        >
          <div className="door-fluting absolute inset-0 rounded-[inherit]" />
          <div className="door-sheen absolute inset-0 rounded-[inherit]" />

          {/* plaque */}
          <div className="absolute left-1/2 top-[16%] -translate-x-1/2 rounded-md border border-gold/70 bg-gradient-to-b from-[#e8c574] to-[#a8842c] px-2.5 py-1 text-center shadow-sm">
            <span className="block text-[0.5rem] font-extrabold uppercase leading-tight tracking-[0.14em] text-[#3d2f08]">
              {door.name}
            </span>
          </div>

          {/* handle + keyhole */}
          <div className="absolute right-[16%] top-[52%] h-3 w-3 rounded-full border border-[#3d2f08]/60 bg-gradient-to-b from-[#f0d493] to-[#a8842c] shadow" />
          <div className="absolute right-[16%] top-[52%] mt-3 h-7 w-[3px] -translate-x-[3px] rounded-full bg-gradient-to-b from-[#f0d493] to-[#8a6d22]" />
          <div className="absolute right-[16%] top-[64%] flex -translate-x-[3px] flex-col items-center">
            <span className="h-2 w-2 rounded-full bg-black/60" />
            <span className="-mt-[3px] h-2 w-[3px] bg-black/60" />
          </div>

          {door.index === 2 ? (
            <Lock className="absolute bottom-[10%] left-[16%] h-4 w-4 text-white/70" />
          ) : null}
        </motion.div>

        {/* skirting / floor line */}
        <div className="absolute -bottom-3 left-1/2 h-1.5 w-[112%] -translate-x-1/2 rounded-full bg-ink/25" />
      </button>
    </div>
  );
}

function SummaryPanel({ door }: { door: DoorCategory }) {
  return (
    <motion.div
      key={door.slug}
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.55, ease: EASE }}
      className="glass relative overflow-hidden rounded-4xl border border-ink/10 p-7 shadow-xl sm:p-9"
    >
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full blur-3xl"
        style={{ backgroundColor: `rgb(${door.rgb} / 0.28)` }}
        aria-hidden
      />
      <div
        className=" mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.2em] text-white"
        style={{ backgroundColor: door.color }}
      >
        {door.name}
      </div>
      <h3 className="text-3xl font-extrabold tracking-tightest text-ink sm:text-4xl">
        {door.heading}
      </h3>
      <p className="mt-2 text-[0.68rem] font-bold uppercase tracking-[0.24em] text-muted">
        {door.strapline}
      </p>
      <p className="mt-5 text-sm leading-relaxed text-muted">{door.intro}</p>

      <ul className="mt-7 space-y-3">
        {door.checklist.map((item, i) => (
          <motion.li
            key={item}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.12 + i * 0.07, ease: EASE }}
            className="flex items-start gap-3 text-sm font-medium text-ink"
          >
            <span
              className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-white"
              style={{ backgroundColor: door.color }}
            >
              <Check className="h-3 w-3" strokeWidth={3} />
            </span>
            {item}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function Doors() {
  const [selected, setSelected] = useState<number | null>(null);
  const [opening, setOpening] = useState<number | null>(null);
  const [wipe, setWipe] = useState<{ x: number; y: number } | null>(null);
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const lenis = useLenis();
  const router = useRouter();

  const registerRef = useCallback(
    (slug: string, el: HTMLButtonElement | null) => {
      refs.current[slug] = el;
    },
    []
  );

  const panelSide: "left" | "right" =
    selected === null ? "right" : selected <= 1 ? "right" : "left";

  const enter = useCallback(
    (index: number) => {
      if (opening !== null) return;
      const door = DOORS[index];
      const el = refs.current[door.slug];
      let origin = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
      if (el) {
        const r = el.getBoundingClientRect();
        origin = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      }
      setOpening(index);
      if (lenis) lenis.stop();
      window.setTimeout(() => setWipe(origin), 520);
      window.setTimeout(() => {
        router.push(`/door/${door.slug}`);
      }, 1050);
    },
    [opening, lenis, router]
  );

  const select = useCallback((index: number) => {
    setSelected((cur) => (cur === index ? cur : index));
  }, []);

  return (
    <section id="doors" className="relative overflow-hidden py-24 lg:py-32">
      <div className="shell">
        <div className="mb-14 max-w-3xl lg:mb-20">
          <Eyebrow className="mb-4">The four doors</Eyebrow>
          <MaskedLines
            lines={<>Magic happens behind the doors</>}
            className="text-[clamp(2.1rem,5.4vw,4rem)] font-extrabold leading-[1.02] tracking-tightest text-ink"
          />
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
            Pick a door. Each one opens onto a different part of the work —
            hover to preview, click to step through.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
          {/* doors */}
          <div
            className={`grid grid-cols-2 gap-3 sm:gap-4 lg:flex lg:items-end ${
              panelSide === "left" ? "lg:order-2" : "lg:order-1"
            }`}
          >
            {DOORS.map((door, i) => (
              <DoorCard
                key={door.slug}
                door={door}
                selected={selected === i}
                dimmed={selected !== null && selected !== i}
                opening={opening === i}
                onSelect={() => select(i)}
                onEnter={() => enter(i)}
                registerRef={registerRef}
              />
            ))}
          </div>

          {/* panel */}
          <div
            className={`${
              panelSide === "left" ? "lg:order-1" : "lg:order-2"
            }`}
          >
            <div className="lg:sticky lg:top-24">
              <AnimatePresence mode="wait">
                {selected !== null ? (
                  <SummaryPanel key={DOORS[selected].slug} door={DOORS[selected]} />
                ) : (
                  <motion.div
                    key="hint"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="glass flex h-full min-h-[280px] flex-col items-start justify-center gap-4 rounded-4xl border border-dashed border-ink/15 p-8"
                  >
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-royal/10 text-royal">
                      <Lock className="h-5 w-5" strokeWidth={1.8} />
                    </span>
                    <p className="text-lg font-bold text-ink">
                      Four rooms, four disciplines.
                    </p>
                    <p className="text-sm leading-relaxed text-muted">
                      Hover or tap a door to preview what lives inside. On touch
                      screens, tap once to preview and again to enter.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* doorway wipe overlay */}
      <AnimatePresence>
        {wipe ? (
          <motion.div
            className="pointer-events-none fixed inset-0 z-[200] bg-night"
            initial={{
              clipPath: `circle(0px at ${wipe.x}px ${wipe.y}px)`,
            }}
            animate={{
              clipPath: `circle(160% at ${wipe.x}px ${wipe.y}px)`,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          />
        ) : null}
      </AnimatePresence>
    </section>
  );
}
