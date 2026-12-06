"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { CatCursor } from "@/components/animations/cat-cursor";

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <CatCursor />
      {children}
    </MotionConfig>
  );
}
