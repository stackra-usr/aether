# @aether/ai

AI generation. Lowers to `artery.ai`.

```ts
import { generateText, streamText } from "@aether/ai";

const result = generateText({
  system: "Be brief.",
  prompt: "Why is blood red?",
});

streamText({ prompt: "Tell a story" }, (chunk) => {
  process.stdout.write(chunk);
  return true;
});
```
