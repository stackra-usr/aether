/**
 * AI generation.
 * Lowers to artery.ai.
 */

/** Prompt for generation. */
export interface Prompt {
  /** System message. */
  system?: string;
  /** User prompt. */
  prompt: string;
}

/** Generation result. */
export interface TextResult {
  /** Generated text. */
  text: string;
  /** Token usage. */
  usage?: { input: number; output: number };
  /** Stop reason. */
  stop: "end" | "max_tokens" | "refused";
}

/** AI error. */
export interface AiError {
  message: string;
  code: string;
}

/**
 * Generate text from a prompt.
 * Lowers to artery.ai.generate_text.
 */
export function generateText(prompt: Prompt): TextResult {
  throw new Error("Runtime: lowers to artery.ai.generate_text");
}

/**
 * Stream text from a prompt.
 * Lowers to artery.ai.stream_text.
 */
export function streamText(prompt: Prompt, onChunk: (chunk: string) => boolean): TextResult {
  throw new Error("Runtime: lowers to artery.ai.stream_text");
}

/**
 * Generate a structured value.
 * Lowers to artery.ai.generate_structured.
 */
export function generateStructured<T>(prompt: Prompt, schema: unknown): T {
  throw new Error("Runtime: lowers to artery.ai.generate_structured");
}
