# AFTERIMAGE — 摄影作品集

交互式摄影长廊的静态网站代码。支持照片带连续流动、鼠标展开、惯性拖动、键盘浏览，以及打开照片后的滚轮切换。

## 本次同步范围

仅包含 HTML、CSS、JavaScript 和照片目录元数据。**97 张照片及其缩略图均未上传，不公开发布照片，也未启用 GitHub Pages。**

`docs/photos.js` 保存中文标题、精选标记、尺寸及相对资源路径，不包含照片图像。缺少本地图片时，画廊无法显示照片。

## 本地预览

在本地私有副本中，将已获授权使用的照片资源放到 `docs/selected/`，文件名与 `docs/photos.js` 中的 `src`、`thumb` 一致，然后运行：

```sh
python -m http.server 8080 --directory docs
```

浏览器打开 `http://localhost:8080`。

## 检查

需要 Node.js：

```sh
node --test layout.test.mjs motion.test.mjs
```

## 发布

当前仓库仅用于代码同步。以后如明确决定公开照片，可配置 GitHub Pages 从 `main` 分支的 `/docs` 发布。GitHub Pages 上的图片资源会公开可访问，不能借由隐藏链接来保护照片。
