"use client";

import type { ReactNode } from "react";
import {
  motion,
} from "framer-motion";

type CurveStyle = "ease-out" | "ease-in" | "ease-in-out" | "custom";

function getEasing(curve: CurveStyle): [number, number, number, number] {
  switch (curve) {
    case "ease-out":
      return [0.4, 0, 0.2, 1];
    case "ease-in":
      return [0.4, 0, 0.2, 1];
    case "ease-in-out":
      return [0.34, 1.56, 0.64, 1];
    case "custom":
    default:
      return [0.22, 1, 0.36, 1];
  }
}

type CurvedRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  axis?: "vertical" | "horizontal";
  curve?: CurveStyle;
};

function getInitialProps(axis: "vertical" | "horizontal"): {
  y: number;
  rotate: number;
  scale: number;
} {
  if (axis === "horizontal") {
    return { y: 0, rotate: 0, scale: 1 };
  }
  return { y: 20, rotate: 5, scale: 0.95 };
}

function getWhileInViewProps(axis: "vertical" | "horizontal"): {
  y: number;
  rotate: number;
  scale: number;
} {
  if (axis === "horizontal") {
    return { y: 0, rotate: 0, scale: 1 };
  }
  return { y: 0, rotate: 0, scale: 1 };
}

export function CurvedReveal({
  children,
  className,
  delay = 0,
  axis = "vertical",
  curve = "custom",
}: CurvedRevealProps) {
  const ease = getEasing(curve);
  const initial = getInitialProps(axis);
  const whileInView = getWhileInViewProps(axis);

  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={{ opacity: 1, ...whileInView }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1, delay, ease }}
    >
      {children}
    </motion.div>
  );
}