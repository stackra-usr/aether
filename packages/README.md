# Packages

Aether packages. All lower to Artery Blood.

## Foundation

| Aether | Artery | Exports |
|--------|--------|---------|
| `core/` | — | `define.*`, `Result`, `SchemaNode` |
| `env/` | — | `env`, `envNumber`, `envBool`, `secret` |
| `errors/` | `artery` | `AetherError`, `ValidationError` |
| `logging/` | `artery.diagnostics` | `logger` |
| `config/` | `artery.config` | `loadAppConfig` |
| `validation/` | `artery` | `isEmail`, `required` |
| `events/` | `artery` | `events` |
| `i18n/` | `artery.i18n` | `i18n` |
| `support/` | — | `id`, `sleep`, `debounce` |
| `transport/` | `artery.http` | `get`, `post` |

## Runtime

| Aether | Artery | Exports |
|--------|--------|---------|
| `cache/` | `artery.cache` | `cache` |
| `queue/` | `artery.queue` | `queue` |
| `scheduler/` | `artery.cron` | `scheduler` |
| `features/` | `artery.flags` | `features` |

## Data

| Aether | Artery | Exports |
|--------|--------|---------|
| `storage/` | `artery.media` | `storage` |
| `search/` | — | `createSearchIndex` |

## AI & Observability

| Aether | Artery | Exports |
|--------|--------|---------|
| `ai/` | `artery.ai` | `generateText`, `streamText` |
| `telescope/` | `artery.telescope` | `record`, `query`, `stats` |

## Compiler

| Package | Purpose |
|---------|---------|
| `ir/` | Intermediate representation |
| `compiler/` | TS → Artery Blood |
| `cli/` | CLI commands |
