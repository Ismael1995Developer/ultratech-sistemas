# Dockerfile (Next.js standalone via `npm start`) — mesmo padrão do
# personal-portfolio/website-juridico-karine (deploy pull-based via Watchtower).
FROM node:20-alpine AS builder
WORKDIR /app

RUN apk add --no-cache python3 make g++ bash

# copy lockfiles first for caching
COPY package*.json ./
RUN npm ci --prefer-offline --no-audit --maxsockets=1

# copy sources and build
COPY . .

# NEXT_PUBLIC_* precisa estar presente NO BUILD (o Next inlina no bundle do
# client) — por isso vem como build-arg do workflow, não só env de runtime.
ARG NEXT_PUBLIC_FB_PIXEL_ID
ENV NEXT_PUBLIC_FB_PIXEL_ID=$NEXT_PUBLIC_FB_PIXEL_ID
ARG NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY
ENV NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY=$NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY
ENV DOCKER=true
RUN npm run build

# -------- runtime image --------
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV NEXT_PRIVATE_BUILD_WORKER_COUNT=1
ENV NODE_OPTIONS="--max-old-space-size=256"

# wget para healthcheck
RUN apk add --no-cache wget

COPY --from=builder /app/package*.json ./
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/public ./public

EXPOSE 3000

CMD ["npm", "start"]
