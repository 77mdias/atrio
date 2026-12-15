import { CTA_HREF, CTA_LABEL, NEXA_URL } from "@/lib/site";

// Peças que a landing e as páginas legais dividem: marca, navegação, botão do WhatsApp, imagem e rodapé.

export function Logo() {
  return (
    <span className="logo">
      {/* Marca: o arco de entrada do átrio, com a porta verde. */}
      <svg viewBox="0 0 28 32" width="21" height="24" aria-hidden="true">
        <path d="M2 31V13C2 6.4 7.4 1 14 1s12 5.4 12 12v18" fill="none" stroke="currentColor" strokeWidth="2" />
        <rect x="10" y="17" width="8" height="14" fill="var(--emerald)" />
      </svg>
      <span className="logo-name">Átrio</span> <span className="logo-by">by Nexa</span>
    </span>
  );
}

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path d="M3 13 13 3M5 3h8v8" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function Cta({ small = false }: { small?: boolean }) {
  return (
    <a className={small ? "cta cta-small" : "cta"} href={CTA_HREF} target="_blank" rel="noopener noreferrer">
      <span>{small ? "Quero o Átrio" : CTA_LABEL}</span>
      <Arrow />
    </a>
  );
}

const NAV = [
  { href: "/#como-funciona", label: "Como funciona" },
  { href: "/#recursos", label: "Recursos" },
  { href: "/#seguranca", label: "Segurança" },
  { href: "/#faq", label: "Dúvidas" },
];

export function Header() {
  return (
    <header className="nav">
      <a className="nav-logo" href="/" title="Início">
        <Logo />
      </a>
      <nav aria-label="Seções">
        <ul>
          {NAV.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <Cta small />
    </header>
  );
}

// Dimensões dos originais do Gemini (assets-src/gemini/out), para o navegador reservar o espaço certo.
const SIZES = {
  noite: [1817, 2272],
  chaves: [1817, 2272],
  porta: [1817, 2272],
  fachada: [2720, 1530],
  atrio: [2720, 1530],
  interior: [2496, 1664],
} as const;

export function Img({ name, alt, sizes, parallax }: { name: keyof typeof SIZES; alt: string; sizes: string; parallax?: number }) {
  const set = (ext: string) => [640, 1280, 1920].map((w) => `/img/${name}-${w}.${ext} ${Math.min(w, SIZES[name][0])}w`).join(", ");
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img
        src={`/img/${name}-1280.webp`}
        alt={alt}
        width={SIZES[name][0]}
        height={SIZES[name][1]}
        loading="lazy"
        decoding="async"
        data-parallax={parallax}
      />
    </picture>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <a href="/" className="footer-logo" title="Início">
          <Logo />
        </a>
        <p className="footer-claim">Nenhum lead sem resposta.</p>
      </div>
      <div className="footer-cols">
        <nav aria-label="Produto">
          <p className="label">Produto</p>
          <ul>
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Documentos">
          <p className="label">Documentos</p>
          <ul>
            <li>
              <a href="/privacidade">Política de Privacidade</a>
            </li>
            <li>
              <a href="/termos">Termos de Uso</a>
            </li>
            <li>
              <a href="/exclusao-de-dados">Exclusão de Dados</a>
            </li>
          </ul>
        </nav>
        <div>
          <p className="label">Contato</p>
          <ul>
            <li>
              <a href={CTA_HREF} target="_blank" rel="noopener noreferrer">
                WhatsApp +55 18 99793-5436
              </a>
            </li>
            <li>Presidente Prudente/SP</li>
          </ul>
        </div>
        <div>
          <p className="label">Quem faz</p>
          <ul>
            <li>
              <a href={NEXA_URL} target="_blank" rel="noopener noreferrer">
                Um produto Nexa <Arrow />
              </a>
            </li>
            <li>Tecnologia fornecida e operada pela Nexa Soluções</li>
          </ul>
        </div>
      </div>
      <p className="footer-fine">
        WhatsApp é marca da Meta Platforms. Google Agenda é marca do Google. Claude é marca da Anthropic. O Átrio usa esses serviços
        como integrações e não é afiliado nem endossado por essas empresas. As imagens de ambiente são ilustrativas, geradas por
        inteligência artificial.
      </p>
    </footer>
  );
}
