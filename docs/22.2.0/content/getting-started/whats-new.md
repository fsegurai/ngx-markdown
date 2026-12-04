---
label: What's New in 22.2.0
description: Release notes for @fsegurai/ngx-markdown 22.2.0, with the DOM-free core entry point, lazy KaTeX, renderedHtml and a ready event that lists the rendered nodes.
order: 4
tags: [ "getting-started", "release-notes" ]
keywords: [ "22.2.0", "changelog", "core", "lazy", "renderedHtml", "MarkdownReadyEvent", "Web Worker" ]
---

# What's New in 22.2.0

Released 2026-12-03. Angular `^22` and `marked ^18`, as 22.1.0. The full list is in the
[CHANGELOG](https://github.com/fsegurai/ngx-markdown/blob/main/CHANGELOG.md).

> **Upgrading from 22.1:** nothing to do. Every addition is opt-in, and the only observable change is that the `ready`
> output now carries a value (a `(ready)="onReady()"` handler keeps working). Coming from 22.0, read the
> [22.1 migration guide](../guides/migrating-from-22-0.md) first: `src` loads with `fetch`.

## New features

| Feature | In short | Read more |
|---------|----------|-----------|
| `@fsegurai/ngx-markdown/core` | A DOM-free entry point with the pure helpers (`trimIndentation`, `extractFrontMatter`, the emoji converter, the Mermaid fence, the KaTeX delimiter rules) for a Web Worker. The root re-exports them. | [DOM-free Entry Point](core-entry-point.md) |
| `withKatex({ lazy, lazyMargin })` | Formulas are drawn when they come near the viewport, as `withMermaid({ lazy })` does for diagrams. Eager by default. | [Math with KaTeX](../features/katex.md#lazy-formulas-opt-in) |
| `[renderedHtml]` | Hand the component HTML rendered elsewhere; it still goes through the sanitizer and the plugin hooks. | [Markdown Component](../features/markdown-component.md#already-rendered-html-renderedhtml) |
| `ready` payload | `ready` emits a `MarkdownReadyEvent`: the top-level nodes the render added or replaced. | [Markdown Component](../features/markdown-component.md#events) |

New exports: `MarkdownReadyEvent`, `ParseOptions.renderedHtml`, `KatexOptions.lazy` / `lazyMargin`,
`RenderOptions.katex` / `katexOptions`, and from `@fsegurai/ngx-markdown/core` (also re-exported by the root)
`trimIndentation`, `createEmojiConverter`, `emojiWalkTokens`, `escapeHtml`, `mermaidFenceExtension`,
`renderMermaidFence`, `findKatexInlineStart`, `matchKatexInline`, `matchKatexBlock` and the `KATEX_*_RULE` regular
expressions.

## Documentation

- **Keeping `data-line`, heading ids and `mx-src-*` classes.** A previewer that stamps blocks with attributes needs a
  sanitizer that allows them: a `sanitize` function, or `withDomPurify({ config: { ADD_ATTR: [...] } })`. No new option
  was needed. See [Sanitization](../features/sanitization.md#keeping-source-position-attributes).

## Dependencies

`marked` 18.4.0, `mermaid` 12.4.1 (the Mermaid config types are regenerated: grid layout options, layered edge routing,
line hops), Angular 22.3.2, DOMPurify 3.5.1 (development).
