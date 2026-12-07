# 玄玑历 部署文档

本文是 `xuanji-almanac` 的生产部署说明，覆盖首次配置、日常发布、验证、回滚与排障。项目本身的开发说明见 [README.md](./README.md)。

> 文中出现的服务器地址统一写作 `192.0.2.10`（RFC 5737 文档保留地址），仅作示例；真实地址只存在于 GitHub Secret `ECS_HOST`，仓库里不保存。

## 1. 概览

| 项目 | 值 |
| --- | --- |
| 线上地址 | <http://xuanji.gouxinjie.com> |
| 服务器 | 阿里云 ECS（地址见 Secret `ECS_HOST`，示例 `192.0.2.10`） |
| 站点根目录 | `/var/www/xuanji-almanac/dist` |
| 入口端口 | 80（HTTPS 未启用） |
| 托管方式 | nginx 直接托管静态产物，无 Node 进程 |
| 发布方式 | GitHub Actions（push 到 `main` 自动发布） |
| 代码仓库 | GitHub `gouxinjie/xuanji-almanac`、Gitee `gou-xinjie/xuanji-almanac` |

执行链路：

```
浏览器 ──80──> nginx (server_name 匹配) ──> /var/www/xuanji-almanac/dist
                                               ↑
                                    GitHub Actions 只同步 dist/
```

服务器上只存构建产物，不放源码、不跑 Node 服务。

## 2. 关键文件

| 文件 | 作用 |
| --- | --- |
| `deploy/server_xuanji-almanac.conf` | nginx 站点配置：80 托管 dist、SPA 回退、缓存策略 |
| `.github/workflows/deploy.yml` | CI 发布流水线 |
| `deploy/deploy.sh` | 本地手动发布脚本（CI 不可用时备用） |
| `vite.config.ts` | `base: './'`，本地 dev/preview 固定 3900 |

nginx 配置安装后的路径为 `/etc/nginx/conf.d/server_xuanji-almanac.conf`，日志在 `/var/log/nginx/xuanji-almanac.{access,error}.log`。

## 3. 首次部署

### 3.1 前置条件

1. **DNS**：`xuanji.gouxinjie.com` 的 A 记录指向服务器公网 IP（下文用 `192.0.2.10` 代指），可在本机验证：

   ```bash
   nslookup xuanji.gouxinjie.com 223.5.5.5
   ```

2. **端口**：阿里云安全组入方向放行 `80`；系统防火墙同步放行：

   ```bash
   # firewalld
   firewall-cmd --permanent --add-port=80/tcp && firewall-cmd --reload
   # ufw
   ufw allow 80/tcp
   ```

3. **服务器软件**：nginx 已安装并运行，`rsync` 可用（CI 用它增量同步产物）：

   ```bash
   systemctl is-active nginx
   command -v rsync
   # 缺失时安装：
   # yum install -y rsync        (CentOS / Alibaba Cloud Linux)
   # apt-get install -y rsync    (Debian / Ubuntu)
   ```

   不需要 Node/npm，构建全部在 CI 或本地完成。

### 3.2 部署密钥

生成一对专用密钥，公钥装到服务器，私钥交给 GitHub：

```bash
ssh-keygen -t ed25519 -C "github-actions@xuanji" -f xuanji_deploy -N ""
ssh-copy-id -i xuanji_deploy.pub root@192.0.2.10
```

验证免密登录：

```bash
ssh -i xuanji_deploy root@192.0.2.10 'echo ok'
```

### 3.3 GitHub Secrets

在仓库 `Settings → Secrets and variables → Actions` 添加：

| Secret | 必填 | 说明 |
| --- | --- | --- |
| `ECS_SSH_KEY` | 是 | `xuanji_deploy` 私钥全文，含 `BEGIN` / `END` 两行 |
| `ECS_HOST` | 是 | 服务器公网 IP，workflow 只从这里读取，缺失时发布会直接失败 |
| `ECS_USER` | 否 | 默认 `root` |
| `ECS_PORT` | 否 | 默认 `22` |

