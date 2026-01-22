import { TokenData } from './packageHelpers';
import { generateReactPrimitives, generateReactTokens } from '../templates/react-template';
import { generateFlutterPrimitives, generateFlutterTokens } from '../templates/flutter-template';
import { generateReactPackage } from '../templates/react-package-generator';
import { generateFlutterPackage } from '../templates/flutter-package-generator';

export interface PreviewData {
  primitives: {
    name: string;
    modes: Array<{ modeId: string; name: string }>;
    variables: Array<any>;
  };
  tokens: {
    name: string;
    modes: Array<{ modeId: string; name: string }>;
    variables: Array<any>;
  };
}

export const generatePreviewData = (tokenData: TokenData, platform: 'react' | 'flutter'): PreviewData => {
  if (platform === 'flutter') {
    return {
      primitives: generateFlutterPrimitives(tokenData),
      tokens: generateFlutterTokens(tokenData)
    };
  } else {
    return {
      primitives: generateReactPrimitives(tokenData),
      tokens: generateReactTokens(tokenData)
    };
  }
};

// Convert hex color to DTCG format
const hexToRgb = (hex: string) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
};

// Convert Figma variable to DTCG format
const convertToDTCG = (variables: Array<any>, mode: 'light' | 'dark' = 'light') => {
  const dtcg: any = {};
  
  variables.forEach(variable => {
    const pathParts = variable.name.split('/');
    let current = dtcg;
    
    // Navigate/create nested structure
    for (let i = 0; i < pathParts.length - 1; i++) {
      const part = pathParts[i];
      if (!current[part]) {
        current[part] = {};
      }
      current = current[part];
    }
    
    const tokenName = pathParts[pathParts.length - 1];
    const modeKey = mode === 'light' ? 'mode:light' : 'mode:dark';
    
    // Create token with $value and $type
    if (variable.type === 'COLOR') {
      const colorValue = variable.valuesByMode?.[modeKey];
      if (colorValue) {
        let r, g, b;
        
        // Handle both direct RGB and SOLID type structure
        if (typeof colorValue === 'object') {
          if ('type' in colorValue && colorValue.type === 'SOLID') {
            r = Math.round(colorValue.r * 255);
            g = Math.round(colorValue.g * 255);
            b = Math.round(colorValue.b * 255);
          } else if ('r' in colorValue) {
            r = Math.round(colorValue.r * 255);
            g = Math.round(colorValue.g * 255);
            b = Math.round(colorValue.b * 255);
          }
        }
        
        if (r !== undefined && g !== undefined && b !== undefined) {
          const hex = `#${r.toString(16).padStart(2, '0').toUpperCase()}${g.toString(16).padStart(2, '0').toUpperCase()}${b.toString(16).padStart(2, '0').toUpperCase()}`;
          
          current[tokenName] = {
            $type: 'color',
            $value: hex,
            $description: variable.description || ''
          };
        }
      }
    } else if (variable.type === 'STRING') {
      const value = variable.valuesByMode?.[modeKey];
      if (value !== undefined) {
        current[tokenName] = {
          $type: 'string',
          $value: value,
          $description: variable.description || ''
        };
      }
    } else if (variable.type === 'FLOAT') {
      const value = variable.valuesByMode?.[modeKey];
      if (value !== undefined) {
        current[tokenName] = {
          $type: 'number',
          $value: value,
          $description: variable.description || ''
        };
      }
    }
  });
  
  return dtcg;
};

