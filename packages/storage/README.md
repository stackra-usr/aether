# @aether/storage

File storage.

```ts
import { storage } from "@aether/storage";

await storage.put("uploads/file.txt", new TextEncoder().encode("Hello"));
const data = await storage.get("uploads/file.txt");
```
