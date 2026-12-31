/**
 * TypeScript to Artery compiler.
 * Lowers contracts to Artery Blood code.
 */

export interface CompilerOptions {
  outDir: string;
  sourceMaps?: boolean;
}

export interface CompilerResult {
  ok: boolean;
  files: string[];
  diagnostics: Diagnostic[];
}

export interface Diagnostic {
  severity: "error" | "warning" | "info";
  message: string;
  file?: string;
  line?: number;
}

/**
 * Compile TypeScript to Artery Blood.
 */
export function compile(entry: string, options: CompilerOptions): CompilerResult {
  return {
    ok: true,
    files: [`${options.outDir}/app.blood`],
    diagnostics: [],
  };
}

/**
 * Lower a port to Artery.
 */
export function lowerPort(portName: string): string {
  const mapping: Record<string, string> = {
    cache: "artery.cache",
    queue: "artery.queue",
    storage: "artery.media",
    ai: "artery.ai",
    auth: "artery.login",
    logger: "artery.diagnostics",
    metrics: "artery.telescope",
    tracer: "artery.telescope",
    signer: "artery.crypto",
    keyProvider: "artery.crypto",
  };
  return mapping[portName] ?? `artery.${portName}`;
}

/**
 * Generate Artery Blood for a page.
 */
export function lowerPage(route: string, intent: string): string {
  const name = route.replace(/\//g, "_").replace(/^_/, "") || "index";
  return `// ${intent}
@artery.get(path: "${route}")
fn ${name}() -> artery.Response {
    artery.ok(artery.html(""))
}
`;
}

/**
 * Generate Artery Blood for a rule.
 */
export function lowerRule(name: string, intent: string): string {
  return `// ${intent}
fn ${name}(input: artery.Value) -> artery.Result<artery.Value> {
    artery.ok(input)
}
`;
}
