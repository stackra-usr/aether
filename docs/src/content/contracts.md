# Contracts

`@aether/contracts` is the TypeScript vocabulary. All types lower to Artery.

## Ports

Ports are contracts that drivers implement.

| Port | Artery |
|------|--------|
| `Clock` | — |
| `Logger` | `artery.diagnostics` |
| `Cache` | `artery.cache` |
| `Queue` | `artery.queue` |
| `Storage` | `artery.media` |
| `Ai` | `artery.ai` |
| `Auth` | `artery.login` |
| `Metrics` | `artery.telescope` |
| `Tracer` | `artery.telescope` |
| `Signer` | `artery.crypto` |

## Usage

```ts
import { Cache, Logger, Ai } from "@aether/contracts";
import type { SchemaNode, Result } from "@aether/contracts";
import { ok, err, HttpMethod } from "@aether/contracts";

class MyCache extends Cache {
  async get<T>(key: string): Promise<T | null> {
    // implementation
  }
}
```

## How it works

1. User extends ports or uses types
2. Compiler lowers to Artery Blood
3. Artery provides the runtime
