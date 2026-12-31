# @aether/contracts

TypeScript contracts. Ports, types, and enums that lower to Artery.

## Ports

| Port | Artery | Purpose |
|------|--------|---------|
| `Clock` | — | Time |
| `Logger` | `artery.diagnostics` | Logging |
| `Cache` | `artery.cache` | Caching |
| `Queue` | `artery.queue` | Job queue |
| `Storage` | `artery.media` | File storage |
| `Ai` | `artery.ai` | AI generation |
| `Auth` | `artery.login` | Authentication |

## Usage

```ts
import { Port, Clock, Logger, Cache, Ai } from "@aether/contracts";
import type { SchemaNode, Result } from "@aether/contracts";
import { ok, err, HttpMethod } from "@aether/contracts";

class MyCache extends Cache {
  async get<T>(key: string): Promise<T | null> { ... }
  async set<T>(key: string, value: T): Promise<void> { ... }
}
```

## How it works

1. User extends ports or uses types
2. Compiler lowers to Artery Blood
3. Artery provides the runtime