export const downloadFigmaVariables = async (tokenData: TokenData, platform: 'react' | 'flutter') => {
  try {
    console.log('Generating DTCG tokens ZIP for platform:', platform);
    
    // Dynamic import JSZip
    const JSZip = (await import('jszip')).default;
    const zip = new JSZip();
    
    const { primitives, tokens } = generatePreviewData(tokenData, platform);

    console.log('Generating DTCG format:');
    console.log('Primitives variables count:', primitives.variables.length);
    console.log('Tokens variables count:', tokens.variables.length);

    // Generate DTCG format files for both light and dark modes
    const primitivesLightDTCG = convertToDTCG(primitives.variables, 'light');
    const primitivesDarkDTCG = convertToDTCG(primitives.variables, 'dark');
    const tokensLightDTCG = convertToDTCG(tokens.variables, 'light');
    const tokensDarkDTCG = convertToDTCG(tokens.variables, 'dark');

    // Add DTCG format files
    zip.file(`${platform}-primitives-light.tokens.json`, JSON.stringify(primitivesLightDTCG, null, 2));
    zip.file(`${platform}-primitives-dark.tokens.json`, JSON.stringify(primitivesDarkDTCG, null, 2));
    zip.file(`${platform}-tokens-light.tokens.json`, JSON.stringify(tokensLightDTCG, null, 2));
    zip.file(`${platform}-tokens-dark.tokens.json`, JSON.stringify(tokensDarkDTCG, null, 2));

    // Add a comprehensive README file with import instructions
    const readme = `# DTCG Design Tokens Package

This ZIP contains design system tokens for ${platform.charAt(0).toUpperCase() + platform.slice(1)} in DTCG (Design Tokens Community Group) standard format.

## Files Included:

**Light Mode:**
- \`${platform}-primitives-light.tokens.json\` - Light mode primitives (${primitives.variables.length} variables)
- \`${platform}-tokens-light.tokens.json\` - Light mode semantic tokens (${tokens.variables.length} variables)

**Dark Mode:**
- \`${platform}-primitives-dark.tokens.json\` - Dark mode primitives (${primitives.variables.length} variables)
- \`${platform}-tokens-dark.tokens.json\` - Dark mode semantic tokens (${tokens.variables.length} variables)

## What is DTCG Format?

DTCG (Design Tokens Community Group) is the industry-standard format for design tokens. It uses:
- Nested token structure with \`$value\` fields
- Standard \`$type\` fields (color, string, number)
- \`$description\` metadata
- Better compatibility with design tools and plugins

## How to Import:

### Method 1: Using Tokens Studio (DTCG Format - RECOMMENDED)
1. **Install Tokens Studio Plugin**:
   - Open Figma → Plugins → Browse all plugins
   - Search for "Tokens Studio for Figma"
   - Install the plugin

2. **Import DTCG Tokens**:
   - Run Tokens Studio plugin
   - Click "Load from File" or "Import"
   - Import light mode files first:
     - \`${platform}-primitives-light.tokens.json\`
     - \`${platform}-tokens-light.tokens.json\`
   - Then import dark mode files:
     - \`${platform}-primitives-dark.tokens.json\`
     - \`${platform}-tokens-dark.tokens.json\`

### Method 2: Using Variables Import Plugin (Figma Format)
1. **Install the Plugin**:
   - Open Figma → Plugins → Browse all plugins
   - Search for "Variables Import" or "Import Variables"
   - Install the plugin

2. **Import Variables**:
   - Run the Variables Import plugin in Figma
   - Upload the Figma format files:
     - First: \`${platform}-design-system-primitives-figma.json\`
     - Second: \`${platform}-design-system-tokens-figma.json\`

### Method 2: Style Dictionary + Figma Variables
1. Use Style Dictionary to transform DTCG tokens
2. Export to Figma Variables format
3. Import via Figma's Variables panel

## What's Included:

## What is DTCG Format?

DTCG (Design Tokens Community Group) is the industry-standard format for design tokens:
- Nested token structure with \`$value\`, \`$type\`, and \`$description\` fields
- Compatible with Figma, Tokens Studio, Style Dictionary, and other tools
- Easy to read and version control friendly
- Supports all token types: colors, typography, spacing, and more

## Token Structure Example:

\`\`\`json
{
  "Colors": {
    "Primary": {
      "500": {
        "$type": "color",
        "$value": "#3B82F6",
        "$description": "Primary brand color"
      }
    }
  }
}
\`\`\`

## How to Import into Figma:

### Method 1: Tokens Studio for Figma (Recommended)
1. **Install Tokens Studio**:
   - Open Figma → Plugins → Browse all plugins
   - Search for "Tokens Studio for Figma"
   - Install and run the plugin

2. **Import Tokens**:
   - In Tokens Studio, click on the settings icon
   - Select "Load from File" or "Import tokens"
   - Import light mode files:
     - \`${platform}-primitives-light.tokens.json\`
     - \`${platform}-tokens-light.tokens.json\`
   - Create a new theme/mode for dark mode
   - Import dark mode files:
     - \`${platform}-primitives-dark.tokens.json\`
     - \`${platform}-tokens-dark.tokens.json\`

3. **Apply to Design**:
   - Select design elements
   - Apply tokens from Tokens Studio panel
   - Tokens automatically sync with Figma variables

### Method 2: Style Dictionary + Figma Variables
1. Use Style Dictionary to transform DTCG tokens
2. Export to Figma Variables format
3. Import via Figma's Variables panel

## What's Included:

### Primitives (${primitives.variables.length} Variables)
**Colors:**
- Primary, Secondary, Accent color scales
- Neutral/Gray scale (50-950)
- Semantic colors: Success, Warning, Error, Info
- Surface colors for backgrounds
- Text hierarchy colors
- Border colors

**Typography:**
- Font families (Brand, System, Mono)
- Font weights from Thin to Black
- Font sizes from XS to 8XL
- Line heights and letter spacing

**Spacing & Layout:**
- Base spacing scale
- Component spacing
- Layout containers

**Other Systems:**
- Border radius scale
- Shadows/Elevation
- Component dimensions

### Semantic Tokens (${tokens.variables.length} Variables)
**Component Tokens:**
- Button styles (Primary, Secondary, Outline, Disabled)
- Form elements (Input, Label, Error states)
- Cards, Navigation, Modals
- Tables, Dropdowns, Tabs
- Tooltips and Dividers

**Alert System:**
- Primary & Secondary brand alerts
- Success, Warning, Error, Info alerts
- Complete color systems for each type

## Design System Features:
✅ **DTCG Standard**: Industry-standard design token format  
✅ **${platform.charAt(0).toUpperCase() + platform.slice(1)} Optimized**: Perfect for ${platform} development workflow  
✅ **Light & Dark Mode**: Separate files for easy theme management  
✅ **Semantic Colors**: Success, Warning, Error, Info with proper contrast  
✅ **Component Tokens**: ${tokens.variables.length} pre-built component styles  
✅ **Accessibility**: WCAG-compliant contrast ratios  
✅ **Tool Compatible**: Works with Tokens Studio, Style Dictionary, and more  

## Using with Code:

The token names in these files match the code packages you can download from the Design System Generator. This ensures perfect sync between design and development.

**Example Token Path:**
- DTCG: \`Colors.Primary.500.$value\`
- Code: \`colors.primary[500]\` or \`--color-primary-500\`

## Troubleshooting:

**Tokens Not Importing:**
- Make sure you're using Tokens Studio for Figma plugin
- Import one file at a time
- Check that files end with \`.tokens.json\`

**Colors Look Wrong:**
- Verify you're importing the correct mode (light/dark)
- Check that your Figma version is up to date

**Need Help:**
- Check the Tokens Studio documentation
- Visit the DTCG specification: https://tr.designtokens.org/

---
**Generated by Design System Generator**  
DTCG Format • ${primitives.variables.length + tokens.variables.length} Total Tokens • Light & Dark Modes

**Package Details:**
- Platform: ${platform.charAt(0).toUpperCase() + platform.slice(1)}
- Format: DTCG (Design Tokens Community Group)
- Total Variables: ${primitives.variables.length + tokens.variables.length}
- Files: 4 (2 Light + 2 Dark)
- Categories: Primitives + Semantic Tokens
`;

    // Add README to ZIP
    zip.file('README.md', readme);

    console.log('DTCG tokens ZIP package created, initiating download...');

    // Generate and download the ZIP file
    const blob = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `${platform}-design-tokens-dtcg.zip`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    console.log('DTCG tokens ZIP downloaded successfully');
  } catch (error) {
    console.error('Error generating DTCG tokens:', error);
    throw new Error(`Failed to generate DTCG tokens: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
};

export const downloadCodePackage = async (tokenData: TokenData, platform: 'react' | 'flutter') => {
  try {
    console.log('Generating code package for platform:', platform);
    
    let zip;
    if (platform === 'flutter') {
      zip = await generateFlutterPackage(tokenData);
    } else {
      zip = await generateReactPackage(tokenData);
    }

    console.log('Code package generated, initiating download...');

    // Generate and download the ZIP file
    const blob = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `${platform}-design-system-package.zip`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    console.log('Code package downloaded successfully');
  } catch (error) {
    console.error('Error generating code package:', error);
    throw new Error(`Failed to generate ${platform} package: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
};