export const themeTokens = {
  colors: {
    background: "#f8fafc",
    surface: "#ffffff",
    surfaceMuted: "#f1f5f9",
    border: "#e2e8f0",
    borderStrong: "#cbd5e1",
    textPrimary: "#0f172a",
    textSecondary: "#475569",
    textMuted: "#64748b",
    primary: "#0f172a",
    primaryHover: "#1e293b",
    primaryText: "#ffffff",
    successBg: "#ecfdf5",
    successBorder: "#a7f3d0",
    successText: "#065f46",
    errorBg: "#fef2f2",
    errorBorder: "#fecaca",
    errorText: "#991b1b",
    warningBg: "#fffbeb",
    warningBorder: "#fde68a",
    warningText: "#92400e",
    infoBg: "#eff6ff",
    infoBorder: "#bfdbfe",
    infoText: "#1e40af",
  },
  typography: {
    fontFamilySans:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    fontFamilyMono:
      "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', monospace",
    fontSizes: {
      xs: "0.75rem",
      sm: "0.875rem",
      md: "1rem",
      lg: "1.125rem",
      xl: "1.5rem",
      xxl: "2rem",
    },
    fontWeights: {
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
    lineHeights: {
      tight: 1.25,
      normal: 1.5,
      relaxed: 1.65,
    },
  },
  spacing: {
    xxs: "0.25rem",
    xs: "0.5rem",
    sm: "0.75rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2rem",
    xxl: "3rem",
  },
  radii: {
    sm: "0.375rem",
    md: "0.5rem",
    lg: "0.75rem",
    full: "9999px",
  },
  shadows: {
    sm: "0 1px 2px 0 rgba(15, 23, 42, 0.05)",
    md: "0 4px 12px -2px rgba(15, 23, 42, 0.08)",
  },
  breakpoints: {
    sm: "480px",
    md: "768px",
    lg: "1024px",
    xl: "1280px",
  },
} as const;

export type AppTheme = typeof themeTokens;
