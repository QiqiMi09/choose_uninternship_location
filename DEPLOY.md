# 部署上线指南（面向国内用户）

这是一个 **纯前端静态页**，部署后你会得到一个 **https 链接**，贴到小红书主页即可。

---

## 部署前先打包

在项目目录执行：

```bash
npm run build
```

会生成 `dist/` 文件夹，**线上用的就是这一整个文件夹**。

本地可先检查：

```bash
npm run preview
```

---

## 方案怎么选？

| 方案 | 国内打开速度 | 难度 | 适合 |
|------|--------------|------|------|
| **腾讯云 Webify / 静态托管** | 快 | 中 | 主力用户在国内（推荐） |
| **阿里云 OSS 静态网站** | 快 | 中 | 已有阿里云账号 |
| **Vercel** | 一般，有时慢 | 低 | 想最快上线试一遍 |
| **Gitee Pages** | 较快 | 低 | 代码在 Gitee、不想买云 |

> **备案说明**：用平台送的二级域名（如 `xxx.vercel.app`、`xxx.tcloudbaseapp.com`）一般 **不用自己备案**。若绑定自己的 `.cn` 域名并放在国内服务器，通常需要 **ICP 备案**。

---

## 方案 A：Vercel（最快，约 10 分钟）

适合先上线试链接；国内访问可能不如国内云稳定。

1. 把项目推到 **GitHub**（私有仓库也可以）。
2. 打开 [vercel.com](https://vercel.com)，用 GitHub 登录。
3. **Add New Project** → 选中 `choose_uninternship_location` 仓库。
4. 保持默认：Build Command = `npm run build`，Output = `dist`。
5. 点 **Deploy**，等 1～2 分钟。
6. 得到链接，形如：`https://choose-uninternship-location.vercel.app`

项目里已包含 `vercel.json`，刷新子页面（如 `/compare`）不会 404。

---

## 方案 B：腾讯云 Webify（国内访问推荐）

1. 登录 [腾讯云控制台](https://console.cloud.tencent.com/)。
2. 搜索 **Webify** 或 **云开发 CloudBase** → **静态网站托管** / **Web 应用托管**。
3. 新建应用 → 选择 **从本地上传** 或 **连接 GitHub**。
4. 若本地上传：先在本机 `npm run build`，把 **`dist` 目录里所有文件** 上传（不是上传整个项目）。
5. 若用 Git：构建命令 `npm run build`，发布目录 `dist`。
6. 在控制台开启 **默认域名**（https），复制链接。
7. （可选）在「环境配置」里把 **404 回退到 index.html**（SPA 路由），否则直接打开 `/quiz` 可能报错。

---

## 方案 C：阿里云 OSS 静态网站

1. 开通 [对象存储 OSS](https://oss.console.aliyun.com/)，新建 Bucket（选离你用户近的地域，如华东）。
2. Bucket 设置里开启 **静态网站托管**，默认首页 `index.html`，**404 页也填 `index.html`**。
3. 本机 `npm run build` 后，把 `dist/` 内所有文件上传到 Bucket 根目录。
4. 开启 **CDN 加速**（可选但建议），绑定 Bucket 为源站。
5. 使用 OSS 提供的 **访问域名** 或绑定已备案的自定义域名。

---

## 方案 D：Gitee Pages

1. 把代码推到 **Gitee** 仓库。
2. 本机 `npm run build`，将 `dist/` 内容推到仓库的 `gh-pages` 分支，或使用 Gitee Pages 的部署脚本。
3. 仓库 → **服务** → **Gitee Pages** → 启动，选对应分支/目录。
4. 使用分配的 `xxx.gitee.io` 域名。

注意：需在 Pages 设置中支持 SPA 时把 404 指向 `index.html`（视 Gitee 当前能力而定）。

---

## 上线后：小红书怎么用

1. 复制你的 **https 链接**（不要用 http）。
2. 小红书 → **编辑资料** → **网址** / 或发笔记时在 **置顶评论** 写「自测链接：xxx」。
3. 建议发一条笔记介绍，封面写「8 题 / 2 分钟 / 总部% vs 地办%」，正文放链接。
4. 自己用手机 **4G（别只用 WiFi）** 点开测一遍速度和排版。

---

## 常见问题

**Q：改完文案要怎么更新？**  
改代码 → 本地 `npm run build` → 重新上传 `dist` 或在 Vercel/Git 上重新 Deploy。

**Q：`/compare` 打开是空白？**  
说明托管没配 SPA 回退，把 404 指向 `index.html`（Vercel 已配好）。

**Q：字体发虚或加载慢？**  
像素字体从 CDN 加载，国内一般可用；若慢可把字体文件下载到 `public/fonts/` 再改 `style.css` 里的路径。

---

## 你需要准备

- 一个代码托管账号（GitHub / Gitee）或腾讯云/阿里云账号
- 无需服务器、数据库（本项目是纯静态）
