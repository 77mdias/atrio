import { bindings, defineConfig, defineWorker } from "cf/config";

// Worker da landing do Átrio (vinext na Cloudflare), no mesmo molde do site da Nexa. Lido no dev (vite dev), no build e no
// deploy. Site sem banco e sem segredos: só os arquivos estáticos e as páginas.
export default defineConfig({
  worker: defineWorker({
    name: "atrio",
    entrypoint: "./worker/index.ts",
    compatibilityDate: "2026-11-16",
    domains: ["atrio.wdias.tech"],
    observability: { enabled: true },
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
    },
  }),
});
