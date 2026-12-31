# Deployment

## Build once

```sh
pnpm build:targets
```

Produces:

- WASM module
- Native libraries (per platform)
- Worker-ready artifact

## Deploy hosts independently

| Target | What ships | Change frequency |
|--------|------------|------------------|
| Backend (Worker or native) | Blood binary + UI schema logic | Every product change |
| Web host | Static shell + component registry | Rarely |
| Desktop host | Native shell + component registry | Rarely |
| Mobile host | App-store binary + component registry | Rarely (only for new component types or native capabilities) |

Most product updates never require a new app-store submission.

## Config

`aether.config.ts` declares packages and targets:

```ts
export default {
  packages: ["@my-app/commerce"],
  targets: {
    web: { hosts: ["hosts/web"] },
    desktop: { hosts: ["hosts/desktop"] },
    mobile: { hosts: ["hosts/mobile"] },
    worker: { hosts: ["hosts/worker"] },
  },
};
```