私钥只存在于 Secret 中，不要提交到仓库，配置完成后可删除本机副本。

`ECS_USER` 若不是 `root`，该账号需要对 `/etc/nginx/conf.d`、`/var/www/xuanji-almanac` 有写权限，并能免密执行 `systemctl reload nginx`。

### 3.4 触发首次发布

```bash
git push origin main
```

也可以在仓库 Actions 页面选中 `Deploy` → `Run workflow`。

首次运行会自动完成：创建 `/var/www/xuanji-almanac/dist`、上传产物、安装 nginx 配置、`nginx -t` 校验、`systemctl reload nginx`。同时会清理早期 Node 方案留下的 `/etc/nginx/conf.d/xuanji-almanac.conf` 与 `/etc/systemd/system/xuanji-almanac.service`。

## 4. 日常发布

```bash
git push origin main
```

CI 依次执行：

| 步骤 | 内容 |
| --- | --- |
| 检出代码 | `actions/checkout@v4` |
| 安装 Node | Node 20 + npm 缓存 |
| 安装依赖 | `npm ci` |
| 代码检查 | `npm run lint` |
| 构建 | `npm run build`（`tsc -b` + `vite build`） |
| 准备 SSH | 私钥写盘、`ssh-keyscan` 写入 known_hosts |
| 服务器预检 | 校验 `nginx`、`rsync` 存在，建目录，清理旧方案残留 |
| 上传产物 | `rsync -az --delete dist/` → `/var/www/xuanji-almanac/dist/` |
| 安装配置 | `scp` 配置到 `/etc/nginx/conf.d/`，`nginx -t && systemctl reload nginx` |
| 校验 | 请求首页与 `/xiu`，输出状态码 |

并发控制：同一时间只允许一次发布，新的 push 会取消进行中的旧任务。

站点目录 `/var/www/xuanji-almanac` 下只有 `dist/`，仓库源码不会出现在服务器上；另有一份 nginx 配置会被覆盖到 `/etc/nginx/conf.d/`。

## 5. 手动发布（备用）

本地或 CI 不可用时：

```bash
# SSH_TARGET 必填，脚本里不保存服务器地址
SSH_TARGET=root@192.0.2.10 bash deploy/deploy.sh --init   # 首次：构建、上传、安装 nginx 配置、reload、校验
SSH_TARGET=root@192.0.2.10 bash deploy/deploy.sh          # 之后：构建、上传、reload、校验
```

可用环境变量覆盖默认值：`SSH_TARGET`（必填）、`SSH_PORT`、`APP_DIR`、`DOMAIN`。脚本用 `tar` 经 SSH 传输，不依赖服务器上的 `rsync`，Windows Git Bash 下可直接运行。

## 6. 验证

```bash
curl -I http://xuanji.gouxinjie.com/
curl -I http://xuanji.gouxinjie.com/xiu
```

预期结果：

| 检查项 | 预期 |
| --- | --- |
| 首页 | `200`，`Cache-Control: no-cache` |
| `/xiu` 等子路由 | `200`（回退到 `index.html`） |
| `/assets/*.js`、`*.css` | `200`，`Cache-Control: public, max-age=31536000, immutable` |
| `/assets/` 下不存在的文件 | `404` |
| 其他不存在的路径（如 `/nope.js`） | `200`，回退到 `index.html`（SPA 约定） |

页面标题应为 `玄玑历 · 老黄历`。

## 7. 回滚

发布以 `main` 分支为准，回滚同样走提交：

```bash
# 撤销最近一次提交（生成反向提交，保留历史）
git revert HEAD
git push origin main

# 或回到某个已知正常的提交
git checkout <commit> -- .
git commit -m "回滚到 <commit>"
git push origin main
```

push 后 CI 会自动构建并覆盖服务器上的 `dist/`。nginx 配置也在仓库里，回滚提交同样会带回旧配置。

## 8. 配置变更

