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

export function generateFlutterPrimitives(tokenData: TokenData) {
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
  // FLUTTER MATERIAL COLORSCHEME - SIMPLIFIED
  // ===========================================

  // Primary Colors - Clean and Simple
  variables.push(createColorVariable('Colors/Primary/Primary', primaryHex, primaryHex));
  variables.push(createColorVariable('Colors/Primary/On Primary', getContrastColor(primaryHex), getContrastColor(primaryHex)));
  variables.push(createColorVariable('Colors/Primary/Primary Container', adjustColor(primaryHex, 0.4), adjustColor(primaryHex, -0.3)));
  variables.push(createColorVariable('Colors/Primary/On Primary Container', getContrastColor(adjustColor(primaryHex, 0.4)), getContrastColor(adjustColor(primaryHex, -0.3))));

  // Secondary Colors
  variables.push(createColorVariable('Colors/Secondary/Secondary', secondaryHex, secondaryHex));
  variables.push(createColorVariable('Colors/Secondary/On Secondary', getContrastColor(secondaryHex), getContrastColor(secondaryHex)));
  variables.push(createColorVariable('Colors/Secondary/Secondary Container', adjustColor(secondaryHex, 0.4), adjustColor(secondaryHex, -0.3)));
  variables.push(createColorVariable('Colors/Secondary/On Secondary Container', getContrastColor(adjustColor(secondaryHex, 0.4)), getContrastColor(adjustColor(secondaryHex, -0.3))));

  // Tertiary (Accent) Colors
  variables.push(createColorVariable('Colors/Tertiary/Tertiary', accentHex, accentHex));
  variables.push(createColorVariable('Colors/Tertiary/On Tertiary', getContrastColor(accentHex), getContrastColor(accentHex)));
  variables.push(createColorVariable('Colors/Tertiary/Tertiary Container', adjustColor(accentHex, 0.4), adjustColor(accentHex, -0.3)));
  variables.push(createColorVariable('Colors/Tertiary/On Tertiary Container', getContrastColor(adjustColor(accentHex, 0.4)), getContrastColor(adjustColor(accentHex, -0.3))));

  // Surface & Background - Material Design 3
  variables.push(createColorVariable('Colors/Surface/Surface', '#FFFFFF', '#0F0F0F'));
  variables.push(createColorVariable('Colors/Surface/On Surface', '#1C1B1F', '#E6E1E5'));
  variables.push(createColorVariable('Colors/Surface/Surface Variant', '#F3F3F3', '#49454F'));
  variables.push(createColorVariable('Colors/Surface/On Surface Variant', '#49454F', '#CAC4D0'));
  variables.push(createColorVariable('Colors/Surface/Surface Container', '#FEFBFF', '#1D1B20'));
  variables.push(createColorVariable('Colors/Surface/Surface Container High', '#F7F2FA', '#2B2930'));

  variables.push(createColorVariable('Colors/Background/Background', '#FFFFFF', '#0F0F0F'));
  variables.push(createColorVariable('Colors/Background/On Background', '#1C1B1F', '#E6E1E5'));

  // Error Colors - Material Standard
  variables.push(createColorVariable('Colors/Error/Error', '#BA1A1A', '#FFB4AB'));
  variables.push(createColorVariable('Colors/Error/On Error', '#FFFFFF', '#690005'));
  variables.push(createColorVariable('Colors/Error/Error Container', '#FFDAD6', '#93000A'));
  variables.push(createColorVariable('Colors/Error/On Error Container', '#410002', '#FFDAD6'));

  // ===========================================
  // SEMANTIC COLORS - COMPREHENSIVE FLUTTER SYSTEM
  // ===========================================

  // Success Colors - Green Material System
  variables.push(createColorVariable('Colors/Semantic/Success/Success', '#10B981', '#4ADE80'));
  variables.push(createColorVariable('Colors/Semantic/Success/On Success', '#FFFFFF', '#000000'));
  variables.push(createColorVariable('Colors/Semantic/Success/Success Container', '#D1FAE5', '#064E3B'));
  variables.push(createColorVariable('Colors/Semantic/Success/On Success Container', '#065F46', '#6EE7B7'));

  // Warning Colors - Amber Material System  
  variables.push(createColorVariable('Colors/Semantic/Warning/Warning', '#F59E0B', '#FBBF24'));
  variables.push(createColorVariable('Colors/Semantic/Warning/On Warning', '#000000', '#000000'));
  variables.push(createColorVariable('Colors/Semantic/Warning/Warning Container', '#FEF3C7', '#92400E'));
  variables.push(createColorVariable('Colors/Semantic/Warning/On Warning Container', '#92400E', '#FCD34D'));

  // Info Colors - Blue Material System
  variables.push(createColorVariable('Colors/Semantic/Info/Info', '#3B82F6', '#60A5FA'));
  variables.push(createColorVariable('Colors/Semantic/Info/On Info', '#FFFFFF', '#000000'));
  variables.push(createColorVariable('Colors/Semantic/Info/Info Container', '#DBEAFE', '#1E3A8A'));
  variables.push(createColorVariable('Colors/Semantic/Info/On Info Container', '#1D4ED8', '#93C5FD'));

  // Additional Error/Destructive Colors
  variables.push(createColorVariable('Colors/Semantic/Destructive/Destructive', '#DC2626', '#F87171'));
  variables.push(createColorVariable('Colors/Semantic/Destructive/On Destructive', '#FFFFFF', '#000000'));
  variables.push(createColorVariable('Colors/Semantic/Destructive/Destructive Container', '#FEE2E2', '#7F1D1D'));
  variables.push(createColorVariable('Colors/Semantic/Destructive/On Destructive Container', '#991B1B', '#FCA5A5'));

  // Outline & Utility Colors
  variables.push(createColorVariable('Colors/Outline/Outline', '#79747E', '#938F99'));
  variables.push(createColorVariable('Colors/Outline/Outline Variant', '#CAC4D0', '#49454F'));
  variables.push(createColorVariable('Colors/Utility/Shadow', '#000000', '#000000'));
  variables.push(createColorVariable('Colors/Utility/Scrim', '#000000', '#000000'));

  // ===========================================
  // TYPOGRAPHY - PROFESSIONAL & SIMPLIFIED
  // ===========================================

  // Font Families
  variables.push(createStringVariable('Typography/Font Family/Brand', fontFamily));
  variables.push(createStringVariable('Typography/Font Family/System', 'Roboto'));

  // Font Weights - EASY TO USE FOR DESIGNERS
  variables.push(createFloatVariable('Typography/Font Weight/Thin', 100));
  variables.push(createFloatVariable('Typography/Font Weight/Light', 300));
  variables.push(createFloatVariable('Typography/Font Weight/Regular', 400));
  variables.push(createFloatVariable('Typography/Font Weight/Medium', 500));
  variables.push(createFloatVariable('Typography/Font Weight/Semibold', 600));
  variables.push(createFloatVariable('Typography/Font Weight/Bold', 700));
  variables.push(createFloatVariable('Typography/Font Weight/Black', 900));

  // Font Sizes - Material Design 3 Scale
  variables.push(createFloatVariable('Typography/Font Size/Display Large', 57));
  variables.push(createFloatVariable('Typography/Font Size/Display Medium', 45));
  variables.push(createFloatVariable('Typography/Font Size/Display Small', 36));
  variables.push(createFloatVariable('Typography/Font Size/Headline Large', 32));
  variables.push(createFloatVariable('Typography/Font Size/Headline Medium', 28));
  variables.push(createFloatVariable('Typography/Font Size/Headline Small', 24));
  variables.push(createFloatVariable('Typography/Font Size/Title Large', 22));
  variables.push(createFloatVariable('Typography/Font Size/Title Medium', 16));
  variables.push(createFloatVariable('Typography/Font Size/Title Small', 14));
  variables.push(createFloatVariable('Typography/Font Size/Label Large', 14));
  variables.push(createFloatVariable('Typography/Font Size/Label Medium', 12));
  variables.push(createFloatVariable('Typography/Font Size/Label Small', 11));
  variables.push(createFloatVariable('Typography/Font Size/Body Large', 16));
  variables.push(createFloatVariable('Typography/Font Size/Body Medium', 14));
  variables.push(createFloatVariable('Typography/Font Size/Body Small', 12));

  // Line Heights - Optimized for Readability
  variables.push(createFloatVariable('Typography/Line Height/Tight', 1.2));
  variables.push(createFloatVariable('Typography/Line Height/Normal', 1.4));
  variables.push(createFloatVariable('Typography/Line Height/Relaxed', 1.6));
  variables.push(createFloatVariable('Typography/Line Height/Loose', 1.8));

  // ===========================================
  // SPACING - MATERIAL DESIGN SYSTEM
  // ===========================================

  // Base Spacing Scale - 4px base unit
  variables.push(createFloatVariable('Spacing/Base/XS', 4));    // 0.25rem
  variables.push(createFloatVariable('Spacing/Base/SM', 8));    // 0.5rem
  variables.push(createFloatVariable('Spacing/Base/MD', 16));   // 1rem
  variables.push(createFloatVariable('Spacing/Base/LG', 24));   // 1.5rem
  variables.push(createFloatVariable('Spacing/Base/XL', 32));   // 2rem
  variables.push(createFloatVariable('Spacing/Base/2XL', 48));  // 3rem
  variables.push(createFloatVariable('Spacing/Base/3XL', 64));  // 4rem

  // Component Spacing - Real UX Values
  variables.push(createFloatVariable('Spacing/Component/Button Padding Horizontal', 24));
  variables.push(createFloatVariable('Spacing/Component/Button Padding Vertical', 12));
  variables.push(createFloatVariable('Spacing/Component/Card Padding', 16));
  variables.push(createFloatVariable('Spacing/Component/List Item Padding', 16));
  variables.push(createFloatVariable('Spacing/Component/Dialog Padding', 24));
  variables.push(createFloatVariable('Spacing/Component/Bottom Sheet Padding', 16));

  // Layout Spacing - Screen Margins & Gutters
  variables.push(createFloatVariable('Spacing/Layout/Screen Margin', 16));
  variables.push(createFloatVariable('Spacing/Layout/Section Gap', 32));
  variables.push(createFloatVariable('Spacing/Layout/Content Max Width', 400));

  // ===========================================
  // ELEVATION - MATERIAL SHADOW SYSTEM
  // ===========================================

  variables.push(createFloatVariable('Elevation/Level 0', 0));   // No shadow
  variables.push(createFloatVariable('Elevation/Level 1', 2));   // Cards
  variables.push(createFloatVariable('Elevation/Level 2', 4));   // Buttons
  variables.push(createFloatVariable('Elevation/Level 3', 8));   // Bottom sheets
  variables.push(createFloatVariable('Elevation/Level 4', 12));  // Dialogs
  variables.push(createFloatVariable('Elevation/Level 5', 16));  // Modals

  // ===========================================
  // BORDER RADIUS - MODERN DESIGN SYSTEM
  // ===========================================

  variables.push(createFloatVariable('Border Radius/None', 0));
  variables.push(createFloatVariable('Border Radius/Small', 4));
  variables.push(createFloatVariable('Border Radius/Medium', 8));
  variables.push(createFloatVariable('Border Radius/Large', 12));
  variables.push(createFloatVariable('Border Radius/Extra Large', 16));
  variables.push(createFloatVariable('Border Radius/Round', 100));

  // Component Specific Radius
  variables.push(createFloatVariable('Border Radius/Button', 8));
  variables.push(createFloatVariable('Border Radius/Card', 12));
  variables.push(createFloatVariable('Border Radius/Input Field', 8));
  variables.push(createFloatVariable('Border Radius/Dialog', 16));

  // ===========================================
  // COMPONENT DIMENSIONS - MATERIAL STANDARDS
  // ===========================================

  // Button Dimensions - Touch-Friendly
  variables.push(createFloatVariable('Component/Button/Height Small', 32));
  variables.push(createFloatVariable('Component/Button/Height Medium', 40));
  variables.push(createFloatVariable('Component/Button/Height Large', 48));
  variables.push(createFloatVariable('Component/Button/Min Width', 64));

  // Input Field Dimensions
  variables.push(createFloatVariable('Component/Input/Height', 48));
  variables.push(createFloatVariable('Component/Input/Min Width', 200));

  // AppBar & Navigation
  variables.push(createFloatVariable('Component/AppBar/Height', 56));
  variables.push(createFloatVariable('Component/Tab Bar/Height', 48));
  variables.push(createFloatVariable('Component/Bottom Nav/Height', 80));

  // List Items - Comfortable Touch Targets
  variables.push(createFloatVariable('Component/List Item/Height Small', 40));
  variables.push(createFloatVariable('Component/List Item/Height Medium', 56));
  variables.push(createFloatVariable('Component/List Item/Height Large', 72));

  // FAB & Icon Buttons
  variables.push(createFloatVariable('Component/FAB/Size Small', 40));
  variables.push(createFloatVariable('Component/FAB/Size Regular', 56));
  variables.push(createFloatVariable('Component/FAB/Size Large', 96));
  variables.push(createFloatVariable('Component/Icon Button/Size', 48));

  // Dialog & Modal Dimensions
  variables.push(createFloatVariable('Component/Dialog/Max Width', 560));
  variables.push(createFloatVariable('Component/Dialog/Min Width', 280));
  variables.push(createFloatVariable('Component/Bottom Sheet/Max Height Ratio', 0.9));

  return {
    id: "VariableCollectionId:1333:2315",
    name: "Flutter Material Design Primitives", 
    modes: [
      { modeId: "mode:light", name: "Light" },
      { modeId: "mode:dark", name: "Dark" }
    ],
    variables
  };
}

