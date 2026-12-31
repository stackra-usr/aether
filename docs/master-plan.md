# Aether Master Plan

## Vision

Write TypeScript. Ship native. One source. Thin hosts. No JavaScript runtime.

## Architecture

```
TypeScript (define.*)
        │
        ▼
    Compiler
        │
        ▼
       IR
        │
        ▼
     Blood
        │
        ▼
    Hosts (web, desktop, mobile)
```

## Packages

### Foundation
- `@aether/core` — define.*, Result, SchemaNode
- `@aether/env` — environment variables
- `@aether/errors` — error types
- `@aether/logging` — logging
- `@aether/config` — configuration
- `@aether/validation` — validation
- `@aether/events` — event bus
- `@aether/i18n` — internationalization
- `@aether/cache` — caching
- `@aether/features` — feature flags

### Compiler
- `@aether/ir` — intermediate representation
- `@aether/compiler` — TS → Blood
- `@aether/cli` — CLI commands

### Hosts
- `@aether/host-web` — browser renderer
- `@aether/host-desktop` — native window
- `@aether/host-mobile` — iOS/Android

## Roadmap

### Phase 0 — Scaffolding ✓
- Package structure
- define.* surface
- Web host renderer
- Starter template

### Phase 1 — Working runtime
- Compiler pipeline
- Blood lowering
- CLI commands
- Tests

### Phase 2 — All hosts
- Desktop host
- Mobile host
- Hot reload

### Phase 3 — Production
- Verification
- Studio
- Registry
