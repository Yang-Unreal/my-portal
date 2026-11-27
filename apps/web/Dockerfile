# Dockerfile for TanStack Start frontend (apps/web)
# Multi-stage build: build with pnpm, run on slim node.
# Build context: repository root (D:\Projects\my-portal)
# docker build -f apps/web/Dockerfile .

###############################################################################
# Stage 1: builder — install deps and build the Vite/TanStack Start app
###############################################################################
FROM node:22-slim AS builder

# Install pnpm via corepack
RUN corepack enable && corepack prepare pnpm@10.10.0 --activate

WORKDIR /app

# Copy workspace root manifest files first for dependency layer caching
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

# Copy workspace packages that web depends on (@my-portal/env, @my-portal/config)
COPY packages ./packages

# Copy the web application source
COPY apps/web ./apps/web

# Install all workspace dependencies (frozen lockfile for reproducibility)
RUN pnpm install --frozen-lockfile

# Build the web app (vite build → apps/web/.output/)
RUN pnpm --filter web build

###############################################################################
# Stage 2: runner — minimal image with only Nitro .output
###############################################################################
FROM node:22-slim AS runner

WORKDIR /app/apps/web

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=3000
ENV NITRO_HOST=0.0.0.0
ENV NITRO_PORT=3000

# Create non-root user
RUN useradd -m -s /bin/bash appuser
USER appuser

# Copy only the Nitro built output (self-contained, no node_modules needed)
COPY --from=builder --chown=appuser:appuser /app/apps/web/.output ./.output

EXPOSE 3000

# TanStack Start (Nitro) server entrypoint
HEALTHCHECK --interval=10s --timeout=3s --start-period=10s --retries=3 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:3000/').then(r=>process.exit(r.status<500?0:1)).catch(()=>process.exit(1))"]

CMD ["node", ".output/server/index.mjs"]
