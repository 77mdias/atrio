import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer, Header } from "./chrome";

// Páginas legais (privacidade, termos, exclusão de dados): texto todo no HTML do servidor, sem JavaScript de movimento.
// O conteúdo jurídico é o mesmo publicado antes em nexa.wdias.tech; aqui só mudam o nome do produto e o domínio.
export const LEGAL_UPDATED = "14 de dezembro de 2026";

// Contatos do Átrio, repetidos nos três textos.
export const SOFIA_WA = { text: "+55 18 99793-5447", href: "https://wa.me/5518997935447" };
export const BROKER_WA = { text: "+55 18 99793-5436", href: "https://wa.me/5518997935436" };

const DOCS = [
  { href: "/privacidade", label: "Política de Privacidade" },
  { href: "/termos", label: "Termos de Uso" },
  { href: "/exclusao-de-dados", label: "Exclusão de Dados" },
];

export function legalMetadata(title: string, description: string, path: string): Metadata {
  const full = `${title} | Átrio by Nexa`;
  return {
    title: full,
    description,
    alternates: { canonical: path },
    openGraph: { title: full, description, url: path, siteName: "Átrio by Nexa", locale: "pt_BR", type: "article", images: ["/og.jpg"] },
    twitter: { card: "summary_large_image", title: full, description, images: ["/og.jpg"] },
  };
}

export function LegalPage({ title, path, children }: { title: string; path: string; children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo" className="legal">
        <header className="legal-head">
          <p className="label">Átrio · Documentos</p>
          <h1 className="h2">{title}</h1>
          <p className="fine">Última atualização: {LEGAL_UPDATED}</p>
          <nav className="legal-nav" aria-label="Documentos">
            {DOCS.map((d) => (
              <a key={d.href} className="link" href={d.href} aria-current={d.href === path ? "page" : undefined}>
                {d.label}
              </a>
            ))}
          </nav>
        </header>
        <article>{children}</article>
      </main>
      <Footer />
    </>
  );
}

export function Wa({ to }: { to: typeof SOFIA_WA }) {
  return (
    <a href={to.href} target="_blank" rel="noopener noreferrer">
      WhatsApp {to.text}
    </a>
  );
}
