# syntax=docker/dockerfile:1
# Container de desenvolvimento: vite dev (vinext) rodando o Worker no workerd. Sem segredos: o site não tem nenhum.
# Produção não usa imagem: é o Worker na Cloudflare (docs/deploy.md).
FROM node:24-bookworm-slim
ENV NODE_ENV=development COREPACK_HOME=/home/node/.cache/node/corepack
# ca-certificates: o workerd não sobe sem os certificados do sistema (a imagem slim não traz)
RUN apt-get update \
 && apt-get install -y --no-install-recommends ca-certificates \
 && rm -rf /var/lib/apt/lists/* \
 && corepack enable && mkdir -p /app && chown -R node:node /app
WORKDIR /app
USER node
COPY --chown=node:node package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN --mount=type=cache,id=pnpm-atrio,target=/home/node/.local/share/pnpm/store,uid=1000,gid=1000 \
    pnpm install --frozen-lockfile
COPY --chown=node:node . .
EXPOSE 3004
CMD ["pnpm", "dev"]
