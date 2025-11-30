export interface HSLColor {
  h: number; // 0-360
  s: number; // 0-100
  l: number; // 0-100
}

export interface OKLCHColor {
  l: number; // 0-1
  c: number; // 0-0.4
  h: number; // 0-360
}

export type Platform = 'react' | 'flutter';

export const PLATFORM_CONFIGS = {
  react: {
    name: 'React / Web',
    colorFormat: 'hex',
    spacing: 'rem',
  },
  flutter: {
    name: 'Flutter',
    colorFormat: 'hex',
    spacing: 'logical',
  },
};

// Design tokens interface
export interface DesignTokens {
  colors: {
    brand: {
      primary: Record<string, string>;
      secondary: Record<string, string>;
      accent: Record<string, string>;
    };
    feedback: {
      success: Record<string, string>;
      warning: Record<string, string>;
      error: Record<string, string>;
      info: Record<string, string>;
    };
    neutral: Record<string, string>;
  };
  typography: {
    fontFamily: {
      sans: string[];
      serif?: string[];
      mono?: string[];
    };
    fontSizes: Record<string, string>;
    fontWeights: Record<string, number>;
    lineHeights: Record<string, number>;
    letterSpacing: Record<string, string>;
  };
  spacing: Record<string, string>;
  borderRadius: Record<string, string>;
  breakpoints: Record<string, string>;
  shadows?: Record<string, string>;
}

// ColorSystem interface for backward compatibility
export interface ColorSystem {
  brand: {
    primary: Record<string, string>;
    secondary: Record<string, string>;
    accent: Record<string, string>;
  };
  feedback: {
    success: Record<string, string>;
    warning: Record<string, string>;
    error: Record<string, string>;
    info: Record<string, string>;
  };
  neutral: Record<string, string>;
}

// Color conversion utilities
export function hslToHex(h: number, s: number, l: number): string {
  const [r, g, b] = hslToRgb(h, s, l);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

export function hexToHsl(hex: string): HSLColor {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const diff = max - min;
  const sum = max + min;
  const l = sum / 2;

  let h = 0;
  let s = 0;

  if (diff !== 0) {
    s = l > 0.5 ? diff / (2 - sum) : diff / sum;

    switch (max) {
      case r:
        h = ((g - b) / diff) + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / diff + 2;
        break;
      case b:
        h = (r - g) / diff + 4;
        break;
    }
    h /= 6;
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

export function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  h = h / 360;
  s = s / 100;
  l = l / 100;

  const hue2rgb = (p: number, q: number, t: number) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1/6) return p + (q - p) * 6 * t;
    if (t < 1/2) return q;
    if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
    return p;
  };

  let r, g, b;

  if (s === 0) {
    r = g = b = l;
  } else {
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1/3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1/3);
  }

  return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
}

// OKLCH conversion functions
export function hslToOklch(hsl: HSLColor): OKLCHColor {
  const [r, g, b] = hslToRgb(hsl.h, hsl.s, hsl.l);
  
  // Convert RGB to OKLCH (simplified approximation)
  const rLinear = r / 255;
  const gLinear = g / 255;
  const bLinear = b / 255;
  
  // Simplified OKLCH conversion
  const l = 0.2126 * rLinear + 0.7152 * gLinear + 0.0722 * bLinear;
  const c = Math.sqrt((rLinear - l) ** 2 + (gLinear - l) ** 2 + (bLinear - l) ** 2) * 0.4;
  const h = Math.atan2(gLinear - l, rLinear - l) * 180 / Math.PI;
  
  return {
    l: Math.max(0, Math.min(1, l)),
    c: Math.max(0, Math.min(0.4, c)),
    h: h < 0 ? h + 360 : h,
  };
}

