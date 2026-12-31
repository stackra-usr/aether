---
name: aether-starter
description: Use when working on an Aether project (starter or user project). Covers packages/example and apps/example patterns.
---

# Aether Starter

Example package and unified app. Framework packages come from `@aether/*`.

## When to use

- Adding domain packages
- Working on the unified app
- Writing `define.*` code in a project

## Structure

```
packages/example/   domain package
apps/example/       unified app
```

## Rules

1. Import from `@aether/core`. Do not copy framework code.
2. Domain logic lives in `packages/*`.
3. The app in `apps/*` wires packages and starts hosts.
4. Same `define.*` code runs on all targets.

## Authoring

```ts
import { define, ok } from "@aether/core";

export const ShippingRule = define.rule({
  owner: "commerce",
  intent: "Free shipping at or above the threshold.",
  run(subtotalCents: number, threshold: number, fee: number) {
    return ok(subtotalCents >= threshold ? 0 : fee);
  },
});
```

## Commands

```bash
pnpm install
pnpm typecheck
pnpm dev
```
