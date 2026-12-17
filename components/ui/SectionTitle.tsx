import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionTitleProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  id?: string;
  className?: string;
};

export function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
  as: Heading = "h2",
  id,
  className,
}: SectionTitleProps) {
  return (
    <div className={cn("space-y-2", align === "center" && "text-center", className)}>
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-400">{eyebrow}</p>
      )}
      <Heading id={id} className="text-xl font-bold text-text-primary sm:text-2xl">
        {title}
      </Heading>
      {description && <p className="text-sm leading-relaxed text-text-secondary sm:text-base">{description}</p>}
    </div>
  );
}
