"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/data/portfolio";
import { useLenis } from "./smooth-scroll";
import LocalTime from "./local-time";

function useSectionSpy(ids: string[], active: boolean) {
  const [current, setCurrent] = useState<string>("");

  useEffect(() => {
    if (!active) {
      setCurrent("");
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    ids.forEach((id) => {
      const el = document.querySelector(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [active, ids]);

  return current;
}

export default function Nav() {
  const pathname = usePathname();
  const router = useRouter();
  const lenis = useLenis();
  const [open, setOpen] = useState(false);
  const spy = useSectionSpy(["story", "contact"], pathname === "/");

  const isHome = pathname === "/";
  const activeSlug = pathname.startsWith("/door/")
    ? pathname.split("/")[2]
    : null;

  const handleAnchor = useCallback(
    (href: string) => {
      setOpen(false);
      if (!href.includes("#")) return;
      const id = href.split("#")[1];
      const target = `#${id}`;
      const scroll = () =>
        lenis
          ? lenis.scrollTo(target, { duration: 1.2, offset: -60 })
          : document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });

      if (pathname !== "/") {
        router.push("/");
        window.setTimeout(scroll, 120);
      } else {
        scroll();
      }
    },
    [lenis, pathname, router]
  );

  const isActive = (href: string, slug?: string, kind?: string) => {
    if (slug) return activeSlug === slug;
    if (kind === "home") {
      if (!isHome) return false;
      return spy === "" || spy === "#top";
    }
    if (kind === "story") return isHome && spy === "#story";
    if (kind === "contact") return isHome && spy === "#contact";
    return false;
  };

  return (
    <header className="fixed inset-x-0 top-0 z-[100]">
      <div className="shell flex h-14 items-center justify-between gap-4">
        <nav
          aria-label="Primary"
          className="glass hidden items-center gap-1 rounded-full border border-ink/10 px-2 py-1.5 shadow-sm lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href, link.slug, link.kind);
            const isAnchor = link.href.includes("#");
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  if (isAnchor) {
                    e.preventDefault();
                    handleAnchor(link.href);
                  }
                }}
                className={`relative rounded-full px-3 py-1.5 text-[0.7rem] font-semibold tracking-wide transition-colors ${
                  active ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-royal"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                ) : null}
                {link.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          className="glass grid h-10 w-10 place-items-center rounded-full border border-ink/10 text-ink shadow-sm lg:hidden"
        >
          <Menu className="h-4 w-4" strokeWidth={1.8} />
        </button>

        <div className="hidden items-center gap-2 md:flex">
          <LocalTime />
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[130] flex flex-col bg-bg/95 backdrop-blur-xl lg:hidden"
          >
            <div className="shell flex h-14 items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-muted">
                Menu
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="glass grid h-10 w-10 place-items-center rounded-full border border-ink/10 text-ink"
              >
                <X className="h-4 w-4" strokeWidth={1.8} />
              </button>
            </div>
            <nav
              aria-label="Mobile"
              className="shell flex flex-1 flex-col justify-center gap-1 overflow-y-auto pb-16"
            >
              {NAV_LINKS.map((link, i) => {
                const active = isActive(link.href, link.slug, link.kind);
                return (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + i * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      onClick={(e) => {
                        if (link.href.includes("#")) {
                          e.preventDefault();
                          handleAnchor(link.href);
                        } else {
                          setOpen(false);
                        }
                      }}
                      className={`flex items-center justify-between rounded-2xl px-4 py-4 text-2xl font-extrabold tracking-tightest transition-colors ${
                        active ? "text-royal" : "text-ink"
                      }`}
                    >
                      {link.label}
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-faint">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
              <div className="mt-6 md:hidden">
                <LocalTime />
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
