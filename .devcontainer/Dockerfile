FROM node:20-bullseye

# Electron の実行に必要なライブラリ
RUN apt-get update && DEBIAN_FRONTEND=noninteractive apt-get install -y \
  libnss3 \
  libatk-bridge2.0-0 \
  libx11-xcb1 \
  libxcb-dri3-0 \
  libxdamage1 \
  libdbus-1-3 \
  libxshmfence1 \
  libasound2 \
  libxrandr2 \
  libxss1 \
  libatk1.0-0 \
  libgtk-3-0 \
  libdrm2 \
  libgbm1 \
  libxkbcommon0 \
  libglib2.0-0 \
  && rm -rf /var/lib/apt/lists/*

# pnpm を有効化（rootでOK）
RUN corepack enable && corepack prepare pnpm@9 --activate

# ▼ここから node ユーザーで pnpm のグローバル設定
USER node
RUN mkdir -p /home/node/.pnpm-global \
 && pnpm config set global-bin-dir /home/node/.pnpm-global \
 && echo 'export PATH="/home/node/.pnpm-global:$PATH"' >> /home/node/.bashrc

# 開発時は node ユーザーで動く（devcontainer.json の remoteUser と一致）
WORKDIR /workspace
