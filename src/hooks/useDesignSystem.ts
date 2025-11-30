import { useState, useEffect, useMemo } from 'react';
import { HSLColor, generateColorScale, hslToHex } from '../utils/colorUtils';
import { colorSets } from '../constants/colorSets';
import { typography } from '../constants/typography';

export type Platform = 'react' | 'flutter';

export interface ColorLocks {
  primary: boolean;
  secondary: boolean;
  accent: boolean;
}

// Function to lighten colors for dark mode
const adjustColorForDarkMode = (color: HSLColor, darkMode: boolean): HSLColor => {
  if (!darkMode) return color;
  
  // In dark mode, make colors lighter and more vibrant for better visibility
  return {
    h: color.h,
    s: Math.min(100, color.s * 1.1), // Increase saturation slightly
    l: Math.max(40, Math.min(80, color.l + 20)) // Increase lightness, keeping within reasonable bounds
  };
};

// Function to generate accent color as primary-50
const generateAccentFromPrimary = (primaryColor: HSLColor): HSLColor => {
  const primaryScale = generateColorScale(primaryColor);
  // Get the 50 shade which is the lightest
  const accentHex = primaryScale[50];
  
  // Convert back to HSL for consistency
  const hex = accentHex.replace('#', '');
  const r = parseInt(hex.substr(0, 2), 16) / 255;
  const g = parseInt(hex.substr(2, 2), 16) / 255;
  const b = parseInt(hex.substr(4, 2), 16) / 255;
  
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;
  
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }
  
  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  };
};

