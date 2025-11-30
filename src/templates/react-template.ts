import { HSLColor, hslToHex } from '../utils/colorUtils';

interface TokenData {
  primaryColor: HSLColor;
  secondaryColor: HSLColor;
  accentColor: HSLColor;
  fontFamily: string;
}

// Helper function to convert hex to RGB values (0-1 range)
function hexToRgb(hex: string): { r: number; g: number; b: number } {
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
function adjustColor(hex: string, amount: number): string {
  const rgb = hexToRgb(hex);
  const adjust = (value: number) => Math.max(0, Math.min(1, value + amount));
  
  const r = Math.round(adjust(rgb.r) * 255);
  const g = Math.round(adjust(rgb.g) * 255);
  const b = Math.round(adjust(rgb.b) * 255);
  
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

// Helper function to get contrast color
function getContrastColor(hex: string): string {
  const rgb = hexToRgb(hex);
  const luminance = 0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b;
  return luminance > 0.5 ? '#000000' : '#FFFFFF';
}

export function generateReactPrimitives(tokenData: TokenData) {
  const { primaryColor, secondaryColor, accentColor, fontFamily } = tokenData;
  
  const primaryHex = hslToHex(primaryColor.h, primaryColor.s, primaryColor.l);
  const secondaryHex = hslToHex(secondaryColor.h, secondaryColor.s, secondaryColor.l);
  const accentHex = hslToHex(accentColor.h, accentColor.s, accentColor.l);

  // Create all variable IDs
  const variableIds: string[] = [];
  const variables: any[] = [];
  let variableIdCounter = 1000;

  // Helper function to create color variable
  const createColorVariable = (name: string, lightHex: string, darkHex: string) => {
    const id = `VariableID:${variableIdCounter++}`;
    variableIds.push(id);
    
    const lightRgb = hexToRgb(lightHex);
    const darkRgb = hexToRgb(darkHex);
    
    return {
      id,
      name,
      description: "",
      type: "COLOR",
      scopes: ["ALL_SCOPES"],
      hiddenFromPublishing: false,
      codeSyntax: {},
      valuesByMode: {
        "mode:light": {
          type: "SOLID",
          r: lightRgb.r,
          g: lightRgb.g,
          b: lightRgb.b,
          a: 1
        },
        "mode:dark": {
          type: "SOLID",
          r: darkRgb.r,
          g: darkRgb.g,
          b: darkRgb.b,
          a: 1
        }
      },
      resolvedValuesByMode: {
        "mode:light": {
          resolvedValue: {
            r: lightRgb.r,
            g: lightRgb.g,
            b: lightRgb.b,
            a: 1
          }
        },
        "mode:dark": {
          resolvedValue: {
            r: darkRgb.r,
            g: darkRgb.g,
            b: darkRgb.b,
            a: 1
          }
        }
      }
    };
  };

  // Helper function to create string variable
  const createStringVariable = (name: string, value: string) => {
    const id = `VariableID:${variableIdCounter++}`;
    variableIds.push(id);
    
    return {
      id,
      name,
      description: "",
      type: "STRING",
      scopes: ["ALL_SCOPES"],
      hiddenFromPublishing: false,
      codeSyntax: {},
      valuesByMode: {
        "mode:light": value,
        "mode:dark": value
      },
      resolvedValuesByMode: {
        "mode:light": { resolvedValue: value },
        "mode:dark": { resolvedValue: value }
      }
    };
  };

  // Helper function to create float variable
  const createFloatVariable = (name: string, value: number) => {
    const id = `VariableID:${variableIdCounter++}`;
    variableIds.push(id);
    
    return {
      id,
      name,
      description: "",
      type: "FLOAT",
      scopes: ["ALL_SCOPES"],
      hiddenFromPublishing: false,
      codeSyntax: {},
      valuesByMode: {
        "mode:light": value,
        "mode:dark": value
      },
      resolvedValuesByMode: {
        "mode:light": { resolvedValue: value },
        "mode:dark": { resolvedValue: value }
      }
    };
  };

  // ===========================================
  // REACT DESIGN SYSTEM COLORS - SIMPLIFIED
  // ===========================================

  // Brand Colors - Clean Hierarchy
  variables.push(createColorVariable('Colors/Primary/Primary', primaryHex, primaryHex));
  variables.push(createColorVariable('Colors/Primary/Primary Hover', adjustColor(primaryHex, -0.1), adjustColor(primaryHex, 0.1)));
  variables.push(createColorVariable('Colors/Primary/Primary Active', adjustColor(primaryHex, -0.2), adjustColor(primaryHex, 0.2)));
  variables.push(createColorVariable('Colors/Primary/Primary Light', adjustColor(primaryHex, 0.3), adjustColor(primaryHex, -0.2)));
  variables.push(createColorVariable('Colors/Primary/Primary Dark', adjustColor(primaryHex, -0.3), adjustColor(primaryHex, 0.2)));

  variables.push(createColorVariable('Colors/Secondary/Secondary', secondaryHex, secondaryHex));
  variables.push(createColorVariable('Colors/Secondary/Secondary Hover', adjustColor(secondaryHex, -0.1), adjustColor(secondaryHex, 0.1)));
  variables.push(createColorVariable('Colors/Secondary/Secondary Active', adjustColor(secondaryHex, -0.2), adjustColor(secondaryHex, 0.2)));
  variables.push(createColorVariable('Colors/Secondary/Secondary Light', adjustColor(secondaryHex, 0.3), adjustColor(secondaryHex, -0.2)));
  variables.push(createColorVariable('Colors/Secondary/Secondary Dark', adjustColor(secondaryHex, -0.3), adjustColor(secondaryHex, 0.2)));

  variables.push(createColorVariable('Colors/Accent/Accent', accentHex, accentHex));
  variables.push(createColorVariable('Colors/Accent/Accent Hover', adjustColor(accentHex, -0.1), adjustColor(accentHex, 0.1)));
  variables.push(createColorVariable('Colors/Accent/Accent Active', adjustColor(accentHex, -0.2), adjustColor(accentHex, 0.2)));
  variables.push(createColorVariable('Colors/Accent/Accent Light', adjustColor(accentHex, 0.3), adjustColor(accentHex, -0.2)));
  variables.push(createColorVariable('Colors/Accent/Accent Dark', adjustColor(accentHex, -0.3), adjustColor(accentHex, 0.2)));

  // Neutral Colors - Professional Scale
  variables.push(createColorVariable('Colors/Neutral/White', '#FFFFFF', '#000000'));
  variables.push(createColorVariable('Colors/Neutral/Gray 50', '#FAFAFA', '#0A0A0A'));
  variables.push(createColorVariable('Colors/Neutral/Gray 100', '#F5F5F5', '#141414'));
  variables.push(createColorVariable('Colors/Neutral/Gray 200', '#E5E5E5', '#1F1F1F'));
  variables.push(createColorVariable('Colors/Neutral/Gray 300', '#D4D4D4', '#2A2A2A'));
  variables.push(createColorVariable('Colors/Neutral/Gray 400', '#A3A3A3', '#525252'));
  variables.push(createColorVariable('Colors/Neutral/Gray 500', '#737373', '#737373'));
  variables.push(createColorVariable('Colors/Neutral/Gray 600', '#525252', '#A3A3A3'));
  variables.push(createColorVariable('Colors/Neutral/Gray 700', '#404040', '#D4D4D4'));
  variables.push(createColorVariable('Colors/Neutral/Gray 800', '#262626', '#E5E5E5'));
  variables.push(createColorVariable('Colors/Neutral/Gray 900', '#171717', '#F5F5F5'));
  variables.push(createColorVariable('Colors/Neutral/Black', '#000000', '#FFFFFF'));

  // ===========================================
  // SEMANTIC COLORS - COMPREHENSIVE SYSTEM
  // ===========================================

  // Success Colors - Green System
  variables.push(createColorVariable('Colors/Semantic/Success/Success', '#10B981', '#34D399'));
  variables.push(createColorVariable('Colors/Semantic/Success/Success Light', '#D1FAE5', '#064E3B'));
  variables.push(createColorVariable('Colors/Semantic/Success/Success Dark', '#065F46', '#6EE7B7'));
  variables.push(createColorVariable('Colors/Semantic/Success/Success Hover', '#059669', '#4ADE80'));
  variables.push(createColorVariable('Colors/Semantic/Success/On Success', '#FFFFFF', '#000000'));

  // Warning Colors - Amber System
  variables.push(createColorVariable('Colors/Semantic/Warning/Warning', '#F59E0B', '#FBBF24'));
  variables.push(createColorVariable('Colors/Semantic/Warning/Warning Light', '#FEF3C7', '#92400E'));
  variables.push(createColorVariable('Colors/Semantic/Warning/Warning Dark', '#92400E', '#FCD34D'));
  variables.push(createColorVariable('Colors/Semantic/Warning/Warning Hover', '#D97706', '#F9A825'));
  variables.push(createColorVariable('Colors/Semantic/Warning/On Warning', '#000000', '#000000'));

  // Error Colors - Red System
  variables.push(createColorVariable('Colors/Semantic/Error/Error', '#EF4444', '#F87171'));
  variables.push(createColorVariable('Colors/Semantic/Error/Error Light', '#FEE2E2', '#7F1D1D'));
  variables.push(createColorVariable('Colors/Semantic/Error/Error Dark', '#7F1D1D', '#FCA5A5'));
  variables.push(createColorVariable('Colors/Semantic/Error/Error Hover', '#DC2626', '#F56565'));
  variables.push(createColorVariable('Colors/Semantic/Error/On Error', '#FFFFFF', '#000000'));

  // Info Colors - Blue System
  variables.push(createColorVariable('Colors/Semantic/Info/Info', '#3B82F6', '#60A5FA'));
  variables.push(createColorVariable('Colors/Semantic/Info/Info Light', '#DBEAFE', '#1E3A8A'));
  variables.push(createColorVariable('Colors/Semantic/Info/Info Dark', '#1D4ED8', '#93C5FD'));
  variables.push(createColorVariable('Colors/Semantic/Info/Info Hover', '#2563EB', '#4F9CF9'));
  variables.push(createColorVariable('Colors/Semantic/Info/On Info', '#FFFFFF', '#000000'));

  // Destructive Colors - Alternative Red System
  variables.push(createColorVariable('Colors/Semantic/Destructive/Destructive', '#DC2626', '#F87171'));
  variables.push(createColorVariable('Colors/Semantic/Destructive/Destructive Light', '#FEE2E2', '#7F1D1D'));
  variables.push(createColorVariable('Colors/Semantic/Destructive/Destructive Dark', '#991B1B', '#FCA5A5'));
  variables.push(createColorVariable('Colors/Semantic/Destructive/On Destructive', '#FFFFFF', '#000000'));

  // Surface Colors - Modern Web Design
  variables.push(createColorVariable('Colors/Surface/Background', '#FFFFFF', '#000000'));
  variables.push(createColorVariable('Colors/Surface/Card', '#FFFFFF', '#0A0A0A'));
  variables.push(createColorVariable('Colors/Surface/Modal', '#FFFFFF', '#141414'));
  variables.push(createColorVariable('Colors/Surface/Elevated', '#FFFFFF', '#1F1F1F'));
  variables.push(createColorVariable('Colors/Surface/Overlay', '#00000080', '#FFFFFF20'));

  // Text Colors - Accessible Hierarchy
  variables.push(createColorVariable('Colors/Text/Primary', '#171717', '#FAFAFA'));
  variables.push(createColorVariable('Colors/Text/Secondary', '#525252', '#D4D4D4'));
  variables.push(createColorVariable('Colors/Text/Tertiary', '#737373', '#A3A3A3'));
  variables.push(createColorVariable('Colors/Text/Disabled', '#A3A3A3', '#525252'));
  variables.push(createColorVariable('Colors/Text/Link', primaryHex, primaryHex));
  variables.push(createColorVariable('Colors/Text/On Primary', getContrastColor(primaryHex), getContrastColor(primaryHex)));

  // Border Colors
  variables.push(createColorVariable('Colors/Border/Default', '#E5E5E5', '#2A2A2A'));
  variables.push(createColorVariable('Colors/Border/Muted', '#F5F5F5', '#1F1F1F'));
  variables.push(createColorVariable('Colors/Border/Strong', '#D4D4D4', '#404040'));
  variables.push(createColorVariable('Colors/Border/Focus', primaryHex, primaryHex));

  // ===========================================
  // TYPOGRAPHY - WEB OPTIMIZED
  // ===========================================

  // Font Families - ONLY ONE FONT
  variables.push(createStringVariable('Typography/Font Family/Brand', fontFamily));

  // Font Weights - Easy Designer Access
  variables.push(createFloatVariable('Typography/Font Weight/Thin', 100));
  variables.push(createFloatVariable('Typography/Font Weight/Light', 300));
  variables.push(createFloatVariable('Typography/Font Weight/Regular', 400));
  variables.push(createFloatVariable('Typography/Font Weight/Medium', 500));
  variables.push(createFloatVariable('Typography/Font Weight/Semibold', 600));
  variables.push(createFloatVariable('Typography/Font Weight/Bold', 700));
  variables.push(createFloatVariable('Typography/Font Weight/Black', 900));

  // Font Sizes - Web Scale
  variables.push(createFloatVariable('Typography/Font Size/XS', 12));
  variables.push(createFloatVariable('Typography/Font Size/SM', 14));
  variables.push(createFloatVariable('Typography/Font Size/Base', 16));
  variables.push(createFloatVariable('Typography/Font Size/LG', 18));
  variables.push(createFloatVariable('Typography/Font Size/XL', 20));
  variables.push(createFloatVariable('Typography/Font Size/2XL', 24));
  variables.push(createFloatVariable('Typography/Font Size/3XL', 30));
  variables.push(createFloatVariable('Typography/Font Size/4XL', 36));
  variables.push(createFloatVariable('Typography/Font Size/5XL', 48));
  variables.push(createFloatVariable('Typography/Font Size/6XL', 60));
  variables.push(createFloatVariable('Typography/Font Size/7XL', 72));
  variables.push(createFloatVariable('Typography/Font Size/8XL', 96));

  // Line Heights - Optimized for Web
  variables.push(createFloatVariable('Typography/Line Height/Tight', 1.25));
  variables.push(createFloatVariable('Typography/Line Height/Snug', 1.375));
  variables.push(createFloatVariable('Typography/Line Height/Normal', 1.5));
  variables.push(createFloatVariable('Typography/Line Height/Relaxed', 1.625));
  variables.push(createFloatVariable('Typography/Line Height/Loose', 2));

  // Letter Spacing - Professional Typography
  variables.push(createFloatVariable('Typography/Letter Spacing/Tighter', -0.05));
  variables.push(createFloatVariable('Typography/Letter Spacing/Tight', -0.025));
  variables.push(createFloatVariable('Typography/Letter Spacing/Normal', 0));
  variables.push(createFloatVariable('Typography/Letter Spacing/Wide', 0.025));
  variables.push(createFloatVariable('Typography/Letter Spacing/Wider', 0.05));
  variables.push(createFloatVariable('Typography/Letter Spacing/Widest', 0.1));

  // ===========================================
  // SPACING - WEB DESIGN SYSTEM
  // ===========================================

  // Base Spacing Scale - rem based
  variables.push(createFloatVariable('Spacing/Base/0', 0));
  variables.push(createFloatVariable('Spacing/Base/1', 4));    // 0.25rem
  variables.push(createFloatVariable('Spacing/Base/2', 8));    // 0.5rem
  variables.push(createFloatVariable('Spacing/Base/3', 12));   // 0.75rem
  variables.push(createFloatVariable('Spacing/Base/4', 16));   // 1rem
  variables.push(createFloatVariable('Spacing/Base/5', 20));   // 1.25rem
  variables.push(createFloatVariable('Spacing/Base/6', 24));   // 1.5rem
  variables.push(createFloatVariable('Spacing/Base/8', 32));   // 2rem
  variables.push(createFloatVariable('Spacing/Base/10', 40));  // 2.5rem
  variables.push(createFloatVariable('Spacing/Base/12', 48));  // 3rem
  variables.push(createFloatVariable('Spacing/Base/16', 64));  // 4rem
  variables.push(createFloatVariable('Spacing/Base/20', 80));  // 5rem
  variables.push(createFloatVariable('Spacing/Base/24', 96));  // 6rem

  // Component Spacing - Web UI
  variables.push(createFloatVariable('Spacing/Component/Button Padding X', 20));
  variables.push(createFloatVariable('Spacing/Component/Button Padding Y', 10));
  variables.push(createFloatVariable('Spacing/Component/Input Padding X', 12));
  variables.push(createFloatVariable('Spacing/Component/Input Padding Y', 8));
  variables.push(createFloatVariable('Spacing/Component/Card Padding', 20));
  variables.push(createFloatVariable('Spacing/Component/Modal Padding', 24));
  variables.push(createFloatVariable('Spacing/Component/Section Gap', 48));

  // Layout Spacing
  variables.push(createFloatVariable('Spacing/Layout/Container Max Width', 1200));
  variables.push(createFloatVariable('Spacing/Layout/Container Padding', 24));
  variables.push(createFloatVariable('Spacing/Layout/Grid Gap', 24));
  variables.push(createFloatVariable('Spacing/Layout/Section Spacing', 80));

  // ===========================================
  // SHADOWS - WEB DESIGN ELEVATION
  // ===========================================

  // Box Shadow Scale - CSS Compatible
  variables.push(createStringVariable('Shadow/None', 'none'));
  variables.push(createStringVariable('Shadow/XS', '0 1px 2px 0 rgba(0, 0, 0, 0.05)'));
  variables.push(createStringVariable('Shadow/SM', '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)'));
  variables.push(createStringVariable('Shadow/Base', '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'));
  variables.push(createStringVariable('Shadow/MD', '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'));
  variables.push(createStringVariable('Shadow/LG', '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'));
  variables.push(createStringVariable('Shadow/XL', '0 25px 50px -12px rgba(0, 0, 0, 0.25)'));
  variables.push(createStringVariable('Shadow/2XL', '0 50px 100px -20px rgba(0, 0, 0, 0.25)'));

  // ===========================================
  // BORDER RADIUS - WEB COMPONENTS
  // ===========================================

  variables.push(createFloatVariable('Border Radius/None', 0));
  variables.push(createFloatVariable('Border Radius/SM', 2));
  variables.push(createFloatVariable('Border Radius/Base', 4));
  variables.push(createFloatVariable('Border Radius/MD', 6));
  variables.push(createFloatVariable('Border Radius/LG', 8));
  variables.push(createFloatVariable('Border Radius/XL', 12));
  variables.push(createFloatVariable('Border Radius/2XL', 16));
  variables.push(createFloatVariable('Border Radius/3XL', 24));
  variables.push(createFloatVariable('Border Radius/Full', 9999));

  // Component Specific Radius
  variables.push(createFloatVariable('Border Radius/Button', 6));
  variables.push(createFloatVariable('Border Radius/Input', 6));
  variables.push(createFloatVariable('Border Radius/Card', 8));
  variables.push(createFloatVariable('Border Radius/Modal', 12));

  // ===========================================
  // COMPONENT DIMENSIONS - WEB STANDARDS
  // ===========================================

  // Button Dimensions
  variables.push(createFloatVariable('Component/Button/Height SM', 32));
  variables.push(createFloatVariable('Component/Button/Height Base', 40));
  variables.push(createFloatVariable('Component/Button/Height LG', 48));
  variables.push(createFloatVariable('Component/Button/Min Width', 80));

  // Input Dimensions
  variables.push(createFloatVariable('Component/Input/Height SM', 32));
  variables.push(createFloatVariable('Component/Input/Height Base', 40));
  variables.push(createFloatVariable('Component/Input/Height LG', 48));
  variables.push(createFloatVariable('Component/Input/Min Width', 200));

  // Navigation
  variables.push(createFloatVariable('Component/Navbar/Height', 64));
  variables.push(createFloatVariable('Component/Sidebar/Width', 280));
  variables.push(createFloatVariable('Component/Breadcrumb/Height', 32));

  // Content
  variables.push(createFloatVariable('Component/Card/Min Height', 120));
  variables.push(createFloatVariable('Component/Modal/Max Width', 512));
  variables.push(createFloatVariable('Component/Modal/Min Width', 400));
  variables.push(createFloatVariable('Component/Avatar/Size SM', 32));
  variables.push(createFloatVariable('Component/Avatar/Size Base', 40));
  variables.push(createFloatVariable('Component/Avatar/Size LG', 48));

  // Interactive Elements
  variables.push(createFloatVariable('Component/Checkbox/Size', 16));
  variables.push(createFloatVariable('Component/Radio/Size', 16));
  variables.push(createFloatVariable('Component/Switch/Width', 44));
  variables.push(createFloatVariable('Component/Switch/Height', 24));

  return {
    id: "VariableCollectionId:1333:2315",
    name: "React Design System Primitives", 
    modes: [
      { modeId: "mode:light", name: "Light" },
      { modeId: "mode:dark", name: "Dark" }
    ],
    variables
  };
}

export function generateReactTokens(tokenData: TokenData) {
  const { primaryColor, secondaryColor, accentColor, fontFamily } = tokenData;
  
  const primaryHex = hslToHex(primaryColor.h, primaryColor.s, primaryColor.l);
  const secondaryHex = hslToHex(secondaryColor.h, secondaryColor.s, secondaryColor.l);
  const accentHex = hslToHex(accentColor.h, accentColor.s, accentColor.l);

  // Create semantic tokens that reference primitives
  const variableIds: string[] = [];
  const variables: any[] = [];
  let variableIdCounter = 2000;

  // Helper function to create color token
  const createColorToken = (name: string, lightRef: string, darkRef: string) => {
    const id = `VariableID:${variableIdCounter++}`;
    variableIds.push(id);
    
    const lightRgb = hexToRgb(lightRef);
    const darkRgb = hexToRgb(darkRef);
    
    return {
      id,
      name,
      description: "Semantic token for React components",
      type: "COLOR",
      scopes: ["ALL_SCOPES"],
      hiddenFromPublishing: false,
      codeSyntax: {},
      valuesByMode: {
        "mode:light": {
          type: "SOLID",
          r: lightRgb.r,
          g: lightRgb.g,
          b: lightRgb.b,
          a: 1
        },
        "mode:dark": {
          type: "SOLID",
          r: darkRgb.r,
          g: darkRgb.g,
          b: darkRgb.b,
          a: 1
        }
      },
      resolvedValuesByMode: {
        "mode:light": {
          resolvedValue: {
            r: lightRgb.r,
            g: lightRgb.g,
            b: lightRgb.b,
            a: 1
          }
        },
        "mode:dark": {
          resolvedValue: {
            r: darkRgb.r,
            g: darkRgb.g,
            b: darkRgb.b,
            a: 1
          }
        }
      }
    };
  };

  // Helper function to create string token
  const createStringToken = (name: string, value: string) => {
    const id = `VariableID:${variableIdCounter++}`;
    variableIds.push(id);
    
    return {
      id,
      name,
      description: "Semantic token for React components",
      type: "STRING",
      scopes: ["ALL_SCOPES"],
      hiddenFromPublishing: false,
      codeSyntax: {},
      valuesByMode: {
        "mode:light": value,
        "mode:dark": value
      },
      resolvedValuesByMode: {
        "mode:light": { resolvedValue: value },
        "mode:dark": { resolvedValue: value }
      }
    };
  };

  // Helper function to create float token
  const createFloatToken = (name: string, value: number) => {
    const id = `VariableID:${variableIdCounter++}`;
    variableIds.push(id);
    
    return {
      id,
      name,
      description: "Semantic token for React components",
      type: "FLOAT",
      scopes: ["ALL_SCOPES"],
      hiddenFromPublishing: false,
      codeSyntax: {},
      valuesByMode: {
        "mode:light": value,
        "mode:dark": value
      },
      resolvedValuesByMode: {
        "mode:light": { resolvedValue: value },
        "mode:dark": { resolvedValue: value }
      }
    };
  };

  // ===========================================
  // COMPREHENSIVE REACT SEMANTIC TOKENS
  // ===========================================

  // Button Tokens
  variables.push(createColorToken('Tokens/Button/Primary Background', primaryHex, primaryHex));
  variables.push(createColorToken('Tokens/Button/Primary Text', getContrastColor(primaryHex), getContrastColor(primaryHex)));
  variables.push(createColorToken('Tokens/Button/Primary Hover', adjustColor(primaryHex, -0.1), adjustColor(primaryHex, 0.1)));
  variables.push(createColorToken('Tokens/Button/Secondary Background', secondaryHex, secondaryHex));
  variables.push(createColorToken('Tokens/Button/Secondary Text', getContrastColor(secondaryHex), getContrastColor(secondaryHex)));
  variables.push(createColorToken('Tokens/Button/Outline Border', primaryHex, primaryHex));
  variables.push(createColorToken('Tokens/Button/Disabled Background', '#F5F5F5', '#2A2A2A'));
  variables.push(createColorToken('Tokens/Button/Disabled Text', '#A3A3A3', '#525252'));

  // Form Tokens
  variables.push(createColorToken('Tokens/Form/Input Background', '#FFFFFF', '#0A0A0A'));
  variables.push(createColorToken('Tokens/Form/Input Border', '#E5E5E5', '#2A2A2A'));
  variables.push(createColorToken('Tokens/Form/Input Border Focus', primaryHex, primaryHex));
  variables.push(createColorToken('Tokens/Form/Input Text', '#171717', '#FAFAFA'));
  variables.push(createColorToken('Tokens/Form/Input Placeholder', '#737373', '#A3A3A3'));
  variables.push(createColorToken('Tokens/Form/Label Text', '#404040', '#D4D4D4'));
  variables.push(createColorToken('Tokens/Form/Error Text', '#EF4444', '#F87171'));
  variables.push(createColorToken('Tokens/Form/Error Border', '#EF4444', '#F87171'));

  // Card Tokens
  variables.push(createColorToken('Tokens/Card/Background', '#FFFFFF', '#0A0A0A'));
  variables.push(createColorToken('Tokens/Card/Border', '#E5E5E5', '#2A2A2A'));
  variables.push(createColorToken('Tokens/Card/Hover Background', '#FAFAFA', '#141414'));
  variables.push(createStringToken('Tokens/Card/Shadow', '0 4px 6px -1px rgba(0, 0, 0, 0.1)'));
  variables.push(createStringToken('Tokens/Card/Shadow Hover', '0 10px 15px -3px rgba(0, 0, 0, 0.1)'));

  // Navigation Tokens
  variables.push(createColorToken('Tokens/Nav/Background', '#FFFFFF', '#000000'));
  variables.push(createColorToken('Tokens/Nav/Border', '#E5E5E5', '#2A2A2A'));
  variables.push(createColorToken('Tokens/Nav/Link Text', '#525252', '#D4D4D4'));
  variables.push(createColorToken('Tokens/Nav/Link Active', primaryHex, primaryHex));
  variables.push(createColorToken('Tokens/Nav/Link Hover', '#171717', '#FAFAFA'));

  // Modal Tokens
  variables.push(createColorToken('Tokens/Modal/Background', '#FFFFFF', '#0A0A0A'));
  variables.push(createColorToken('Tokens/Modal/Overlay', '#00000080', '#00000080'));
  variables.push(createStringToken('Tokens/Modal/Shadow', '0 25px 50px -12px rgba(0, 0, 0, 0.25)'));
  variables.push(createFloatToken('Tokens/Modal/Border Radius', 12));

  // ===========================================
  // ENHANCED ALERT TOKENS - COMPREHENSIVE SYSTEM
  // ===========================================

  // Alert Primary (Brand) Tokens
  variables.push(createColorToken('Tokens/Alert/Primary/Background', adjustColor(primaryHex, 0.8), adjustColor(primaryHex, -0.8)));
  variables.push(createColorToken('Tokens/Alert/Primary/Border', primaryHex, primaryHex));
  variables.push(createColorToken('Tokens/Alert/Primary/Text', primaryHex, primaryHex));
  variables.push(createColorToken('Tokens/Alert/Primary/Icon', primaryHex, primaryHex));

  // Alert Secondary Tokens
  variables.push(createColorToken('Tokens/Alert/Secondary/Background', adjustColor(secondaryHex, 0.8), adjustColor(secondaryHex, -0.8)));
  variables.push(createColorToken('Tokens/Alert/Secondary/Border', secondaryHex, secondaryHex));
  variables.push(createColorToken('Tokens/Alert/Secondary/Text', secondaryHex, secondaryHex));
  variables.push(createColorToken('Tokens/Alert/Secondary/Icon', secondaryHex, secondaryHex));

  // Alert Success Tokens
  variables.push(createColorToken('Tokens/Alert/Success/Background', '#F0FDF4', '#052E16'));
  variables.push(createColorToken('Tokens/Alert/Success/Border', '#10B981', '#34D399'));
  variables.push(createColorToken('Tokens/Alert/Success/Text', '#065F46', '#6EE7B7'));
  variables.push(createColorToken('Tokens/Alert/Success/Icon', '#065F46', '#6EE7B7'));

  // Alert Warning Tokens
  variables.push(createColorToken('Tokens/Alert/Warning/Background', '#FFFBEB', '#78350F'));
  variables.push(createColorToken('Tokens/Alert/Warning/Border', '#F59E0B', '#FBBF24'));
  variables.push(createColorToken('Tokens/Alert/Warning/Text', '#92400E', '#FCD34D'));
  variables.push(createColorToken('Tokens/Alert/Warning/Icon', '#92400E', '#FCD34D'));

  // Alert Error Tokens
  variables.push(createColorToken('Tokens/Alert/Error/Background', '#FEF2F2', '#7F1D1D'));
  variables.push(createColorToken('Tokens/Alert/Error/Border', '#EF4444', '#F87171'));
  variables.push(createColorToken('Tokens/Alert/Error/Text', '#DC2626', '#FCA5A5'));
  variables.push(createColorToken('Tokens/Alert/Error/Icon', '#DC2626', '#FCA5A5'));

  // Alert Info Tokens
  variables.push(createColorToken('Tokens/Alert/Info/Background', '#EFF6FF', '#1E3A8A'));
  variables.push(createColorToken('Tokens/Alert/Info/Border', '#3B82F6', '#60A5FA'));
  variables.push(createColorToken('Tokens/Alert/Info/Text', '#1D4ED8', '#93C5FD'));
  variables.push(createColorToken('Tokens/Alert/Info/Icon', '#1D4ED8', '#93C5FD'));

  return {
    id: "VariableCollectionId:1333:2316",
    name: "React Design System Semantic Tokens",
    modes: [
      { modeId: "mode:light", name: "Light" },
      { modeId: "mode:dark", name: "Dark" }
    ],
    variables
  };
}