// Fatos do produto e endereços usados na landing, nas páginas legais e nos dados estruturados.
// Regra do projeto: só o que é verdade hoje. Nada de número, depoimento, cliente ou prêmio inventado.
export const SITE_URL = "https://atrio.wdias.tech";
export const NEXA_URL = "https://nexa.wdias.tech";

export const CTA_LABEL = "Quero o Átrio na minha imobiliária";
export const CTA_HREF =
  "https://wa.me/5518997935436?text=Ol%C3%A1%2C%20vim%20pelo%20site%20do%20%C3%81trio%20e%20quero%20saber%20mais";

export const META = {
  title: "Átrio by Nexa · Atendente virtual com IA para imobiliárias no WhatsApp",
  description:
    "A Sofia, atendente virtual do Átrio, responde os leads da sua imobiliária no WhatsApp oficial 24h, qualifica em conversa natural, agenda a visita no Google Agenda e passa os leads quentes para o corretor.",
  ogImage: "/og.jpg",
  ogImageAlt: "Maquete de uma casa, uma chave, um celular com balões de conversa e um calendário: o Átrio, atendimento imobiliário com IA.",
};

export const STEPS = [
  {
    id: "mensagem",
    title: "Mensagem",
    text: "O lead chama no WhatsApp oficial da imobiliária. A Sofia responde na hora, em português, com mensagens curtas e naturais. De dia, de noite e no fim de semana.",
    note: "24 horas, todos os dias",
  },
  {
    id: "qualificacao",
    title: "Qualificação",
    text: "Em conversa, nunca em formulário, ela entende o que a pessoa procura: tipo de imóvel, compra ou aluguel, faixa de preço, prazo e forma de pagamento. E classifica o lead em Quente, Morno ou Frio.",
    note: "Quente · Morno · Frio",
  },
  {
    id: "agenda",
    title: "Agenda",
    text: "Para o lead quente, a Sofia consulta a agenda do corretor no Google Agenda, propõe horários livres e marca a visita.",
    note: "Segunda a sábado, 9h às 18h",
  },
  {
    id: "corretor",
    title: "Corretor",
    text: "O lead é registrado no CRM e chega ao WhatsApp do corretor com o resumo da conversa. Daí em diante, quem negocia é gente.",
    note: "Lead pronto, no WhatsApp do corretor",
  },
] as const;

export const FEATURES = [
  { title: "Atende 24 horas", text: "Responde na hora, todos os dias, inclusive à noite e no fim de semana." },
  { title: "WhatsApp oficial", text: "Roda na WhatsApp Business Platform, a plataforma oficial da Meta para empresas." },
  { title: "Conversa natural", text: "Mensagens curtas, em português, no ritmo de quem está do outro lado. Nunca um formulário." },
  {
    title: "Qualificação completa",
    text: "Nome, tipo de imóvel, compra ou aluguel, faixa de preço, prazo e forma de pagamento: à vista, financiamento ou FGTS.",
  },
  { title: "Quente, Morno ou Frio", text: "Cada lead sai classificado, para o corretor saber onde colocar energia primeiro." },
  {
    title: "Visita na agenda",
    text: "Consulta o Google Agenda do corretor, propõe horários livres e marca a visita. De segunda a sábado, das 9h às 18h.",
  },
  { title: "Registro no CRM", text: "Todo lead fica registrado no CRM, com o que foi conversado." },
  {
    title: "Passa para o humano",
    text: "Lead quente, pedido para falar com uma pessoa ou pergunta sobre valores, documentação e negociação: a conversa vai para o WhatsApp do corretor.",
  },
  { title: "Não inventa", text: "A Sofia não cria imóveis nem preços. Na dúvida, chama o corretor." },
] as const;

export const FAQ = [
  {
    q: "A Sofia é um robô de menu, daqueles de “digite 1”?",
    a: "Não. Ela conversa em português, com mensagens curtas e naturais, e faz as perguntas de qualificação ao longo da conversa. O lead nunca preenche um formulário.",
  },
  {
    q: "Ela pode inventar um imóvel ou um preço?",
    a: "Não. A Sofia não cria imóveis nem preços. Quando a pergunta é sobre valores, documentação ou negociação, ou quando ela tem dúvida, a conversa passa para o corretor.",
  },
  {
    q: "Em que momento o corretor entra?",
    a: "Em três situações: quando o lead é classificado como quente, quando a pessoa pede para falar com alguém e quando a pergunta é algo que a IA não deve responder. O corretor recebe a conversa no WhatsApp dele.",
  },
  {
    q: "Funciona fora do horário comercial?",
    a: "Sim. O atendimento é 24 horas, todos os dias. As visitas são marcadas de segunda a sábado, das 9h às 18h, nos horários livres da agenda do corretor.",
  },
  {
    q: "O lead sabe que está falando com uma IA?",
    a: "Sabe. O primeiro atendimento é feito por uma assistente virtual, e a pessoa pode pedir para falar com um humano a qualquer momento.",
  },
  {
    q: "Com o que o Átrio integra?",
    a: "Com a WhatsApp Business Platform da Meta, com o Google Agenda e com o CRM. A automação roda no n8n e a inteligência artificial é o Claude, da Anthropic.",
  },
  {
    q: "E a LGPD?",
    a: "O Átrio tem política de privacidade pública, canal para exclusão de dados e não vende dados pessoais. O acesso ao Google Agenda serve só para consultar horários livres e criar o evento da visita.",
  },
  {
    q: "Como eu contrato?",
    a: "Chame a gente no WhatsApp. A gente entende como funciona o atendimento da sua imobiliária hoje e mostra onde a Sofia entra.",
  },
] as const;
