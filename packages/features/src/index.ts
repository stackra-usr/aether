/**
 * Feature flags.
 */

/** Feature flag definition. */
export interface FeatureFlag {
  /** Flag name. */
  name: string;
  /** Whether enabled. */
  enabled: boolean;
  /** Optional description. */
  description?: string;
}

/** Feature flags interface. */
export interface Features {
  /** Check if a feature is enabled. */
  isEnabled(name: string): boolean;
  /** Enable a feature. */
  enable(name: string): void;
  /** Disable a feature. */
  disable(name: string): void;
  /** Get all flags. */
  all(): FeatureFlag[];
}

/**
 * Create a feature flags instance.
 * @param initial - Initial flags.
 * @returns Features instance.
 */
export function createFeatures(initial: Record<string, boolean> = {}): Features {
  const flags = new Map<string, FeatureFlag>();

  for (const [name, enabled] of Object.entries(initial)) {
    flags.set(name, { name, enabled });
  }

  return {
    isEnabled(name: string) { return flags.get(name)?.enabled ?? false; },
    enable(name: string) { flags.set(name, { name, enabled: true }); },
    disable(name: string) { flags.set(name, { name, enabled: false }); },
    all() { return [...flags.values()]; },
  };
}

/** Default features. */
export const features = createFeatures({
  experimental: false,
  analytics: false,
  darkMode: true,
});
