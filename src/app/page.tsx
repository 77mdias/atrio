import type { CSSProperties } from "react";
import { Cta, Footer, Header, Img } from "@/components/chrome";
import { Motion } from "@/components/motion";
import { Scene } from "@/components/scene";
import { FAQ, FEATURES, STEPS } from "@/lib/site";
import { structuredData } from "@/lib/structured-data";

// Conversa demonstrativa. Nomes e dados fictícios; a página avisa isso junto do exemplo.
// "fills" diz quais campos da ficha do lead acendem quando a mensagem chega.
const CHAT: Array<{ from: "lead" | "sofia"; text: string; time: string }> = [
  { from: "lead", text: "Oi, boa noite! Vi um anúncio de vocês e tô procurando apartamento", time: "22:47" },
  { from: "sofia", text: "Boa noite! Aqui é a Sofia, assistente virtual da imobiliária. Posso te ajudar a encontrar. Como é o seu nome?", time: "22:47" },
  { from: "lead", text: "Marina", time: "22:48" },
  { from: "sofia", text: "Prazer, Marina! Você procura para comprar ou para alugar?", time: "22:48" },
  { from: "lead", text: "Comprar. 2 quartos, de preferência perto do centro", time: "22:49" },
  { from: "sofia", text: "Entendi. Tem uma faixa de valor em mente?", time: "22:49" },
  { from: "lead", text: "Até uns 450 mil", time: "22:50" },
  { from: "sofia", text: "Certo. Pretende pagar à vista, financiar ou usar FGTS?", time: "22:50" },
  { from: "lead", text: "Financiamento com FGTS. Quero mudar em uns 3 meses", time: "22:51" },
  { from: "sofia", text: "Ótimo, Marina. O corretor tem horário livre para visita na quinta às 10h ou na sexta às 15h. Qual fica melhor?", time: "22:51" },
  { from: "lead", text: "Quinta às 10h", time: "22:52" },
  { from: "sofia", text: "Marcado: quinta, às 10h. O corretor vai falar com você por aqui para combinar os detalhes. Até lá!", time: "22:52" },
];

const FICHA: Array<{ label: string; value: string; at: number; hot?: boolean }> = [
  { label: "Nome", value: "Marina", at: 2 },
  { label: "Finalidade", value: "Compra", at: 4 },
  { label: "Imóvel", value: "Apartamento, 2 quartos", at: 4 },
  { label: "Faixa de preço", value: "Até R$ 450 mil", at: 6 },
  { label: "Pagamento", value: "Financiamento + FGTS", at: 8 },
  { label: "Prazo", value: "3 meses", at: 8 },
  { label: "Classificação", value: "Quente", at: 9, hot: true },
  { label: "Visita", value: "Quinta, 10h", at: 11 },
];

const PROBLEMS = [
  { title: "Fora do horário", text: "A mensagem chega à noite ou no fim de semana e fica parada até o próximo dia útil." },
  { title: "Lead que esfria", text: "Quanto mais a resposta demora, menos a pessoa lembra por que escreveu." },
  { title: "Tempo com curioso", text: "O corretor gasta horas com quem só está olhando, e sobra menos tempo para quem quer visitar." },
];

const TRUST = [
  { title: "IA identificada", text: "A Sofia se apresenta como assistente virtual. O lead pode pedir para falar com uma pessoa a qualquer momento." },
  { title: "Dados não são vendidos", text: "Os dados servem ao atendimento. Não são vendidos nem usados para publicidade de terceiros." },
  { title: "Exclusão a pedido", text: "Qualquer pessoa pode pedir a exclusão dos seus dados.", href: "/exclusao-de-dados", link: "Como pedir a exclusão" },
  { title: "Política pública", text: "O que é coletado, para que serve e com quem é compartilhado está escrito.", href: "/privacidade", link: "Ler a Política de Privacidade" },
  {
    title: "Google Agenda com Uso Limitado",
    text: "O acesso à agenda serve só para consultar horários livres e criar o evento da visita. Segue a Política de Dados do Usuário dos Serviços de API do Google, incluindo os requisitos de Uso Limitado.",
  },
  { title: "Sem cookies de rastreamento", text: "Este site não usa cookies de rastreamento nem ferramentas de publicidade." },
];

