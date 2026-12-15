import { BROKER_WA, LegalPage, SOFIA_WA, Wa, legalMetadata } from "@/components/legal";

export const metadata = legalMetadata(
  "Política de Privacidade",
  "Como a Nexa Soluções trata os dados pessoais no Átrio, a assistente virtual Sofia no WhatsApp, conforme a LGPD.",
  "/privacidade",
);

export default function Page() {
  return (
    <LegalPage title="Política de Privacidade" path="/privacidade">
      <p>
        Esta política explica como são tratados os dados pessoais de quem conversa com o <strong>Átrio</strong>, a assistente
        virtual Sofia que atende pelo <Wa to={SOFIA_WA} />, qualifica interessados em comprar ou alugar imóveis e agenda visitas. Ela segue
        a Lei Geral de Proteção de Dados Pessoais (LGPD, Lei 13.709/2018).
      </p>

      <h2>1. Quem é o responsável e como falar com o encarregado</h2>
      <p>
        A tecnologia do Átrio é fornecida e operada pela <strong>Nexa Soluções</strong>, de Presidente Prudente/SP, responsável
        por esta política e pelo tratamento feito pelo sistema. Responsável: William Dias.
      </p>
      <p>
        O atendimento comercial (imóveis, visitas, propostas e contratos) é feito pela imobiliária parceira identificada na conversa, por
        meio do corretor responsável. Para essa finalidade, a imobiliária também decide sobre os dados que recebe.
      </p>
      <p>
        Encarregado pelo tratamento de dados pessoais (LGPD, art. 41): William Dias, pelo <Wa to={BROKER_WA} />. Use esse canal para
        dúvidas sobre esta política e para exercer os seus direitos.
      </p>

      <h2>2. Atendimento por inteligência artificial</h2>
      <p>
        <strong>O primeiro atendimento é feito por uma assistente virtual com inteligência artificial</strong>, não por uma pessoa. Você pode
        pedir para falar com um humano a qualquer momento: basta escrever isso na conversa ou chamar o corretor no <Wa to={BROKER_WA} />.
      </p>

      <h2>3. Dados que coletamos</h2>
      <ul>
        <li>nome, nome de perfil e número de telefone do WhatsApp;</li>
        <li>CPF;</li>
        <li>tipo de imóvel e finalidade (compra ou aluguel), faixa de preço, prazo e forma de pagamento (à vista, financiamento, FGTS);</li>
        <li>datas das visitas agendadas;</li>
        <li>conteúdo das mensagens trocadas no atendimento.</li>
      </ul>
      <p>
        Não coletamos dados sensíveis (como saúde, religião, origem racial ou biometria). Por favor, não os envie na conversa. Este site não
        usa cookies de rastreamento nem ferramentas de publicidade.
      </p>

      <h2>4. Para que usamos os dados e com qual base legal</h2>
      <div className="legal-table">
        <table>
          <thead>
            <tr>
              <th scope="col">Finalidade</th>
              <th scope="col">Base legal (LGPD)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Atender e qualificar o interesse em comprar ou alugar um imóvel</td>
              <td>Art. 7º, V: procedimentos preliminares de um contrato, a pedido do titular</td>
            </tr>
            <tr>
              <td>Agendar visitas e encaminhar o atendimento ao corretor</td>
              <td>Art. 7º, V</td>
            </tr>
            <tr>
              <td>Registrar o atendimento no CRM, incluindo o CPF</td>
              <td>Art. 7º, V e IX: procedimentos preliminares de contrato e legítimo interesse</td>
            </tr>
            <tr>
              <td>Melhorar a qualidade e garantir a segurança do atendimento</td>
              <td>Art. 7º, IX: legítimo interesse</td>
            </tr>
            <tr>
              <td>Cumprir obrigações legais e defender direitos em processos</td>
              <td>Art. 7º, II e VI</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>Não vendemos dados pessoais e não os usamos para publicidade de terceiros.</p>

      <h2>5. Com quem compartilhamos</h2>
      <p>Os dados são compartilhados só com quem é necessário para o atendimento funcionar:</p>
      <ul>
        <li>
          <strong>Meta Platforms</strong> (WhatsApp Business Platform): entrega das mensagens;
        </li>
        <li>
          <strong>Anthropic</strong> (Claude): a inteligência artificial que gera as respostas da assistente;
        </li>
        <li>
          <strong>Google</strong> (Google Agenda): consulta de horários e agendamento das visitas;
        </li>
        <li>
          <strong>Hostinger</strong>: hospedagem do servidor do sistema;
        </li>
        <li>
          <strong>o corretor responsável</strong> e a imobiliária parceira: continuidade do atendimento comercial.
        </li>
      </ul>
      <p>Também podemos compartilhar dados quando a lei ou uma ordem de autoridade competente exigir.</p>

      <h2>6. Transferência internacional</h2>
      <p>
        Alguns desses fornecedores processam dados fora do Brasil, principalmente nos Estados Unidos. Essas transferências seguem o art. 33
        da LGPD, com fornecedores que adotam garantias contratuais e medidas de segurança compatíveis com a lei brasileira.
      </p>

      <h2>7. Uso de dados do Google</h2>
      <p>
        O sistema acessa a API do Google Agenda somente para consultar horários livres e criar eventos de visita na agenda do corretor. O
        uso e a transferência de informações recebidas das APIs do Google seguem a{" "}
        <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer">
          Política de Dados do Usuário dos Serviços de API do Google
        </a>{" "}
        (https://developers.google.com/terms/api-services-user-data-policy), incluindo os requisitos de Uso Limitado. Esses dados não são
        vendidos, não são usados para publicidade e não são usados para treinar modelos de inteligência artificial.
      </p>

      <h2>8. Por quanto tempo guardamos</h2>
      <p>
        Pelo tempo necessário ao atendimento e, no máximo, 2 anos após o último contato. Depois disso, os dados são excluídos ou
        anonimizados, salvo quando a lei exigir guardá-los por mais tempo ou quando houver um contrato fechado.
      </p>

      <h2>9. Seus direitos</h2>
      <p>Pelo art. 18 da LGPD, você pode pedir a qualquer momento:</p>
      <ul>
        <li>confirmação de que tratamos os seus dados e acesso a eles;</li>
        <li>correção de dados incompletos, inexatos ou desatualizados;</li>
        <li>anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em desacordo com a lei;</li>
        <li>portabilidade dos dados a outro fornecedor;</li>
        <li>eliminação dos dados tratados com o seu consentimento;</li>
        <li>informação sobre com quem os dados foram compartilhados;</li>
        <li>informação sobre a possibilidade de não dar o consentimento e as consequências disso;</li>
        <li>oposição a um tratamento feito com base em outra hipótese legal, se houver descumprimento da lei;</li>
        <li>revogação do consentimento;</li>
        <li>revisão, por uma pessoa, de decisões tomadas só com base em tratamento automatizado.</li>
      </ul>
      <p>
        Faça o pedido pelo <Wa to={BROKER_WA} /> ou na própria conversa com a assistente. Respondemos em até 15 dias. Para excluir os seus
        dados, veja as <a href="/exclusao-de-dados">instruções para exclusão de dados</a>. Se não ficar satisfeito, você pode reclamar à
        Autoridade Nacional de Proteção de Dados (ANPD) em{" "}
        <a href="https://www.gov.br/anpd" target="_blank" rel="noopener noreferrer">
          gov.br/anpd
        </a>
        .
      </p>

      <h2>10. Segurança</h2>
      <p>
        Usamos conexão criptografada (HTTPS), acesso restrito aos dados só para quem precisa deles e credenciais individuais para cada pessoa
        com acesso. Se acontecer um incidente de segurança que possa causar risco ou dano relevante, comunicaremos a ANPD e as pessoas
        afetadas, como manda a LGPD.
      </p>

      <h2>11. Idade mínima</h2>
      <p>O serviço é destinado a maiores de 18 anos.</p>

      <h2>12. Alterações desta política</h2>
      <p>
        Esta política pode mudar para acompanhar o serviço ou a lei. A data da última atualização fica sempre no topo desta página. Veja
        também os <a href="/termos">Termos de Uso</a>.
      </p>
    </LegalPage>
  );
}
