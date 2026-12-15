import { BROKER_WA, LegalPage, SOFIA_WA, Wa, legalMetadata } from "@/components/legal";

export const metadata = legalMetadata(
  "Termos de Uso",
  "Regras de uso do Átrio, a assistente virtual Sofia que atende pelo WhatsApp e agenda visitas a imóveis.",
  "/termos",
);

export default function Page() {
  return (
    <LegalPage title="Termos de Uso" path="/termos">
      <p>
        Estes termos valem para quem usa o <strong>Átrio</strong>, tecnologia fornecida e operada pela Nexa Soluções, de
        Presidente Prudente/SP. Ao conversar com a assistente, você concorda com eles.
      </p>

      <h2>1. O serviço</h2>
      <p>
        A Sofia é uma assistente virtual que atende pelo <Wa to={SOFIA_WA} /> quem tem interesse em comprar ou alugar um imóvel: entende o
        que a pessoa procura, faz perguntas de qualificação e agenda visitas. O atendimento comercial é feito pela imobiliária parceira
        identificada na conversa, por meio do corretor no <Wa to={BROKER_WA} />.
      </p>

      <h2>2. A assistente usa inteligência artificial e pode errar</h2>
      <p>
        As respostas são geradas por inteligência artificial e podem conter erros. Informações sobre imóveis, preços, condições,
        documentação e negociação só valem depois de confirmadas pelo corretor. Você pode pedir para falar com uma pessoa a qualquer
        momento.
      </p>

      <h2>3. Visitas</h2>
      <p>
        As visitas acontecem de segunda a sábado, das 9h às 18h, conforme a disponibilidade. Se não puder comparecer, avise com antecedência
        pela conversa ou pelo corretor. Podemos remarcar uma visita por indisponibilidade do imóvel ou do corretor; nesse caso, avisamos
        você.
      </p>

      <h2>4. Sem obrigação de fechar negócio</h2>
      <p>
        O atendimento e as visitas não obrigam ninguém a comprar ou alugar. Preços e disponibilidade podem mudar até a assinatura do
        contrato ou de uma proposta formal.
      </p>

      <h2>5. Suas responsabilidades</h2>
      <ul>
        <li>informar dados verdadeiros e atualizados;</li>
        <li>não usar o serviço para nada ilícito, ofensivo ou que prejudique outras pessoas;</li>
        <li>não enviar dados de terceiros nem dados sensíveis (como saúde, religião ou biometria).</li>
      </ul>

      <h2>6. Disponibilidade</h2>
      <p>
        O serviço depende de terceiros, como o WhatsApp, e pode ficar fora do ar por falhas que não controlamos. Se a assistente não
        responder, fale direto com o corretor no <Wa to={BROKER_WA} />.
      </p>

      <h2>7. Responsabilidade</h2>
      <p>
        A responsabilidade pelo serviço segue o Código de Defesa do Consumidor (Lei 8.078/1990) e a legislação aplicável. Nada nestes termos
        limita direitos que a lei garante ao consumidor.
      </p>

      <h2>8. Privacidade</h2>
      <p>
        O tratamento dos seus dados pessoais está descrito na <a href="/privacidade">Política de Privacidade</a>, que faz parte destes
        termos.
      </p>

      <h2>9. Alterações</h2>
      <p>
        Estes termos podem mudar. A data da última atualização fica sempre no topo desta página, e a versão publicada aqui é a que vale.
      </p>

      <h2>10. Contato e foro</h2>
      <p>
        Dúvidas sobre estes termos: <Wa to={BROKER_WA} />. Fica eleito o foro do domicílio do consumidor para resolver qualquer questão
        relacionada a estes termos.
      </p>
    </LegalPage>
  );
}
