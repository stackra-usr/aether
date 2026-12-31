# @aether/search

Full-text search.

```ts
import { createSearchIndex } from "@aether/search";

const index = createSearchIndex<Product>();
index.add("1", product, "blue widget");
const results = index.search("widget");
```
