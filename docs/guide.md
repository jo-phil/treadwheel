# Quickstart

This guide explains how to seal plaintext using the CLI and integrate a widget
to unseal it in a web application. For advanced usage, see the more in-depth
pages on [CLI](/cli), [Widget](/widget), and [JavaScript API](/api).

## Prerequisites

### Node.js

- Node.js 22 or later.

### Browser

- A secure context (HTTPS or localhost) for the Web Crypto API.
- ES2020 support, including BigInt.
- ESM Web Worker support (not required if you use the provided CDN bundle or
  bundle the worker as an IIFE).

## Installation

::: code-group

```bash [npm]
npm i treadwheel
```

```bash [pnpm]
pnpm add treadwheel
```

```bash [yarn]
yarn add treadwheel
```

```bash [bun]
bun add treadwheel
```

:::

::: tip
You may skip the installation if you use the CLI without permanent installation
(e.g., via `npx` or `bunx`) and load the widget module from a CDN.
:::

## Sealing plaintext

Use the `treadwheel seal` command to seal plaintext:

::: code-group

```bash [npm]
npx treadwheel seal "Hello, World!"
```

```bash [pnpm]
pnpm treadwheel seal "Hello, World!"
```

```bash [yarn]
yarn treadwheel seal "Hello, World!"
```

```bash [bun]
bunx treadwheel seal "Hello, World!"
```

:::

This outputs a Base64URL-encoded envelope containing the time-lock puzzle and
encrypted payload, which can be used for the `envelope` attribute of the widget.

::: tip
The puzzle's difficulty can be adjusted with the `--time` option. See the
[CLI Reference](/cli) for details.
:::

## Widget integration

### Importing the widget

To allow visitors to unseal the envelope on your website, register the
`<treadwheel-widget>` element by importing the `treadwheel/widget` module:

```javascript
import 'treadwheel/widget';
```

Alternatively, use a script tag to load it from a CDN:

```html-vue
<script type="module" src="https://cdn.jsdelivr.net/npm/treadwheel@{{ $version }}/dist/treadwheel-widget.min.js"></script>
```

### Using the widget

Add a `<treadwheel-widget>` element with the envelope to your HTML document:

```html
<treadwheel-widget
  envelope="tw__AgEAAAEAAAAdAAAAAAAD0JDP0xv5SdoC3-cuBvgm4Zlx1r49bjjXAtjhytleE44hxipVtUDI2BVzlwH8seTLoQZLgKULNWgP7guZsiDvB1Zufg6t9FN3-_xerZqmnaab4VS8pkA0okQC-3mVCsmSYE0TIIX7TsQo8DVRe7pTe30zTgi18FIvuBz1B7pHjcr8pSmvTbWTpG3cLL87Jw5Cwj0ujq56sApjjdGApztfYUzOqyhlsp3Lnme_-EdHiM_wPpSeFagi7XBVOxNFg5juyOBovj4O1p5Gme3QYap68ZcpsOT-QZOjwoOXh3fwmYOoSMUO5D_niqzmj5EEe9QK_grnsBFM-cWSmEAF8USJL7Q3AmYOk8Y5FUu-4Kh-snb2zuNxFYvNVqrWcJz60WKvZzDv3ATM6qMbJmLUugQQXeUnQEsHkjXNiUErR2EHk68Cf-fYSx4V-t9z3so"
></treadwheel-widget>
```

---

<treadwheel-widget envelope="tw__AgEAAAEAAAAdAAAAAAAD0JDP0xv5SdoC3-cuBvgm4Zlx1r49bjjXAtjhytleE44hxipVtUDI2BVzlwH8seTLoQZLgKULNWgP7guZsiDvB1Zufg6t9FN3-_xerZqmnaab4VS8pkA0okQC-3mVCsmSYE0TIIX7TsQo8DVRe7pTe30zTgi18FIvuBz1B7pHjcr8pSmvTbWTpG3cLL87Jw5Cwj0ujq56sApjjdGApztfYUzOqyhlsp3Lnme_-EdHiM_wPpSeFagi7XBVOxNFg5juyOBovj4O1p5Gme3QYap68ZcpsOT-QZOjwoOXh3fwmYOoSMUO5D_niqzmj5EEe9QK_grnsBFM-cWSmEAF8USJL7Q3AmYOk8Y5FUu-4Kh-snb2zuNxFYvNVqrWcJz60WKvZzDv3ATM6qMbJmLUugQQXeUnQEsHkjXNiUErR2EHk68Cf-fYSx4V-t9z3so">
</treadwheel-widget>
