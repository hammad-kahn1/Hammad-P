"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import {
  ScrollProgress,
  TextMaskReveal,
  Tilt3D,
  CurvedReveal,
} from "@/components/animations";
import { siteConfig } from "@/data/site";
import { AiWalkthrough } from "@/components/sections/ai-walkthrough";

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
  {
    d: "M 118 665 C 108 580, 96 495, 94 420 C 92 340, 108 265, 146 232 C 166 214, 178 202, 180 182 C 182 166, 152 146, 150 112 C 148 68, 178 44, 214 44 C 252 44, 282 68, 280 112 C 278 146, 254 166, 258 182 C 264 204, 304 214, 336 244 C 372 278, 384 350, 380 430 C 376 505, 362 585, 346 665",
    delay: 0.45,
    opacity: 0.5,
  },
  {
    d: "M 102 668 C 92 580, 80 492, 78 416 C 76 332, 94 254, 134 218 C 154 200, 166 188, 168 170 C 170 154, 138 134, 136 102 C 134 54, 170 28, 214 28 C 260 28, 296 54, 294 102 C 292 134, 268 154, 272 170 C 278 190, 318 202, 350 232 C 388 268, 400 344, 396 426 C 392 504, 378 585, 362 668",
    delay: 0.65,
    opacity: 0.25,
  },
];

export function Hero() {
  const [portraitSrc, setPortraitSrc] = useState("/images/portrait.png");
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);
  const portraitRotate = useTransform(scrollYProgress, [0, 1], [-3, 3]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="bg-rust px-2 py-2 sm:px-4 sm:py-4 lg:px-6 lg:py-6"
    >
      <ScrollProgress />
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
          <div className="text-center lg:text-left">
            <h1
              aria-label="Hi, I'm Hammad Khan, a software engineer"
              className="display-word text-center text-rust text-[clamp(3.25rem,8vw,6.5rem)] leading-[0.9] lg:text-left lg:text-[clamp(3.5rem,6.5vw,6rem)]"
            >
              <span aria-hidden="true" className="block overflow-hidden">
                {"HI, I'M".split("").map((char, i) => (
                  <motion.span
                    key={`hi-${i}`}
                    className="inline-block"
                    initial={{ y: "110%", opacity: 0, rotateX: 45 }}
                    animate={{ y: "0%", opacity: 1, rotateX: 0 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.08 + i * 0.035,
                      ease,
                    }}
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </span>
              <span aria-hidden="true" className="block overflow-hidden">
                {`${siteConfig.firstName.toUpperCase()} ${siteConfig.lastName.toUpperCase()}`
                  .split("")
                  .map((char, i) => (
                    <motion.span
                      key={`fn-${i}`}
                      className="inline-block"
                      initial={{ y: "110%", opacity: 0, rotateX: 45 }}
                      animate={{ y: "0%", opacity: 1, rotateX: 0 }}
                      transition={{
                        duration: 0.65,
                        delay: 0.32 + i * 0.035,
                        ease,
                      }}
                    >
                      {char === " " ? "\u00A0" : char}
                    </motion.span>
                  ))}
              </span>
            </h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.97, rotate: 3 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease }}
            style={{
              y: portraitY,
              scale: portraitScale,
              rotate: portraitRotate,
            }}
            className="relative mx-auto w-full max-w-[26rem] sm:max-w-[30rem] lg:max-w-[34rem]"
          >
            <Tilt3D intensity={12}>
              <div className="relative mx-auto aspect-[3/4] w-full">
                <motion.svg
                  viewBox="0 0 520 680"
                  preserveAspectRatio="xMidYMid meet"
                  className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
                  aria-hidden="true"
                >
                  {sketchPaths.map((path) => (
                    <motion.path
                      key={path.d}
                      d={path.d}
                      className="sketch-stroke"
                      strokeWidth={1.6}
                      opacity={path.opacity}
                      vectorEffect="non-scaling-stroke"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: path.opacity }}
                      transition={{ duration: 1.25, delay: path.delay, ease }}
                    />
                  ))}
                </motion.svg>

                <Image
                  src={portraitSrc}
                  alt="Portrait of Hammad Khan"
                  width={900}
                  height={1200}
                  unoptimized
                  onError={() => setPortraitSrc("/images/portrait-placeholder.svg")}
                  className="portrait-fade relative z-10 h-full w-full select-none object-contain drop-shadow-[0_0_2px_#853226] drop-shadow-[0_0_1px_#853226]"
                  priority
                />
              </div>
            </Tilt3D>
          </motion.div>

          <CurvedReveal
            axis="vertical"
            curve="custom"
            delay={0.5}
            className="text-center lg:text-left"
          >
            <div className="space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 14, letterSpacing: "0.22em" }}
                animate={{ opacity: 1, y: 0, letterSpacing: "0.06em" }}
                transition={{ duration: 0.85, delay: 0.55, ease }}
                className="font-type text-sm italic text-rust sm:text-base"
              >
                ( A Software Engineer )
              </motion.p>

              <motion.p
                variants={rise}
                initial="hidden"
                animate="show"
                custom={0.82}
                className="mx-auto mt-5 max-w-[20rem] font-type text-[0.62rem] uppercase leading-5 tracking-[0.12em] text-ink-soft sm:text-xs lg:mx-0"
              >
                Building scalable systems &amp; thoughtful digital experiences.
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
          </CurvedReveal>
        </div>

        <div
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
        </div>

        <AiWalkthrough />
      </div>
    </section>
  );
}