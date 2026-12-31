# @aether/compiler

TypeScript to Artery compiler.

```ts
import { compile, lowerPort, lowerPage } from "@aether/compiler";

const result = compile("./src/index.ts", { outDir: "./dist" });
const blood = lowerPage("/", "Home page");
```
