---
label: DOM-free Entry Point
description: Import the pure helpers of @fsegurai/ngx-markdown from @fsegurai/ngx-markdown/core in a Web Worker, with no Angular and no DOM.
order: 5
tags: [ "getting-started", "worker" ]
keywords: [ "core", "Web Worker", "trimIndentation", "extractFrontMatter", "createEmojiConverter", "mermaidFenceExtension", "matchKatexInline" ]
---

# DOM-free Entry Point

`@fsegurai/ngx-markdown/core` (22.2.0) holds the helpers that need neither Angular nor the DOM, so a Web Worker can
parse Markdown the way `<markdown>` does. The root entry point re-exports the very same functions: an application
that imports from `@fsegurai/ngx-markdown` changes nothing.

```typescript
import {
  trimIndentation,
  extractFrontMatter,
  createEmojiConverter,
  emojiWalkTokens,
  mermaidFenceExtension,
  matchKatexInline,
} from '@fsegurai/ngx-markdown/core';
```

## What it exports

| Export | Is |
|--------|----|
| `trimIndentation(markdown)` | Removes the common leading indentation (what a parse does first). |
| `extractFrontMatter(markdown)` | `{ frontMatter, content }`, as the `frontMatter` plugin strips it. Types `MarkdownFrontMatter`, `MarkdownFrontMatterData`… |
| `createEmojiConverter(joypixels)` | The shortcode converter built from Emoji-Toolkit's `emojiList` (`undefined` without a list). |
| `emojiWalkTokens(convert)` | The Marked `walkTokens` function that converts the `text` tokens, leaving code, links' URLs and raw HTML. |
| `mermaidFenceExtension`, `renderMermaidFence(token)` | The Marked extension that turns a `mermaid` fence into `<div class="mermaid">` with the escaped source. |
| `findKatexInlineStart(src, nonStandard?)`, `matchKatexInline(src, nonStandard?)`, `matchKatexBlock(src)` | The delimiter rules of the KaTeX plugin, as functions returning `{ raw, text, displayMode }`. `KATEX_INLINE_RULE`, `KATEX_INLINE_RULE_NON_STANDARD`, `KATEX_BLOCK_RULE` and `KATEX_INLINE_OPENING_BOUNDARY` are the regular expressions. |
| `escapeHtml(value)` | Escapes `& < > " '`. |

## A parse worker

```typescript
// preview.worker.ts
import { Marked } from 'marked';
import {
  createEmojiConverter, emojiWalkTokens, extractFrontMatter, mermaidFenceExtension, trimIndentation,
} from '@fsegurai/ngx-markdown/core';

const convert = createEmojiConverter(joypixels); // the emoji list your worker loaded
const marked = new Marked(mermaidFenceExtension, convert ? { walkTokens: emojiWalkTokens(convert) } : {});

addEventListener('message', ({ data }: MessageEvent<string>) => {
  const { content } = extractFrontMatter(trimIndentation(data));
  postMessage(marked.parse(content));
});
```

Back in the page, give the HTML to the component with [`[renderedHtml]`](../features/markdown-component.md#already-rendered-html-renderedhtml):
it is sanitized and goes through the plugin hooks like any other output. For math, build a Marked tokenizer extension
on `findKatexInlineStart` / `matchKatexInline` / `matchKatexBlock` and render the formulas on the page (see
[lazy formulas](../features/katex.md#lazy-formulas-opt-in)).

## Guarantee

A bundle of a worker that imports `/core` holds no `@angular/*` and no DOM global. `bun run check:lib-imports` fails
when a file of `lib/core` imports Angular, RxJS, the rest of the library or anything outside of it (only `marked`,
for types).
