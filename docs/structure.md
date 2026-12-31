# Structure

## Framework repo

```
aether/
├── packages/
│   ├── core/                 @aether/core
│   └── tooling/              typescript, oxlint, vitest, …
│
├── hosts/
│   ├── web/                  @aether/host-web
│   ├── desktop/              @aether/host-desktop
│   └── mobile/               @aether/host-mobile
│
├── docs/                     proposal, architecture, CLI, authoring
├── package.json
├── pnpm-workspace.yaml
└── turbo.json
```

## Starter repo

```
aether-starter/
├── packages/
│   └── example/              domain package only
│       └── src/
│           ├── quote.page.ts
│           └── shipping.rule.ts
│
└── apps/
    └── example/              unified app only
        └── src/
            └── server.ts
```

## What lives where

| Framework | Starter |
|-----------|---------|
| `@aether/core` | `packages/example` |
| `@aether/host-web` | `apps/example` |
| `@aether/host-desktop` | |
| `@aether/host-mobile` | |
| tooling configs | |
| docs, standards | |
