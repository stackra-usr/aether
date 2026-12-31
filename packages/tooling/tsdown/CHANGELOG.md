# @aether/tsdown-config

## 0.37.1

No changes in this release.

## 0.37.0

No changes in this release.

## 0.36.1

No changes in this release.

## 0.36.0

No changes in this release.

## 0.35.0

No changes in this release.

## 0.34.0

### Patch Changes

- 3b2742a: Every package now points at its home, `github.com/stackra-usr/aether`: `repository.url`, `homepage` and `bugs` in
  each `package.json`, the CocoaPods `source` of the native modules, and the repository and issue links the playground,
  showcase, console scaffold and landing content render. The release workflow signs npm provenance from
  `aether-usr/aether`, and npm rejects a provenance statement whose repository differs from `repository.url`, so the
  old `figentra/aether` value would have failed the 0.34.0 publish.
  
  `g@aether/repo-checks`: `MEMBER_METADATA` names `aether-usr/aether`, and the library files check compares
  `repository.url` with `MEMBER_METADATA.repositoryUrl` instead of a second literal. `g@aether/cli`: `aether new
  package` takes the repository from `npmMetadataFor`, so a scaffold can no longer drift from the check.

## 0.33.1

No changes in this release.

## 0.33.0

No changes in this release.

## 0.32.0

No changes in this release.

## 0.31.0

No changes in this release.

## 0.30.0

No changes in this release.

## 0.29.0

No changes in this release.

## 0.28.0

No changes in this release.

## 0.27.0

No changes in this release.

## 0.26.0

No changes in this release.

## 0.25.0

No changes in this release.

## 0.24.0

No changes in this release.

## 0.23.0

No changes in this release.

## 0.22.0

No changes in this release.

## 0.21.0

No changes in this release.

## 0.20.0

No changes in this release.

## 0.19.0

No changes in this release.

## 0.18.1

No changes in this release.

## 0.18.0

No changes in this release.

## 0.17.2

No changes in this release.

## 0.17.1

No changes in this release.

## 0.17.0

No changes in this release.

## 0.16.0

No changes in this release.

## 0.15.0

No changes in this release.

## 0.14.4

No changes in this release.

## 0.14.3

No changes in this release.

## 0.14.2

No changes in this release.

## 0.14.1

No changes in this release.

## 0.14.0

No changes in this release.

## 0.13.0

No changes in this release.

## 0.12.0

No changes in this release.

## 0.11.1

No changes in this release.

## 0.11.0

No changes in this release.

## 0.10.0

No changes in this release.

## 0.9.0

No changes in this release.

## 0.8.0

No changes in this release.

## 0.7.1

No changes in this release.

## 0.7.0

No changes in this release.

## 0.6.1

No changes in this release.

## 0.6.0

No changes in this release.

## 0.5.1

No changes in this release.

## 0.5.0

No changes in this release.

## 0.4.0

No changes in this release.

## 0.3.0

### Patch Changes

- d22a5eb: The licence's copyright holder is the registered entity Figentra Technologies L.L.C. (owner decision of 2026-10-30, STA-1678);
  the MIT terms, the package names and the product names do not change.
- 895a526: <!-- Purpose: release note for `optionalRequires`. Boundary: changelog text only. Runtime: none. Governing contract: ADR 0025; STA-1722. -->
  
  `library({ optionalRequires })` rewrites a native entry's shimmed `__require("expo-…")` of a listed optional peer back
  to a literal `require` call, so Metro sees and bundles the peer; 0.2.0's `native.mjs` called it through the
  `__require` shim, which Metro never resolves, so haptics, clipboard, pickers, video and Apple sign-in stayed off. Any
  other `require` in a chunk fails the build.
- 022434d: `library()` returns `LibraryConfig`, exported by this package, so a member's `export default library(...)` typechecks
  under `declaration: true` without `tsdown` among its own dependencies (TS2883, STA-1743).
- 6484453: <!-- Purpose: release note for the ui require-shim fix: react-dom stays external and no dist may carry rolldown's __require shim. Boundary: changelog text only. Runtime: none. Governing contract: ADR 0025; STA-1722. -->
  
  `g@aether/ui` declares `react-dom` as an optional peer, so it is no longer bundled: 0.2.0 inlined CommonJS react-dom,
  whose `require("react")` became rolldown's `__require` shim and threw for every ESM consumer. `library()` in
  `@aether/tsdown-config` now fails a build whose output calls `__require(...)`, naming the chunk and the module.

## 0.2.0

No changes in this release.

## 0.1.0

### Minor Changes

- e344058: Export `libraryPreset` (the same function as `library`) and `LibraryPresetOptions` (the options type), the names the
  generated `.aether/tsdown.config.ts` files import. `library` stays for the in-repo `tsdown.config.ts` files.

### Patch Changes

- a3d23d9: Rule-gap B-7 (aether-234): `typescript/explicit-module-boundary-types` at error for packages; apps, workers, tools,
  build scripts, tests, stories and e2e specs are off.
  
  The other packages: no behaviour change. Exported functions and public class members now spell the return type they
  already had: components return `ReactElement` (or `ReactElement | null`), panel overrides their base's node type,
  Pulumi helpers an object type of their resources, and zod factories their schema type. `tableInput` keeps its inferred
  schema type with a reasoned disable.
- e756399: Publish to the Aether registry (ADR 0453): every free `g@aether/*` package is `"private": false` (ADR 0461) with `publishConfig` `{ access: public, provenance: true }` and no registry of its own; the release workflow's `registry` input, `https://npm.aether.figentra.com/`, is the one place it is set. The packed manifest drops the repo-only `g@aether/source` export condition. `g@aether/runway` types `providers.npm` (`registry`, `scope`); `g@aether/repo-checks` refuses a member `publishConfig.registry`; `aether new` writes none.
- 4bf756f: Preset sources move into each package's `src/`. The public export specifiers are unchanged
  (`@aether/typescript-config/node`, `@aether/vitest-config/coverage`, …). An oxlint consumer that extends a preset by
  file path now points at `@aether/oxlint-config/src/<preset>.jsonc`.
- 6817794: The vitest, tsdown and commitlint presets now ship built JavaScript with `.d.ts` types in `dist`, so a project that
  installs them can load them: Node strips no types under `node_modules`. The export specifiers are unchanged
  (`@aether/vitest-config/preset`, `@aether/tsdown-config`, …); inside this repository they still read `src` through
  the `g@aether/source` condition.

Written by Changesets on release; never edited by hand.
