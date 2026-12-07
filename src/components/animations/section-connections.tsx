"use client";

import { motion } from "framer-motion";

export function SectionConnections() {
  return (
    <motion.div
      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-[1px] bg-rust/40"
      style={{ opacity: 0.4 }}
      transition={{ duration: 0.6 }}
    />
  );
}