# Architecture

## Server-driven UI

The backend owns every route, page, component, and rule. Hosts only render.

```
Backend                          Host
───────                          ────
define.page  ──schema──▶  render(node)
define.rule  ──result──▶  display
define.query ──data────▶  bind
```

## Packages

| Package | Role |
|---------|------|
| `@aether/core` | `define.*`, `Result`, `SchemaNode` |
| `@aether/host-web` | Thin web renderer |
| `@aether/host-desktop` | Thin desktop renderer |
| `@aether/host-mobile` | Thin mobile renderer |

## One source, many targets

```
packages/example/          apps/example/
├── quote.page.ts    ──▶   web
├── shipping.rule.ts ──▶   desktop
└── ...              ──▶   mobile
```

The same `define.*` code runs on every host. Hosts contain no product logic.

## Zero JavaScript runtime

Authoring is TypeScript. The compiler lowers to Blood. Shipped binaries contain no JavaScript engine.
