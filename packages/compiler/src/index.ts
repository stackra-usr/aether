/**
 * TypeScript to Artery compiler.
 * Lowers define.* calls to Artery Blood code.
 */
import type { IRApp, IRPage, IRRule, IRSchema } from "@aether/ir";

export interface CompilerOptions {
  /** Output directory. */
  outDir: string;
  /** Source maps. */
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
 * Compile TypeScript to Artery Blood.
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
 * Lower IR to Artery Blood.
 */
export function lower(ir: IRApp | IRPage | IRRule): string {
  if (ir.type === "app") {
    return `// Artery app: ${ir.name}
use artery.app

fn main() {
    artery.app.run()
}
`;
  }
  if (ir.type === "page") {
    return `// Artery page: ${ir.route}
use artery

@artery.get(path: "${ir.route}")
fn ${ir.id}() -> artery.Response {
    // ${ir.intent}
    artery.ok(artery.html(""))
}
`;
  }
  if (ir.type === "rule") {
    return `// Artery rule: ${ir.id}
use artery

fn ${ir.id}(input: ${ir.inputType}) -> artery.Result<${ir.outputType}> {
    // ${ir.intent}
    artery.ok(input)
}
`;
  }
  return `// Unknown IR type\n`;
}

/**
 * Lower schema to Artery.
 */
export function lowerSchema(schema: IRSchema): string {
  return `artery.schema("${schema.schemaType}", ${JSON.stringify(schema.props)})`;
}
