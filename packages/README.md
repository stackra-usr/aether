# Packages

Framework packages.

## Foundation

| Package | Exports |
|---------|---------|
| `core/` | `define.*`, `Result`, `SchemaNode`, `ok`, `err` |
| `env/` | `env`, `envNumber`, `envBool`, `secret` |
| `errors/` | `AetherError`, `ValidationError`, `NotFoundError`, `UnauthorizedError` |
| `logging/` | `createLogger`, `logger` |
| `config/` | `loadAppConfig`, `isProduction`, `isDevelopment` |
| `validation/` | `isEmail`, `required`, `length`, `range` |
| `events/` | `createEventBus`, `events` |
| `i18n/` | `createI18n`, `i18n` |
| `cache/` | `createCache`, `cache` |
| `features/` | `createFeatures`, `features` |

## Tooling

| Package | Purpose |
|---------|---------|
| `tooling/typescript/` | tsconfig presets |
| `tooling/oxlint/` | lint presets |
| `tooling/vitest/` | test presets |