export function oklchToHsl(oklch: OKLCHColor): HSLColor {
  // Simplified conversion back to HSL
  const hueRadians = (oklch.h * Math.PI) / 180;
  const a = oklch.c * Math.cos(hueRadians);
  const b = oklch.c * Math.sin(hueRadians);
  
  // Convert to RGB space (simplified)
  const r = Math.max(0, Math.min(1, oklch.l + a));
  const g = Math.max(0, Math.min(1, oklch.l + b));
  const blue = Math.max(0, Math.min(1, oklch.l - a - b));
  
  // Convert RGB to HSL
  const max = Math.max(r, g, blue);
  const min = Math.min(r, g, blue);
  const diff = max - min;
  const sum = max + min;
  const l = sum / 2;

  let h = 0;
  let s = 0;

  if (diff !== 0) {
    s = l > 0.5 ? diff / (2 - sum) : diff / sum;

    switch (max) {
      case r:
        h = ((g - blue) / diff) + (g < blue ? 6 : 0);
        break;
      case g:
        h = (blue - r) / diff + 2;
        break;
      case blue:
        h = (r - g) / diff + 4;
        break;
    }
    h /= 6;
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

// Format color values based on format (Figma-style - no hash for HEX display)
export function formatColorValue(color: HSLColor, format: 'HEX' | 'RGB' | 'HSL' | 'CSS' | 'OKLCH'): string {
  switch (format) {
    case 'HEX':
      return hslToHex(color.h, color.s, color.l).replace('#', ''); // Remove hash for display
    case 'RGB':
      const [r, g, b] = hslToRgb(color.h, color.s, color.l);
      return `${r}, ${g}, ${b}`;
    case 'HSL':
      return `${color.h}, ${color.s}%, ${color.l}%`;
    case 'CSS':
      return `hsl(${color.h}, ${color.s}%, ${color.l}%)`;
    case 'OKLCH':
      const oklch = hslToOklch(color);
      return `${oklch.l.toFixed(3)} ${oklch.c.toFixed(3)} ${oklch.h.toFixed(1)}`; // Simplified OKLCH format
    default:
      return hslToHex(color.h, color.s, color.l).replace('#', '');
  }
}

// Parse color values from different formats (Figma-style - smart hash handling)
export function parseColorValue(value: string, format: 'HEX' | 'RGB' | 'HSL' | 'CSS' | 'OKLCH'): HSLColor | null {
  try {
    const trimmedValue = value.trim();
    
    switch (format) {
      case 'HEX':
        // Smart hash handling for HEX values
        let hexValue = trimmedValue;
        
        // Remove hash if present
        if (hexValue.startsWith('#')) {
          hexValue = hexValue.slice(1);
        }
        
        // Validate hex format (3 or 6 characters)
        if (/^[0-9A-Fa-f]{3}$/.test(hexValue)) {
          // Convert 3-char hex to 6-char hex
          hexValue = hexValue.split('').map(char => char + char).join('');
        }
        
        if (/^[0-9A-Fa-f]{6}$/.test(hexValue)) {
          return hexToHsl('#' + hexValue);
        }
        break;

      case 'RGB':
        // Handle RGB format: "255, 128, 64" or "rgb(255, 128, 64)"
        let rgbMatch;
        if (trimmedValue.includes('rgb(')) {
          rgbMatch = trimmedValue.match(/rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/);
        } else {
          // Handle simplified format: "255, 128, 64"
          const parts = trimmedValue.split(',').map(p => p.trim());
          if (parts.length === 3 && parts.every(p => /^\d+$/.test(p))) {
            rgbMatch = ['', ...parts];
          }
        }
        
        if (rgbMatch) {
          const [, r, g, b] = rgbMatch;
          const rNorm = parseInt(r) / 255;
          const gNorm = parseInt(g) / 255;
          const bNorm = parseInt(b) / 255;
          
          const max = Math.max(rNorm, gNorm, bNorm);
          const min = Math.min(rNorm, gNorm, bNorm);
          const diff = max - min;
          const sum = max + min;
          const l = sum / 2;

          let h = 0;
          let s = 0;

          if (diff !== 0) {
            s = l > 0.5 ? diff / (2 - sum) : diff / sum;

            switch (max) {
              case rNorm:
                h = ((gNorm - bNorm) / diff) + (gNorm < bNorm ? 6 : 0);
                break;
              case gNorm:
                h = (bNorm - rNorm) / diff + 2;
                break;
              case bNorm:
                h = (rNorm - gNorm) / diff + 4;
                break;
            }
            h /= 6;
          }

          return {
            h: Math.round(h * 360),
            s: Math.round(s * 100),
            l: Math.round(l * 100),
          };
        }
        break;

      case 'HSL':
        // Handle HSL format: "240, 100%, 50%" or "hsl(240, 100%, 50%)"
        let hslMatch;
        if (trimmedValue.includes('hsl(')) {
          hslMatch = trimmedValue.match(/hsl\(\s*([\d.]+)\s*,\s*([\d.]+)%?\s*,\s*([\d.]+)%?\s*\)/);
        } else {
          // Handle simplified format: "240, 100%, 50%"
          const parts = trimmedValue.split(',').map(p => p.trim().replace('%', ''));
          if (parts.length === 3 && parts.every(p => /^[\d.]+$/.test(p))) {
            hslMatch = ['', ...parts];
          }
        }
        
        if (hslMatch) {
          const [, h, s, l] = hslMatch;
          return {
            h: Math.max(0, Math.min(360, parseFloat(h))),
            s: Math.max(0, Math.min(100, parseFloat(s))),
            l: Math.max(0, Math.min(100, parseFloat(l))),
          };
        }
        break;

      case 'CSS':
        // Handle CSS format: "hsl(240, 100%, 50%)" or similar CSS color functions
        if (trimmedValue.includes('hsl(')) {
          const hslMatch = trimmedValue.match(/hsl\(\s*([\d.]+)\s*,\s*([\d.]+)%?\s*,\s*([\d.]+)%?\s*\)/);
          if (hslMatch) {
            const [, h, s, l] = hslMatch;
            return {
              h: Math.max(0, Math.min(360, parseFloat(h))),
              s: Math.max(0, Math.min(100, parseFloat(s))),
              l: Math.max(0, Math.min(100, parseFloat(l))),
            };
          }
        } else if (trimmedValue.includes('rgb(')) {
          const rgbMatch = trimmedValue.match(/rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/);
          if (rgbMatch) {
            const [, r, g, b] = rgbMatch;
            return parseColorValue(`${r}, ${g}, ${b}`, 'RGB');
          }
        } else if (trimmedValue.startsWith('#')) {
          return parseColorValue(trimmedValue, 'HEX');
        }
        break;

      case 'OKLCH':
        // Handle simplified OKLCH format: "0.123 0.456 180" or "oklch(0.123 0.456 180)"
        let oklchMatch;
        if (trimmedValue.includes('oklch(')) {
          oklchMatch = trimmedValue.match(/oklch\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)\s*\)/);
        } else {
          // Handle simplified format: "0.123 0.456 180"
          const parts = trimmedValue.split(' ').map(p => p.trim());
          if (parts.length === 3 && parts.every(p => /^[\d.]+$/.test(p))) {
            oklchMatch = ['', ...parts];
          }
        }
        
        if (oklchMatch) {
          const [, l, c, h] = oklchMatch;
          const oklch: OKLCHColor = {
            l: parseFloat(l),
            c: parseFloat(c),
            h: parseFloat(h),
          };
          return oklchToHsl(oklch);
        }
        break;
    }
    
    // If direct parsing fails, try to parse as hex without hash
    if (/^[0-9A-Fa-f]{6}$/.test(trimmedValue)) {
      return hexToHsl('#' + trimmedValue);
    } else if (/^[0-9A-Fa-f]{3}$/.test(trimmedValue)) {
      const expanded = trimmedValue.split('').map(char => char + char).join('');
      return hexToHsl('#' + expanded);
    }
    
    return null;
  } catch {
    return null;
  }
}