- **改 nginx 行为**：编辑 `deploy/server_xuanji-almanac.conf` 后 push。服务器上的同名文件每次发布都会被覆盖，直接在服务器上改会被下次发布冲掉。
- **改域名**：同时改 `server_name`、`domain`（`deploy/deploy.sh` 与 workflow 里的 `DOMAIN`）、DNS A 记录，以及 GitHub Secret `ECS_HOST`（若 IP 不变可不改）。
- **同时用 `:3900` 访问**：放开配置里的两行注释并放行安全组 3900：

  ```nginx
  listen 3900;
  listen [::]:3900;
  ```

- **本地端口**：`vite.config.ts` 中 `server` / `preview` 均为 3900、`strictPort: true`；`npm start` 等同 `vite preview`。

## 9. 排障

### 9.1 浏览器自动跳到 `:3900`

早期配置在 80 上返回过 `301 → http://xuanji.gouxinjie.com:3900/`，浏览器会长期缓存 301。服务器现在已不返回该跳转，但客户端仍可能自己改写地址。

- 无痕窗口能打开、普通窗口不行 → 缓存问题
- 清理方式：`chrome://settings/clearBrowserData` 勾选“缓存的图片和文件”；或开发者工具勾选 Disable cache 后 `Ctrl+Shift+R`
- 微信内置浏览器没有单站点清理入口：我 → 设置 → 通用 → 存储空间 → 清理；还不行就换带参数的链接（如 `?v=1`）绕开缓存键，或用“在浏览器打开”

### 9.2 本机解析失败 / 报找不到服务器

若 `nslookup xuanji.gouxinjie.com 223.5.5.5` 返回 `198.18.x.x`，说明 DNS 被代理工具（Clash、AdGuard 等）的 fake-ip 接管。

- 完全退出代理后 `ipconfig /flushdns`
- 或把该域名加入直连规则、关闭 fake-ip
- 或关闭浏览器的“安全 DNS / DoH”
- 用真实 IP 验证链路：`curl.exe -I --resolve xuanji.gouxinjie.com:80:192.0.2.10 http://xuanji.gouxinjie.com/`

### 9.3 手机 / 移动网络打不开

- 分别用 WiFi 与移动数据测试，判断是本地网络还是运营商
- 打开 `http://192.0.2.10`，出现 nginx 的 403 页面说明网络通、只是域名解析问题
- 大陆 ECS 上未备案域名访问 80 可能被运营商拦截，表现为超时或提示页。此时可放开 `listen 3900` 用非 80 端口访问

### 9.4 CI 常见失败

| 报错 | 原因与处理 |
| --- | --- |
| `Permission denied (publickey)` | 公钥未装到服务器，或 `ECS_USER` 与授权账号不一致 |
| `服务器缺少 rsync` | 执行 `yum install -y rsync` 或 `apt-get install -y rsync` |
| `bind() to 0.0.0.0:3900 failed` | 端口被占用：用 `ss -lntp` 找到监听 3900 的进程并停掉；早期 Node 方案可用 `systemctl disable --now xuanji-almanac` |
| `nginx: [emerg] conflicting server name` | 服务器上还有别的配置占用了同一域名，删除旧的 `conf.d` 文件 |
| `nginx -t` 其他语法错误 | 看日志定位行号，修正 `deploy/server_xuanji-almanac.conf` 后重新 push |
| 访问 403 且为 SELinux | `chcon -R -t httpd_sys_content_t /var/www/xuanji-almanac/dist` |

### 9.5 站点内容未更新

1. 确认 Actions 最近一次运行成功
2. 服务器上确认产物时间：`ls -l /var/www/xuanji-almanac/dist/assets | tail`
3. 浏览器强刷（入口 HTML 为 `no-cache`，通常无需清缓存）

## 10. 运维命令

```bash
# 配置校验与热加载
nginx -t && systemctl reload nginx

# 查看是否有人占用端口
ss -lntp | grep ':80'

# 访问日志 / 错误日志
tail -f /var/log/nginx/xuanji-almanac.access.log
tail -f /var/log/nginx/xuanji-almanac.error.log

# 查看产物
ls -l /var/www/xuanji-almanac/dist
```
