# Decisions

Locked design choices.

## Authoring

- Single grammar: `define.xxx({ metadata, function })`.
- Always `Result<T, E>`.
- Branded numeric types only.
- Effects declared, never discovered.
- Intent string required.

## Architecture

- Fully server-driven UI. No product client code.
- Thin hosts (web, desktop, mobile) that only render a schema.
- Business logic and UI definitions live in `packages/`.
- Logic lowers to Blood. No JavaScript runtime in the hot path.

## UI schema

- Minimal primitive set (layout, display, input, action, list).
- Versioned payload.
- Component registry per host.
- Custom components are explicit registrations.

## Developer experience

- Reference runtime (Node) for fast iteration.
- Diagnostics point at the original TypeScript line.
- Playground shows the exact code that lowers.
- Generated Blood is never hand-edited.

## Out of scope for the initial surface

- Own UI toolkit beyond the schema primitives.
- Own JavaScript engine.
- Heavy client-side state machines.
- Offline-first as a day-one requirement (caching can be added later).
