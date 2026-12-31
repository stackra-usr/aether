# Aether — Proposal

Write TypeScript. Ship native. One source. Thin hosts. No JavaScript runtime.

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Aether Framework                      │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────┐  │
│  │ @aether/core│  │ hosts/web   │  │ hosts/desktop   │  │
│  │ define.*    │  │ hosts/mobile│  │ tooling/*       │  │
│  └─────────────┘  └─────────────┘  └─────────────────┘  │
└─────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│                      Your Project                        │
│  ┌─────────────────────┐  ┌───────────────────────────┐ │
│  │ packages/*          │  │ apps/*                    │ │
│  │ define.page         │  │ unified app               │ │
│  │ define.rule         │  │ one source → all targets  │ │
│  └─────────────────────┘  └───────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

## Repos

| Repo | Owns | Does not own |
|------|------|--------------|
| aether | `@aether/core`, hosts, tooling, docs | User code |
| aether-starter | `packages/example`, `apps/example` | Framework code |

## Authoring

```ts
export const ShippingRule = define.rule({
  owner: "commerce",
  intent: "Free shipping at or above the threshold.",
  run(subtotalCents: number, threshold: number, fee: number) {
    return ok(subtotalCents >= threshold ? 0 : fee);
  },
});
```

```ts
export const QuotePage = define.page({
  route: "/quote",
  intent: "Show a shipping quote.",
  view() {
    return column([
      text("Shipping"),
      textInput({ name: "subtotal" }),
      button("Get quote"),
    ]);
  },
});
```

## Deployment

| Step | What happens |
|------|--------------|
| Author | TypeScript with `define.*` |
| Lower | Compiler emits Blood |
| Build | Native / WASM binaries |
| Deploy | Thin hosts render schema from backend |

No JavaScript in the shipped runtime.

## CLI

| Command | Does |
|---------|------|
| `aether new <name>` | Scaffold from starter |
| `aether dev` | Start all hosts |
| `aether build --targets` | Build for web, desktop, mobile |
| `aether add <package>` | Add a domain package |

## Status

| Item | State |
|------|-------|
| Framework repo | Scaffolded |
| Starter repo | Scaffolded |
| `@aether/core` | Stub |
| Hosts | Stubs |
| Tooling | Present |
| Compiler / Blood | Not started |
| CLI | Not started |
