import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  variant?: "default" | "outline" | "paper";
  hover?: boolean;
};

const variants = {
  default: "border border-rust/20 bg-cream-light",
  outline: "border border-rust/40 bg-transparent",
  paper: "bg-cream-deep",
};

export function Card({ className, variant = "default", hover = false, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "p-6",
        variants[variant],
        hover && "transition-transform duration-300 ease-[var(--ease-editorial)] hover:-translate-y-1",
        className
      )}
      {...props}
    />
  );
}
