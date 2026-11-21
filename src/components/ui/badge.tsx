import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: "default" | "rust" | "ink";
};

const tones = {
  default: "border-rust/20 text-ink-soft",
  rust: "border-rust/40 text-rust",
  ink: "border-ink/20 text-ink",
};

export function Badge({ className, tone = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center border px-3 py-1 font-type text-[0.62rem] uppercase tracking-[0.12em]",
        tones[tone],
        className
      )}
      {...props}
    />
  );
}
