---
title: Theming
description: Change a component's colors, type and motion.
status: published
tags: [design]
section: Guides
order: 3
---

## Colors and type

Components use plain CSS with custom properties at the top of each file. Replace the values with your own tokens. Text inherits your font.

## Reduced motion

Every animated component checks `prefers-reduced-motion`. When it is set, movement stops and state changes still show through color or opacity.
