export const SPATIAL_THEME = {
  colors: {
    background: '#050505',
    cyberBlue: '#00F0FF',
    emeraldGreen: '#00FF66',
    bloodRed: '#FF003C', // For overspent bleeding effect
  },
  glass: {
    intensity: 50,
    tint: 'dark' as const, // For expo-blur
    borderGlow: 'rgba(0, 240, 255, 0.3)',
    backgroundAcrylic: 'rgba(255, 255, 255, 0.03)',
  },
  typography: {
    hero: 'Inter-Black',
    thin: 'Inter-Thin',
    regular: 'Inter-Regular', 
  }
};
