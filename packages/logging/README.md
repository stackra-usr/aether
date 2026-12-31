# @aether/logging

Logging utilities.

```ts
import { createLogger, logger } from "@aether/logging";

logger.info("Server started");
logger.error("Failed to connect", { host: "localhost" });

const debugLogger = createLogger("debug");
debugLogger.debug("Verbose output");
```
