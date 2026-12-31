# Hosts

Thin renderers. No product logic. They receive schema trees and render them.

| Host | Package | Purpose |
|------|---------|---------|
| `web/` | `@aether/host-web` | Browser |
| `desktop/` | `@aether/host-desktop` | Native desktop |
| `mobile/` | `@aether/host-mobile` | Native mobile |

Hosts contain no `define.*` calls. They only render.
