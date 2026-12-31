/**
 * Internationalization.
 */

/** Translation dictionary. */
export type Translations = Record<string, string | Record<string, string>>;

/** I18n instance. */
export interface I18n {
  /** Current locale. */
  locale: string;
  /** Set locale. */
  setLocale(locale: string): void;
  /** Translate a key. */
  t(key: string, params?: Record<string, string | number>): string;
}

/**
 * Create an i18n instance.
 * @param translations - Translation dictionaries by locale.
 * @param defaultLocale - Default locale.
 * @returns I18n instance.
 */
export function createI18n(translations: Record<string, Translations>, defaultLocale = "en"): I18n {
  let locale = defaultLocale;

  const get = (obj: Translations, path: string): string | undefined => {
    const parts = path.split(".");
    let current: unknown = obj;
    for (const part of parts) {
      if (typeof current !== "object" || current === null) return undefined;
      current = (current as Record<string, unknown>)[part];
    }
    return typeof current === "string" ? current : undefined;
  };

  return {
    get locale() { return locale; },
    setLocale(l: string) { locale = l; },
    t(key: string, params?: Record<string, string | number>) {
      const dict = translations[locale] ?? translations[defaultLocale] ?? {};
      let text = get(dict, key) ?? key;
      if (params) {
        for (const [k, v] of Object.entries(params)) {
          text = text.replace(`{${k}}`, String(v));
        }
      }
      return text;
    },
  };
}

/** Default translations. */
export const defaultTranslations = {
  en: {
    "app.name": "Aether",
    "auth.login": "Sign in",
    "auth.logout": "Sign out",
  },
};

/** Default i18n instance. */
export const i18n = createI18n(defaultTranslations);
