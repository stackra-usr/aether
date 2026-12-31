#!/usr/bin/env node
/**
 * Aether CLI with hot reload.
 */
import { mkdirSync, writeFileSync, existsSync, watch } from "node:fs";
import { join, resolve } from "node:path";
import { createServer } from "node:http";
import { compile } from "@aether/compiler";

let reloadCount = 0;

const commands = {
  new(name: string) {
    if (!name) { console.log("Usage: aether new <name>"); return; }
    const dir = join(process.cwd(), name);
    if (existsSync(dir)) { console.log(`${name} exists`); return; }

    mkdirSync(join(dir, "packages", "app", "src", "pages"), { recursive: true });
    mkdirSync(join(dir, "packages", "app", "src", "rules"), { recursive: true });

    writeFileSync(join(dir, "package.json"), JSON.stringify({
      name, version: "0.0.1", private: true, type: "module",
      scripts: { dev: "aether dev", build: "aether build" },
      dependencies: { "@aether/contracts": "*" },
    }, null, 2));

    writeFileSync(join(dir, "packages", "app", "src", "pages", "HomePage.ts"), `import type { SchemaNode } from "@aether/contracts";

export const HomePage = {
  route: "/",
  intent: "Home page",
  view(): SchemaNode {
    return { type: "column", children: [
      { type: "heading", props: { value: "Welcome" } },
      { type: "text", props: { value: "Hello from Aether" } },
    ]};
  },
};
`);

    writeFileSync(join(dir, "packages", "app", "src", "index.ts"), `export { HomePage } from "./pages/HomePage";\n`);
    console.log(`Created ${name}/\n  cd ${name} && aether dev`);
  },

  dev() {
    const port = 3000;
    const srcDir = resolve("./packages");

    console.log(`Watching ${srcDir} for changes...`);

    if (existsSync(srcDir)) {
      watch(srcDir, { recursive: true }, (event, filename) => {
        if (filename?.endsWith(".ts")) {
          reloadCount++;
          console.log(`[${reloadCount}] ${event}: ${filename}`);
        }
      });
    }

    const server = createServer((req, res) => {
      res.writeHead(200, { "Content-Type": "text/html" });
      res.end(`<!DOCTYPE html>
<html>
<head>
  <title>Aether</title>
  <script>setInterval(() => fetch("/__reload").then(r => r.text()).then(n => { if (n !== "${reloadCount}") location.reload(); }), 1000);</script>
</head>
<body style="font-family:system-ui;padding:24px">
  <h1>Aether</h1>
  <p>Development server. Reloads: ${reloadCount}</p>
  <p>Route: ${req.url}</p>
</body>
</html>`);
    });

    server.listen(port, () => {
      console.log(`Ready on http://localhost:${port}`);
    });
  },

  build() {
    console.log("Building...");
    const entry = resolve("./packages/app/src/index.ts");
    if (!existsSync(entry)) { console.log("No entry found"); return; }
    const result = compile(entry, { outDir: "./dist" });
    console.log(result.ok ? `Built: ${result.files.join(", ")}` : "Build failed");
  },

  add(name: string) {
    if (!name) { console.log("Usage: aether add <package>"); return; }
    const dir = join(process.cwd(), "packages", name, "src");
    mkdirSync(join(dir, "pages"), { recursive: true });
    mkdirSync(join(dir, "rules"), { recursive: true });
    writeFileSync(join(dir, "index.ts"), `// ${name}\n`);
    console.log(`Added packages/${name}/`);
  },
};

const [cmd, ...args] = process.argv.slice(2);
if (cmd && cmd in commands) {
  (commands as Record<string, (...a: string[]) => void>)[cmd](...args);
} else {
  console.log("Aether CLI\n  aether new <name>\n  aether dev\n  aether build\n  aether add <pkg>");
}
