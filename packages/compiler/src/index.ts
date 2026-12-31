/**
 * TypeScript to Blood compiler.
 * Lowers define.* calls to Blood.
 */
import type { IRApp, IRPackage, IRPage, IRRule } from "@aether/ir";

/** Compiler options. */
export interface CompilerOptions {
  /** Target runtime. */
  target: "blood" | "wasm";
  /** Output directory. */
  outDir: string;
  /** Source maps. */
  sourceMaps: boolean;
}

/** Compiler result. */
export interface CompilerResult {
  /** Success. */
  ok: boolean;
  /** Output files. */
  files: string[];
  /** Diagnostics. */
  diagnostics: Diagnostic[];
}

/** Diagnostic. */
export interface Diagnostic {
  /** Severity. */
  severity: "error" | "warning" | "info";
  /** Message. */
  message: string;
  /** Source location. */
  source?: { file: string; line: number };
}

/**
 * Compile TypeScript to Blood.
 * @param entry - Entry file path.
 * @param options - Compiler options.
 * @returns Compiler result.
 */
export function compile(entry: string, options: CompilerOptions): CompilerResult {
  // TODO: implement compiler
  return {
    ok: true,
    files: [],
    diagnostics: [],
  };
}

/**
 * Build IR from source.
 * @param entry - Entry file path.
 * @returns IR app node.
 */
export function buildIR(entry: string): IRApp {
  // TODO: implement IR builder
  return {
    type: "app",
    id: "app",
    name: "app",
    packages: [],
    targets: [],
  };
}

/**
 * Lower IR to Blood.
 * @param ir - IR node.
 * @returns Blood source code.
 */
export function lower(ir: IRApp | IRPackage | IRPage | IRRule): string {
  // TODO: implement Blood lowering
  return `// Blood output for ${ir.type}:${ir.id}\n`;
}
