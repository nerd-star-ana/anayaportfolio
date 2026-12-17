"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./theme-provider";

const CORD = 92;

export default function PullCord() {
  const { theme, toggle, ready } = useTheme();
  const [pulling, setPulling] = useState(false);
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef<number | null>(null);
  const fired = useRef(false);
  const cordRef = useRef<HTMLDivElement>(null);

  const pullY = useMotionValue(0);
  const cordScale = useTransform(pullY, [0, 60], [1, 1.55]);
  const cordOpacity = useTransform(cordScale, [1, 1.55], [1, 0.9]);
  const rotation = useTransform(pullY, [0, 60], [0, 9]);

  const runPull = useCallback(() => {
    if (pulling) return;
    setPulling(true);
    fired.current = true;
    animate(pullY, 62, {
      duration: 0.28,
      ease: [0.16, 1, 0.3, 1],
      onComplete: () => {
        toggle();
        animate(pullY, 0, {
          type: "spring",
          stiffness: 420,
          damping: 13,
          mass: 0.9,
          onComplete: () => setPulling(false),
        });
      },
    });
  }, [pulling, pullY, toggle]);

  // Keyboard / pointer drag support
  const onPointerDown = (e: React.PointerEvent) => {
    dragStart.current = e.clientY;
    fired.current = false;
    setDragging(true);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (dragStart.current === null) return;
    const dy = Math.max(0, e.clientY - dragStart.current);
    pullY.set(Math.min(60, dy * 0.9));
    if (dy > 34 && !fired.current) {
      fired.current = true;
      dragStart.current = null;
      setDragging(false);
      runPull();
    }
  };
  const endDrag = () => {
    if (dragStart.current === null) return;
    dragStart.current = null;
    setDragging(false);
    animate(pullY, 0, { type: "spring", stiffness: 400, damping: 15 });
  };

  useEffect(() => {
    if (!dragging) return;
    const up = () => endDrag();
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, [dragging]);

  return (
    <div className="pointer-events-none fixed right-0 top-0 z-[115] flex flex-col items-center">
        {/* accessible toggle */}
        <button
          type="button"
          onClick={toggle}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          className="pointer-events-auto absolute -left-11 top-14 grid h-9 w-9 place-items-center rounded-full border border-ink/10 bg-surface/80 text-muted shadow-sm backdrop-blur transition-colors hover:text-ink"
        >
          {ready && theme === "dark" ? (
            <Sun className="h-4 w-4" strokeWidth={1.8} />
          ) : (
            <Moon className="h-4 w-4" strokeWidth={1.8} />
          )}
        </button>

        <div
          className="pointer-events-auto mt-0 flex cursor-grab flex-col items-center active:cursor-grabbing"
          style={{ touchAction: "none" }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          role="button"
          tabIndex={0}
          aria-label="Pull to switch colour theme"
          aria-pressed={theme === "dark"}
          onClick={runPull}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              runPull();
            }
          }}
        >
          <motion.div
            ref={cordRef}
            className="w-[3px] origin-top rounded-full bg-gradient-to-b from-gold/40 via-gold/80 to-gold"
            style={{ height: CORD, scaleY: cordScale, opacity: cordOpacity }}
          />
          <motion.div
            style={{ y: pullY, rotate: rotation }}
            className="relative grid h-9 w-9 -translate-y-1 place-items-center rounded-full border border-gold/70 bg-gradient-to-b from-[#e8c574] via-gold to-[#9c7a22] shadow-[0_10px_24px_-8px_rgba(196,158,62,0.9)]"
          >
            <span className="absolute inset-1 rounded-full bg-white/25" />
            <span className="relative h-2.5 w-2.5 rounded-full bg-[#5c4515]" />
          </motion.div>
        </div>
      </div>
  );
}
