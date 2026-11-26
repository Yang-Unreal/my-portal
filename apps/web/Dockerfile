# Stage 1: builder — 安装依赖并构建前端
FROM node:22-slim AS builder
WORKDIR /app

# 先拷贝根 package.json 以便 corepack 匹配其中的 packageManager 版本（如有）
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
# 如果根 package.json 里的 packageManager 版本与 10.10.0 不同，请把下面版本号改成一致，或直接用 corepack install
RUN corepack enable && corepack prepare pnpm@10.10.0 --activate

# 只拷贝各子包清单（不拷源码）以最大化缓存 pnpm install
COPY apps/web/package.json ./apps/web/package.json
COPY packages ./packages

RUN pnpm install --frozen-lockfile

# 依赖装好后再拷贝 web 源码并构建
COPY apps/web ./apps/web
RUN pnpm --filter web build

# Stage 2: runner — 保留 Monorepo 相对路径以防 pnpm 软链接失效
FROM node:22-slim AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=3000

RUN useradd -m -s /bin/bash appuser

COPY --from=builder --chown=appuser:appuser /app/package.json ./package.json
COPY --from=builder --chown=appuser:appuser /app/node_modules ./node_modules
COPY --from=builder --chown=appuser:appuser /app/packages ./packages
COPY --from=builder --chown=appuser:appuser /app/apps/web/package.json ./apps/web/package.json
COPY --from=builder --chown=appuser:appuser /app/apps/web/node_modules ./apps/web/node_modules
COPY --from=builder --chown=appuser:appuser /app/apps/web/dist ./apps/web/dist

WORKDIR /app/apps/web
USER appuser

EXPOSE 3000

HEALTHCHECK --interval=10s --timeout=3s --start-period=10s --retries=3 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:3000/').then(r=>process.exit(r.status<500?0:1)).catch(()=>process.exit(1))"]

CMD ["node", "dist/server.js"]