export function generateFlutterTokens(tokenData: TokenData) {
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
      description: "Semantic token for Flutter components",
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

  // Helper function to create float token
  const createFloatToken = (name: string, value: number) => {
    const id = `VariableID:${variableIdCounter++}`;
    variableIds.push(id);
    
    return {
      id,
      name,
      description: "Semantic token for Flutter components",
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

  // Helper function to create string token
  const createStringToken = (name: string, value: string) => {
    const id = `VariableID:${variableIdCounter++}`;
    variableIds.push(id);
    
    return {
      id,
      name,
      description: "Semantic token for Flutter components",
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

  // ===========================================
  // COMPREHENSIVE SEMANTIC TOKENS
  // ===========================================

  // Button Tokens
  variables.push(createColorToken('Tokens/Button/Primary Background', primaryHex, primaryHex));
  variables.push(createColorToken('Tokens/Button/Primary Foreground', getContrastColor(primaryHex), getContrastColor(primaryHex)));
  variables.push(createColorToken('Tokens/Button/Secondary Background', secondaryHex, secondaryHex));
  variables.push(createColorToken('Tokens/Button/Secondary Foreground', getContrastColor(secondaryHex), getContrastColor(secondaryHex)));
  variables.push(createColorToken('Tokens/Button/Disabled Background', '#E0E0E0', '#424242'));
  variables.push(createColorToken('Tokens/Button/Disabled Foreground', '#9E9E9E', '#757575'));

  // Input Field Tokens
  variables.push(createColorToken('Tokens/Input/Background', '#FFFFFF', '#1E1E1E'));
  variables.push(createColorToken('Tokens/Input/Border', '#E0E0E0', '#424242'));
  variables.push(createColorToken('Tokens/Input/Border Focus', primaryHex, primaryHex));
  variables.push(createColorToken('Tokens/Input/Text', '#000000', '#FFFFFF'));
  variables.push(createColorToken('Tokens/Input/Placeholder', '#757575', '#9E9E9E'));
  variables.push(createColorToken('Tokens/Input/Error Border', '#D32F2F', '#F44336'));

  // Card Tokens
  variables.push(createColorToken('Tokens/Card/Background', '#FFFFFF', '#1E1E1E'));
  variables.push(createColorToken('Tokens/Card/Border', '#E0E0E0', '#424242'));
  variables.push(createFloatToken('Tokens/Card/Elevation', 2));
  variables.push(createFloatToken('Tokens/Card/Border Radius', 12));

  // AppBar Tokens
  variables.push(createColorToken('Tokens/AppBar/Background', primaryHex, '#1E1E1E'));
  variables.push(createColorToken('Tokens/AppBar/Foreground', getContrastColor(primaryHex), '#FFFFFF'));
  variables.push(createFloatToken('Tokens/AppBar/Elevation', 4));

  // Bottom Navigation Tokens
  variables.push(createColorToken('Tokens/Bottom Nav/Background', '#FFFFFF', '#1E1E1E'));
  variables.push(createColorToken('Tokens/Bottom Nav/Selected', primaryHex, primaryHex));
  variables.push(createColorToken('Tokens/Bottom Nav/Unselected', '#757575', '#9E9E9E'));
  variables.push(createFloatToken('Tokens/Bottom Nav/Elevation', 8));

  // List Item Tokens
  variables.push(createColorToken('Tokens/List Item/Background', '#FFFFFF', '#1E1E1E'));
  variables.push(createColorToken('Tokens/List Item/Selected Background', adjustColor(primaryHex, 0.9), adjustColor(primaryHex, -0.8)));
  variables.push(createColorToken('Tokens/List Item/Hover Background', '#F5F5F5', '#2E2E2E'));
  variables.push(createColorToken('Tokens/List Item/Divider', '#E0E0E0', '#424242'));

  // Dialog Tokens
  variables.push(createColorToken('Tokens/Dialog/Background', '#FFFFFF', '#1E1E1E'));
  variables.push(createColorToken('Tokens/Dialog/Scrim', '#00000080', '#00000080'));
  variables.push(createFloatToken('Tokens/Dialog/Elevation', 24));
  variables.push(createFloatToken('Tokens/Dialog/Border Radius', 16));

  // ===========================================
  // ENHANCED ALERT/SNACKBAR TOKENS - SEMANTIC SYSTEM
  // ===========================================

  // Alert/Snackbar Success Tokens
  variables.push(createColorToken('Tokens/Alert/Success/Background', '#E8F5E8', '#1B5E20'));
  variables.push(createColorToken('Tokens/Alert/Success/Foreground', '#2E7D32', '#A5D6A7'));
  variables.push(createColorToken('Tokens/Alert/Success/Border', '#4CAF50', '#66BB6A'));
  variables.push(createColorToken('Tokens/Alert/Success/Icon', '#2E7D32', '#A5D6A7'));

  // Alert/Snackbar Warning Tokens
  variables.push(createColorToken('Tokens/Alert/Warning/Background', '#FFF8E1', '#E65100'));
  variables.push(createColorToken('Tokens/Alert/Warning/Foreground', '#F57C00', '#FFB74D'));
  variables.push(createColorToken('Tokens/Alert/Warning/Border', '#FF9800', '#FFA726'));
  variables.push(createColorToken('Tokens/Alert/Warning/Icon', '#F57C00', '#FFB74D'));

  // Alert/Snackbar Error Tokens
  variables.push(createColorToken('Tokens/Alert/Error/Background', '#FFEBEE', '#B71C1C'));
  variables.push(createColorToken('Tokens/Alert/Error/Foreground', '#C62828', '#EF5350'));
  variables.push(createColorToken('Tokens/Alert/Error/Border', '#F44336', '#E57373'));
  variables.push(createColorToken('Tokens/Alert/Error/Icon', '#C62828', '#EF5350'));

  // Alert/Snackbar Info Tokens
  variables.push(createColorToken('Tokens/Alert/Info/Background', '#E3F2FD', '#0D47A1'));
  variables.push(createColorToken('Tokens/Alert/Info/Foreground', '#1976D2', '#64B5F6'));
  variables.push(createColorToken('Tokens/Alert/Info/Border', '#2196F3', '#42A5F5'));
  variables.push(createColorToken('Tokens/Alert/Info/Icon', '#1976D2', '#64B5F6'));

  // Alert/Snackbar Primary (Brand) Tokens
  variables.push(createColorToken('Tokens/Alert/Primary/Background', adjustColor(primaryHex, 0.8), adjustColor(primaryHex, -0.8)));
  variables.push(createColorToken('Tokens/Alert/Primary/Foreground', primaryHex, primaryHex));
  variables.push(createColorToken('Tokens/Alert/Primary/Border', primaryHex, primaryHex));
  variables.push(createColorToken('Tokens/Alert/Primary/Icon', primaryHex, primaryHex));

  // Alert/Snackbar Secondary Tokens
  variables.push(createColorToken('Tokens/Alert/Secondary/Background', adjustColor(secondaryHex, 0.8), adjustColor(secondaryHex, -0.8)));
  variables.push(createColorToken('Tokens/Alert/Secondary/Foreground', secondaryHex, secondaryHex));
  variables.push(createColorToken('Tokens/Alert/Secondary/Border', secondaryHex, secondaryHex));
  variables.push(createColorToken('Tokens/Alert/Secondary/Icon', secondaryHex, secondaryHex));

  // Snackbar Tokens (Default)
  variables.push(createColorToken('Tokens/Snackbar/Background', '#323232', '#FFFFFF'));
  variables.push(createColorToken('Tokens/Snackbar/Foreground', '#FFFFFF', '#000000'));
  variables.push(createFloatToken('Tokens/Snackbar/Elevation', 6));
  variables.push(createFloatToken('Tokens/Snackbar/Border Radius', 8));

  // Switch Tokens
  variables.push(createColorToken('Tokens/Switch/Active Track', primaryHex, primaryHex));
  variables.push(createColorToken('Tokens/Switch/Inactive Track', '#E0E0E0', '#424242'));
  variables.push(createColorToken('Tokens/Switch/Active Thumb', '#FFFFFF', '#FFFFFF'));
  variables.push(createColorToken('Tokens/Switch/Inactive Thumb', '#FFFFFF', '#FFFFFF'));

  // Checkbox Tokens
  variables.push(createColorToken('Tokens/Checkbox/Active', primaryHex, primaryHex));
  variables.push(createColorToken('Tokens/Checkbox/Inactive', '#E0E0E0', '#424242'));
  variables.push(createColorToken('Tokens/Checkbox/Checkmark', '#FFFFFF', '#FFFFFF'));

  // Radio Button Tokens
  variables.push(createColorToken('Tokens/Radio/Active', primaryHex, primaryHex));
  variables.push(createColorToken('Tokens/Radio/Inactive', '#E0E0E0', '#424242'));

  // Slider Tokens
  variables.push(createColorToken('Tokens/Slider/Active Track', primaryHex, primaryHex));
  variables.push(createColorToken('Tokens/Slider/Inactive Track', '#E0E0E0', '#424242'));
  variables.push(createColorToken('Tokens/Slider/Thumb', primaryHex, primaryHex));

  // Progress Indicator Tokens
  variables.push(createColorToken('Tokens/Progress/Active', primaryHex, primaryHex));
  variables.push(createColorToken('Tokens/Progress/Background', '#E0E0E0', '#424242'));

  // Tab Tokens
  variables.push(createColorToken('Tokens/Tab/Selected', primaryHex, primaryHex));
  variables.push(createColorToken('Tokens/Tab/Unselected', '#757575', '#9E9E9E'));
  variables.push(createColorToken('Tokens/Tab/Indicator', primaryHex, primaryHex));

  // Chip Tokens
  variables.push(createColorToken('Tokens/Chip/Background', '#F0F0F0', '#2E2E2E'));
  variables.push(createColorToken('Tokens/Chip/Selected Background', primaryHex, primaryHex));
  variables.push(createColorToken('Tokens/Chip/Foreground', '#000000', '#FFFFFF'));
  variables.push(createColorToken('Tokens/Chip/Selected Foreground', getContrastColor(primaryHex), getContrastColor(primaryHex)));

  // Banner Tokens
  variables.push(createColorToken('Tokens/Banner/Background', '#FFF3CD', '#664D03'));
  variables.push(createColorToken('Tokens/Banner/Foreground', '#856404', '#FFECB5'));
  variables.push(createColorToken('Tokens/Banner/Border', '#FFEAA7', '#664D03'));

  // Tooltip Tokens
  variables.push(createColorToken('Tokens/Tooltip/Background', '#616161', '#F5F5F5'));
  variables.push(createColorToken('Tokens/Tooltip/Foreground', '#FFFFFF', '#000000'));
  variables.push(createFloatToken('Tokens/Tooltip/Border Radius', 4));

  // Divider Tokens
  variables.push(createColorToken('Tokens/Divider/Color', '#E0E0E0', '#424242'));
  variables.push(createFloatToken('Tokens/Divider/Thickness', 1));

  // Text Selection Tokens  
  variables.push(createColorToken('Tokens/Selection/Background', adjustColor(primaryHex, 0.7), adjustColor(primaryHex, -0.5)));
  variables.push(createColorToken('Tokens/Selection/Foreground', getContrastColor(adjustColor(primaryHex, 0.7)), getContrastColor(adjustColor(primaryHex, -0.5))));

  // Focus Indicator Tokens
  variables.push(createColorToken('Tokens/Focus/Color', primaryHex, primaryHex));
  variables.push(createFloatToken('Tokens/Focus/Width', 2));
  variables.push(createFloatToken('Tokens/Focus/Offset', 2));

  // Typography Semantic Tokens
  variables.push(createStringToken('Tokens/Typography/Brand Font', fontFamily));
  variables.push(createStringToken('Tokens/Typography/System Font', 'Roboto'));
  variables.push(createColorToken('Tokens/Typography/Primary Text', '#000000', '#FFFFFF'));
  variables.push(createColorToken('Tokens/Typography/Secondary Text', '#757575', '#B0B0B0'));
  variables.push(createColorToken('Tokens/Typography/Disabled Text', '#BDBDBD', '#616161'));
  variables.push(createColorToken('Tokens/Typography/Link Text', primaryHex, primaryHex));

  return {
    id: "VariableCollectionId:1333:2316",
    name: "Flutter Semantic Tokens",
    modes: [
      { modeId: "mode:light", name: "Light" },
      { modeId: "mode:dark", name: "Dark" }
    ],
    variables
  };
}