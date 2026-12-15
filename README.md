# Átrio by Nexa

Landing do **Átrio**, o atendente virtual com IA para imobiliárias e corretores: a Sofia responde os leads no WhatsApp oficial, qualifica, agenda a visita e entrega o lead quente ao corretor.

- Site: https://atrio.wdias.tech
- Páginas legais (exigidas por Google e Meta): `/privacidade`, `/termos`, `/exclusao-de-dados`
- Um produto [Nexa](https://nexa.wdias.tech)

## Stack

Next.js 16 no Cloudflare Workers pelo vinext, Tailwind v4 (só o preflight; o CSS é próprio), GSAP (ScrollTrigger, SplitText), Lenis e Three.js. Sem banco, sem segredos e sem cookies de rastreamento.

## Rodar

```bash
pnpm docker:up      # desenvolvimento em Docker, http://localhost:3004
```

```bash
pnpm typecheck
```

```bash
pnpm test
```

```bash
pnpm build
```

O deploy roda no GitHub Actions a cada push na `main` (`.github/workflows/ci.yml`). Ele precisa dos secrets `CLOUDFLARE_API_TOKEN` e `CLOUDFLARE_ACCOUNT_ID` no environment `production` do repositório. O domínio `atrio.wdias.tech` é criado pelo próprio deploy (`cloudflare.config.ts`).

## Onde fica cada coisa

| Caminho | O quê |
|---|---|
| `src/lib/site.ts` | Todo o texto de produto da landing (fatos do produto; nada inventado) |
| `src/app/page.tsx` | A landing |
| `src/app/{privacidade,termos,exclusao-de-dados}` | Páginas legais; a data fica em `LEGAL_UPDATED` (`src/components/legal.tsx`) |
| `src/components/motion.tsx` | Tudo o que depende de rolagem ou ponteiro (GSAP + Lenis) |
| `src/components/film.ts`, `src/lib/frames.ts` | Filme da seção "Como funciona": quadros WebP que avançam com a rolagem |
| `src/components/scene.tsx`, `three-scene.ts` | Cena 3D do hero (Three.js), com vídeo e imagem de reserva |
| `worker/index.ts` | Entrada do Worker: https obrigatório e cache dos arquivos de mídia |
| `assets-src/` | Fontes dos assets: prompts, modelos, roteiros do Blender (ver `assets-src/README.md`) |
| `docs/lighthouse/` | Relatórios do Lighthouse (mobile e desktop) |

## Movimento e reserva

- **Movimento reduzido, sem JavaScript ou economia de dados:** nada de rolagem suave, pin ou WebGL. A página inteira continua legível, com uma imagem parada em cada passo.
- **Hero:** WebGL quando o aparelho aguenta; vídeo renderizado no Blender em celular fraco, sem WebGL ou com WebGL por software; imagem parada com movimento reduzido.
- **Como funciona:** a seção prende e os 180 quadros (120 no celular) avançam com a rolagem. Renderizou o filme de novo? Suba `FILM_VERSION` em `src/lib/frames.ts`.

## Privacidade

A política diz que o site não usa cookies de rastreamento nem ferramentas de publicidade. Antes de incluir analytics, pixel ou qualquer cookie, atualize a política e inclua o aviso de consentimento.
