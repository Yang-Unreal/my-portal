
# 使用与 debian:bookworm-slim 匹配的最新版 Rust + 预装好的 cargo-chef
FROM lukemathwalker/cargo-chef:latest-rust-1-bookworm AS chef
WORKDIR /app

# Stage 1: planner — 生成依赖清单
FROM chef AS planner
COPY apps/server/Cargo.toml apps/server/Cargo.lock ./
COPY apps/server/crates/server/Cargo.toml ./crates/server/Cargo.toml
RUN cargo chef prepare --recipe-path recipe.json

# Stage 2: cacher — 单独缓存第三方 crate 编译层
FROM chef AS cacher
COPY --from=planner /app/recipe.json recipe.json
ENV SQLX_OFFLINE=true
RUN cargo chef cook --release --recipe-path recipe.json

# Stage 3: builder — 编译项目自身代码
FROM chef AS builder
COPY --from=cacher /app/target target
COPY --from=cacher $CARGO_HOME $CARGO_HOME
COPY apps/server/Cargo.toml apps/server/Cargo.lock ./
COPY apps/server/crates/server/Cargo.toml ./crates/server/Cargo.toml
COPY apps/server/crates/server/src ./crates/server/src
ENV SQLX_OFFLINE=true
RUN cargo build --release --bin server

# Stage 4: runtime — 极简运行镜像
FROM debian:bookworm-slim AS runtime
WORKDIR /app
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates \
  && rm -rf /var/lib/apt/lists/* \
  && useradd -m -s /bin/bash appuser
COPY --from=builder --chown=appuser:appuser /app/target/release/server /app/server
USER appuser

EXPOSE 8080
ENV HOST=0.0.0.0
ENV PORT=8080
CMD ["/app/server"]