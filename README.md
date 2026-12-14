# xiaochen 的个人主页

采用 **暮霞烟火（Twilight Spark）** 深色氛围壁纸 + 通透毛玻璃视觉风格，配有轻盈暮霞花瓣与暖金星火飘落动效，基于 `React 18 + Vite + TypeScript + Tailwind CSS` 构建，内置 GitHub Actions 自动部署工作流，可直接挂载到 `github.io`。

## 功能模块

- **首页 (`/`)**：Bento 个人仪表盘（个人简介、精选项目切换主推卡、全栈技术域四宫格、精选项目速览）
- **技术 (`/tech`)**：全栈技术栈图谱（支持按前端 / 后端 / 数据 / 工程化筛选）与工程实践原则
- **项目 (`/projects`)**：项目作品集，支持分类筛选与点击弹窗查看项目亮点与源码/预览链接
- **博客 (`/blog`)**：已预留导航入口与「建设中」占位页，后续可直接接入 Markdown 文章

## 快速修改个人资料

所有个人信息、GitHub/邮箱链接、技术栈和项目数据都集中在：

- `src/data/site.ts`

编辑该文件即可替换成你的真实内容，无需改动页面组件。

## 本地开发与构建

```bash
npm install
npm run dev      # 启动本地开发预览
npm run build    # 构建生产包（自动生成 dist/404.html 兼容 SPA 路由）
```

## 部署到 GitHub Pages (`github.io`)

1. 在 GitHub 创建一个 **Public** 仓库，推荐直接命名为 `<你的GitHub用户名>.github.io`（例如 `xiaochen.github.io`）。
2. 在本地执行：
   ```bash
   git init
   git branch -M main
   git add .
   git commit -m "feat: init xiaochen personal site"
   git remote add origin https://github.com/<你的GitHub用户名>/<仓库名>.git
   git push -u origin main
   ```
3. 打开 GitHub 仓库的 **Settings → Pages**，在 **Build and deployment → Source** 选择 **GitHub Actions**。
4. 等待 Actions 跑完后即可访问 `https://<你的GitHub用户名>.github.io`（工作流会自动识别 `<用户名>.github.io` 根路径或普通项目仓库子路径）。