// Imagem de cada passo: é o que aparece sem JavaScript, com movimento reduzido ou com economia de dados.
// Quando o filme da rolagem liga (motion.tsx), estas imagens saem e o <canvas> assume.
function StepStill({ id, title }: { id: string; title: string }) {
  return (
    <div className="step-media">
      <picture>
        <source type="image/avif" srcSet={`/media/passo-${id}-800.avif 800w, /media/passo-${id}-1600.avif 1600w`} sizes="(min-width: 900px) 50vw, 100vw" />
        <img
          src={`/media/passo-${id}-800.webp`}
          srcSet={`/media/passo-${id}-800.webp 800w, /media/passo-${id}-1600.webp 1600w`}
          sizes="(min-width: 900px) 50vw, 100vw"
          width={1600}
          height={900}
          loading="lazy"
          decoding="async"
          alt={`Maquete do passo ${title}`}
        />
      </picture>
    </div>
  );
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData() }} />
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        {/* 1. Hero */}
        <section className="hero" id="topo">
          <div className="hero-scene">
            <Scene
              variant="hero"
              media="hero"
              priority
              alt="Maquete de uma casa moderna com uma chave, um celular com balões de conversa e um calendário flutuando ao redor."
            />
            <p className="fig">Fig. 01 · A Sofia atende, qualifica, agenda e entrega</p>
          </div>
          <div className="hero-copy">
            <p className="label hero-in" style={{ "--i": 0 } as CSSProperties}>
              Atendimento imobiliário com IA · WhatsApp oficial
            </p>
            <h1 className="hero-title">
              <span className="line">
                <span style={{ "--i": 1 } as CSSProperties}>Nenhum lead</span>
              </span>{" "}
              <span className="line">
                <span style={{ "--i": 2 } as CSSProperties}>
                  <em>sem resposta.</em>
                </span>
              </span>
            </h1>
            <div className="hero-foot">
              <p className="hero-sub hero-in" style={{ "--i": 4 } as CSSProperties}>
                O Átrio coloca a <strong>Sofia</strong>, uma atendente virtual com inteligência artificial, no WhatsApp oficial da sua
                imobiliária. Ela responde na hora, 24 horas por dia, qualifica em conversa natural, agenda a visita e entrega o lead
                quente ao corretor.
              </p>
              <div className="hero-actions hero-in" style={{ "--i": 5 } as CSSProperties}>
                <Cta />
                <a className="link" href="#como-funciona">
                  Ver como funciona
                </a>
              </div>
            </div>
          </div>
          <dl className="facts hero-in" style={{ "--i": 6 } as CSSProperties}>
            <div>
              <dt>Atendimento</dt>
              <dd>24h, todos os dias</dd>
            </div>
            <div>
              <dt>Canal</dt>
              <dd>WhatsApp Business Platform</dd>
            </div>
            <div>
              <dt>Classificação</dt>
              <dd>Quente, Morno ou Frio</dd>
            </div>
            <div>
              <dt>Visitas</dt>
              <dd>Seg a sáb, 9h às 18h</dd>
            </div>
          </dl>
        </section>

        {/* O que é: a explicação direta que o Google e a Meta procuram na home do app */}
        <section className="about sec" id="o-que-e">
          <p className="label" data-reveal>
            O que é o Átrio
          </p>
          <p className="statement" data-split>
            O Átrio é um sistema de atendimento para imobiliárias e corretores. Ele liga o WhatsApp oficial a uma assistente com
            inteligência artificial, à agenda do corretor e ao CRM, para que toda pessoa que escreve receba resposta, seja
            qualificada e chegue ao corretor na hora certa.
          </p>
          <figure className="about-figure">
            <div className="frame">
              <Img
                name="atrio"
                alt="Átrio interno de concreto claro com claraboia, uma árvore no centro e uma porta verde ao fundo."
                sizes="100vw"
                parallax={7}
              />
            </div>
            <figcaption>
              <span className="label">Por que Átrio</span>
              Átrio é o pátio de entrada da casa: por onde todo mundo passa primeiro. É esse o lugar da Sofia no seu atendimento.
            </figcaption>
          </figure>
        </section>

        {/* 2. O problema */}
        <section className="problem sec" id="problema">
          <div className="problem-media">
            <div className="frame">
              <Img
                name="noite"
                alt="Escritório vazio à noite, com um celular aceso sobre a mesa de madeira."
                sizes="(max-width: 900px) 100vw, 40vw"
                parallax={6}
              />
            </div>
            <p className="notif" aria-hidden="true" data-reveal>
              <span>Nova mensagem</span>
              <span>sáb · 22:47</span>
            </p>
          </div>
          <div className="problem-copy">
            <p className="label" data-reveal>
              01 · O problema
            </p>
            <h2 className="h2" data-split>
              O lead escreve no sábado à noite. A resposta chega na segunda.
            </h2>
            <p className="lead" data-reveal>
              Quem procura imóvel manda mensagem quando tem tempo: à noite, no domingo, no intervalo do trabalho. Se ninguém
              responde, a conversa esfria e o interesse vai embora.
            </p>
            <ol className="ruled">
              {PROBLEMS.map((p, i) => (
                <li key={p.title} data-reveal>
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 3. Como funciona: a seção prende e a rolagem passa o filme quadro a quadro */}
        <section className="steps sec" id="como-funciona">
          <div className="steps-stage">
            <canvas className="steps-film" aria-hidden="true" />
            <header className="steps-head">
              <p className="label">02 · Como funciona</p>
              <h2 className="h2">Da primeira mensagem à visita marcada.</h2>
            </header>
            <div className="steps-bar" aria-hidden="true">
              <i />
            </div>
            <ol className="steps-list">
              {STEPS.map((step, i) => (
                <li className="step" key={step.id}>
                  <div className="step-copy">
                    <span className="num">{String(i + 1).padStart(2, "0")}</span>
                    <h3>{step.title}</h3>
                    <div className="step-body">
                      <div>
                        <p>{step.text}</p>
                        <p className="chip">{step.note}</p>
                      </div>
                    </div>
                  </div>
                  <StepStill id={step.id} title={step.title} />
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 4. Conversa demonstrativa */}
        <section className="demo sec" id="conversa">
          <header className="sec-head">
            <p className="label" data-reveal>
              03 · Na prática
            </p>
            <h2 className="h2" data-split>
              Uma conversa, não um formulário.
            </h2>
          </header>
          <div className="demo-grid">
            <figure className="chat" aria-label="Exemplo de conversa entre uma pessoa interessada e a Sofia">
              <figcaption className="chat-top">
                <span className="chat-avatar" aria-hidden="true">
                  S
                </span>
                <span>
                  <strong>Sofia</strong>
                  <small>assistente virtual</small>
                </span>
                <span className="tag">Exemplo de conversa</span>
              </figcaption>
              <ol className="chat-body">
                {CHAT.map((m, i) => (
                  <li key={i} className={`chat-msg ${m.from === "sofia" ? "is-sofia" : "is-lead"}`}>
                    <span className="sr-only">{m.from === "sofia" ? "Sofia: " : "Lead: "}</span>
                    <span className="chat-text">{m.text}</span>
                    <time>{m.time}</time>
                  </li>
                ))}
              </ol>
            </figure>
            <aside className="ficha">
              <p className="lead" data-reveal>
                Enquanto a conversa acontece, a Sofia monta a ficha do lead. No fim, o corretor recebe a pessoa certa, com a visita
                já marcada.
              </p>
              <div className="ficha-card" data-reveal>
                <p className="ficha-title">
                  <span className="label">Ficha do lead</span>
                  <span className="tag">Exemplo</span>
                </p>
                <dl>
                  {FICHA.map((f) => (
                    <div key={f.label} data-at={f.at} className={f.hot ? "is-hot" : undefined}>
                      <dt>{f.label}</dt>
                      <dd>{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <p className="fine">
                Conversa ilustrativa, com nomes e dados fictícios. A Sofia não informa preços nem inventa imóveis: perguntas sobre
                valores, documentação e negociação vão para o corretor.
              </p>
              <button type="button" className="link" data-chat-replay>
                Ver a conversa de novo
              </button>
            </aside>
          </div>
        </section>

        {/* 5. Recursos */}
        <section className="features sec" id="recursos">
          <header className="sec-head">
            <p className="label" data-reveal>
              04 · Recursos
            </p>
            <h2 className="h2" data-split>
              Tudo o que a Sofia faz, sem letra miúda.
            </h2>
          </header>
          <ul className="spec">
            {FEATURES.map((f, i) => (
              <li key={f.title} data-reveal>
                <span className="num">R·{String(i + 1).padStart(2, "0")}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* 6. Painel do corretor */}
        <section className="panel sec" id="painel">
          <div className="panel-copy">
            <p className="label" data-reveal>
              05 · Para o corretor
            </p>
            <h2 className="h2" data-split>
              O corretor recebe o lead pronto.
            </h2>
            <p className="lead" data-reveal>
              Nada de planilha nem de conversa para reler. Quando o lead é quente, o corretor recebe no WhatsApp um resumo do que
              foi conversado, e a visita já aparece na agenda dele.
            </p>
            <ul className="checks" data-reveal>
              <li>Resumo do lead no WhatsApp do corretor</li>
              <li>Visita criada no Google Agenda</li>
              <li>Lead registrado no CRM</li>
            </ul>
          </div>
          <div className="panel-stage" data-tilt>
            <div className="frame" data-depth="-14">
              <Img
                name="interior"
                alt="Sala clara, pronta para visita, com sofá de linho e luz natural entrando pela janela."
                sizes="(max-width: 900px) 100vw, 55vw"
              />
            </div>
            <article className="card card-summary" data-depth="26" aria-label="Exemplo de resumo que o corretor recebe">
              <p className="card-top">
                <span className="label">WhatsApp do corretor</span>
                <span className="tag">Exemplo</span>
              </p>
              <p className="card-title">
                Novo lead <b className="hot">Quente</b>
              </p>
              <dl>
                <div>
                  <dt>Lead</dt>
                  <dd>Marina</dd>
                </div>
                <div>
                  <dt>Procura</dt>
                  <dd>Comprar apartamento, 2 quartos</dd>
                </div>
                <div>
                  <dt>Faixa</dt>
                  <dd>Até R$ 450 mil</dd>
                </div>
                <div>
                  <dt>Pagamento</dt>
                  <dd>Financiamento + FGTS</dd>
                </div>
                <div>
                  <dt>Prazo</dt>
                  <dd>3 meses</dd>
                </div>
              </dl>
            </article>
            <article className="card card-event" data-depth="46" aria-label="Exemplo de visita criada na agenda">
              <p className="card-top">
                <span className="label">Agenda</span>
                <span className="tag">Exemplo</span>
              </p>
              <p className="event-day">
                <b>Qui</b>
                <span>10:00 – 11:00</span>
              </p>
              <p className="card-title">Visita · Marina</p>
            </article>
          </div>
        </section>

        {/* 7. Segurança e LGPD */}
        <section className="trust sec" id="seguranca">
          <div className="trust-media">
            <div className="frame">
              <Img
                name="porta"
                alt="Porta verde entreaberta no fim de um corredor claro, com a luz do dia entrando."
                sizes="(max-width: 900px) 100vw, 34vw"
                parallax={6}
              />
            </div>
          </div>
          <div className="trust-copy">
            <p className="label" data-reveal>
              06 · Segurança e LGPD
            </p>
            <h2 className="h2" data-split>
              Feito para a LGPD, do primeiro oi à exclusão.
            </h2>
            <ul className="trust-list">
              {TRUST.map((t) => (
                <li key={t.title} data-reveal>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                  {t.href && (
                    <a className="link" href={t.href}>
                      {t.link}
                    </a>
                  )}
                </li>
              ))}
            </ul>
            <p className="integrates" data-reveal>
              <span className="label">Integra com</span>
              WhatsApp Business Platform (Meta) · Google Agenda · Claude (Anthropic) · n8n
            </p>
          </div>
        </section>

        {/* 8. Para quem é */}
        <section className="who sec" id="para-quem">
          <header className="sec-head">
            <p className="label" data-reveal>
              07 · Para quem é
            </p>
            <h2 className="h2" data-split>
              Para quem vende imóvel e não pode perder conversa.
            </h2>
          </header>
          <div className="who-grid">
            <article className="who-card" data-reveal>
              <div className="frame">
                <Img
                  name="fachada"
                  alt="Fachada de uma casa moderna de reboco claro, com porta verde e uma oliveira na frente."
                  sizes="(max-width: 900px) 100vw, 58vw"
                  parallax={5}
                />
              </div>
              <h3>Imobiliárias</h3>
              <p>
                Para a equipe que recebe mais mensagem do que consegue responder. A Sofia faz o primeiro atendimento de todo mundo e
                passa para o corretor quem está pronto para visitar.
              </p>
            </article>
            <article className="who-card" data-reveal>
              <div className="frame">
                <Img
                  name="chaves"
                  alt="Molho de chaves de latão sobre uma bancada clara, ao lado de um pote verde."
                  sizes="(max-width: 900px) 100vw, 34vw"
                  parallax={5}
                />
              </div>
              <h3>Corretores autônomos</h3>
              <p>
                Para quem atende sozinho e não pode parar uma visita para responder outra conversa. A Sofia segura o atendimento
                enquanto você está na rua.
              </p>
            </article>
          </div>
        </section>

        {/* 9. FAQ */}
        <section className="faq sec" id="faq">
          <header className="faq-head">
            <p className="label" data-reveal>
              08 · Dúvidas
            </p>
            <h2 className="h2" data-split>
              Perguntas que todo corretor faz.
            </h2>
          </header>
          <div className="faq-list">
            {FAQ.map((item) => (
              <details key={item.q} name="faq" data-reveal>
                <summary>
                  <span>{item.q}</span>
                  <i aria-hidden="true" />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* 10. CTA final */}
        <section className="final" id="contato">
          <div className="final-copy">
            <p className="label" data-reveal>
              Vamos conversar
            </p>
            <h2 className="h1" data-split>
              Abra a porta para todo lead.
            </h2>
            <p className="lead" data-reveal>
              Conte como funciona o atendimento da sua imobiliária hoje. A gente mostra onde a Sofia entra.
            </p>
            <div data-reveal>
              <Cta />
            </div>
          </div>
          <div className="final-scene">
            <Scene variant="key" media="corretor" alt="Chave de latão com um chaveiro em forma de casa." />
          </div>
        </section>
      </main>
      <Footer />
      <Motion />
    </>
  );
}
