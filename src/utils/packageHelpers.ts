// Helper functions for package generation

// Helper function to convert hex to RGB values (0-1 range)
export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) {
    return { r: 0, g: 0, b: 0 };
  }
  return {
    r: parseInt(result[1], 16) / 255,
    g: parseInt(result[2], 16) / 255,
    b: parseInt(result[3], 16) / 255,
  };
}

// Helper function to lighten/darken color
export function adjustColor(hex: string, amount: number): string {
  const rgb = hexToRgb(hex);
  const adjust = (value: number) => Math.max(0, Math.min(1, value + amount));
  
  const r = Math.round(adjust(rgb.r) * 255);
  const g = Math.round(adjust(rgb.g) * 255);
  const b = Math.round(adjust(rgb.b) * 255);
  
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

// Helper function to get contrast color
export function getContrastColor(hex: string): string {
  const rgb = hexToRgb(hex);
  const luminance = 0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b;
  return luminance > 0.5 ? '#000000' : '#ffffff';
}

export interface TokenData {
  primaryColor: { h: number; s: number; l: number };
  secondaryColor: { h: number; s: number; l: number };
  accentColor: { h: number; s: number; l: number };
  fontFamily: string;
}