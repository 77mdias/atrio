import { FAQ, FEATURES, META, NEXA_URL, SITE_URL } from "./site";

// Dados estruturados (schema.org): o que é o Átrio, quem faz e as perguntas frequentes.
// Sem preço, nota ou avaliação: só entram campos que são verdade hoje.
export function structuredData() {
  const org = `${NEXA_URL}/#nexa`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": org,
        name: "Nexa Soluções",
        url: `${NEXA_URL}/`,
        logo: `${SITE_URL}/icon-512.png`,
        address: { "@type": "PostalAddress", addressLocality: "Presidente Prudente", addressRegion: "SP", addressCountry: "BR" },
        contactPoint: { "@type": "ContactPoint", telephone: "+5518997935436", contactType: "sales", availableLanguage: "pt-BR" },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#atrio`,
        name: "Átrio",
        alternateName: "Átrio by Nexa",
        url: `${SITE_URL}/`,
        description: META.description,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web, WhatsApp",
        inLanguage: "pt-BR",
        image: `${SITE_URL}${META.ogImage}`,
        featureList: FEATURES.map((f) => f.title),
        audience: { "@type": "BusinessAudience", name: "Imobiliárias e corretores de imóveis" },
        publisher: { "@id": org },
        provider: { "@id": org },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#site`,
        name: "Átrio by Nexa",
        url: `${SITE_URL}/`,
        inLanguage: "pt-BR",
        publisher: { "@id": org },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FAQ.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
      },
    ],
  };
  // "<" escapado: nenhum texto do conteúdo consegue fechar a tag <script>
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
