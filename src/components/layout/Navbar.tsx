import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Download, FileText, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { navItems, profile } from "@/config/profile";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/cn";

const sectionIds = navItems.map((item) => item.id);

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(sectionIds, "home");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto w-full max-w-[75rem]">
        <nav
          aria-label="Primary"
          className={cn(
            "glass-nav flex h-[3.75rem] items-center justify-between rounded-full pl-3 pr-2 transition-all duration-500 sm:pl-4 sm:pr-2.5",
            scrolled && "shadow-[0_22px_60px_-26px_rgba(0,0,0,0.95)]",
          )}
        >
          <a
            href="#home"
            className="group flex min-w-0 items-center gap-2.5 rounded-full pr-2"
            aria-label="Shivam Kumar — back to top"
            onClick={() => setOpen(false)}
          >
            <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-[0.7rem] border border-gold/25 bg-gold/[0.07] font-display text-[0.8rem] font-semibold tracking-[-0.04em] text-gold transition-colors duration-300 group-hover:border-gold/45">
              <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
              SK
            </span>
            <span className="min-w-0">
              <span className="block max-w-[7.5rem] truncate text-[0.78rem] font-semibold leading-tight tracking-[-0.01em] text-cream sm:max-w-none">
                {profile.name}
              </span>
              <span className="mt-0.5 hidden font-mono text-[0.52rem] uppercase tracking-[0.16em] text-muted/80 sm:block">
                Backend · AI Engineering
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-0.5 lg:flex">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-[0.7rem] font-medium tracking-[0.01em] transition-colors duration-300",
                    isActive ? "text-cream" : "text-muted hover:text-cream",
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full border border-white/[0.075] bg-white/[0.055]"
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 340, damping: 32 }
                      }
                    />
                  ) : null}
                  <span className="relative flex items-center gap-1.5">
                    {item.label}
                    {isActive ? (
                      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gold" />
                    ) : null}
                  </span>
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <Link
              to={profile.resumeRoute}
              className="hidden h-9 items-center gap-1.5 rounded-full border border-gold/25 bg-gold/[0.08] px-4 text-[0.72rem] font-semibold text-gold transition-colors duration-300 hover:border-gold/45 hover:bg-gold/[0.13] sm:inline-flex"
            >
              <FileText aria-hidden="true" className="h-3.5 w-3.5" />
              Resume
            </Link>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setOpen((current) => !current)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-cream transition-colors hover:border-gold/30 hover:text-gold lg:hidden"
            >
              {open ? (
                <X aria-hidden="true" className="h-4 w-4" />
              ) : (
                <Menu aria-hidden="true" className="h-4 w-4" />
              )}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open ? (
            <motion.div
              id="mobile-navigation"
              initial={reduceMotion ? false : { opacity: 0, y: -10, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8, scale: 0.99 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="glass-nav mt-2 max-h-[calc(100dvh-5.5rem)] overflow-y-auto rounded-[1.6rem] bg-[#0c110e] p-2.5 shadow-[0_30px_70px_-25px_rgba(0,0,0,0.98)] lg:hidden"
            >
              <nav aria-label="Mobile">
                <ul className="grid gap-0.5">
                  {navItems.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={() => setOpen(false)}
                        aria-current={active === item.id ? "true" : undefined}
                        className={cn(
                          "flex items-center justify-between rounded-xl px-3.5 py-3 text-sm transition-colors",
                          active === item.id
                            ? "bg-white/[0.055] text-cream"
                            : "text-muted hover:bg-white/[0.035] hover:text-cream",
                        )}
                      >
                        {item.label}
                        <span className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted/60">
                          {navItems.findIndex((entry) => entry.id === item.id) + 1}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-2 grid gap-2 border-t border-white/[0.07] p-2">
                <Link
                  to={profile.resumeRoute}
                  onClick={() => setOpen(false)}
                  className="btn btn-secondary h-11 w-full text-xs"
                >
                  <FileText aria-hidden="true" className="h-4 w-4" />
                  View Resume
                </Link>
                <a
                  href={profile.resumeFile}
                  download={profile.resumeFileName}
                  onClick={() => setOpen(false)}
                  className="btn btn-primary h-11 w-full text-xs"
                >
                  <Download aria-hidden="true" className="h-4 w-4" />
                  Download PDF
                </a>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
