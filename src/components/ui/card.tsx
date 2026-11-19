import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  variant?: "default" | "glass" | "outline";
  hover?: boolean;
};

const variants = {
  default: "bg-surface border border-border shadow-soft",
  glass: "glass",
  outline: "bg-transparent border border-border",
};

export function Card({ className, variant = "glass", hover = false, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl p-6",
        variants[variant],
        hover &&
          "transition-[transform,border-color,box-shadow] duration-[var(--duration-base)] ease-[var(--ease-premium)] hover:-translate-y-1 hover:border-border-strong hover:shadow-elevated",
        className
      )}
      {...props}
    />
  );
}
