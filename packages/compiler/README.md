# @aether/compiler

TypeScript to Blood compiler.

```ts
import { compile, buildIR, lower } from "@aether/compiler";

const result = compile("./src/index.ts", {
  target: "blood",
  outDir: "./dist",
  sourceMaps: true,
});

const ir = buildIR("./src/index.ts");
const blood = lower(ir);
```
