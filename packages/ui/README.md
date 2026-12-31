# @aether/ui

UI schema primitives and builders.

```ts
import { column, heading, text, button, textInput } from "@aether/ui";

const schema = column(
  heading("Welcome"),
  text("Hello from Aether"),
  textInput("email", "Email"),
  button("Submit", "submit", "primary"),
);
```
