---
title: Registry API
description: Read the public shadcn-compatible Fluen registry.
status: published
tags: [api]
section: Reference
order: 5
---

## Registry index

The public registry index is available at [`/api/registry`](/api/registry). It returns the current eligible component items in the shadcn registry format.

## Registry item

Fetch an individual item at [`/api/registry/{slug}`](/api/registry/kinetic-hero). Only published free components that pass the existing licensing checks are returned. Keep the response contract stable when building clients against this endpoint.
