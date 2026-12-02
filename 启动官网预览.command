#!/bin/bash
set -e
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
cd "$(dirname "$0")"

if [ ! -d "node_modules" ]; then
  pnpm install
fi

echo "正在启动质枢智造企业官网预览服务 (http://localhost:5180) ..."
(sleep 1.5 && open "http://localhost:5180") &
pnpm dev --port 5180
