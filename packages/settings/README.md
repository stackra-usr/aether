# @aether/settings

User settings.

```ts
import { settings } from "@aether/settings";

settings.set("user-1", "theme", "dark");
const theme = settings.get<string>("user-1", "theme");
```
