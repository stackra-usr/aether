# @aether/contracts

TypeScript contracts. All types that lower to Artery.

## Usage

```ts
import type { Page, Rule, SchemaNode } from "@aether/contracts";
import type { Cache } from "@aether/contracts/cache";
import type { Model, Prompt } from "@aether/contracts/ai";
import type { Auth, User } from "@aether/contracts/auth";
```

## Contracts

| Module | Artery | Types |
|--------|--------|-------|
| `core` | — | `Page`, `Rule`, `Query`, `Widget`, `SchemaNode`, `Result` |
| `ai` | `artery.ai` | `Prompt`, `TextResult`, `Model` |
| `cache` | `artery.cache` | `Cache` |
| `queue` | `artery.queue` | `Queue`, `Job` |
| `auth` | `artery.login` | `Auth`, `User`, `Session` |
| `telescope` | `artery.telescope` | `Telescope`, `Entry` |
| `storage` | `artery.media` | `Storage`, `File` |
| `i18n` | `artery.i18n` | `I18n` |
| `events` | `artery` | `Events` |
| `features` | `artery.flags` | `Features` |

## How it works

1. User writes TypeScript using contract types
2. Compiler lowers to Artery Blood
3. Artery provides the runtime

```ts
// TypeScript
const page: Page = {
  route: "/",
  intent: "Home",
  view: () => ({ type: "text", props: { value: "Hello" } }),
};
```

```blood
// Artery (compiled)
@artery.get(path: "/")
fn home() -> artery.Response {
    artery.ok(artery.html("Hello"))
}
```
