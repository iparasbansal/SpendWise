export const PRO_DARK_THEME = {
  colors: {
    background: '#000000', // Pitch black for OLED screens
    surface: '#1C1C1E', // Matte carbon for cards
    surfaceHighlight: '#2C2C2E', // Slightly lighter for active states
    primary: '#0A84FF', // Professional corporate/iOS blue
    text: '#FFFFFF', // Pure white text
    textMuted: '#8E8E93', // Slate grey for secondary text
    border: '#38383A', // Subtle structural borders
    success: '#30D158', // Professional green
    danger: '#FF453A', // Professional red
  },
  glass: {
    intensity: 40,
    tint: 'dark' as const,
  },
  typography: {
    heading: 'System', 
    body: 'System',
    mono: 'System',
  },
};
