# @aether/env

Environment variable access.

```ts
import { env, envNumber, envBool, secret } from "@aether/env";

const port = envNumber("WEB_PORT", 3000);
const debug = envBool("APP_DEBUG", false);
const apiKey = secret("API_KEY");
```
