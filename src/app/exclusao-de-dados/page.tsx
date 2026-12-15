import { BROKER_WA, LegalPage, SOFIA_WA, Wa, legalMetadata } from "@/components/legal";

export const metadata = legalMetadata(
  "Exclusão de dados",
  "Como pedir a exclusão dos seus dados pessoais do Átrio, a assistente virtual Sofia no WhatsApp.",
  "/exclusao-de-dados",
);

export default function Page() {
  return (
    <LegalPage title="Exclusão de dados" path="/exclusao-de-dados">
      <p>
        Você pode pedir a exclusão dos dados pessoais coletados pelo <strong>Átrio</strong>, a assistente virtual Sofia, a
        qualquer momento e sem custo.
      </p>

      <h2>Como pedir</h2>
      <ol>
        <li>
          Envie a mensagem <strong>“Quero excluir meus dados”</strong> para o <Wa to={SOFIA_WA} />; ou
        </li>
        <li>
          Escreva para o encarregado de dados no <Wa to={BROKER_WA} />, começando a mensagem com <strong>“Exclusão de dados”</strong> e
          informando o seu nome e o número de telefone que você usou no atendimento.
        </li>
      </ol>

      <h2>O que acontece depois</h2>
      <ul>
        <li>Podemos pedir uma confirmação de identidade, para garantir que o pedido é seu.</li>
        <li>
          Em até 15 dias, excluímos os seus dados do CRM, do histórico de atendimento e dos agendamentos futuros, e confirmamos a exclusão
          para você.
        </li>
      </ul>

      <h2>Exceções</h2>
      <p>
        Como permite o art. 16 da LGPD, alguns dados podem ser guardados mesmo depois do pedido, só pelo tempo necessário, para cumprir uma
        obrigação legal ou regulatória ou para a defesa de direitos em processos judiciais, administrativos ou arbitrais.
      </p>

      <h2>Mensagens no seu WhatsApp</h2>
      <p>
        As mensagens da conversa também ficam no aplicativo do WhatsApp do seu celular. Elas não são apagadas pela exclusão no nosso sistema:
        você pode apagá-las direto no aplicativo.
      </p>

      <p>
        Mais detalhes na <a href="/privacidade">Política de Privacidade</a>.
      </p>
    </LegalPage>
  );
}
