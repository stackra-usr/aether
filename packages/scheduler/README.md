# @aether/scheduler

Cron scheduler.

```ts
import { scheduler } from "@aether/scheduler";

scheduler.schedule("cleanup", "0 0 * * *", async () => {
  await cleanupOldRecords();
});

scheduler.start();
```
