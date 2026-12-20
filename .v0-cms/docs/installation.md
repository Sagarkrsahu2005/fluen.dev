---
title: Installation
description: Install a component with the shadcn CLI or copy its source.
status: published
tags: [install]
section: Basics
order: 2
---

## Install with the shadcn CLI

Each free component has a registry URL. Run the command shown on its page:

```bash
npx shadcn add https://fluen-marketplace-build.vercel.app/api/registry/<name>.json
```

The CLI writes `components/fluen/<name>.tsx` and `components/fluen/<name>.LICENSE`, and installs any listed dependencies. Your project needs a `components.json` file. Run `npx shadcn init` first if it has none.

## Copy the source

Open the Manual tab on a component page, copy the source into your project, and install the listed dependencies. Keep the MIT license file with the source.
