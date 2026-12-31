# Aether

Write TypeScript. Ship native. Fully server-driven UI.

Aether compiles a restricted TypeScript subset to [Blood](https://github.com/anomalyco/blood). Business logic and UI definitions live on the server. Clients are thin renderers. There is no JavaScript runtime in the hot path.

## Status

Design phase. Authoring grammar, architecture, and server-driven UI model are locked.

## Core ideas

- **One grammar** — everything is `define.xxx({ metadata, function })`.
- **Server-driven UI** — pages, views, routes, and components are defined in TypeScript and served as a schema. Clients only render.
- **No JS runtime** — logic lowers to Blood (native or WASM).
- **Thin hosts** — web, desktop, and mobile are generic renderers, not product codebases.

## Docs

- [Authoring grammar](docs/authoring.md)
- [Developer experience](docs/dx.md)
- [Architecture](docs/architecture.md)
- [Schema primitives](docs/schema-primitives.md)
- [Deployment](docs/deployment.md)
- [Decisions](docs/decisions.md)
