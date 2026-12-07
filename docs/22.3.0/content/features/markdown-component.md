---
label: Markdown Component
description: Render Markdown from data, a remote src or projected content with the standalone MarkdownComponent.
order: 1
tags: [ "features", "component" ]
keywords: [ "MarkdownComponent", "data", "src", "transclusion", "ready", "renderedHtml" ]
---

# Markdown Component

`MarkdownComponent` is standalone, `OnPush` and matches three selectors: `ngx-markdown`, `markdown` and the
`[markdown]` attribute (so `<div markdown>` works like a directive).

```html
<markdown [data]="markdown" />
<markdown [src]="'docs/guide.md'" (load)="onLoad($event)" (error)="onError($event)" />
<div markdown [data]="markdown" [inline]="true"></div>
<markdown ngPreserveWhitespaces>
  # Projected content
</markdown>
```

## Where the content comes from

| Source | Input | Notes |
|--------|-------|-------|
| A string | `data` | Wins over `src` when not empty (a one-time warning is logged when both are set). `''` clears the output when no `src` is set. |
| A file | `src` | Fetched with `fetch` (`HttpClient` with `provideMarkdown({ loader: HttpClient })`). A file that is not `.md`/`.markdown` renders as a code block of its extension's language. |
| Projected content | none | Read from the element when neither `data` nor `src` is set; HTML entities are decoded first. |

`data` and `src` are `model()` signals, so you can also two-way bind them.

## What triggers a render

- Only `data`, `src` and `MarkdownService.reload()` render again. The other inputs (`inline`, `katex`, `clipboard`,
  the Prism inputs, `[plugins]`…) are read at render time.
- `mermaidOptions` is the exception: a change re-renders the Mermaid diagrams alone
  (see [Mermaid Diagrams](mermaid.md)).
- The latest request wins: a newer `data`/`src` cancels a pending HTTP request and an unfinished render.

## Events

| Output | Payload | When |
|--------|---------|------|
| `load` | `string` | A `src` was fetched and rendered. |
| `ready` | `MarkdownReadyEvent` | The content and every plugin (highlighting, diagrams) finished. `nodes` lists the top-level nodes the render added or replaced. |
| `error` | `MarkdownError` | The `src` request failed (`MarkdownSourceError`, or `HttpErrorResponse` with `loader: HttpClient`), or parsing/rendering threw. |
| `metadata` | `MarkdownFrontMatter` | With `frontMatter`, before `ready`. |
| `headings` | `MarkdownHeading[]` | Every render, before `ready`. |

### `ready` and the rendered nodes

`ready` (22.2.0) emits `{ nodes, incremental }`, so code that post-processes the rendered HTML (hardening,
enhancements) can walk only what changed instead of diffing the element:

```typescript
onReady({ nodes, incremental }: MarkdownReadyEvent) {
  for (const node of nodes) this.harden(node);
}
```

| Render | `nodes` | `incremental` |
|--------|---------|---------------|
| Whole (the first render, or most of the content changed) | Every top-level node of the element | `false` |
| Incremental update (`provideMarkdown({ incrementalUpdates })`) | The nodes between the first and the last block that changed, as they are in the element | `true` |
| Unchanged content, or a Mermaid-only re-render | none | `true` |

A `(ready)="onReady()"` handler that ignores the value keeps working.

Plugin outputs (`copied`, `copyError`, `mermaidExported`, `mermaidExportError`, `imageClick`, `extendedEvent`) are
described on each plugin page. The full list is in the [API reference](../api/markdown-component.md).

## Already-rendered HTML (`renderedHtml`)

To parse the Markdown elsewhere (a Web Worker running Marked, a server), give the component the HTML it rendered for
`data` (22.2.0):

```html
<markdown [data]="markdown" [renderedHtml]="html" [plugins]="{ katex: true }" />
```

The HTML replaces Marked's output. It goes through the sanitizer (`SANITIZE`, unless `disableSanitizer`), the
`postSanitize` hooks and the `render` hooks of the plugins (KaTeX, Mermaid, Prism, the clipboard buttons...), as
Marked's own output does. The `preprocess` hooks still run on `data`, so `frontMatter` and `metadata` keep working;
Marked, the `postprocess` hooks and the heading ids are skipped, and `headings` emits `[]`. Set `renderedHtml` before the
`data` it renders: like the other rendering inputs, a change of it applies to the next `data`/`src` change. The HTML must
be what Marked would have rendered for that Markdown; it is not checked. See the
[DOM-free entry point](../getting-started/core-entry-point.md) for the worker side.

**Incremental updates (22.3.0).** With `provideMarkdown({ incrementalUpdates })` (the default), a new `renderedHtml` for
the next state of the same note updates the element incrementally, as a new `data` does: the top-level blocks that did
not change keep their DOM nodes, and `ready` lists only the nodes it replaced (`incremental: true`). Before 22.3.0 every
new value rendered the whole note. Switching between `renderedHtml` and Marked's own output renders whole.

**Plugin `postprocess` hooks (`renderedPostprocess`, 22.3.0).** Off by default, so nothing changes. Set
`[renderedPostprocess]="true"` (`ParseOptions.renderedPostprocess`) to run the `postprocess` hooks of the plugins on the
HTML, before the sanitizer, as they run on Marked's output:

```html
<markdown [data]="markdown" [renderedHtml]="html" [renderedPostprocess]="true" />
```

## Long documents

Long content (16 KiB or more) is parsed and sanitized in slices of about 8 ms, large documents (16 KB of HTML or more)
are inserted in three batches, a frame apart, and the plugins work in chunks, so the main thread is not blocked. Nothing needs configuring; for very long pages, the opt-in `contentVisibility` input
lets the browser skip the off-screen blocks. See [Long Documents](../guides/long-documents.md).
