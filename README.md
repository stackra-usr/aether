<p align="center">
  <img src="assets/banner.jpg" alt="Aether" width="100%" />
</p>

<p align="center">
  <a href="https://github.com/anomalyco/blood"><img src="https://img.shields.io/badge/Blood-pre--alpha-8B1E3F" alt="Blood" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white" alt="TypeScript" /></a>
  <img src="https://img.shields.io/badge/license-MIT-lightgrey" alt="License: MIT" />
  <img src="https://img.shields.io/badge/status-design-blue" alt="Status" />
</p>

<p align="center">
  <strong>Write TypeScript. Ship native. Fully server-driven UI.</strong>
</p>

<p align="center">
  One engine. Every surface. No JavaScript runtime in the hot path.
</p>

---

Aether compiles a restricted TypeScript subset to [Blood](https://github.com/anomalyco/blood). Business logic and UI definitions live on the server. Clients are thin renderers.

## Status

Early design. Authoring grammar, architecture, and server-driven UI model are locked. Implementation has not started.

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

## Assets

| Asset | File |
|-------|------|
| Banner | [assets/banner.jpg](assets/banner.jpg) |
| Alternate banner | [assets/banner-alt.jpg](assets/banner-alt.jpg) |
| Logo mark | [assets/logo-mark.jpg](assets/logo-mark.jpg) |
| Wordmark | [assets/wordmark.jpg](assets/wordmark.jpg) |
| Icon | [assets/icon.jpg](assets/icon.jpg) |

## Related

- Starter: [stackra-usr/aether-starter](https://github.com/stackra-usr/aether-starter)
