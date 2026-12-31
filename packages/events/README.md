# @aether/events

Event system.

```ts
import { events, createEventBus } from "@aether/events";

events.on("user.created", (user) => console.log(user));
await events.emit("user.created", { id: "1", name: "Alice" });
```
