# Kio · 个人网站

薛嘉帅（Kio）的个人主页与写作站点，基于 Astro 5 构建，部署在 GitHub Pages：
<https://xuejiashuai0629.github.io/>

## 页面

- `/` 首页：hero、Now、产品占位、近况、社交入口
- `/products/` 产品陈列（等待填入真实产品）
- `/blog/` 文章列表与文章详情（Markdown 放在 `src/content/posts/`）
- `/about/` 关于
- `/archive/` 归档

## 本地开发

```bash
pnpm install
pnpm dev          # http://localhost:4321
pnpm build        # 产物输出到 dist/
pnpm preview      # 预览 dist/
```

## 修改内容

- 站点信息、导航、社交链接：`src/config.ts`
- 首页文案：`src/pages/index.astro`
- 产品页：`src/pages/products.astro`
- 关于页：`src/pages/about.astro`
- 博客文章：在 `src/content/posts/` 新建 `.md`，frontmatter 参考 `src/content/config.ts`
- 生成分享图：`node scripts/make-og.mjs`

## 部署

推送到 `main` 后，GitHub Actions（`.github/workflows/deploy.yml`）自动执行 `pnpm build` 并发布到 GitHub Pages。

## 致谢

主题基于 [Fuwari](https://github.com/saicaca/fuwari)（MIT），页面结构与视觉已针对 Kio 重做。
