#!/usr/bin/env node
/**
 * Aether CLI.
 */
import { mkdirSync, writeFileSync, existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { compile } from "@aether/compiler";
import { createServer } from "node:http";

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

    console.log(`Created ${name}/`);
    console.log(`  cd ${name}`);
    console.log(`  aether dev`);
  },

  dev() {
    const port = 3000;
    console.log(`Starting development server on http://localhost:${port}`);

    const server = createServer((req, res) => {
      res.writeHead(200, { "Content-Type": "text/html" });
      res.end(`<!DOCTYPE html>
<html>
<head><title>Aether</title></head>
<body style="font-family:system-ui;padding:24px">
  <h1>Aether</h1>
  <p>Development server running.</p>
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
    if (!existsSync(entry)) {
      console.log("No entry found at packages/app/src/index.ts");
      return;
    }
    const result = compile(entry, { outDir: "./dist" });
    if (result.ok) {
      console.log(`Built: ${result.files.join(", ")}`);
    } else {
      console.log("Build failed");
      result.diagnostics.forEach((d) => console.log(`  ${d.severity}: ${d.message}`));
    }
  },

  add(name: string) {
    if (!name) { console.log("Usage: aether add <package>"); return; }
    const dir = join(process.cwd(), "packages", name, "src");
    mkdirSync(join(dir, "pages"), { recursive: true });
    mkdirSync(join(dir, "rules"), { recursive: true });
    writeFileSync(join(dir, "index.ts"), `// ${name} package\n`);
    writeFileSync(join(dir, "pages", "index.ts"), `// pages\n`);
    writeFileSync(join(dir, "rules", "index.ts"), `// rules\n`);
    console.log(`Added packages/${name}/`);
  },
};

const [cmd, ...args] = process.argv.slice(2);
if (cmd && cmd in commands) {
  (commands as Record<string, (...a: string[]) => void>)[cmd](...args);
} else {
  console.log(`Aether CLI

Commands:
  aether new <name>   Create a new project
  aether dev          Start development server
  aether build        Build to Artery Blood
  aether add <pkg>    Add a domain package
`);
}
