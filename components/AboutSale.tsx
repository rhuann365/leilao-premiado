import { Heart } from "lucide-react";
import { Card } from "@/components/ui/Card";

/** "Um pouco sobre essa venda" — texto mantido exatamente como enviado. */
export function AboutSale() {
  return (
    <section id="sobre" aria-labelledby="sobre-titulo" className="scroll-mt-20">
      <Card padding="lg" className="relative overflow-hidden">
        <span
          aria-hidden
          className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-electric-500/10 blur-3xl"
        />
        <div className="relative space-y-4">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-electric-500/15 text-cyan-400 ring-1 ring-electric-500/30">
              <Heart aria-hidden className="size-5" />
            </span>
            <h2 id="sobre-titulo" className="text-xl font-bold sm:text-2xl">
              Um pouco sobre essa venda
            </h2>
          </div>
          <div className="space-y-3 text-[15px] leading-relaxed text-text-secondary">
            <p>
              Estou vendendo meu PlayStation 4 porque estou focado em um objetivo pessoal muito importante: investir
              na minha casa e construir meu futuro.
            </p>
            <p>
              Por isso, decidi me desfazer do videogame. Espero que ele possa encontrar um novo dono que aproveite
              bastante o console!
            </p>
            <p>Agradeço a todos que demonstrarem interesse e acompanharem meu projeto. ❤️</p>
          </div>
        </div>
      </Card>
    </section>
  );
}
