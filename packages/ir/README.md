# @aether/ir

Canonical intermediate representation.

```ts
import { serialize, deserialize, IR_VERSION } from "@aether/ir";
import type { IRApp, IRPage } from "@aether/ir";

const app: IRApp = {
  type: "app",
  id: "app-1",
  name: "example",
  packages: ["@example/commerce"],
  targets: ["web"],
};

const json = serialize(app);
```
