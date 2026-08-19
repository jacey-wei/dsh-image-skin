# dsh-image-skin

一个纯客户端的 DeepSeek Harness 图片换肤插件：上传一张本地图片，自动生成克制的背景、语义配色和毛玻璃材质，同时保留 Harness 原有布局与字号。

## 功能

- 支持 PNG、JPEG、WebP，最大 12 MB
- 在浏览器本地稳定提取色调并判断浅色/深色阅读模式
- 可调整主体左右位置与画面焦点
- 可调整阅读遮罩和毛玻璃强度
- 通过 Harness Theme API 覆盖语义颜色
- 图片 Blob 存 IndexedDB，版本化设置存 localStorage
- 一键恢复插件启用前的主题与样式

图片不会上传到第三方。本 MVP 暂不调用远程扩图或视觉服务。

## 安装

```bash
npx @deepseek-ai/dsh plugin --profile web add github:jacey-wei/dsh-image-skin
```

重启 Web Profile，然后打开“设置 → 图片皮肤”。

## 开发与验证

```bash
pnpm install
pnpm test
pnpm typecheck
pnpm build
```

本地安装：

```bash
npx @deepseek-ai/dsh plugin --profile web add ./dsh-image-skin
```

## 实现链路

```text
上传 -> 本地像素分析 -> 即时预览 -> Theme API + 可撤销运行时 CSS
                                  \-> IndexedDB 图片 + localStorage 元数据
```

Host 入口保持为空。`src/client/index.tsx` 管理插件生命周期；`image-analyzer.ts` 提取配色；`theme-tokens.ts` 生成 Harness 语义变量；`skin-runtime.ts` 只负责背景、阅读遮罩与材质，不修改字体、字号、间距、圆角和组件尺寸。

## 致谢

插件脚手架和 Harness 接入方式基于 MIT 许可的 [oil-oil/dsh-theme](https://github.com/oil-oil/dsh-theme)；图片换肤能力为独立改造。

## License

MIT
