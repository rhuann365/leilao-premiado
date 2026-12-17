"use client";

import { useEffect, useState } from "react";
import { clamp, cn } from "@/lib/utils";

type ProgressBarProps = {
  /** Valor de 0 a 100. */
  value: number;
  /** Texto lido por leitores de tela. */
  label: string;
  className?: string;
};

/**
 * Barra de progresso acessível com animação suave ao aparecer.
 * Começa em 0 e desliza até o valor informado.
 */
export function ProgressBar({ value, label, className }: ProgressBarProps) {
  const target = clamp(value, 0, 100);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setWidth(target));
    return () => cancelAnimationFrame(frame);
  }, [target]);

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(target)}
      className={cn("relative h-3.5 w-full overflow-hidden rounded-full bg-ink-950/80 ring-1 ring-line", className)}
    >
      <div
        className="relative h-full rounded-full bg-gradient-to-r from-electric-600 via-electric-500 to-cyan-400 shadow-glow-cyan transition-[width] duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ width: `${width}%` }}
      >
        <span
          aria-hidden
          className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />
      </div>
    </div>
  );
}
