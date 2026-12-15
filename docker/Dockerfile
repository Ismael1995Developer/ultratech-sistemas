# Dockerfile (Next.js `output: "standalone"`) — deploy manual e por digest (docker/docker-compose.yml).
#
# Endurecido após o incidente de 2026-12 (RCE no Next/React Server Components):
# - Node 24 LTS (o Node 20 saiu de suporte em 2026-04 e não recebe mais patches);
# - runtime com o servidor standalone: sem node_modules completo, sem npm,
#   sem compiladores (python/make/g++) na imagem final;
# - processo roda como usuário sem privilégio (`nextjs`, uid 1001), nunca root.
FROM node:24-alpine AS builder
WORKDIR /app

# copy lockfiles first for caching
COPY package*.json ./
RUN npm ci --no-audit --no-fund

# copy sources and build
COPY . .

# NEXT_PUBLIC_* precisa estar presente NO BUILD (o Next inlina no bundle do
# client) — por isso vem como build-arg do workflow, não só env de runtime.
ARG NEXT_PUBLIC_FB_PIXEL_ID
ENV NEXT_PUBLIC_FB_PIXEL_ID=$NEXT_PUBLIC_FB_PIXEL_ID
ARG NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY
ENV NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY=$NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY
ENV DOCKER=true
ENV NEXT_TELEMETRY_DISABLED=1
RUN npx next build

# -------- runtime image --------
FROM node:24-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0
ENV NODE_OPTIONS="--max-old-space-size=256"

# Remove npm/npx/corepack da imagem final: o runtime só precisa do `node`.
# Menos binário disponível = menos ferramenta para quem conseguir executar código.
RUN rm -rf /usr/local/lib/node_modules /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack \
  && addgroup -S -g 1001 nodejs \
  && adduser -S -u 1001 -G nodejs nextjs

COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

# Diretório de cache de imagens precisa ser gravável pelo usuário do processo.
RUN mkdir -p .next/cache && chown -R nextjs:nodejs .next/cache

USER nextjs

EXPOSE 3000

# Healthcheck sem wget/curl: usa o próprio node.
HEALTHCHECK --interval=60s --timeout=3s --start-period=30s --retries=2 \
  CMD node -e "fetch('http://127.0.0.1:3000/').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

CMD ["node", "server.js"]
