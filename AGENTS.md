# Aether

Write TypeScript. Ship native. One source. Thin hosts. No JavaScript runtime.

## What it is

Aether is a TypeScript framework that lowers to Blood. Authors write `define.*` calls. Hosts only render. No JavaScript in the shipped runtime.

## Rules

1. **Framework packages live here.** `@aether/core`, hosts, tooling. User code lives in the starter or a project.
2. **`define.*` is the only authoring surface.** Rules, pages, queries, views. No other patterns.
3. **Hosts contain no product logic.** They render schema trees. Nothing else.
4. **No JavaScript runtime.** Authoring is TypeScript. Output is Blood. Shipped binaries have no JS engine.
5. **Server-driven UI.** Backend owns every route, page, component. Hosts only render.
6. **One source, many targets.** Same `define.*` code runs on web, desktop, mobile.

## Structure

```
packages/
├── core/           @aether/core — define.*, Result, SchemaNode
└── tooling/        typescript, oxlint, vitest, tsdown, commitlint

hosts/
├── web/            @aether/host-web
├── desktop/        @aether/host-desktop
└── mobile/         @aether/host-mobile

docs/               proposal, architecture, authoring, CLI, structure
```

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

export const QuotePage = define.page({
  route: "/quote",
  intent: "Show a shipping quote.",
  view() {
    return {
      type: "column",
      children: [
        { type: "text", props: { value: "Shipping" } },
        { type: "text-input", props: { name: "subtotal" } },
        { type: "button", props: { label: "Get quote" } },
      ],
    };
  },
});
```

## Commands

```bash
pnpm install
pnpm typecheck
pnpm build
pnpm test
```

## Docs

- [Proposal](docs/proposal.md)
- [Architecture](docs/architecture.md)
- [Authoring](docs/authoring.md)
- [CLI](docs/cli.md)
- [Structure](docs/structure.md)
