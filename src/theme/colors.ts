// Theme colors inspired by shadcn/ui
export const lightTheme = {
  background: '#ffffff',
  foreground: '#000000',
  card: '#f5f5f5',
  cardForeground: '#000000',
  primary: '#18181b',
  primaryForeground: '#fafafa',
  secondary: '#e4e4e7',
  secondaryForeground: '#18181b',
  muted: '#f4f4f5',
  mutedForeground: '#71717a',
  accent: '#18181b',
  accentForeground: '#fafafa',
  destructive: '#ef4444',
  destructiveForeground: '#fafafa',
  border: '#e4e4e7',
  input: '#e4e4e7',
  ring: '#18181b',
};

export const darkTheme = {
  background: '#09090b',
  foreground: '#fafafa',
  card: '#18181b',
  cardForeground: '#fafafa',
  primary: '#fafafa',
  primaryForeground: '#18181b',
  secondary: '#27272a',
  secondaryForeground: '#fafafa',
  muted: '#27272a',
  mutedForeground: '#a1a1aa',
  accent: '#fafafa',
  accentForeground: '#18181b',
  destructive: '#f87171',
  destructiveForeground: '#09090b',
  border: '#27272a',
  input: '#27272a',
  ring: '#fafafa',
};

export type Theme = typeof lightTheme;
