/**
 * AI contracts.
 * Lowers to artery.ai.
 */

/** Prompt for generation. */
export interface Prompt {
  system?: string;
  prompt: string;
  messages?: Message[];
}

/** Chat message. */
export interface Message {
  role: "user" | "assistant" | "system";
  content: string;
}

/** Generation result. */
export interface TextResult {
  text: string;
  usage?: { input: number; output: number };
  stop: "end" | "max_tokens" | "refused";
  messages: Message[];
}

/** AI error. */
export interface AiError {
  message: string;
  code: string;
}

/** Model interface. */
export interface Model {
  generate(prompt: Prompt): Promise<TextResult>;
  stream(prompt: Prompt, onChunk: (chunk: string) => boolean): Promise<TextResult>;
}
