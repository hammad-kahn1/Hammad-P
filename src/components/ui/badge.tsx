import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: "default" | "blue" | "purple" | "cyan";
};

const tones = {
  default: "border-border bg-white/[0.03] text-muted",
  blue: "border-accent-blue/30 bg-accent-blue/10 text-accent-blue-soft",
  purple: "border-accent-purple/30 bg-accent-purple/10 text-accent-purple-soft",
  cyan: "border-accent-cyan/30 bg-accent-cyan/10 text-accent-cyan-soft",
};

export function Badge({ className, tone = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-pill border px-3 py-1 text-xs font-medium tracking-wide",
        tones[tone],
        className
      )}
      {...props}
    />
  );
}