// Contrast calculation
export function getContrastRatio(color1: HSLColor, color2: HSLColor): number {
  const getLuminance = (color: HSLColor) => {
    const [r, g, b] = hslToRgb(color.h, color.s, color.l);
    const [rS, gS, bS] = [r, g, b].map(c => {
      c = c / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * rS + 0.7152 * gS + 0.0722 * bS;
  };

  const lum1 = getLuminance(color1);
  const lum2 = getLuminance(color2);
  const brightest = Math.max(lum1, lum2);
  const darkest = Math.min(lum1, lum2);

  return (brightest + 0.05) / (darkest + 0.05);
}

// Generate color scale - FIXED: Always generate consistent 10 weights
export function generateColorScale(color: HSLColor, steps: number = 10): Record<string, string> {
  const scale: Record<string, string> = {};
  const weights = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
  
  // Always generate exactly 10 weights for consistency
  for (let i = 0; i < 10; i++) {
    const lightness = Math.max(5, Math.min(95, 95 - (i * 90) / 9));
    const adjustedSaturation = i === 0 ? Math.min(color.s, 20) : color.s;
    
    scale[weights[i]] = hslToHex(color.h, adjustedSaturation, lightness);
  }
  
  return scale;
}

// Get font family based on provided fontFamily string
function getFontFamilyArray(fontFamily: string): string[] {
  const fontFamilyMap: Record<string, string[]> = {
    'Inter': ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
    'Roboto': ['Roboto', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
    'Open Sans': ['Open Sans', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
    'Lato': ['Lato', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
    'Montserrat': ['Montserrat', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
    'Source Sans Pro': ['Source Sans Pro', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
    'Nunito': ['Nunito', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
    'Poppins': ['Poppins', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
    'Raleway': ['Raleway', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
    'Ubuntu': ['Ubuntu', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
    'Playfair Display': ['Playfair Display', 'Georgia', 'Cambria', 'Times New Roman', 'serif'],
    'Merriweather': ['Merriweather', 'Georgia', 'Cambria', 'Times New Roman', 'serif'],
    'Lora': ['Lora', 'Georgia', 'Cambria', 'Times New Roman', 'serif'],
    'PT Serif': ['PT Serif', 'Georgia', 'Cambria', 'Times New Roman', 'serif'],
    'JetBrains Mono': ['JetBrains Mono', 'Monaco', 'Consolas', 'Liberation Mono', 'monospace'],
    'Fira Code': ['Fira Code', 'Monaco', 'Consolas', 'Liberation Mono', 'monospace'],
    'Source Code Pro': ['Source Code Pro', 'Monaco', 'Consolas', 'Liberation Mono', 'monospace'],
  };

  return fontFamilyMap[fontFamily] || ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'];
}

// Generate design tokens
export function generateDesignTokens(
  primaryColor: HSLColor,
  fontFamily: string,
  secondaryColor?: HSLColor,
  accentColor?: HSLColor
): DesignTokens {
  // Generate color scales
  const primaryScale = generateColorScale(primaryColor);
  const secondaryScale = generateColorScale(secondaryColor || generateAnalogousColors(primaryColor)[0]);
  const accentScale = generateColorScale(accentColor || generateTriadicColors(primaryColor)[0]);
  
  // Generate feedback colors
  const successColor = { h: 142, s: 76, l: 36 };
  const warningColor = { h: 38, s: 92, l: 50 };
  const errorColor = { h: 0, s: 84, l: 60 };
  const infoColor = { h: 199, s: 89, l: 48 };
  
  // Generate neutral scale
  const neutralScale = generateColorScale({ h: 0, s: 0, l: 50 });

  return {
    colors: {
      brand: {
        primary: primaryScale,
        secondary: secondaryScale,
        accent: accentScale,
      },
      feedback: {
        success: generateColorScale(successColor),
        warning: generateColorScale(warningColor),
        error: generateColorScale(errorColor),
        info: generateColorScale(infoColor),
      },
      neutral: neutralScale,
    },
    typography: {
      fontFamily: {
        sans: getFontFamilyArray(fontFamily),
        serif: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
        mono: ['JetBrains Mono', 'Monaco', 'Consolas', 'Liberation Mono', 'monospace'],
      },
      fontSizes: {
        xs: '0.75rem',
        sm: '0.875rem',
        base: '1rem',
        lg: '1.125rem',
        xl: '1.25rem',
        '2xl': '1.5rem',
        '3xl': '1.875rem',
        '4xl': '2.25rem',
        '5xl': '3rem',
      },
      fontWeights: {
        thin: 100,
        light: 300,
        normal: 400,
        medium: 500,
        semibold: 600,
        bold: 700,
        extrabold: 800,
        black: 900,
      },
      lineHeights: {
        none: 1,
        tight: 1.25,
        snug: 1.375,
        normal: 1.5,
        relaxed: 1.625,
        loose: 2,
      },
      letterSpacing: {
        tighter: '-0.05em',
        tight: '-0.025em',
        normal: '0em',
        wide: '0.025em',
        wider: '0.05em',
        widest: '0.1em',
      },
    },
    spacing: {
      px: '1px',
      0: '0px',
      0.5: '0.125rem',
      1: '0.25rem',
      1.5: '0.375rem',
      2: '0.5rem',
      2.5: '0.625rem',
      3: '0.75rem',
      3.5: '0.875rem',
      4: '1rem',
      5: '1.25rem',
      6: '1.5rem',
      7: '1.75rem',
      8: '2rem',
      9: '2.25rem',
      10: '2.5rem',
      11: '2.75rem',
      12: '3rem',
      14: '3.5rem',
      16: '4rem',
      20: '5rem',
      24: '6rem',
      28: '7rem',
      32: '8rem',
      36: '9rem',
      40: '10rem',
      44: '11rem',
      48: '12rem',
      52: '13rem',
      56: '14rem',
      60: '15rem',
      64: '16rem',
      72: '18rem',
      80: '20rem',
      96: '24rem',
    },
    borderRadius: {
      none: '0px',
      sm: '0.125rem',
      base: '0.25rem',
      md: '0.375rem',
      lg: '0.5rem',
      xl: '0.75rem',
      '2xl': '1rem',
      '3xl': '1.5rem',
      full: '9999px',
    },
    breakpoints: {
      xs: '475px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    shadows: {
      sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
      base: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
      md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
      lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
      xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
      '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
      inner: 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
      none: '0 0 #0000',
    },
  };
}

// Apply colors to CSS variables
export function applyColorsToCSS(colors: DesignTokens['colors'], darkMode: boolean = false): void {
  const root = document.documentElement;
  
  // Apply brand colors
  Object.entries(colors.brand).forEach(([name, scale]) => {
    Object.entries(scale).forEach(([weight, color]) => {
      root.style.setProperty(`--color-${name}-${weight}`, color);
    });
  });

  // Apply feedback colors
  Object.entries(colors.feedback).forEach(([name, scale]) => {
    Object.entries(scale).forEach(([weight, color]) => {
      root.style.setProperty(`--color-${name}-${weight}`, color);
    });
  });

  // Apply neutral colors
  Object.entries(colors.neutral).forEach(([weight, color]) => {
    root.style.setProperty(`--color-neutral-${weight}`, color);
  });

  // Update primary color references
  root.style.setProperty('--color-primary', colors.brand.primary[500]);
  root.style.setProperty('--color-secondary', colors.brand.secondary[500]);
  root.style.setProperty('--color-accent', colors.brand.accent[500]);
  
  // Update sidebar primary color
  root.style.setProperty('--color-sidebar-primary', colors.brand.primary[500]);
}

// Generate complementary colors
export function generateComplementaryColor(color: HSLColor): HSLColor {
  return {
    h: (color.h + 180) % 360,
    s: color.s,
    l: color.l,
  };
}

export function generateTriadicColors(color: HSLColor): [HSLColor, HSLColor] {
  return [
    { h: (color.h + 120) % 360, s: color.s, l: color.l },
    { h: (color.h + 240) % 360, s: color.s, l: color.l },
  ];
}

export function generateAnalogousColors(color: HSLColor): [HSLColor, HSLColor] {
  return [
    { h: (color.h + 30) % 360, s: color.s, l: color.l },
    { h: (color.h - 30 + 360) % 360, s: color.s, l: color.l },
  ];
}

// Utility functions
export function copyToClipboard(text: string): Promise<boolean> {
  return new Promise((resolve) => {
    try {
      // Try modern clipboard API first (with secure context check)
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text)
          .then(() => resolve(true))
          .catch(() => {
            // Fallback to execCommand if modern API fails
            resolve(fallbackCopyToClipboard(text));
          });
        return;
      }
      
      // Use fallback method directly if modern API is not available
      resolve(fallbackCopyToClipboard(text));
    } catch (error) {
      // Ultimate fallback
      resolve(fallbackCopyToClipboard(text));
    }
  });
}

// Robust fallback clipboard function
function fallbackCopyToClipboard(text: string): boolean {
  try {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    
    // Make the textarea out of viewport
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    textArea.style.width = '2em';
    textArea.style.height = '2em';
    textArea.style.padding = '0';
    textArea.style.border = 'none';
    textArea.style.outline = 'none';
    textArea.style.boxShadow = 'none';
    textArea.style.background = 'transparent';
    
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    textArea.setSelectionRange(0, text.length);
    
    const successful = document.execCommand('copy');
    document.body.removeChild(textArea);
    
    return successful;
  } catch (err) {
    console.warn('Fallback clipboard copy failed:', err);
    return false;
  }
}

export function adjustColorLightness(color: HSLColor, amount: number): HSLColor {
  return {
    ...color,
    l: Math.max(0, Math.min(100, color.l + amount)),
  };
}

export function adjustColorSaturation(color: HSLColor, amount: number): HSLColor {
  return {
    ...color,
    s: Math.max(0, Math.min(100, color.s + amount)),
  };
}

export function mixColors(color1: HSLColor, color2: HSLColor, ratio: number = 0.5): HSLColor {
  const hDiff = Math.abs(color2.h - color1.h);
  const hMix = hDiff > 180 
    ? (color1.h + color2.h + 360) / 2 % 360
    : (color1.h + color2.h) / 2;
    
  return {
    h: hMix,
    s: color1.s + (color2.s - color1.s) * ratio,
    l: color1.l + (color2.l - color1.l) * ratio,
  };
}

// Validation functions
export function isValidHexColor(hex: string): boolean {
  return /^#[0-9A-Fa-f]{6}$/.test(hex);
}

export function isValidHSLColor(hsl: HSLColor): boolean {
  return (
    hsl.h >= 0 && hsl.h <= 360 &&
    hsl.s >= 0 && hsl.s <= 100 &&
    hsl.l >= 0 && hsl.l <= 100
  );
}

// Get readable text color based on background
export function getReadableTextColor(backgroundColor: HSLColor): string {
  const whiteContrast = getContrastRatio(backgroundColor, { h: 0, s: 0, l: 100 });
  const blackContrast = getContrastRatio(backgroundColor, { h: 0, s: 0, l: 0 });
  
  return whiteContrast > blackContrast ? '#ffffff' : '#000000';
}

// Theme-aware color generation
export function generateThemeColors(primaryColor: HSLColor, darkMode: boolean) {
  const baseColors = {
    primary: primaryColor,
    secondary: generateAnalogousColors(primaryColor)[0],
    accent: generateTriadicColors(primaryColor)[0],
  };

  if (darkMode) {
    return {
      primary: adjustColorLightness(baseColors.primary, 20),
      secondary: adjustColorLightness(baseColors.secondary, 15),
      accent: adjustColorLightness(baseColors.accent, 25),
    };
  }

  return baseColors;
}