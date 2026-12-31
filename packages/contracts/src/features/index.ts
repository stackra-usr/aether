/**
 * Features contracts.
 * Lowers to artery.flags.
 */

/** Feature flag. */
export interface FeatureFlag {
  name: string;
  enabled: boolean;
}

/** Features interface. */
export interface Features {
  isEnabled(name: string): boolean;
  enable(name: string): void;
  disable(name: string): void;
  all(): FeatureFlag[];
}
