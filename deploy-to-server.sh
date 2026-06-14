#!/bin/bash
# ============================================================
# LifeOS 一键部署脚本 —— 在腾讯云服务器上执行
# ============================================================
# 使用方法（任选其一）：
#
# 方法 A：直接在服务器上执行（推荐）
#   1. SSH 登录服务器：ssh ubuntu@49.234.30.96
#   2. 执行：  curl -s https://raw.githubusercontent.com/zhongqingzhang45-tech/LifeOS/main/deploy-to-server.sh | bash
#
# 方法 B：把这个文件上传到服务器后执行
#   scp deploy-to-server.sh ubuntu@49.234.30.96:/home/ubuntu/
#   ssh ubuntu@49.234.30.96 "bash /home/ubuntu/deploy-to-server.sh"
# ============================================================

set -e
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

log()    { echo -e "${GREEN}[INFO]${NC} $1"; }
warn()   { echo -e "${YELLOW}[WARN]${NC} $1"; }
error()  { echo -e "${RED}[ERROR]${NC} $1"; }

# ------------------------------------------------------------
# 1. 检查环境
# ------------------------------------------------------------
log "检查系统环境..."

if ! command -v node &> /dev/null; then
    warn "Node.js 未安装，开始安装..."
    curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
    sudo apt install -y nodejs
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
log "Node.js 版本: $(node -v)"

if ! command -v pm2 &> /dev/null; then
    warn "PM2 未安装，开始安装..."
    sudo npm install -g pm2
fi
log "PM2 版本: $(pm2 -v)"

if ! command -v git &> /dev/null; then
    warn "Git 未安装，开始安装..."
    sudo apt install -y git
fi
log "Git 版本: $(git --version | awk '{print $3}')"

# ------------------------------------------------------------
# 2. 克隆/更新代码
# ------------------------------------------------------------
INSTALL_DIR="/opt/LifeOS"

if [ -d "$INSTALL_DIR" ]; then
    log "检测到已有代码目录，执行 git pull 更新..."
    cd "$INSTALL_DIR"
    git stash || true
    git pull origin main
    git stash pop 2>/dev/null || true
else
    log "首次部署：克隆代码到 $INSTALL_DIR"
    sudo mkdir -p /opt
    sudo chown -R $(whoami):$(whoami) /opt
    cd /opt
    git clone https://github.com/zhongqingzhang45-tech/LifeOS.git
    cd "$INSTALL_DIR"
fi

# ------------------------------------------------------------
# 3. 安装依赖 + 构建
# ------------------------------------------------------------
log "清理旧依赖并重新安装..."
rm -rf node_modules .next
npm config set registry https://registry.npmmirror.com
npm install

log "执行生产构建（next build）..."
npm run build

# ------------------------------------------------------------
# 4. 用 PM2 启动/重启服务
# ------------------------------------------------------------
log "重启 Next.js 服务..."

# 停止旧进程（如果存在）
if pm2 list 2>/dev/null | grep -q "lifeos"; then
    log "检测到旧进程，停止并删除..."
    pm2 stop lifeos 2>/dev/null || true
    pm2 delete lifeos 2>/dev/null || true
fi

# 启动新进程
cd "$INSTALL_DIR"
pm2 start npm --name "lifeos" -- run start -- -- -p 3000
pm2 save

# 开机自启（如果没配置过）
if [ ! -f /etc/systemd/system/pm2-$(whoami).service ]; then
    log "配置开机自启服务..."
    pm2 startup systemd -u $(whoami) --hp /home/$(whoami) 2>/dev/null || true
fi

# ------------------------------------------------------------
# 5. 检查 Nginx 配置
# ------------------------------------------------------------
NGINX_CONF="/etc/nginx/sites-available/ai-lifesys"

if [ ! -f "$NGINX_CONF" ]; then
    warn "未检测到 Nginx 配置文件，生成默认配置..."
    sudo bash -c "cat > $NGINX_CONF << 'EOF'
server {
    listen 80;
    server_name ai.lifesys.top;
    return 301 https://\$host\$request_uri;
}

server {
    listen 443 ssl http2;
    server_name ai.lifesys.top;

    # 上传文件大小限制
    client_max_body_size 50m;

    # Gzip 压缩
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml+rss application/json application/javascript;

    # Next.js 反代
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection \"upgrade\";
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_buffering off;
        proxy_cache_bypass \$http_upgrade;
    }
}
EOF"

    sudo ln -sf "$NGINX_CONF" /etc/nginx/sites-enabled/
    sudo rm -f /etc/nginx/sites-enabled/default
fi

# 如果已经有 HTTPS 证书，跳过 certbot；否则提醒用户
if [ ! -f "/etc/letsencrypt/live/ai.lifesys.top/fullchain.pem" ]; then
    warn ""
    warn "⚠️  未检测到 Let's Encrypt 证书。"
    warn "   当前部署已完成 Next.js + HTTP。"
    warn "   如需启用 HTTPS，请手动执行："
    warn "     sudo apt install -y certbot python3-certbot-nginx"
    warn "     sudo certbot --nginx -d ai.lifesys.top"
    warn ""
fi

log "测试 Nginx 配置..."
sudo nginx -t && sudo systemctl reload nginx || warn "Nginx reload 失败，请检查配置"

# ------------------------------------------------------------
# 6. 验证服务
# ------------------------------------------------------------
log "等待服务启动..."
sleep 5

log "本地测试 Next.js 服务..."
HTTP_STATUS=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000)
if [ "$HTTP_STATUS" = "200" ]; then
    log "✅ Next.js 服务正常（HTTP $HTTP_STATUS）"
else
    error "❌ Next.js 服务异常（HTTP $HTTP_STATUS），查看日志：pm2 logs lifeos"
fi

log "测试 /api/agents/status API..."
API_STATUS=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/api/agents/status)
API_BODY=$(curl -s http://localhost:3000/api/agents/status | head -c 200)
log "   HTTP $API_STATUS → $API_BODY"

log ""
log "============================================"
log "✅ 部署完成！"
log "============================================"
log ""
log "🌐 访问地址： https://ai.lifesys.top"
log "📁 安装目录： $INSTALL_DIR"
log "🔧 进程管理： pm2 status / pm2 logs lifeos / pm2 reload lifeos"
log "🔄 后续更新： cd $INSTALL_DIR && git pull && npm run build && pm2 reload lifeos"
log ""
