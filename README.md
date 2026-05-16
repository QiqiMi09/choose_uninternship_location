# 总部还是地办 · 联合国实习自测

H5 小测：10 道题，结果以 **总部% · 地办%** 呈现（相加 = 100%）。

## 本地运行

```bash
cd /Users/qiqi/projects/choose_uninternship_location
npm install
npm run dev
```

浏览器打开终端里显示的地址（一般是 `http://localhost:5173`）。

## 构建上线

```bash
npm run build
npm run preview   # 本地预览打包结果
```

**国内用户部署**：见 [DEPLOY.md](./DEPLOY.md)（腾讯云 / 阿里云 / Vercel / Gitee 步骤 + 小红书挂链接方式）。

## 项目结构

```
src/
  data/questions.js   # 题目
  data/compare.js     # 对照表
  utils/score.js      # 计分与解读
  views/              # 首页 / 答题 / 结果 / 对照表
  router/index.js
```

## 下一步（Step 3–5）

- Step 3：动效、分享海报、再测逻辑优化
- Step 4：对照表补全、文案微调
- Step 5：Vercel 部署 + 小红书物料
