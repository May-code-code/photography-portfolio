# AFTERIMAGE — 摄影作品集

网站代码位于 `docs/`，照片及作品信息由 Sanity 管理，后台源代码位于 `studio/`。

照片后台：https://afterimage-6h313hua.sanity.studio/

## 更新照片

1. 登录后台，在“全部摄影作品”新增或修改照片、名称和精选标记，点击 Publish。
2. 在“照片带与展示顺序”添加作品、拖动排序，或移除条目以隐藏作品，再点击 Publish。
3. 刷新网站查看结果；CDN 缓存可能造成短暂延迟。更新照片不需要重新部署代码。

## 部署网站

网站为静态 HTML/JS，无需构建或安装依赖，发布目录为 `docs`。

GitHub Pages：Settings → Pages → Deploy from a branch → `main` / `/docs` → Save。本次代码同步不自动启用 Pages。

其他托管服务同样将 `docs` 作为发布目录。新增域名后，需要在 Sanity 项目的 API → CORS origins 中添加准确的站点来源；只读前台不需要 Allow credentials。

已配置 https://may-code-code.github.io 和 http://localhost:8080。前台不需要 API 密钥。

## 本地预览和测试

```sh
python -m http.server 8080 --directory docs
node --test layout.test.mjs motion.test.mjs
```

打开 http://localhost:8080。

## 维护后台代码

需要 Node.js 22.12 或更新版本。在 `studio` 中复制 `.env.example` 为 `.env`，然后运行：

```sh
npm ci
npx sanity login
npx sanity exec check-structure.ts
npm run deploy
```

项目：`6h313hua`，数据集：`production`。只有授权账户能编辑和部署后台。

## 内容读取

`docs/content.mjs` 读取 Sanity 已发布相册；缩略图和大图由 Sanity CDN 提供。`docs/photos.js` 是同步时的 97 张作品快照，仅在内容请求失败时使用，因此服务异常时可能显示旧作品。正常情况下以后台内容为准。仓库不需要存放照片文件。

保留每秒 25 像素自动流动、悬停暂停、滚轮和拖动浏览，以及图片下方名称和精选标记。后台已修复中文菜单缺失节点 ID 的问题。
