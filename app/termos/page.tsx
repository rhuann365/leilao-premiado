import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Termos de uso — Leilão Premiado 💎",
  description: "Condições de uso da versão demonstrativa.",
};

export default function TermosPage() {
  return (
    <LegalPage title="Termos de uso" updatedAt="16/12/2026">
      <section>
        <h2>1. Finalidade do site</h2>
        <p>
          Este site apresenta, de forma demonstrativa, uma proposta de campanha relacionada à venda de um
          PlayStation 4, sob o nome Leilão Premiado 💎.
        </p>
      </section>
      <section>
        <h2>2. O que o site não faz</h2>
        <ul>
          <li>não aceita lances reais nem inscrições;</li>
          <li>não recebe pagamentos, PIX ou qualquer valor;</li>
          <li>não realiza sorteios, premiações ou entregas;</li>
          <li>não garante que alguém receberá o produto.</li>
        </ul>
      </section>
      <section>
        <h2>3. Números exibidos</h2>
        <p>
          Todos os valores de progresso são demonstrativos e estão identificados como tal. Os lances da
          demonstração alteram apenas a tela de quem os utiliza, não são cobrados e não representam lances reais.
        </p>
      </section>
      <section>
        <h2>4. Operação real</h2>
        <p>
          Qualquer operação real depende de análise jurídica e da obtenção das autorizações aplicáveis. As regras e
          condições definitivas só serão publicadas depois disso.
        </p>
      </section>
      <section>
        <h2>5. Informações do produto</h2>
        <p>
          As informações e a foto do aparelho foram fornecidas pelo vendedor. Itens não confirmados aparecem como
          “A confirmar”.
        </p>
      </section>
    </LegalPage>
  );
}
