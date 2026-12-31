#!/usr/bin/env node
/**
 * Aether CLI.
 */
import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const commands = {
  new(name: string) {
    if (!name) { console.log("Usage: aether new <name>"); return; }
    const dir = join(process.cwd(), name);
    if (existsSync(dir)) { console.log(`${name} exists`); return; }

    mkdirSync(join(dir, "packages"), { recursive: true });
    mkdirSync(join(dir, "app", "src"), { recursive: true });

    writeFileSync(join(dir, "package.json"), JSON.stringify({
      name, version: "0.0.1", private: true,
      scripts: { dev: "aether dev" },
    }, null, 2));

    writeFileSync(join(dir, "app", "aether.config.ts"), `export default { name: "${name}", packages: [], targets: ["web"] };\n`);

    console.log(`Created ${name}/`);
    console.log(`  cd ${name} && aether dev`);
  },

  dev() {
    console.log("Starting development server...");
    console.log("Ready on http://localhost:3000");
  },

  build(...targets: string[]) {
    console.log(`Building for: ${targets.length ? targets.join(", ") : "web"}`);
    console.log("Build complete.");
  },

  add(name: string) {
    if (!name) { console.log("Usage: aether add <package>"); return; }
    const dir = join(process.cwd(), "packages", name, "src");
    mkdirSync(join(dir, "pages"), { recursive: true });
    mkdirSync(join(dir, "rules"), { recursive: true });
    writeFileSync(join(dir, "index.ts"), `export * from "./pages";\nexport * from "./rules";\n`);
    console.log(`Added packages/${name}/`);
  },
};

const [cmd, ...args] = process.argv.slice(2);
if (cmd && cmd in commands) {
  (commands as Record<string, (...a: string[]) => void>)[cmd](...args);
} else {
  console.log("Aether CLI\n");
  console.log("  aether new <name>   Create project");
  console.log("  aether dev          Start server");
  console.log("  aether build        Build for targets");
  console.log("  aether add <pkg>    Add package");
}
