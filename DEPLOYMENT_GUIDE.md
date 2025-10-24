# React + TypeScript 前端项目部署指南

本指南提供了详细的步骤，帮助您将日本公司前端项目部署到生产服务器上。指南包含了多种部署方式、环境配置、性能优化以及故障排除方法。

## 1. 项目概述

本项目是一个基于 React 18、TypeScript 和 Vite 的现代化前端应用，具有以下特点：
- 使用 Tailwind CSS 进行样式管理
- 集成 React Router 进行路由管理
- 支持多语言切换功能
- 使用 Framer Motion 实现动画效果
- 使用 Recharts 提供数据可视化

## 2. 准备工作

### 2.1 服务器要求

- **操作系统**：Linux (Ubuntu 20.04+/CentOS 8+) 或 Windows Server
- **Node.js**：v16.0 或更高版本（推荐 v18 LTS）
- **包管理器**：npm 或 pnpm（项目默认使用 pnpm）
- **Web 服务器**：Nginx（推荐）或 Apache
- **防火墙**：开放 80/443 端口

### 2.2 Ubuntu 环境特定设置

以下是在 Ubuntu 系统上安装和配置所需环境的详细步骤：

```bash
# 更新系统包
sudo apt update && sudo apt upgrade -y

# 安装必要的工具包
sudo apt install -y git curl wget build-essential

# 安装 Node.js（使用 NodeSource 仓库安装 Node.js 18）
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# 验证 Node.js 和 npm 版本
node -v
npm -v

# 安装 pnpm
npm install -g pnpm

# 安装 Nginx
sudo apt install -y nginx

# 配置防火墙，允许 SSH、HTTP 和 HTTPS 流量
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw enable

# 检查 Nginx 服务状态
sudo systemctl status nginx
```

### 2.3 环境检查

在服务器上运行以下命令检查环境：

```bash
# 检查 Node.js 版本
node -v

# 检查 npm 版本
npm -v

# 检查 pnpm 版本（如果没有则安装）
pnpm -v || npm install -g pnpm

# 检查 Nginx 是否安装
nginx -v || apt-get install nginx  # Ubuntu/Debian
# 或
yum install nginx  # CentOS/RHEL

## 3. 构建项目

### 3.1 克隆代码

```bash
# 从代码仓库克隆（示例）
git clone your-repository-url project-name
cd project-name
```

如果无法直接在服务器上克隆，可以在本地构建后上传。

### 3.2 安装依赖

本项目使用 pnpm 作为包管理器，构建前需要安装依赖：

```bash
# 使用 pnpm 安装依赖
pnpm install

# 如果使用 npm
npm install
```

### 3.3 构建项目

执行构建命令生成生产环境代码：

```bash
# 使用项目的构建脚本
npm run build

# 或直接使用 pnpm
pnpm build
```

**注意**：根据项目配置，构建输出将位于 `dist/static` 目录，同时会复制 package.json 到 dist 目录并创建 build.flag 文件。

## 4. Nginx 服务器部署（推荐）

### 4.1 创建 Nginx 配置

创建新的 Nginx 配置文件：

```bash
# 创建配置文件
nano /etc/nginx/sites-available/project-name
```

将以下配置内容粘贴到文件中（根据实际情况修改）：

```nginx
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;  # 替换为您的域名或服务器IP
    
    # 访问日志配置
    access_log /var/log/nginx/project-name-access.log;
    error_log /var/log/nginx/project-name-error.log;
    
    # 根目录指向构建输出目录
    root /var/www/project-name/dist/static;
    index index.html;
    
    # 支持 React Router 单页应用
    location / {
        try_files $uri $uri/ /index.html;
        
        # 增加缓存控制
        expires 1d;
        add_header Cache-Control "public, max-age=86400";
    }
    
    # 为 API 请求配置反向代理（如果需要）
    location /api {
        proxy_pass http://localhost:8000;  # 替换为实际的 API 服务地址
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
    
    # 静态资源优化
    location ~* \.(jpg|jpeg|png|gif|ico|css|js)$ {
        expires 7d;
        add_header Cache-Control "public, max-age=604800";
    }
}
```

### 4.2 启用配置并重启 Nginx

```bash
# 创建符号链接启用站点
ln -s /etc/nginx/sites-available/project-name /etc/nginx/sites-enabled/

