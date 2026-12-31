# @aether/i18n

Internationalization.

```ts
import { createI18n, i18n } from "@aether/i18n";

i18n.t("auth.login"); // "Sign in"
i18n.setLocale("ar");

const custom = createI18n({ en: { "greeting": "Hello {name}" } });
custom.t("greeting", { name: "Alice" }); // "Hello Alice"
```
