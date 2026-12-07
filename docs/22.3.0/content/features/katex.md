---
label: Math with KaTeX
description: Render $…$ and $$…$$ math while parsing with KaTeX and the withKatex() plugin.
order: 8
tags: [ "features", "plugins", "math" ]
keywords: [ "withKatex", "KaTeX", "LaTeX", "KatexOptions", "lazy", "lazyMargin" ]
---

# Math with KaTeX

Needs the KaTeX CSS, KaTeX itself (the global `katex`, or a `loader`) and the feature:

```typescript
provideMarkdown({ plugins: [withKatex({ throwOnError: false })] });
```

```html
<markdown [src]="'math.md'" katex [katexOptions]="{ errorColor: '#cc0000' }" />
```

## Syntax

| Write | Renders |
|-------|---------|
| `$…$` | Inline math |
| `$$…$$` in a line | Display math |
| `$$` / expression / `$$` on three lines | A display math block |
| `\$` | A literal dollar |

- The opening `$` must start the text or follow whitespace, an opening bracket or quote; the closing `$` must be
  followed by whitespace, punctuation, a closing bracket or quote, or the end. So `costs $5 and $10` stays text.
  `nonStandard: true` also renders `a$x$b`.
- Math is rendered **while parsing**, so `_`, `*` and `\` inside math never become emphasis or escapes.
- Math in code, and inside raw HTML blocks, is left untouched. `\(…\)` and `\[…\]` are not supported.

## Options

`KatexOptions` are the [KaTeX options](https://katex.org/docs/options) plus `nonStandard`, `loader`, `lazy` and `lazyMargin`. `withKatex(options)` sets
defaults; the `katexOptions` input is merged over them. `displayMode` is always set by the delimiters.

## Loading KaTeX on demand (`loader`, 22.1.0)

Instead of the global of the script build, give the feature a `loader`:

```typescript
provideMarkdown({ plugins: [withKatex({ loader: () => import('katex'), throwOnError: false })] });
```

- KaTeX loads in the browser before the first parse it is enabled in: that parse is asynchronous
  (`MarkdownService.parse()` returns a Promise; `<markdown>` and the pipe wait for it), later ones are synchronous.
- It loads once per loader and is kept for the page; a failed load rejects that parse and the next parse loads again.
  A loaded value that is not KaTeX rejects with `ERROR_KATEX_NOT_LOADED`.
- Nothing is loaded on the server.

## Lazy formulas (opt-in)

Rendering every formula while the content is parsed costs a note with many of them a long task. With `lazy` (22.2.0),
a formula is drawn when it comes near the viewport (an `IntersectionObserver`), as `withMermaid({ lazy })` does:

```typescript
provideMarkdown({ plugins: [withKatex({ loader: () => import('katex'), lazy: true })] });
```

```html
<markdown [data]="note" katex [katexOptions]="{ lazy: true, lazyMargin: '50% 0px' }" />
```

| Option | Default | Description |
|--------|---------|-------------|
| `lazy` | `false` | Leave a placeholder per formula; draw it near the viewport. |
| `lazyMargin` | `'100% 0px'` | The observer's `rootMargin` and `scrollMargin` (one viewport above and below). |

- The parse leaves `<span class="ngx-katex-lazy">` (inline) or `<div class="ngx-katex-lazy ngx-katex-display">`
  (display) holding the escaped TeX. A waiting formula also has `ngx-katex-pending` and `aria-busy="true"`; a drawn one
  has `ngx-katex-rendered`. Reserve room with `.ngx-katex-pending { min-height: 1.5em; }`. A custom sanitizer must keep
  those elements and their `class`.
- `ready` emits once the formulas near the viewport are drawn; the others are drawn on scroll.
- A formula the service already drew (same TeX and options) is drawn at once; `beforeprint` draws every waiting one.
- KaTeX is still loaded before the first parse. A formula KaTeX throws on keeps its source text, and the error is logged.
- Incremental updates observe the formulas of the new nodes only. Without `IntersectionObserver`, and on the server,
  the math renders while parsing, as without `lazy`.
- With `macros`, formulas are drawn as they come near the viewport, so a `\gdef` made by one is not seen by the ones
  drawn before it: keep `lazy` off for such content.

## Errors, SSR and security

- With KaTeX's default `throwOnError: true`, an invalid expression stays as source text and the error is logged. With
  `false`, KaTeX renders it in `errorColor`.
- In the browser without the global `katex` (and without a `loader`), the parse fails with `ERROR_KATEX_NOT_LOADED`.
- On the server, math renders only when `katex` is a global there (for example `globalThis.katex = katex`); otherwise
  the browser renders it.
- KaTeX output is inserted **after** sanitizing. Keep `trust` off (the default) for untrusted content, or pass a
  function that trusts only what you allow.
