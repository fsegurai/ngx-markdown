---
label: What's New in 22.3.0
description: Release notes for @fsegurai/ngx-markdown 22.3.0, with incremental updates for renderedHtml and the opt-in renderedPostprocess.
order: 4
tags: [ "getting-started", "release-notes" ]
keywords: [ "22.3.0", "changelog", "renderedHtml", "renderedPostprocess", "incremental", "postprocess" ]
---

# What's New in 22.3.0

Released 2026-12-07. Angular `^22` and `marked ^18`, as 22.2.0. The full list is in the
[CHANGELOG](https://github.com/fsegurai/ngx-markdown/blob/main/CHANGELOG.md).

> **Upgrading from 22.2:** nothing to do. The incremental update of `renderedHtml` is automatic, and the new option is
> opt-in. Coming from 22.0, read the [22.1 migration guide](../guides/migrating-from-22-0.md) first: `src` loads with
> `fetch`.

## New features

| Feature | In short | Read more |
|---------|----------|-----------|
| Incremental `[renderedHtml]` | A new `renderedHtml` for the next state of a note updates the element incrementally, as a new `data` does: unchanged top-level blocks keep their DOM nodes and `ready` lists only the replaced ones (`incremental: true`). | [Markdown Component](../features/markdown-component.md#already-rendered-html-renderedhtml) |
| `[renderedPostprocess]` | Opt-in (default `false`): runs the `postprocess` hooks of the plugins on `renderedHtml`, before the sanitizer. | [Markdown Component](../features/markdown-component.md#already-rendered-html-renderedhtml) |

New exports: `ParseOptions.renderedPostprocess` and the `renderedPostprocess` input of `MarkdownComponent`.

## Earlier releases

22.2.0 added the DOM-free `@fsegurai/ngx-markdown/core` entry point, `withKatex({ lazy })`, `[renderedHtml]` and the
`MarkdownReadyEvent` payload of `ready`. See the [DOM-free Entry Point](core-entry-point.md) and the
[CHANGELOG](https://github.com/fsegurai/ngx-markdown/blob/main/CHANGELOG.md).
