# @aether/config

Configuration loading.

```ts
import { loadAppConfig, isProduction } from "@aether/config";

const config = loadAppConfig();
console.log(config.name);

if (isProduction()) {
  // production-only code
}
```
