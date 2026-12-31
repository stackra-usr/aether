# Packages

## Contracts

`@aether/contracts` — TypeScript types that lower to Artery.

| Module | Artery | Types |
|--------|--------|-------|
| `core` | — | `Page`, `Rule`, `Query`, `Widget`, `SchemaNode` |
| `ai` | `artery.ai` | `Prompt`, `TextResult`, `Model` |
| `cache` | `artery.cache` | `Cache` |
| `queue` | `artery.queue` | `Queue`, `Job` |
| `auth` | `artery.login` | `Auth`, `User`, `Session` |
| `telescope` | `artery.telescope` | `Telescope`, `Entry` |
| `storage` | `artery.media` | `Storage`, `File` |
| `i18n` | `artery.i18n` | `I18n` |
| `events` | `artery` | `Events` |
| `features` | `artery.flags` | `Features` |

## Tooling

| Package | Purpose |
|---------|---------|
| `tooling/typescript/` | tsconfig presets |
| `tooling/oxlint/` | lint presets |
| `tooling/vitest/` | test presets |

## How it works

1. User imports types from `@aether/contracts`
2. User writes TypeScript using those types
3. Compiler lowers to Artery Blood
4. Artery provides the runtime
