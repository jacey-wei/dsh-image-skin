# dsh-image-skin

A client-only DeepSeek Harness plugin that turns one local image into a restrained, adaptive interface skin while preserving the original Harness layout and typography.

## Features

- Local PNG, JPEG, and WebP upload (up to 12 MB)
- Deterministic palette and light/dark mode analysis in the browser
- Subject-side and focal-point controls
- Adjustable reading veil and glass strength
- Harness Theme API integration for semantic colors
- Image blobs in IndexedDB; versioned settings in localStorage
- Exact reset of plugin-owned theme overrides and runtime styles

Images never leave the browser. This MVP does not call a remote outpainting or vision service.

## Install

```bash
npx @deepseek-ai/dsh plugin --profile web add github:jacey-wei/dsh-image-skin
```

Restart the web profile, then open **Settings → Image Skin**.

## Develop

```bash
pnpm install
pnpm test
pnpm typecheck
pnpm build
```

Install the local build into the web profile:

```bash
npx @deepseek-ai/dsh plugin --profile web add ./dsh-image-skin
```

## Architecture

```text
upload -> local pixel analysis -> preview -> Theme API + scoped runtime CSS
                                      \-> IndexedDB image + localStorage metadata
```

The Host entry is intentionally empty. `src/client/index.tsx` owns the plugin lifecycle, `image-analyzer.ts` derives the palette, `theme-tokens.ts` compiles semantic Harness tokens, and `skin-runtime.ts` applies the background layer without changing font sizes, spacing, radii, or component geometry.

## Attribution

The plugin scaffold and Harness integration pattern are based on [oil-oil/dsh-theme](https://github.com/oil-oil/dsh-theme), used under its MIT License. The image-skin implementation is a separate adaptation.

## License

MIT
