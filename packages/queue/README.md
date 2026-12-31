# @aether/queue

Job queue.

```ts
import { queue } from "@aether/queue";

queue.process("send-email", async (job) => {
  await sendEmail(job.payload);
});

queue.add("send-email", { to: "user@example.com" });
queue.start();
```
