# Schema primitives

Minimal set for fully server-driven UI. Inspired by composition models such as Filament, but smaller and authored in TypeScript.

## Starting primitives

| Type | Primitives |
|------|------------|
| Layout | `column`, `row`, `grid`, `section`, `tabs` |
| Display | `text`, `heading`, `badge`, `image`, `icon` |
| Input | `text-input`, `number-input`, `select`, `checkbox`, `textarea` |
| Action | `button`, `link` |
| Data | `list` (table later) |

Everything else (wizard, rich editor, file upload, etc.) is added later as registered component types.

## Authoring

```ts
export const QuotePage = define.page({
  owner: "commerce",
  route: "/quote",
  intent: "Quantity in, total out.",

  view(state: QuoteState): View {
    return view("column", [
      view("number-input", { bind: "quantity", label: "Quantity" }),
      view("text", { text: formatCents(state.total) }),
      view("button", { label: "Checkout", action: "checkout" }),
    ]);
  },
});
```

## Schema payload

The backend returns a versioned tree the host knows how to render. The host implements the component map; it contains no product logic.

## Rules

- One schema tree per page.
- State and actions are explicit.
- Custom components must be registered on every host that needs them.
- Schema version and host component registry must stay in sync.
