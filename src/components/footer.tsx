"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { DOORS } from "@/data/portfolio";
import LocalTime from "./local-time";
import { useLenis } from "./smooth-scroll";

export default function Footer() {
  const lenis = useLenis();

  const toTop = () =>
    lenis
      ? lenis.scrollTo(0, { duration: 1.4 })
      : window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative border-t hairline bg-surface/60">
      <div className="shell py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <p className="text-xl font-extrabold tracking-tightest text-ink">
              Anaya Awais
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              Web developer, graphic designer, MUN director and leadership
              advocate from APSACS Fort Road, Pakistan.
            </p>
          </div>

          <nav aria-label="Work">
            <p className="mb-4 text-[0.66rem] font-bold uppercase tracking-[0.24em] text-faint">
              Work
            </p>
            <ul className="space-y-2.5">
              {DOORS.map((d) => (
                <li key={d.slug}>
                  <Link
                    href={`/door/${d.slug}`}
                    className="text-sm font-medium text-muted transition-colors hover:text-ink"
                  >
                    {d.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Navigate">
            <p className="mb-4 text-[0.66rem] font-bold uppercase tracking-[0.24em] text-faint">
              Navigate
            </p>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/"
                  className="text-sm font-medium text-muted transition-colors hover:text-ink"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/#story"
                  className="text-sm font-medium text-muted transition-colors hover:text-ink"
                >
                  My Story
                </Link>
              </li>
              <li>
                <Link
                  href="/#contact"
                  className="text-sm font-medium text-muted transition-colors hover:text-ink"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <p className="mb-4 text-[0.66rem] font-bold uppercase tracking-[0.24em] text-faint">
              Status
            </p>
            <ul className="space-y-2.5 text-sm font-medium text-muted">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-mint" />
                Available for work
              </li>
              <li>APSACS Fort Road, Pakistan</li>
            </ul>
            <LocalTime className="mt-4" />
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t hairline pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-muted">
            © 2026 Anaya Awais. Designed and built by Anaya.
          </p>
          <button
            type="button"
            onClick={toTop}
            className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-muted transition-colors hover:text-ink"
            data-cursor="Drag"
          >
            Back to top
            <span className="grid h-8 w-8 place-items-center rounded-full border border-ink/15 transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-bg">
              <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
