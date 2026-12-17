import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  /** Atraso em milissegundos, para criar uma entrada em sequência. */
  delay?: number;
  className?: string;
};

/**
 * Faz o conteúdo surgir suavemente.
 * Só CSS, sem JavaScript: o conteúdo nunca fica escondido se algo falhar.
 * Em navegadores compatíveis, a animação acontece ao rolar até o card
 * (classe "reveal" em globals.css). Quem prefere menos movimento vê tudo direto.
 */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  return (
    <div className={cn("reveal", className)} style={delay ? { animationDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  );
}
