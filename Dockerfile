# ─── Stage 1: deps ────────────────────────────────────────────────────────────
# Install production dependencies only, leveraging Docker layer cache.
FROM node:20-alpine AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# ─── Stage 2: builder ─────────────────────────────────────────────────────────
# Build the Next.js app with standalone output.
FROM node:20-alpine AS builder
WORKDIR /app

# Copy deps from previous stage
COPY --from=deps /app/node_modules ./node_modules
# Copy the full source
COPY . .

# GOOGLE_GENERATIVE_AI_API_KEY is a server-side secret — do NOT bake it in.
# The variable is injected at runtime via Cloud Run / Secret Manager.
# We only need NEXT_PUBLIC_* vars at build time (none used here).
ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production

RUN npm run build

# ─── Stage 3: runner ──────────────────────────────────────────────────────────
# Minimal runtime image using the standalone output Next.js produces.
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
# Cloud Run routes traffic to port 8080 by default.
ENV PORT=8080
ENV HOSTNAME="0.0.0.0"

RUN addgroup --system --gid 1001 nodejs \
 && adduser  --system --uid 1001 nextjs

# Copy only what the standalone server needs.
COPY --from=builder /app/public            ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static     ./.next/static

USER nextjs

EXPOSE 8080

# Next.js standalone bundles its own server.js — no extra deps required.
CMD ["node", "server.js"]
