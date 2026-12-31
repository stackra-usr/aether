# @aether/transport

HTTP client.

```ts
import { get, post } from "@aether/transport";

const users = await get<User[]>("/api/users");
const created = await post<User>("/api/users", { name: "Alice" });
```
