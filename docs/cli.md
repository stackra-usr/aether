# CLI

## Commands

### `aether new <name>`

Create a project from the starter.

```bash
aether new commerce
cd commerce
aether dev
```

### `aether dev`

Start all hosts and watch for changes.

```bash
aether dev
# web      http://localhost:3000
# desktop  ready
# mobile   ready
```

### `aether build`

Build for one or more targets.

```bash
aether build --targets web,desktop,mobile
```

### `aether add <package>`

Scaffold a new domain package.

```bash
aether add billing
```

## Reference

| Command | Description |
|---------|-------------|
| `aether new <name>` | Scaffold from starter |
| `aether dev` | Start all hosts |
| `aether build [--targets]` | Build for targets |
| `aether add <package>` | Add a domain package |
| `aether check` | Typecheck and lint |
| `aether gen` | Generate host bindings |
