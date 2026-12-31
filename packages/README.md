# Packages

Framework packages.

## Foundation

| Package | Exports |
|---------|---------|
| `core/` | `define.*`, `Result`, `SchemaNode`, `ok`, `err` |
| `env/` | `env`, `envNumber`, `envBool`, `secret` |
| `errors/` | `AetherError`, `ValidationError`, `NotFoundError` |
| `logging/` | `createLogger`, `logger` |
| `config/` | `loadAppConfig`, `isProduction` |
| `validation/` | `isEmail`, `required`, `length`, `range` |
| `events/` | `createEventBus`, `events` |
| `i18n/` | `createI18n`, `i18n` |
| `support/` | `id`, `sleep`, `debounce`, `groupBy` |
| `transport/` | `get`, `post`, `request` |

## Runtime

| Package | Exports |
|---------|---------|
| `cache/` | `createCache`, `cache` |
| `queue/` | `createQueue`, `queue` |
| `scheduler/` | `createScheduler`, `scheduler` |
| `features/` | `createFeatures`, `features` |

## Data

| Package | Exports |
|---------|---------|
| `storage/` | `createStorage`, `storage` |
| `search/` | `createSearchIndex` |

## State

| Package | Exports |
|---------|---------|
| `settings/` | `createSettings`, `settings` |
| `theming/` | `createTheming`, `theming`, `lightTheme`, `darkTheme` |

## Communication

| Package | Exports |
|---------|---------|
| `notifications/` | `createNotifications`, `notifications` |

## Compiler

| Package | Exports |
|---------|---------|
| `ir/` | `serialize`, `deserialize`, `IR_*` types |
| `compiler/` | `compile`, `buildIR`, `lower` |
| `cli/` | `commands` |

## Tooling

| Package | Purpose |
|---------|---------|
| `tooling/typescript/` | tsconfig presets |
| `tooling/oxlint/` | lint presets |
| `tooling/vitest/` | test presets |
