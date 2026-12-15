import { defineConfig } from "vite";
import vinext from "vinext";
import { cloudflare } from "@cloudflare/vite-plugin";

export default defineConfig({
  plugins: [vinext(), cloudflare({ viteEnvironment: { name: "rsc", childEnvironments: ["ssr"] } })],
  // Porta 3004: o AutoGiro usa a 3000 e o NailStack a 3001. host: true para o container.
  server: { host: true, port: 3004, strictPort: true },
  preview: { host: true, port: 3004, strictPort: true },
});
