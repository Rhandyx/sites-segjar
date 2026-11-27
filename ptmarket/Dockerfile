# ==============================================================================
# Dockerfile Multi-Stage — ptmarket.pt (Next.js App Router + Payload CMS 3)
# Usa Debian slim para compatibilidade total de binários nativos (libSQL e sharp)
# ==============================================================================

FROM node:22-slim AS base
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

# 1. Instalação de dependências
FROM base AS deps
COPY package.json package-lock.json .npmrc ./
RUN npm ci

# 2. Compilação da aplicação Next.js + Payload CMS
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Variáveis temporárias seguras apenas para a fase de build
ARG NEXT_PUBLIC_SITE_URL=https://ptmarket.pt
ENV NEXT_PUBLIC_SITE_URL=${NEXT_PUBLIC_SITE_URL}
ENV DOCKER_BUILD=true
ENV PAYLOAD_SECRET=ptmarket-docker-build-placeholder-secret
ENV DATABASE_PROVIDER=sqlite
ENV DATABASE_URI=file:./data/build.db

RUN mkdir -p /app/data /app/media /app/public
RUN NODE_OPTIONS="--no-deprecation --max-old-space-size=1536" npx next build --webpack && rm -f /app/data/build.db*

# 3. Imagem final de produção
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

RUN groupadd --system --gid 1001 nodejs && \
    useradd --system --uid 1001 --gid nodejs nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

RUN mkdir -p /app/data /app/media && chown -R nextjs:nodejs /app/data /app/media

USER nextjs

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/').then((r) => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["node", "server.js"]
