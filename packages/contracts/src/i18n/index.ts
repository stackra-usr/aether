/**
 * I18n contracts.
 * Lowers to artery.i18n.
 */

/** Translations. */
export type Translations = Record<string, string | Record<string, string>>;

/** I18n interface. */
export interface I18n {
  locale: string;
  setLocale(locale: string): void;
  t(key: string, params?: Record<string, string | number>): string;
}
