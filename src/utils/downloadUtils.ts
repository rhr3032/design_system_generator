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

export const downloadFigmaVariables = async (tokenData: TokenData, platform: 'react' | 'flutter') => {
  try {
    console.log('Generating Figma Variables ZIP for platform:', platform);
    
    // Dynamic import JSZip
    const JSZip = (await import('jszip')).default;
    const zip = new JSZip();
    
    const { primitives, tokens } = generatePreviewData(tokenData, platform);
    
    // Create the correct Figma Variables JSON structure
    // Each file should contain ONE collection in the EXACT format that Figma expects
    
    // Generate variable IDs array for primitives
    const primitivesVariableIds = primitives.variables.map(variable => variable.id);
    
    // Generate variable IDs array for tokens  
    const tokensVariableIds = tokens.variables.map(variable => variable.id);
    
    // Primitives Collection JSON - CORRECT FORMAT
    const primitivesData = {
      id: "VariableCollectionId:1333:2315",  // Required root ID
      name: primitives.name,
      modes: primitives.modes.reduce((acc, mode) => {
        acc[mode.modeId] = mode.name;
        return acc;
      }, {} as any),
      variableIds: primitivesVariableIds,  // Required variableIds array
      variables: primitives.variables.map(variable => ({  // Variables as ARRAY, not object
        id: variable.id,
        name: variable.name,
        description: variable.description || "",
        type: variable.type,
        scopes: variable.scopes || ["ALL_SCOPES"],
        hiddenFromPublishing: variable.hiddenFromPublishing || false,
        codeSyntax: variable.codeSyntax || {},
        valuesByMode: variable.valuesByMode,
        resolvedValuesByMode: variable.resolvedValuesByMode
      }))
    };

    // Tokens Collection JSON - CORRECT FORMAT
    const tokensData = {
      id: "VariableCollectionId:1334:2316",  // Required root ID 
      name: tokens.name,
      modes: tokens.modes.reduce((acc, mode) => {
        acc[mode.modeId] = mode.name;
        return acc;
      }, {} as any),
      variableIds: tokensVariableIds,  // Required variableIds array
      variables: tokens.variables.map(variable => ({  // Variables as ARRAY, not object
        id: variable.id,
        name: variable.name,
        description: variable.description || "",
        type: variable.type,
        scopes: variable.scopes || ["ALL_SCOPES"],
        hiddenFromPublishing: variable.hiddenFromPublishing || false,
        codeSyntax: variable.codeSyntax || {},
        valuesByMode: variable.valuesByMode,
        resolvedValuesByMode: variable.resolvedValuesByMode
      }))
    };

    console.log('Generated Figma collections:');
    console.log('Primitives variables count:', primitivesData.variables.length);
    console.log('Tokens variables count:', tokensData.variables.length);

    // Add each collection as a JSON file to the ZIP
    zip.file(`${platform}-design-system-primitives.json`, JSON.stringify(primitivesData, null, 2));
    zip.file(`${platform}-design-system-tokens.json`, JSON.stringify(tokensData, null, 2));

    // Add a comprehensive README file with import instructions
    const readme = `# Figma Variables Import Package

This ZIP contains design system variables for ${platform.charAt(0).toUpperCase() + platform.slice(1)} that can be imported into Figma.

## Files Included:
- \`${platform}-design-system-primitives.json\` - Base colors, typography, spacing, and foundational tokens (${primitivesData.variables.length} variables)
- \`${platform}-design-system-tokens.json\` - Component tokens, semantic colors, and theme-specific variables (${tokensData.variables.length} variables)

## How to Import:

### Method 1: Using Variables Import Plugin (Recommended)
1. **Install the Plugin**:
   - Open Figma → Plugins → Browse all plugins
   - Search for "Variables Import" or "Import Variables"
   - Install the plugin

2. **Import Variables**:
   - Run the Variables Import plugin in Figma
   - Upload each JSON file separately:
     - First: \`${platform}-design-system-primitives.json\`
     - Second: \`${platform}-design-system-tokens.json\`
   - The plugin will create two variable collections

### Method 2: Manual Import (Alternative)
1. **Open Figma File**
2. **Go to Variables Panel**: Design Panel → Variables
3. **Import Variables**: Click the import button in Variables panel
4. **Upload Files**: Import each JSON file individually

## Verification Steps:
1. **Check Variables Panel**: You should see two collections:
   - "${primitives.name}" (${primitivesData.variables.length} variables)
   - "${tokens.name}" (${tokensData.variables.length} variables)
2. **Check Modes**: Each collection should have Light and Dark modes
3. **Test Variables**: Try applying variables to design elements

## What's Included:

### ${primitives.name} (${primitivesData.variables.length} Variables)
**Colors:**
- Primary, Secondary, Accent scales with hover states
- Neutral/Gray scale for backgrounds and text
- Comprehensive semantic colors: Success, Warning, Error, Info, Destructive
- Surface colors for backgrounds, cards, modals
- Text hierarchy colors with proper contrast
- Border colors for different states

**Typography:**
- Font families (Brand, System, Mono)
- Font weights from Thin to Black
- Font sizes from XS to 8XL (${platform === 'react' ? 'Web scale' : 'Material Design 3 scale'})
- Line heights and letter spacing

**Spacing & Layout:**
- Base spacing scale (${platform === 'react' ? 'rem-based' : '4px base unit'})
- Component spacing for buttons, inputs, cards
- Layout spacing with container sizes

**Other Systems:**
- Border radius scale
- ${platform === 'react' ? 'Box shadows (CSS compatible)' : 'Material elevation levels'}
- Component dimensions

### ${tokens.name} (${tokensData.variables.length} Variables)
**Component Tokens:**
- Button styles (Primary, Secondary, Outline, Disabled)
- Form elements (Input, Label, Error states)
- Card components with hover effects
- Navigation elements
- Modal and overlay styling

**Enhanced Alert System:**
- **Primary & Secondary Brand Alerts**: Background, Border, Text, Icon
- **Success Alerts**: Complete green semantic system  
- **Warning Alerts**: Complete amber semantic system
- **Error Alerts**: Complete red semantic system
- **Info Alerts**: Complete blue semantic system
- **Destructive Alerts**: Alternative error system

**Additional Tokens:**
- Badge components with semantic variants
- Table styling with hover and selection states
- Dropdown and tab components
- Tooltip and divider styling
- Focus indicators and text selection

## Design System Features:
✅ **${platform.charAt(0).toUpperCase() + platform.slice(1)} Optimized**: Perfect for ${platform} development workflow  
✅ **Light & Dark Mode**: Complete theme support with ${primitives.modes.length} modes
✅ **Semantic Colors**: Success, Warning, Error, Info with proper contrast
✅ **Component Tokens**: ${tokensData.variables.length} pre-built component styles
✅ **Accessibility**: WCAG-compliant contrast ratios  
✅ **Consistent Naming**: Matches exported code packages perfectly

## Alert System Structure:
The alert system includes comprehensive tokens for each semantic type:

### Brand Alerts (Primary/Secondary)
- Background, Border, Text, Icon colors
- Proper light/dark mode variants
- Dynamic color adaptation

### Semantic Alerts (Success/Warning/Error/Info)
- Standardized color palette
- Accessible contrast ratios
- Consistent visual hierarchy
- Light and dark mode support

## Typography Scale:
${platform === 'react' ? `
- **Web-optimized sizes**: XS (12px) to 8XL (96px)
- **System fonts**: Apple/Segoe UI fallbacks
- **Mono fonts**: SF Mono, Monaco, Inconsolata
` : `
- **Material Design 3**: Display, Headline, Title, Body, Label scales
- **Touch-friendly**: Optimized for mobile interfaces
- **Roboto system**: Google's Material font family
`}

## Color System:
- **${primitivesData.variables.filter(variable => variable.name.includes('Color')).length}+ color variables** across all categories
- **Semantic colors** with proper light/dark variants
- **Brand colors** with hover and active states
- **Surface colors** for backgrounds and containers
- **Text colors** with accessibility hierarchy

## Troubleshooting:

**Error: "Expected string, received object"**
- This has been fixed in this version
- Each collection is now properly formatted for Figma import

**Variables Not Importing:**
- Make sure you're using the latest Variables Import plugin
- Try importing one file at a time
- Check that your Figma version supports Variables

**Only Some Variables Appearing:**
- Import both JSON files (Primitives AND Tokens)
- Refresh the Variables panel after import
- Check both Light and Dark modes

**Import Plugin Not Working:**
- Try the manual import method via Variables panel
- Ensure JSON files are valid (they're generated automatically)
- Contact Figma support if issues persist

## Next Steps:
1. **Import Variables** into your Figma file
2. **Download Code Package** from the Design System Generator
3. **Apply Variables** to your design components
4. **Sync with Development**: Use matching variable names in code

---
**Generated by Design System Generator**  
Bridging design and development with consistent tokens  

**Package Details:**
- Platform: ${platform.charAt(0).toUpperCase() + platform.slice(1)}
- Total Variables: ${primitivesData.variables.length + tokensData.variables.length}
- Modes: Light & Dark
- Collections: 2 (Primitives + Semantic Tokens)
- Alert Types: 6 (Primary, Secondary, Success, Warning, Error, Info)
- Color Categories: Brand, Semantic, Surface, Text, Border
- Typography: Complete scale with weights and spacing
- Components: Comprehensive token system
`;

    // Add README to ZIP
    zip.file('README.md', readme);

    console.log('Figma Variables ZIP package created, initiating download...');

    // Generate and download the ZIP file
    const blob = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `figma-variables-${platform}-design-system.zip`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    console.log('Figma Variables ZIP downloaded successfully');
  } catch (error) {
    console.error('Error generating Figma Variables ZIP:', error);
    throw new Error(`Failed to generate Figma Variables: ${error instanceof Error ? error.message : 'Unknown error'}`);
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