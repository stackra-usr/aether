# Scaling

Aether handles tiny apps and complex enterprise systems with the same authoring surface.

## Tiny app

One package, one page, one rule.

```
app/
├── aether.config.ts
└── packages/
    └── hello/
        └── src/
            └── pages/
                └── home.page.ts
```

```ts
export const HomePage = define.page({
  route: "/",
  intent: "Hello world.",
  view() {
    return { type: "text", props: { value: "Hello" } };
  },
});
```

## Medium app

Multiple packages, forms, queries.

```
app/
├── aether.config.ts
└── packages/
    ├── auth/       login, sessions
    ├── commerce/   products, orders
    └── billing/    invoices, payments
```

## Enterprise app

Many packages, complex workflows, multi-tenant.

```
app/
├── aether.config.ts
├── config/
│   ├── app.ts
│   ├── auth.ts
│   ├── features.ts
│   └── tenancy.ts
└── packages/
    ├── auth/
    ├── commerce/
    ├── billing/
    ├── inventory/
    ├── shipping/
    ├── notifications/
    ├── analytics/
    └── admin/
```

## Same surface

| Scale | Packages | Config | Hosts |
|-------|----------|--------|-------|
| Tiny | 1 | minimal | web |
| Medium | 3-5 | standard | web, desktop |
| Enterprise | 10+ | full | web, desktop, mobile |

The `define.*` surface is identical at every scale. Complexity lives in the number of packages and config, not in the authoring model.

## Principles

1. **Start small.** One package, one page.
2. **Add packages.** Each domain is a package.
3. **Config grows.** Add config files as needed.
4. **Hosts stay thin.** No product logic in hosts.
5. **Same code.** Runs on all targets.
