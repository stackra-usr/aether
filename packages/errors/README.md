# @aether/errors

Error types.

```ts
import { AetherError, ValidationError, NotFoundError } from "@aether/errors";

throw new ValidationError("Invalid email", "email");
throw new NotFoundError("User not found");
```
