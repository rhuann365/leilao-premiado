import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type CardProps = ComponentProps<"div"> & {
  /** "highlight" dá borda luminosa e mais profundidade (ex.: card da meta). */
  tone?: "default" | "highlight";
  padding?: "sm" | "md" | "lg";
};

const paddings = {
  sm: "p-4",
  md: "p-5 sm:p-6",
  lg: "p-6 sm:p-8",
};

export function Card({ tone = "default", padding = "md", className, children, ...rest }: CardProps) {
  return (
    <div
      className={cn(
        "relative rounded-2xl border shadow-card",
        tone === "default" && "border-line bg-navy-850/80 backdrop-blur-sm",
        tone === "highlight" &&
          "border-electric-500/40 bg-gradient-to-b from-navy-700/90 to-navy-850/90 shadow-glow",
        paddings[padding],
        className,
      )}
      {...rest}
    >
      {tone === "highlight" && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-8 -top-px h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
        />
      )}
      {children}
    </div>
  );
}
