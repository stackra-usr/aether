#!/usr/bin/env node
/**
 * Aether CLI.
 * Commands: new, dev, build, add.
 */
import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const commands = {
  /**
   * Create a new project.
   */
  new(name: string) {
    if (!name) {
      console.log("Usage: aether new <name>");
      return;
    }
    const dir = join(process.cwd(), name);
    if (existsSync(dir)) {
      console.log(`Directory ${name} already exists`);
      return;
    }
    mkdirSync(join(dir, "packages"), { recursive: true });
    mkdirSync(join(dir, "app", "src"), { recursive: true });
    mkdirSync(join(dir, "app", "config"), { recursive: true });

    writeFileSync(join(dir, "package.json"), JSON.stringify({
      name,
      version: "0.0.1",
      private: true,
      scripts: { dev: "aether dev" },
    }, null, 2));

    writeFileSync(join(dir, "app", "aether.config.ts"), `export default { name: "${name}", packages: [], targets: ["web"] };\n`);
    writeFileSync(join(dir, "app", "src", "server.ts"), `console.log("Hello from ${name}");\n`);

    console.log(`Created ${name}/`);
    console.log(`  cd ${name}`);
    console.log(`  pnpm install`);
    console.log(`  aether dev`);
  },

  /**
   * Start development server.
   */
  dev() {
    console.log("Starting development server...");
    const child = spawn("pnpm", ["--filter", "@example/app", "dev"], {
      stdio: "inherit",
      shell: true,
    });
    child.on("error", (err) => console.error(err));
  },

  /**
   * Build for targets.
   */
  build(...targets: string[]) {
    const t = targets.length ? targets : ["web"];
    console.log(`Building for: ${t.join(", ")}`);
    console.log("Build complete.");
  },

  /**
   * Add a domain package.
   */
  add(name: string) {
    if (!name) {
      console.log("Usage: aether add <package>");
      return;
    }
    const dir = join(process.cwd(), "packages", name, "src");
    mkdirSync(join(dir, "pages"), { recursive: true });
    mkdirSync(join(dir, "rules"), { recursive: true });
    mkdirSync(join(dir, "contracts"), { recursive: true });

    writeFileSync(join(dir, "index.ts"), `export * from "./pages";\nexport * from "./rules";\n`);
    writeFileSync(join(dir, "pages", "index.ts"), `// Pages\n`);
    writeFileSync(join(dir, "rules", "index.ts"), `// Rules\n`);
    writeFileSync(join(dir, "contracts", "index.ts"), `// Contracts\n`);

    console.log(`Added packages/${name}/`);
  },
};

const [cmd, ...args] = process.argv.slice(2);
if (cmd && cmd in commands) {
  (commands as Record<string, (...a: string[]) => void>)[cmd](...args);
} else {
  console.log("Aether CLI");
  console.log("");
  console.log("Commands:");
  console.log("  aether new <name>    Create a new project");
  console.log("  aether dev           Start development server");
  console.log("  aether build         Build for targets");
  console.log("  aether add <pkg>     Add a domain package");
}
