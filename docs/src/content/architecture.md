# Architecture

Aether is the TypeScript authoring surface. Artery is the Blood runtime.

## Layers

```
TypeScript (define.*)
        │
        ▼
   Aether compiler
        │
        ▼
   Artery (Blood)
        │
        ▼
   Native binary
```

## What Aether owns

| Layer | Purpose |
|-------|---------|
| `define.*` | Authoring surface |
| Compiler | TS → Artery lowering |
| Hosts | Thin renderers |
| Types | TypeScript definitions |

## What Artery owns

| Layer | Purpose |
|-------|---------|
| Runtime | Blood execution |
| Packages | cache, queue, auth, ai, etc. |
| ORM | Database |
| HTTP | Controllers, routes |

## DX

Users write TypeScript. They import from `@aether/*`. The compiler lowers to Artery.

```ts
import { define, ok } from "@aether/core";

export const ShippingRule = define.rule({
  owner: "commerce",
  intent: "Free shipping at threshold.",
  run(subtotal: number) {
    return ok(subtotal >= 100 ? 0 : 10);
  },
});
```

Compiles to:

```blood
fn shipping_rule(subtotal: i32) -> artery.Result<i32> {
    if subtotal >= 100 { artery.ok(0) } else { artery.ok(10) }
}
```

## Re-exports

Aether re-exports Artery packages as TypeScript types:

| Aether | Artery |
|--------|--------|
| `@aether/cache` | `artery.cache` |
| `@aether/queue` | `artery.queue` |
| `@aether/ai` | `artery.ai` |
| `@aether/auth` | `artery.login` |
| `@aether/telescope` | `artery.telescope` |

Users never write Blood. They write TypeScript. Aether handles the rest.
