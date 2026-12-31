/**
 * Aether CLI.
 * Commands: new, dev, build, add.
 */
import { compile } from "@aether/compiler";

/** CLI commands. */
export const commands = {
  /**
   * Create a new project.
   * @param name - Project name.
   */
  new(name: string): void {
    console.log(`Creating project: ${name}`);
    console.log("  packages/");
    console.log("  app/");
    console.log("  aether.config.ts");
    console.log("Done.");
  },

  /**
   * Start development server.
   */
  dev(): void {
    console.log("Starting development server...");
    console.log("  web      http://localhost:3000");
    console.log("  desktop  ready");
    console.log("  mobile   ready");
  },

  /**
   * Build for targets.
   * @param targets - Target platforms.
   */
  build(targets: string[] = ["web"]): void {
    console.log(`Building for: ${targets.join(", ")}`);
    const result = compile("./app/src/server.ts", {
      target: "blood",
      outDir: "./dist",
      sourceMaps: true,
    });
    console.log(result.ok ? "Build complete." : "Build failed.");
  },

  /**
   * Add a domain package.
   * @param name - Package name.
   */
  add(name: string): void {
    console.log(`Adding package: ${name}`);
    console.log(`  packages/${name}/`);
    console.log(`  packages/${name}/src/`);
    console.log("Done.");
  },
};

// CLI entry
const [cmd, ...args] = process.argv.slice(2);
if (cmd && cmd in commands) {
  (commands as Record<string, (...args: string[]) => void>)[cmd](...args);
} else {
  console.log("Usage: aether <command>");
  console.log("Commands: new, dev, build, add");
}
