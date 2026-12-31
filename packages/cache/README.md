# @aether/cache

Caching utilities.

```ts
import { cache, createCache } from "@aether/cache";

cache.set("user:1", { name: "Alice" }, 3600);
cache.get("user:1"); // { name: "Alice" }
cache.has("user:1"); // true
cache.delete("user:1");
```
