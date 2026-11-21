"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { siteConfig } from "@/data/site";

const ease = [0.22, 1, 0.36, 1] as const;

const rise = {
  hidden: { opacity: 0, y: 28 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, delay, ease },
  }),
};

const sketchPaths = [
  { d: "M132 250c-34 32-52 82-43 132 8 45 38 79 75 100", delay: 0.65 },
  { d: "M388 250c34 32 52 82 43 132-8 45-38 79-75 100", delay: 0.8 },
  { d: "M91 510c-16 40-18 91-9 140", delay: 0.95 },
  { d: "M429 510c16 40 18 91 9 140", delay: 1.05 },
  { d: "M187 619c39 20 82 30 129 30 45 0 88-10 126-29", delay: 1.15 },
  { d: "M217 126c-15-18-35-27-55-26", delay: 0.55 },
  { d: "M303 92c4-14 12-25 24-32", delay: 0.6 },
  { d: "M390 126c15-18 35-27 55-26", delay: 0.65 },
];

export function Hero() {
  const [portraitSrc, setPortraitSrc] = useState("/images/portrait.jpg");

  return (
    <section id="home" className="bg-rust px-2 py-2 sm:px-4 sm:py-4 lg:px-6 lg:py-6">
      <div className="paper-panel relative min-h-[calc(100svh-1rem)] overflow-hidden sm:min-h-[calc(100svh-2rem)] lg:min-h-[calc(100svh-3rem)]">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #853226 1px, transparent 0)",
            backgroundSize: "7px 7px",
          }}
        />

        <Navbar />

        <div className="relative z-10 mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-y-8 px-6 pb-24 pt-32 sm:px-8 sm:pt-36 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.1fr)_minmax(0,0.95fr)] lg:gap-x-2 lg:px-12 lg:pb-28 lg:pt-40">
          <motion.h1
            variants={rise}
            initial="hidden"
            animate="show"
            custom={0.15}
            aria-label="Hello, meet Hammad Khan"
            className="display-word text-center text-rust text-[clamp(4.25rem,11vw,9rem)] lg:text-left lg:text-[clamp(4.5rem,8.5vw,8.5rem)]"
          >
            <span aria-hidden="true" className="block">HELLO</span>
            <span aria-hidden="true" className="block">MEET</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.35, ease }}
            className="relative mx-auto w-full max-w-[26rem] sm:max-w-[30rem] lg:max-w-[34rem]"
          >
            <div className="relative mx-auto aspect-[3/4] w-full">
              <Image
                src={portraitSrc}
                alt="Portrait of Hammad Khan"
                width={900}
                height={1200}
                unoptimized
                onError={() => setPortraitSrc("/images/portrait-placeholder.svg")}
                className="portrait-fade h-full w-full select-none object-contain mix-blend-multiply"
                priority
              />

              <motion.svg
                viewBox="0 0 520 680"
                className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                aria-hidden="true"
              >
                {sketchPaths.map((path) => (
                  <motion.path
                    key={path.d}
                    d={path.d}
                    className="sketch-stroke"
                    strokeWidth={1.8}
                    opacity={0.55}
                    vectorEffect="non-scaling-stroke"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.55 }}
                    transition={{ duration: 1.1, delay: path.delay, ease }}
                  />
                ))}
              </motion.svg>
            </div>
          </motion.div>

          <div className="text-center lg:text-left">
            <motion.p
              variants={rise}
              initial="hidden"
              animate="show"
              custom={0.55}
              className="font-type text-sm italic tracking-[0.06em] text-rust sm:text-base"
            >
              {`{ ${siteConfig.firstName} }`}
            </motion.p>

            <motion.p
              variants={rise}
              initial="hidden"
              animate="show"
              custom={0.68}
              className="display-word mt-1 text-rust text-[clamp(4.25rem,11vw,9rem)] lg:text-[clamp(4.5rem,8.5vw,8.5rem)]"
            >
              {siteConfig.lastName.toUpperCase()}
            </motion.p>

            <motion.p
              variants={rise}
              initial="hidden"
              animate="show"
              custom={0.82}
              className="mx-auto mt-5 max-w-[20rem] font-type text-[0.62rem] uppercase leading-5 tracking-[0.12em] text-ink-soft sm:text-xs lg:mx-0"
            >
              A writer/marketer/artist with chutzpah.
            </motion.p>

            <motion.div
              variants={rise}
              initial="hidden"
              animate="show"
              custom={0.94}
              className="mt-7 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
            >
              <Link
                href="#projects"
                className="paper-label border-b border-rust pb-1 text-rust transition-all hover:tracking-[0.22em]"
              >
                See the work
              </Link>
              <Link
                href={siteConfig.links.github}
                target="_blank"
                rel="noreferrer"
                className="paper-label text-ink-soft transition-colors hover:text-rust"
              >
                GitHub ↗
              </Link>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.6 }}
          className="absolute inset-x-0 bottom-5 z-10 mx-auto flex w-full max-w-[1400px] items-center justify-between px-6 sm:px-8 lg:px-12"
        >
          <Link
            href="#about"
            className="paper-label flex items-center gap-2 text-ink-soft transition-colors hover:text-rust"
          >
            Scroll
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </motion.span>
          </Link>
          <span className="paper-label text-rust/70">01 / 06</span>
        </motion.div>
      </div>
    </section>
  );
}
