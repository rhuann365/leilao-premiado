import { FlaskConical } from "lucide-react";

/** Faixa discreta que deixa claro, logo no topo, que tudo é demonstrativo. */
export function DemoNotice() {
  return (
    <div className="border-b border-warning/20 bg-warning/[0.07]">
      <p className="mx-auto flex max-w-xl items-center justify-center gap-1.5 px-4 py-1.5 text-center text-[11px] font-medium leading-tight text-warning sm:text-xs lg:max-w-5xl">
        <FlaskConical aria-hidden className="size-3.5 shrink-0" />
        <span className="min-[360px]:hidden">Demonstração · sem lances ou pagamentos</span>
        <span className="hidden min-[360px]:inline">Versão demonstrativa · sem lances reais ou pagamentos</span>
      </p>
    </div>
  );
}
