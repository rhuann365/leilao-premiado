import { ChevronDown } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { SectionTitle } from "@/components/ui/SectionTitle";

const DEMO = "Lembrando: esta é uma versão demonstrativa e não aceita lances reais nem pagamentos.";

const questions: Array<{ question: string; answer: ReactNode }> = [
  {
    question: "Qual é o produto anunciado?",
    answer: (
      <>
        Um PlayStation 4 de 500 GB, em ótimo estado, com 2 controles, 4 jogos e todos os cabos. Os detalhes estão
        na seção <a href="#produto" className="text-cyan-400 underline underline-offset-2">Produto anunciado</a>.
      </>
    ),
  },
  {
    question: "Por que o PlayStation está sendo vendido?",
    answer:
      "O dono está focado em um objetivo pessoal: investir na casa e construir o futuro. A história completa está em “Um pouco sobre essa venda”.",
  },
  {
    question: "Como funciona a proposta?",
    answer: `São 2 etapas: no primeiro lance você cadastra apelido e telefone, e depois pode dar quantos lances quiser. Cada lance teria valor de referência de R$ 1,00 e somaria R$ 0,02 ao indicador, até a meta de R$ 70,00. A proposta ainda não está habilitada e depende de análise jurídica e das autorizações exigidas. ${DEMO}`,
  },
  {
    question: "Como posso tirar dúvidas?",
    answer: (
      <>
        Pelo <a href="#whatsapp" className="text-cyan-400 underline underline-offset-2">grupo do WhatsApp</a>. Lá você
        acompanha as informações e tira suas dúvidas.
      </>
    ),
  },
  {
    question: "Como será a entrega?",
    answer:
      "O envio está planejado pelos Correios e será combinado somente depois da conclusão regular do processo e da confirmação de que todas as condições legais foram atendidas. Prazo e frete ainda não foram definidos.",
  },
  {
    question: "Onde encontro as regras e condições?",
    answer: (
      <>
        Nos <Link href="/termos" className="text-cyan-400 underline underline-offset-2">Termos de uso</Link> e na{" "}
        <Link href="/privacidade" className="text-cyan-400 underline underline-offset-2">Política de privacidade</Link>.
        As regras de uma eventual operação real só serão publicadas depois da análise jurídica. {DEMO}
      </>
    ),
  },
];

/** Perguntas frequentes. Usa <details>, que abre e fecha sem JavaScript. */
export function FAQ() {
  return (
    <section id="perguntas" aria-labelledby="perguntas-titulo" className="scroll-mt-20 space-y-4">
      <SectionTitle id="perguntas-titulo" eyebrow="Dúvidas" title="Perguntas frequentes" />
      <div className="space-y-2">
        {questions.map((item) => (
          <details
            key={item.question}
            className="group rounded-2xl border border-line bg-navy-850/80 shadow-card open:border-electric-500/40"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-4 text-left text-[15px] font-semibold text-text-primary [&::-webkit-details-marker]:hidden">
              {item.question}
              <ChevronDown
                aria-hidden
                className="size-5 shrink-0 text-text-muted transition-transform duration-200 group-open:rotate-180"
              />
            </summary>
            <div className="px-4 pb-4 text-sm leading-relaxed text-text-secondary">{item.answer}</div>
          </details>
        ))}
      </div>
    </section>
  );
}
