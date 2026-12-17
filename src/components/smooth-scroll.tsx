"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Lenis from "lenis";
import { usePathname } from "next/navigation";

type LenisCtx = { lenis: Lenis | null };
const Ctx = createContext<LenisCtx>({ lenis: null });

export const useLenis = () => useContext(Ctx).lenis;

export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setLenis(null);
      return;
    }

    const instance = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6,
      wheelMultiplier: 1,
      lerp: 0.09,
    });

    lenisRef.current = instance;
    setLenis(instance);

    let raf = 0;
    const loop = (time: number) => {
      instance.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      instance.destroy();
      lenisRef.current = null;
      setLenis(null);
    };
  }, []);

  // Reset scroll position on route change
  useEffect(() => {
    if (!lenis) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }
    lenis.scrollTo(0, { immediate: true, lock: true });
  }, [pathname, lenis]);

  return <Ctx.Provider value={{ lenis }}>{children}</Ctx.Provider>;
}
