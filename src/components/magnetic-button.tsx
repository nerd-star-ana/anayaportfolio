"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "outline" | "ghost" | "white";
  arrow?: boolean;
  className?: string;
  type?: "button" | "submit";
  ariaLabel?: string;
  dataCursor?: string;
};

const VARIANTS: Record<NonNullable<Props["variant"]>, string> = {
  primary:
    "bg-ink text-bg hover:bg-royal dark:bg-bg dark:text-ink dark:hover:bg-mint",
  white: "bg-white text-black hover:bg-mint hover:text-black",
  outline:
    "border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-bg",
  ghost: "text-ink hover:text-royal",
};

export default function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  arrow = false,
  className = "",
  type = "button",
  ariaLabel,
  dataCursor,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });

  const onMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.28);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.34);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const inner = (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className={`group relative inline-flex items-center gap-3 rounded-full py-2 pl-6 pr-2 text-sm font-semibold transition-colors duration-300 ${VARIANTS[variant]} ${className}`}
      style={{ x: sx, y: sy }}
      data-cursor={dataCursor}
    >
      <span className="relative z-10">{children}</span>
      {arrow ? (
        <span className="relative z-10 grid h-9 w-9 place-items-center overflow-hidden rounded-full bg-white/20 ring-1 ring-white/30 transition-colors duration-300 group-hover:bg-white/30">
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            strokeWidth={2}
          />
        </span>
      ) : null}
    </motion.div>
  );

  if (href) {
    const external = /^(https?:|mailto:)/.test(href);
    if (external) {
      return (
        <a href={href} onClick={onClick} aria-label={ariaLabel}>
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} onClick={onClick} aria-label={ariaLabel}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} aria-label={ariaLabel}>
      {inner}
    </button>
  );
}
