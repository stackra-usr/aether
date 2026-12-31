---
name: aether
description: Use when working on Aether framework code. Covers define.*, hosts, tooling, and the zero-JS-runtime model.
---

# Aether

Write TypeScript. Ship native. One source. Thin hosts. No JavaScript runtime.

## When to use

- Adding or editing framework packages
- Working on hosts
- Writing or reviewing `define.*` code
- Anything in this repo

## Rules

1. Framework packages live here. User code lives in the starter.
2. `define.*` is the only authoring surface.
3. Hosts contain no product logic.
4. No JavaScript in the shipped runtime.
5. Server-driven UI. Backend owns everything. Hosts only render.

## Structure

```
packages/core/      @aether/core
packages/tooling/   configs
hosts/web/          thin web host
hosts/desktop/      thin desktop host
hosts/mobile/       thin mobile host
docs/               all docs
```

## Authoring

```ts
import { define, ok } from "@aether/core";

export const Rule = define.rule({
  owner: "domain",
  intent: "What it does.",
  run(input: number) {
    return ok(input);
  },
});

export const Page = define.page({
  route: "/path",
  intent: "What it shows.",
  view() {
    return { type: "column", children: [] };
  },
});
```

## Commands

```bash
pnpm typecheck
pnpm build
pnpm test
```

## Docs

Read `docs/proposal.md` and `docs/architecture.md` before making structural changes.