# 测试 Nginx 配置
nginx -t

# 重启 Nginx 服务
systemctl restart nginx
```

### 4.3 部署文件

将构建好的文件复制到 Nginx 配置中指定的目录：

```bash
# 创建目标目录
mkdir -p /var/www/project-name

# 复制构建文件
cp -r dist/* /var/www/project-name/dist/

# 设置正确的文件权限
chown -R www-data:www-data /var/www/project-name/
chmod -R 755 /var/www/project-name/
```

## 5. 启用 HTTPS（安全推荐）

### 5.1 使用 Let's Encrypt 获取免费 SSL 证书

```bash
# 安装 Certbot
apt-get install certbot python3-certbot-nginx  # Ubuntu/Debian
# 或
yum install certbot python3-certbot-nginx  # CentOS/RHEL

# 获取证书并自动配置 Nginx
certbot --nginx -d your-domain.com -d www.your-domain.com
```

### 5.2 手动配置 HTTPS

如果您已有 SSL 证书，可以手动更新 Nginx 配置：

```nginx
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;
    return 301 https://$host$request_uri;  # 重定向 HTTP 到 HTTPS
}

server {
    listen 443 ssl;
    server_name your-domain.com www.your-domain.com;
    
    # SSL 证书配置
    ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;
    
    # SSL 优化配置
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_prefer_server_ciphers on;
    ssl_ciphers ECDHE-ECDSA-AES128-GCM-SHA256:ECDHE-RSA-AES128-GCM-SHA256;
    ssl_session_timeout 1d;
    ssl_session_cache shared:SSL:10m;
    
    # 其余配置与 HTTP 版本相同
    root /var/www/project-name/dist/static;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

## 6. 容器化部署

### 6.1 使用 Docker 部署

创建 Dockerfile：

```dockerfile
FROM nginx:alpine

# 复制构建文件到 Nginx 默认目录
COPY dist/static /usr/share/nginx/html

# 复制自定义 Nginx 配置
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 暴露端口
EXPOSE 80
EXPOSE 443

# 启动 Nginx
CMD ["nginx", "-g", "daemon off;"]
```

创建 nginx.conf 文件：

```nginx
server {
    listen 80;
    server_name localhost;
    
    root /usr/share/nginx/html;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # API 代理配置
    location /api {
        proxy_pass http://backend:8000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

构建并运行 Docker 容器：

```bash
# 构建镜像
docker build -t project-name-frontend .

# 运行容器
docker run -d -p 80:80 --name project-name-container project-name-frontend

# 使用 docker-compose（推荐）
# 创建 docker-compose.yml 文件
```

创建 docker-compose.yml：

```yaml
version: '3'
services:
  frontend:
    build: .
    ports:
      - "80:80"
    restart: always
    environment:
      - NODE_ENV=production
    # 可选：连接到后端服务
    # depends_on:
    #   - backend
```

使用 docker-compose 启动：

```bash
docker-compose up -d
```

## 7. 其他部署选项

### 7.1 使用 Vercel 部署

1. 登录 [Vercel](https://vercel.com) 账号
2. 点击「Import Project」导入您的 GitHub/GitLab/Bitbucket 仓库
3. 配置构建设置（默认即可）
4. 点击「Deploy」开始部署
5. 部署完成后获取自动生成的 URL

### 7.2 使用 Netlify 部署

1. 登录 [Netlify](https://www.netlify.com) 账号
2. 点击「New site from Git」
3. 选择您的代码仓库
4. 配置构建命令：`npm run build`
5. 配置发布目录：`dist/static`
6. 点击「Deploy site」开始部署

## 8. 部署后验证

部署完成后，执行以下检查确保一切正常：

1. **访问网站**：在浏览器中访问您的域名或服务器 IP
2. **检查响应状态**：
   ```bash
   curl -I https://your-domain.com
   ```
   确保返回 200 OK
3. **检查页面加载速度**：使用 Lighthouse 或 PageSpeed Insights 分析
4. **测试功能**：验证网站的主要功能，如导航、多语言切换等

## 9. 性能优化建议

### 9.1 静态资源优化

1. **启用 Gzip/Brotli 压缩**：在 Nginx 配置中添加
   ```nginx
   # 启用 Gzip 压缩
   gzip on;
   gzip_comp_level 6;
   gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
   ```

2. **配置浏览器缓存**：已在之前的 Nginx 配置中包含

3. **使用 CDN**：考虑将静态资源托管在 CDN 上
   ```nginx
   location ~* \.(jpg|jpeg|png|gif|ico|css|js)$ {
       proxy_pass https://your-cdn.com;
   }
   ```

### 9.2 服务器优化

1. **增加 Nginx worker 进程**：
   ```nginx
   worker_processes auto;
   ```

2. **调整连接数**：
   ```nginx
   events {
       worker_connections 4096;
       multi_accept on;
   }
   ```

## 10. 故障排除

### 10.1 常见问题与解决方案

1. **网站无法访问**
   - 检查服务器防火墙是否开放相应端口
   - 验证 Nginx 服务是否正在运行：`systemctl status nginx`
   - 检查 Nginx 错误日志：`tail -f /var/log/nginx/error.log`

2. **404 错误**
   - 确保 Nginx 配置中的 root 路径正确
   - 验证构建文件是否已正确复制到目标位置
   - 检查 React Router 配置是否正确

3. **样式或脚本加载失败**
   - 检查文件路径和权限
   - 验证构建过程中是否有错误

4. **多语言功能不工作**
   - 确保语言文件已正确构建
   - 检查 useLanguage 钩子的实现

### 10.2 日志管理

```bash
# 查看 Nginx 访问日志
tail -f /var/log/nginx/project-name-access.log

# 查看 Nginx 错误日志
tail -f /var/log/nginx/project-name-error.log
```

## 11. 自动部署（CI/CD）

### 11.1 使用 GitHub Actions 自动部署

创建 `.github/workflows/deploy.yml` 文件：

```yaml
name: Deploy Frontend

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'pnpm'
    
    - name: Install dependencies
      run: pnpm install
    
    - name: Build project
      run: npm run build
    
    - name: Deploy to server
      uses: appleboy/scp-action@master
      with:
        host: ${{ secrets.SERVER_HOST }}
        username: ${{ secrets.SERVER_USERNAME }}
        key: ${{ secrets.SERVER_SSH_KEY }}
        source: "dist/*"
        target: "/var/www/project-name/dist/"
    
    - name: Restart Nginx
      uses: appleboy/ssh-action@master
      with:
        host: ${{ secrets.SERVER_HOST }}
        username: ${{ secrets.SERVER_USERNAME }}
        key: ${{ secrets.SERVER_SSH_KEY }}
        script: systemctl restart nginx
```

## 12. 维护与更新

1. **定期更新依赖**：
   ```bash
   pnpm update  # 更新所有依赖
   # 或
   pnpm outdated  # 查看过期依赖
   pnpm update package-name  # 更新特定依赖
   ```

2. **监控网站性能**：使用工具如 New Relic、Datadog 或 Google Analytics

3. **备份配置文件**：
   ```bash
   cp /etc/nginx/sites-available/project-name /path/to/backup/
   ```

## 13. 注意事项

1. 生产环境中禁用 React DevTools 和开发警告
2. 确保敏感信息不会硬编码在前端代码中
3. 定期更新 SSL 证书
4. 监控服务器资源使用情况
5. 考虑使用负载均衡以提高可用性（高流量网站）

---

本部署指南提供了多种部署方式和详细的配置说明，根据您的具体需求和环境选择最合适的部署方案。如有任何问题，请参考相关文档或寻求专业支持。