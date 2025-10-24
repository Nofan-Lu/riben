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

### 2.2 无 sudo 权限环境设置

在没有 sudo 权限的环境中，请按照以下步骤操作：

> **注意**：在没有 sudo 权限的环境中，您需要联系系统管理员安装系统级软件包（如 Nginx）。以下说明假设您已经可以访问 Node.js 和基本工具。

```bash
# 验证 Node.js 和 npm 是否已安装
node -v
npm -v

# 如果需要安装特定版本的 Node.js，可以使用 nvm（Node Version Manager）
# 下载并安装 nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.3/install.sh | bash
# 重启终端或执行
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"  # 加载 nvm
# 安装 Node.js 18
nvm install 18
# 使用安装的版本
nvm use 18

# 安装 pnpm（无需 sudo 权限）
npm install -g pnpm --prefix ~/.npm-global
export PATH=~/.npm-global/bin:$PATH

# 安装本地 Nginx（可选，如果系统管理员未安装）
# 注意：没有 sudo 权限，您只能使用反向代理或静态文件服务替代方案
```

### 2.3 环境检查

在服务器上运行以下命令检查环境：

```bash
# 检查 Node.js 版本
node -v

# 检查 npm 版本
npm -v

# 检查 pnpm 版本（如果没有则安装）
pnpm -v || npm install -g pnpm --prefix ~/.npm-global

# 检查 Nginx 是否安装
nginx -v  # 如果没有安装，请联系系统管理员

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

## 4. 静态文件部署（无 sudo 权限）

由于没有 sudo 权限，您无法直接配置系统 Nginx 服务。以下是替代方案：

### 4.1 使用用户级 Web 服务器

您可以使用 Node.js 提供的轻量级 HTTP 服务器来托管静态文件：

```bash
# 构建项目后
cd dist/static

# 使用 Python 内置服务器（适用于测试）
python -m http.server 8080

# 或者使用 http-server npm 包（推荐）
npm install -g http-server --prefix ~/.npm-global
export PATH=~/.npm-global/bin:$PATH
http-server -p 8080
```

### 4.2 联系系统管理员配置 Nginx

准备以下配置文件内容，提供给系统管理员：

```nginx
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;  # 替换为您的域名或服务器IP
    
    # 访问日志配置
    access_log /var/log/nginx/project-name-access.log;
    error_log /var/log/nginx/project-name-error.log;
    
    # 根目录指向您的项目构建输出目录
    root /home/your-username/project/dist/static;  # 使用您的用户名和实际路径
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

### 4.3 部署文件

将构建好的文件保持在您的用户目录中：

```bash
# 确保文件在您的用户目录中
mkdir -p ~/project/dist

# 如果需要复制到其他位置，在您的用户目录内操作
cp -r dist/* ~/project/dist/

# 设置正确的文件权限（在您的用户目录内）
chmod -R 755 ~/project/dist/
```

## 5. 启用 HTTPS（安全推荐）

由于没有 sudo 权限，您无法直接在服务器上配置 HTTPS。以下是替代方案：

### 5.1 使用反向代理或负载均衡器

联系系统管理员，让他们在前端配置 HTTPS：

1. 系统管理员在负载均衡器或反向代理层面配置 SSL 证书
2. 您的应用继续通过 HTTP 在内部端口运行
3. 所有外部流量通过 HTTPS 访问，然后被代理到您的应用

### 5.2 使用平台提供的 HTTPS

如果您使用的是托管平台（如 Vercel、Netlify、GitHub Pages），它们通常会自动提供 HTTPS 支持。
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
   - 检查您的 HTTP 服务器是否正在运行
   - 检查端口是否被占用：`lsof -i :8080`（替换为您使用的端口）
   - 检查防火墙设置（联系系统管理员）

2. **404 错误**
   - 确保构建文件位于正确的目录
   - 验证文件路径是否正确
   - 检查 React Router 配置是否正确

3. **样式或脚本加载失败**
   - 检查文件路径和权限
   - 验证构建过程中是否有错误
   - 检查浏览器控制台错误信息

4. **多语言功能不工作**
   - 确保语言文件已正确构建
   - 检查 useLanguage 钩子的实现

### 10.2 日志管理

```bash
# 对于 http-server，查看终端输出
# 如果使用自定义日志，可以在启动时指定
http-server -p 8080 --log-headers

# 检查构建过程日志
# 重新运行构建命令，查看详细输出
npm run build -- --verbose
```

## 11. 自动部署（CI/CD）

### 11.1 使用 GitHub Actions 自动部署

创建 `.github/workflows/deploy.yml` 文件，适配无 sudo 权限环境：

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
        target: "/home/${{ secrets.SERVER_USERNAME }}/project/dist/"  # 使用用户目录
    
    - name: Restart application
      uses: appleboy/ssh-action@master
      with:
        host: ${{ secrets.SERVER_HOST }}
        username: ${{ secrets.SERVER_USERNAME }}
        key: ${{ secrets.SERVER_SSH_KEY }}
        script: |
          # 假设使用 http-server 并通过 PM2 管理进程
          # 确保已安装 pm2
          # npm install -g pm2 --prefix ~/.npm-global
          # export PATH=~/.npm-global/bin:$PATH
          cd ~/project/dist/static
          pm2 reload frontend-app || pm2 start http-server --name "frontend-app" -- -p 8080
```

## 12. 维护与更新

1. **定期更新依赖**：
   ```bash
   # 在您的项目目录中
   pnpm update  # 更新所有依赖
   # 或
   pnpm outdated  # 查看过期依赖
   pnpm update package-name  # 更新特定依赖
   ```

2. **监控网站性能**：使用工具如 New Relic、Datadog 或 Google Analytics

3. **备份配置文件**：
   ```bash
   # 备份您的用户目录中的配置
   cp ~/project/config.js ~/backups/
   ```

4. **使用 PM2 管理进程**（推荐无 sudo 环境）：
   ```bash
   # 安装 PM2
   npm install -g pm2 --prefix ~/.npm-global
   export PATH=~/.npm-global/bin:$PATH
   
   # 启动应用
   cd ~/project/dist/static
   pm2 start http-server --name "frontend-app" -- -p 8080
   
   # 查看状态
   pm2 status
   
   # 重启应用
   pm2 restart frontend-app
   
   # 开机自启（无 sudo 权限下的有限支持）
   pm2 startup user
   pm2 save
   ```

## 13. 注意事项

1. 生产环境中禁用 React DevTools 和开发警告
2. 确保敏感信息不会硬编码在前端代码中
3. 定期更新 SSL 证书
4. 监控服务器资源使用情况
5. 考虑使用负载均衡以提高可用性（高流量网站）

---

本部署指南提供了多种部署方式和详细的配置说明，根据您的具体需求和环境选择最合适的部署方案。如有任何问题，请参考相关文档或寻求专业支持。