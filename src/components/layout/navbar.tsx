"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/data/site";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-4 px-5 py-5 sm:px-8 sm:py-7 lg:px-12">
        <Link
          href="#home"
          onClick={() => setOpen(false)}
          className="-rotate-3 font-display text-xl leading-none tracking-tight text-rust transition-transform duration-300 hover:rotate-0 sm:text-2xl"
          aria-label="Hammad Khan — back to top"
        >
          HAMMAD KHAN
        </Link>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary">
          {siteConfig.navItems.slice(1).map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="paper-label text-ink-soft transition-colors duration-200 hover:text-rust"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <motion.span
            whileHover={{ scale: 1.18, rotate: -10 }}
            transition={{ type: "spring", stiffness: 320, damping: 14 }}
            className="text-rust"
            role="img"
            aria-label="Made with heart"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
              <path d="M12 21s-8.5-5.4-8.5-11.1A4.9 4.9 0 0 1 12 6.4a4.9 4.9 0 0 1 8.5 3.5C20.5 15.6 12 21 12 21Z" />
            </svg>
          </motion.span>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-rust/30 text-rust transition-colors hover:bg-rust hover:text-cream-light lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-rust/15 bg-cream-light/95 backdrop-blur-sm lg:hidden"
          >
            <nav className="mx-auto flex w-full max-w-[1400px] flex-col px-5 py-3 sm:px-8" aria-label="Mobile">
              {siteConfig.navItems.slice(1).map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="paper-label border-b border-rust/10 py-3 text-ink-soft last:border-0 hover:text-rust"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
