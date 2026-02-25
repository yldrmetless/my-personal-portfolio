FROM node:20-alpine AS base

# base layer dependencies
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Install app dependencies using package-lock.json caching
COPY package.json package-lock.json ./
RUN npm ci

# builder layer to build the standalone bundle
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

# runner layer for production serving
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# copy public directory
COPY --from=builder /app/public ./public

# Setup prerender cache permissions
RUN mkdir .next
RUN chown nextjs:nodejs .next

# Leverage Next.js output standalone
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

CMD ["node", "server.js"]