export function useDesignSystem() {
  const [primaryColor, setPrimaryColorState] = useState<HSLColor>({ h: 271, s: 91, l: 54 }); // #9116fe - Beautiful vibrant purple
  const [secondaryColor, setSecondaryColorState] = useState<HSLColor>({ h: 284, s: 43, l: 27 }); // #522762 - Deep purple
  const [accentColor, setAccentColorState] = useState<HSLColor>({ h: 270, s: 25, l: 96 }); // #f2f0f5 - Very light lavender/gray
  const [fontFamily, setFontFamily] = useState('Inter');
  const [platform, setPlatform] = useState<Platform>('react');
  const [darkMode, setDarkMode] = useState(false);
  const [colorLocks, setColorLocks] = useState<ColorLocks>({
    primary: false,
    secondary: false,
    accent: false,
  });

  // Auto-generate accent color from primary
  useEffect(() => {
    if (!colorLocks.accent) {
      const newAccent = generateAccentFromPrimary(primaryColor);
      setAccentColorState(newAccent);
    }
  }, [primaryColor, colorLocks.accent]);

  // Wrapper functions that handle dark mode adjustments
  const setPrimaryColor = (color: HSLColor) => {
    setPrimaryColorState(color);
  };

  const setSecondaryColor = (color: HSLColor) => {
    setSecondaryColorState(color);
  };

  const setAccentColor = (color: HSLColor) => {
    setAccentColorState(color);
  };

  const toggleColorLock = (colorType: keyof ColorLocks) => {
    setColorLocks(prev => ({
      ...prev,
      [colorType]: !prev[colorType]
    }));
  };

  const randomizeColors = () => {
    const randomSet = colorSets[Math.floor(Math.random() * colorSets.length)];
    
    if (!colorLocks.primary) {
      setPrimaryColor(randomSet.primary);
    }
    if (!colorLocks.secondary) {
      setSecondaryColor(randomSet.secondary);
    }
    // Accent will be auto-generated from primary if not locked
  };

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  // Apply dark mode adjustments to colors
  const adjustedPrimaryColor = useMemo(() => 
    adjustColorForDarkMode(primaryColor, darkMode), 
    [primaryColor, darkMode]
  );
  
  const adjustedSecondaryColor = useMemo(() => 
    adjustColorForDarkMode(secondaryColor, darkMode), 
    [secondaryColor, darkMode]
  );
  
  const adjustedAccentColor = useMemo(() => 
    adjustColorForDarkMode(accentColor, darkMode), 
    [accentColor, darkMode]
  );

  const designTokens = useMemo(() => {
    // Use adjusted colors for design tokens
    const currentPrimary = adjustedPrimaryColor;
    const currentSecondary = adjustedSecondaryColor;
    const currentAccent = adjustedAccentColor;

    const primaryScale = generateColorScale(currentPrimary);
    const secondaryScale = generateColorScale(currentSecondary);
    const accentScale = generateColorScale(currentAccent);

    // Generate semantic colors with better contrast for dark mode
    const successBase = darkMode ? { h: 142, s: 76, l: 56 } : { h: 142, s: 76, l: 36 };
    const warningBase = darkMode ? { h: 38, s: 92, l: 60 } : { h: 38, s: 92, l: 50 };
    const errorBase = darkMode ? { h: 0, s: 84, l: 66 } : { h: 0, s: 84, l: 60 };
    const infoBase = darkMode ? { h: 199, s: 89, l: 64 } : { h: 199, s: 89, l: 48 };

    const successScale = generateColorScale(successBase);
    const warningScale = generateColorScale(warningBase);
    const errorScale = generateColorScale(errorBase);
    const infoScale = generateColorScale(infoBase);

    // Generate neutral scale
    const neutralBase = { h: 0, s: 0, l: darkMode ? 50 : 50 };
    const neutralScale = generateColorScale(neutralBase);

    return {
      colors: {
        brand: {
          primary: primaryScale,
          secondary: secondaryScale,
          accent: accentScale,
        },
        feedback: {
          success: successScale,
          warning: warningScale,
          error: errorScale,
          info: infoScale,
        },
        neutral: neutralScale,
      },
      typography: {
        fontFamily: {
          sans: [fontFamily, 'system-ui', 'sans-serif'],
        },
        fontSizes: typography.fontSizes,
        fontWeights: typography.fontWeights,
        lineHeights: typography.lineHeights,
        letterSpacing: typography.letterSpacing,
      },
      spacing: {
        'px': '1px',
        '0': '0',
        '0.5': '0.125rem',
        '1': '0.25rem',
        '1.5': '0.375rem',
        '2': '0.5rem',
        '2.5': '0.625rem',
        '3': '0.75rem',
        '3.5': '0.875rem',
        '4': '1rem',
        '5': '1.25rem',
        '6': '1.5rem',
        '7': '1.75rem',
        '8': '2rem',
        '9': '2.25rem',
        '10': '2.5rem',
        '11': '2.75rem',
        '12': '3rem',
        '14': '3.5rem',
        '16': '4rem',
        '20': '5rem',
        '24': '6rem',
        '28': '7rem',
        '32': '8rem',
        '36': '9rem',
        '40': '10rem',
        '44': '11rem',
        '48': '12rem',
        '52': '13rem',
        '56': '14rem',
        '60': '15rem',
        '64': '16rem',
        '72': '18rem',
        '80': '20rem',
        '96': '24rem',
      },
      borderRadius: {
        'none': '0',
        'sm': '0.125rem',
        'base': '0.25rem',
        'md': '0.375rem',
        'lg': '0.5rem',
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
        'full': '9999px',
      },
      shadows: {
        'sm': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        'base': '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
        'md': '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
        'lg': '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
        'xl': '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
        '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
        'inner': 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
        'none': '0 0 #0000',
      },
      breakpoints: {
        'mobile': '375px',
        'tablet': '768px',
        'desktop': '1024px',
        'wide': '1440px',
      }
    };
  }, [adjustedPrimaryColor, adjustedSecondaryColor, adjustedAccentColor, fontFamily, darkMode]);

  return {
    // Return the original colors for the UI, adjustments are handled internally
    primaryColor,
    secondaryColor,
    accentColor,
    fontFamily,
    platform,
    darkMode,
    colorLocks,
    designTokens,
    setPrimaryColor,
    setSecondaryColor,
    setAccentColor,
    setFontFamily,
    setPlatform,
    toggleColorLock,
    randomizeColors,
    toggleDarkMode,
    // Also expose adjusted colors for components that need them
    adjustedPrimaryColor,
    adjustedSecondaryColor,
    adjustedAccentColor,
  };
}