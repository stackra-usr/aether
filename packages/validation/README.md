# @aether/validation

Validation utilities.

```ts
import { isEmail, required, length, range } from "@aether/validation";

required(email, "email");
if (!isEmail(email)) throw new Error("Invalid email");
length(password, 8, 100, "password");
range(age, 0, 150, "age");
```
