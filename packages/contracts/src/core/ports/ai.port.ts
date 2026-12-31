/**
 * AI port.
 * AI generation. Lowers to artery.ai.
 */
import { Port } from "../bases/port.base";

export interface Prompt {
  system?: string;
  prompt: string;
}

export interface TextResult {
  text: string;
  usage?: { input: number; output: number };
}

export abstract class Ai extends Port {
  readonly name = "ai";
  abstract generate(prompt: Prompt): Promise<TextResult>;
  abstract stream(prompt: Prompt, onChunk: (chunk: string) => boolean): Promise<TextResult>;
}
