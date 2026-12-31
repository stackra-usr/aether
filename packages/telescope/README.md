# @aether/telescope

Observability. Lowers to `artery.telescope`.

```ts
import { record, query, stats } from "@aether/telescope";

record("request", { path: "/api/users", duration: 42 }, ["http"]);
const entries = query({ type: "request", since: Date.now() - 3600000 });
const s = stats();
```
