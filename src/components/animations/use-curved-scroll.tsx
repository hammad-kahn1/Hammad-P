"use client";

import { useTransform, useScroll } from "framer-motion";
import { useEffect } from "react";

export function useCurvedScroll(
  sectionRef: React.RefObject<HTMLElement>,
  options = {
    translateY: [0, 80],
    scale: [1, 0.97],
    rotate: [-3, 3],
    opacity: [0, 1],
  }
) {
  const {
    translateY,
    scale,
    rotate,
    opacity,
  } = options;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const translatedY = useTransform(scrollYProgress, [0, 1], translateY);
  const scaled = useTransform(scrollYProgress, [0, 1], scale);
  const rotated = useTransform(scrollYProgress, [0, 1], rotate);
  const opacified = useTransform(scrollYProgress, [0, 1], opacity);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      sectionRef.current?.removeAttribute("data-scroll-state");
    } else {
      sectionRef.current?.setAttribute("data-scroll-state", "active");
    }
  }, [sectionRef, scrollYProgress]);

  return {
    translateY: translatedY,
    scale: scaled,
    rotate: rotated,
    opacity: opacified,
    scrollYProgress,
  };
}