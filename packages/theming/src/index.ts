/**
 * Theming.
 */

export interface Theme {
  name: string;
  colors: {
    primary: string;
    background: string;
    text: string;
  };
}

export const lightTheme: Theme = {
  name: "light",
  colors: { primary: "#3b82f6", background: "#ffffff", text: "#111827" },
};

export const darkTheme: Theme = {
  name: "dark",
  colors: { primary: "#60a5fa", background: "#111827", text: "#f9fafb" },
};

export interface Theming {
  current: Theme;
  set(theme: Theme): void;
}

/**
 * Create a theming instance.
 */
export function createTheming(initial: Theme = lightTheme): Theming {
  let current = initial;
  return {
    get current() { return current; },
    set(theme) { current = theme; },
  };
}

/** Default theming. */
export const theming = createTheming();
