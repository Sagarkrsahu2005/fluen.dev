---
title: Registry API
description: The shadcn-compatible JSON endpoints behind every install command.
status: published
tags: [api]
section: Reference
order: 5
---

## Registry index

`GET /api/registry` returns every installable component in the [shadcn registry format](https://ui.shadcn.com/docs/registry). An item is installable when it is published, free, written by Fluen, MIT licensed, and has source.

## Registry item

`GET /api/registry/<name>.json` returns one item with two files: the component source and its MIT license. Each item lists its `dependencies` and, under `meta`, its license, source and version. Unknown or non-installable names return 404.
