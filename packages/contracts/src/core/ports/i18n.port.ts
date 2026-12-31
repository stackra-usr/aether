/**
 * I18n port.
 * Lowers to artery.i18n.
 */
import { Port } from "../bases/port.base";

export abstract class I18n extends Port {
  readonly name = "i18n";
  abstract locale: string;
  abstract setLocale(locale: string): void;
  abstract t(key: string, params?: Record<string, string | number>): string;
}
