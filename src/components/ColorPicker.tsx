import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Label } from './ui/label';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import { HSLColor, Platform, PLATFORM_CONFIGS } from '../utils/colorUtils';
import { ColorInput } from './ColorInput';
import { FONT_FAMILIES } from '../constants/typography';
import { Palette, Type, Code2, Info } from 'lucide-react';

interface ColorPickerProps {
  primaryColor: HSLColor;
  secondaryColor: HSLColor;
  accentColor: HSLColor;
  onPrimaryColorChange: (color: HSLColor) => void;
  onSecondaryColorChange: (color: HSLColor) => void;
  onAccentColorChange: (color: HSLColor) => void;
  colorLocks: {
    primary: boolean;
    secondary: boolean;
    accent: boolean;
  };
  onToggleColorLock: (colorType: 'primary' | 'secondary' | 'accent') => void;
  fontFamily: string;
  onFontFamilyChange: (fontFamily: string) => void;
  platform: Platform;
  onPlatformChange: (platform: Platform) => void;
}

export function ColorPicker({ 
  primaryColor,
  secondaryColor,
  accentColor,
  onPrimaryColorChange,
  onSecondaryColorChange,
  onAccentColorChange,
  colorLocks,
  onToggleColorLock,
  fontFamily, 
  onFontFamilyChange, 
  platform, 
  onPlatformChange 
}: ColorPickerProps) {
  return (
    <div className="space-y-4">
      {/* Brand Colors Section */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <Palette className="w-4 h-4 text-primary" />
            <CardTitle className="text-sm">Brand Colors</CardTitle>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger>
                  <Info className="w-3 h-3 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent>
                  <p className="text-xs">Primary, secondary, and accent colors. Use lock icons to protect colors from randomization.</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-3">
          <ColorInput
            color={primaryColor}
            onChange={onPrimaryColorChange}
            title="Primary"
            isLocked={colorLocks.primary}
            onToggleLock={() => onToggleColorLock('primary')}
          />
          <ColorInput
            color={secondaryColor}
            onChange={onSecondaryColorChange}
            title="Secondary"
            isLocked={colorLocks.secondary}
            onToggleLock={() => onToggleColorLock('secondary')}
          />
          <ColorInput
            color={accentColor}
            onChange={onAccentColorChange}
            title="Accent"
            isLocked={colorLocks.accent}
            onToggleLock={() => onToggleColorLock('accent')}
          />
        </CardContent>
      </Card>

      {/* Typography & Platform Section */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <Type className="w-4 h-4 text-primary" />
            <CardTitle className="text-sm">Typography & Platform</CardTitle>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {/* Typography */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Font Family</Label>
            <Select value={fontFamily} onValueChange={onFontFamilyChange}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="max-h-60">
                {FONT_FAMILIES.map((font) => (
                  <SelectItem key={font.value} value={font.value}>
                    <span style={{ fontFamily: font.value }}>{font.name}</span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Platform */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Code2 className="w-4 h-4 text-primary" />
              <Label className="text-sm font-medium">Export Platform</Label>
            </div>
            <Select value={platform} onValueChange={onPlatformChange}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(PLATFORM_CONFIGS).map(([key, config]) => (
                  <SelectItem key={key} value={key}>
                    {config.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}