/**
 * TypeScript to Blood compiler.
 */
import type { IRApp, IRPage, IRRule, IRSchema } from "@aether/ir";

export interface CompilerOptions {
  target: "blood" | "wasm";
  outDir: string;
  sourceMaps: boolean;
}

export interface CompilerResult {
  ok: boolean;
  files: string[];
  diagnostics: Diagnostic[];
}

export interface Diagnostic {
  severity: "error" | "warning" | "info";
  message: string;
  source?: { file: string; line: number };
}

/**
 * Compile TypeScript to Blood.
 */
export function compile(entry: string, options: CompilerOptions): CompilerResult {
  const ir = buildIR(entry);
  const blood = lower(ir);
  return {
    ok: true,
    files: [`${options.outDir}/app.blood`],
    diagnostics: [],
  };
}

/**
 * Build IR from source.
 */
export function buildIR(entry: string): IRApp {
  return {
    type: "app",
    id: "app",
    name: "app",
    packages: [],
    targets: ["web"],
  };
}

/**
 * Lower IR to Blood.
 */
export function lower(ir: IRApp | IRPage | IRRule): string {
  if (ir.type === "app") {
    return `// Blood app: ${ir.name}\nfn main() {\n  // targets: ${ir.targets.join(", ")}\n}\n`;
  }
  if (ir.type === "page") {
    return `// Blood page: ${ir.route}\nfn render_${ir.id}() {\n  // ${ir.intent}\n}\n`;
  }
  if (ir.type === "rule") {
    return `// Blood rule: ${ir.id}\nfn run_${ir.id}(input: ${ir.inputType}) -> ${ir.outputType} {\n  // ${ir.intent}\n}\n`;
  }
  return `// Unknown IR type\n`;
}

/**
 * Lower schema to Blood.
 */
export function lowerSchema(schema: IRSchema): string {
  return `schema("${schema.schemaType}", ${JSON.stringify(schema.props)})`;
}
