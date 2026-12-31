# @aether/features

Feature flags.

```ts
import { features, createFeatures } from "@aether/features";

if (features.isEnabled("darkMode")) {
  // dark mode enabled
}

features.enable("experimental");
features.disable("analytics");
```
