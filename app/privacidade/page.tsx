import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Política de privacidade — Leilão Premiado 💎",
  description: "Como os dados pessoais são tratados na versão demonstrativa.",
};

export default function PrivacidadePage() {
  return (
    <LegalPage title="Política de privacidade" updatedAt="16/12/2026">
      <section>
        <h2>1. Versão demonstrativa</h2>
        <p>
          Este site é uma demonstração. Ele não aceita lances reais, inscrições ou pagamentos, e não realiza
          sorteios nem premiações.
        </p>
      </section>
      <section>
        <h2>2. Quais dados são coletados</h2>
        <p>
          Nesta versão, <strong>nenhum dado pessoal é armazenado</strong>. O cadastro da demonstração de lances
          apenas confere, no seu próprio aparelho, se o apelido e o telefone estão no formato correto. O telefone é
          apagado logo após a conferência, e o apelido fica só na tela aberta, sumindo ao recarregar a página.
          Nada é enviado a nenhum servidor.
        </p>
      </section>
      <section>
        <h2>3. Uso futuro</h2>
        <p>Se, no futuro, algum dado for armazenado, isso só acontecerá:</p>
        <ul>
          <li>com o seu consentimento expresso;</li>
          <li>com finalidade definida e informada antes da coleta;</li>
          <li>sem exibir números de telefone publicamente;</li>
          <li>de acordo com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).</li>
        </ul>
      </section>
      <section>
        <h2>4. Links externos</h2>
        <p>
          O link do grupo do WhatsApp leva a um serviço de terceiros, que tem a sua própria política de privacidade.
        </p>
      </section>
      <section>
        <h2>5. Contato</h2>
        <p>Os canais de contato do responsável serão informados aqui quando estiverem configurados.</p>
      </section>
    </LegalPage>
  );
}
