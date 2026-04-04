// constants/theme.ts
// ═══════════════════════════════════════════════════════════════
// DESIGN SYSTEM — Black Pink Neon Theme
// Includes a light theme and a dark theme for runtime switching.
// ═══════════════════════════════════════════════════════════════

export const Fonts = {
  // Swap "Georgia" with "Playfair Display" after adding via expo-font
  display: "Georgia",
  // Swap "System" with "DM Sans" for a refined body typeface
  body: "System",
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 36,
  xxl: 52,
} as const;

export const Radii = {
  xs: 6,
  sm: 10,
  md: 14,
  lg: 20,
  xl: 28,
  full: 9999,
} as const;

export const Shadow = {
  card: {
    shadowColor: "#FF1493",
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.35,
    shadowRadius: 32,
    elevation: 14,
  },
  pink: {
    shadowColor: "#C71585",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 8,
  },
} as const;

// Gradient configurations
export const Gradients = {
  primary: ["#C71585", "#FF1493"],
  background: ["#0a0a0a", "#1a0a1a", "#0a0a0a"],
  button: ["#FF1493", "#C71585"],
  card: ["rgba(255, 20, 147, 0.1)", "rgba(199, 21, 133, 0.05)"],
} as const;

export const darkTheme = {
  name: "dark" as const,
  colors: {
    bg: "#0a0a0a",
    bgCard: "rgba(255, 20, 147, 0.06)",
    glass: "rgba(255, 255, 255, 0.08)",
    glassInput: "rgba(255, 255, 255, 0.12)",
    pink: "#FF1493",
    pinkLight: "#FF69B4",
    pinkPale: "rgba(255, 20, 147, 0.15)",
    pinkGlow: "rgba(255, 105, 180, 0.25)",
    orange: "#FFA500",
    orangeLight: "#FFDAB9",
    gradientStart: "#C71585",
    gradientEnd: "#FF1493",
    gradientMid: "#FF69B4",
    border: "rgba(255, 20, 147, 0.3)",
    borderPink: "rgba(255, 20, 147, 0.5)",
    borderError: "rgba(255, 80, 80, 0.65)",
    textPrimary: "#FFFFFF",
    textSecondary: "rgba(255, 255, 255, 0.6)",
    textError: "#ff5050",
    textPink: "#FF1493",
    textIcon: "#FFFFFF",
    white: "#FFFFFF",
    black: "#000000",
  },
  gradients: {
    primary: ["#C71585", "#FF1493"],
    background: ["#0a0a0a", "#1a0a1a", "#0a0a0a"],
    button: ["#FF1493", "#C71585"],
    card: ["rgba(255, 20, 147, 0.1)", "rgba(199, 21, 133, 0.05)"],
  } as const,
  fonts: Fonts,
  spacing: Spacing,
  radii: Radii,
  shadow: Shadow,
} as const;

export const lightTheme = {
  name: "light" as const,
  colors: {
    bg: "#F8F5FA",
    bgCard: "rgba(255, 20, 147, 0.08)",
    glass: "rgba(255, 255, 255, 0.9)",
    glassInput: "rgba(0, 0, 0, 0.05)",
    pink: "#FF1493",
    pinkLight: "#FF69B4",
    pinkPale: "rgba(255, 20, 147, 0.12)",
    pinkGlow: "rgba(255, 105, 180, 0.15)",
    orange: "#FFA500",
    orangeLight: "#FFDAB9",
    gradientStart: "#FF92D0",
    gradientEnd: "#FF1493",
    gradientMid: "#FFC0CB",
    border: "rgba(255, 20, 147, 0.25)",
    borderPink: "rgba(255, 20, 147, 0.35)",
    borderError: "rgba(255, 80, 80, 0.65)",
    textPrimary: "#1A1A1A",
    textSecondary: "rgba(26, 26, 26, 0.65)",
    textError: "#ff5050",
    textPink: "#FF1493",
    textIcon: "#000000",
    white: "#FFFFFF",
    black: "#000000",
  },
  gradients: {
    primary: ["#FF92D0", "#FF1493"],
    background: ["#F8F5FA", "#FFE6F0", "#F8F5FA"],
    button: ["#FF1493", "#FF92D0"],
    card: ["rgba(255, 20, 147, 0.08)", "rgba(255, 105, 180, 0.04)"],
  } as const,
  fonts: Fonts,
  spacing: Spacing,
  radii: Radii,
  shadow: Shadow,
} as const;

export const Themes = {
  dark: darkTheme,
  light: lightTheme,
} as const;

export type ThemeName = keyof typeof Themes;
export type Theme = (typeof Themes)[keyof typeof Themes];

export const DefaultTheme = darkTheme;
export const DefaultThemeName: ThemeName = "dark";

export const Colors = darkTheme.colors;

