// Entrada do Worker na Cloudflare (cloudflare.config.ts). Todas as páginas são do vinext.
import handler from "vinext/server/fetch-handler";

// Vídeos, modelos 3D e imagens: arquivos grandes que mudam pouco. Uma semana de cache no navegador
// (os nomes não levam hash, então nada de "immutable": depois de uma semana o navegador revalida).
const MEDIA = /^\/(media|models|img|frames)\//;

// Cabeçalhos de segurança de todas as respostas que passam pelo Worker. A CSP não limita script-src (o vinext
// injeta scripts inline), mas barra moldura, <base>, plugins e qualquer fonte ou folha de estilo de fora:
// se um dia o build cair no Google Fonts, o navegador não chama o Google (a política diz que não há terceiros).
const SECURITY: Record<string, string> = {
  "Strict-Transport-Security": "max-age=31536000",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Content-Security-Policy":
    "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'; font-src 'self'; style-src 'self' 'unsafe-inline'",
};

function secure(response: Response, cache?: string): Response {
  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(SECURITY)) headers.set(name, value);
  if (cache) headers.set("Cache-Control", cache);
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext) {
    const url = new URL(request.url);
    // Produção só em https. No dev e no preview o host é localhost e nada muda.
    if (url.protocol === "http:" && url.hostname.endsWith(".wdias.tech")) {
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }
    if (MEDIA.test(url.pathname)) {
      const asset = await env.ASSETS.fetch(request);
      // A 304 também leva o cabeçalho: o navegador troca o que tinha guardado pelo que vem nela.
      return secure(asset, asset.ok || asset.status === 304 ? "public, max-age=604800" : undefined);
    }
    return secure(await handler.fetch(request, env, ctx));
  },
} satisfies ExportedHandler<Env>;
