#!/usr/bin/env bash
# 玄玑历发布脚本：本地构建 → 只上传 dist → nginx 生效 → 校验
#
# 首次部署（安装 nginx 站点配置）：
#   bash deploy/deploy.sh --init
# 日常发布：
#   bash deploy/deploy.sh
#
# 可用环境变量覆盖默认值：
#   SSH_TARGET=root@47.101.33.206  SSH_PORT=22
#   APP_DIR=/var/www/xuanji-almanac  DOMAIN=xuanji.gouxinjie.com  SITE_PORT=3900
set -euo pipefail

cd "$(dirname "$0")/.."

SSH_TARGET="${SSH_TARGET:-root@47.101.33.206}"
SSH_PORT="${SSH_PORT:-22}"
APP_DIR="${APP_DIR:-/var/www/xuanji-almanac}"
DOMAIN="${DOMAIN:-xuanji.gouxinjie.com}"
SITE_PORT="${SITE_PORT:-3900}"
NGINX_CONF="/etc/nginx/conf.d/server_xuanji-almanac.conf"

ssh_cmd() {
  ssh -p "$SSH_PORT" -o ConnectTimeout=15 "$SSH_TARGET" "$@"
}

echo "==> 构建"
npm run build

echo "==> 准备服务器目录"
ssh_cmd "command -v nginx >/dev/null || { echo '服务器 PATH 中找不到 nginx' >&2; exit 1; }
         mkdir -p '$APP_DIR/dist'
         rm -f /etc/nginx/conf.d/xuanji-almanac.conf
         if [ -f /etc/systemd/system/xuanji-almanac.service ]; then
           systemctl disable --now xuanji-almanac >/dev/null 2>&1 || true
           rm -f /etc/systemd/system/xuanji-almanac.service
           systemctl daemon-reload
         fi"

echo "==> 上传构建产物到 $SSH_TARGET:$APP_DIR/dist"
tar czf - -C dist . | ssh_cmd "rm -rf '$APP_DIR/dist' && mkdir -p '$APP_DIR/dist' && tar xzf - -C '$APP_DIR/dist'"
ssh_cmd "chmod -R a+rX '$APP_DIR'"

if [ "${1:-}" = "--init" ]; then
  echo "==> 安装 nginx 站点配置"
  scp -P "$SSH_PORT" deploy/server_xuanji-almanac.conf "$SSH_TARGET:$NGINX_CONF"
fi

echo "==> 使 nginx 配置生效"
ssh_cmd "nginx -t && systemctl reload nginx"

echo "==> 校验 http://$DOMAIN:$SITE_PORT/"
curl -sS -o /dev/null -w '首页 %{http_code}\n' "http://$DOMAIN:$SITE_PORT/" || echo "首页校验失败，请检查 DNS 与安全组 3900"
curl -sS -o /dev/null -w '子路由 /xiu %{http_code}\n' "http://$DOMAIN:$SITE_PORT/xiu" || echo "子路由校验失败，请检查 SPA 回退"

echo "发布完成：http://$DOMAIN:$SITE_PORT"
