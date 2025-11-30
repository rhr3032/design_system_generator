import { useState } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { HSLColor, Platform, hslToHex, PLATFORM_CONFIGS } from '../utils/colorUtils';
import { FONT_FAMILIES } from '../constants/typography';
import { ColorInputField } from './ColorInputField';
import { ConfigureModal } from './ConfigureModal';
import { Palette, Settings } from 'lucide-react';
import svgPaths from '../imports/svg-pvx5rg3fmg';

interface FigmaColorPanelProps {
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
  onRandomColors: () => void;
  onExport: () => void;
  darkMode: boolean;
}

type ColorFormat = 'HEX' | 'RGB' | 'HSL' | 'CSS' | 'OKLCH';

export function FigmaColorPanel({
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
  onPlatformChange,
  onRandomColors,
  onExport,
  darkMode
}: FigmaColorPanelProps) {
  const [colorFormat, setColorFormat] = useState<ColorFormat>('HEX');
  const [showConfigureModal, setShowConfigureModal] = useState(false);
  const primaryColorHex = hslToHex(primaryColor.h, primaryColor.s, primaryColor.l);
  
  // Enhanced primary color for export button (with lighter shade treatment for dark mode)
  const adjustedPrimaryColor = darkMode 
    ? {
        h: primaryColor.h,
        s: Math.max(primaryColor.s - 10, 20), // Reduce saturation slightly
        l: Math.min(primaryColor.l + 15, 85)   // Increase lightness for better visibility
      }
    : primaryColor;
  
  const adjustedPrimaryColorHex = hslToHex(adjustedPrimaryColor.h, adjustedPrimaryColor.s, adjustedPrimaryColor.l);

  // Enhanced contrast calculation for optimal text/icon colors
  const getContrastRatio = (hex1: string, hex2: string): number => {
    const getLuminance = (hex: string): number => {
      // Remove # if present and ensure we have a valid hex
      const cleanHex = hex.replace('#', '');
      if (cleanHex.length !== 6) return 0;
      
      const rgb = cleanHex.match(/.{2}/g)?.map(x => parseInt(x, 16) / 255) || [0, 0, 0];
      const [r, g, b] = rgb.map(c => c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };

    const l1 = getLuminance(hex1);
    const l2 = getLuminance(hex2);
    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    
    return (lighter + 0.05) / (darker + 0.05);
  };

  // Smart contrast color selection - returns the color with better contrast
  const getContrastColor = (bgColor: string): string => {
    if (!bgColor || bgColor === '') return '#ffffff';
    
    const whiteContrast = getContrastRatio(bgColor, '#ffffff');
    const blackContrast = getContrastRatio(bgColor, '#000000');
    
    // For better readability, we need at least 4.5:1 contrast ratio
    // If both fail, choose the better one
    if (whiteContrast >= 4.5) return '#ffffff';
    if (blackContrast >= 4.5) return '#000000';
    
    // Return the color with higher contrast ratio
    return whiteContrast > blackContrast ? '#ffffff' : '#000000';
  };

  // Calculate the optimal text/icon color for the primary color background
  const primaryContrastColor = getContrastColor(primaryColorHex);
  
  // Calculate contrast color for the enhanced export button
  const exportButtonContrastColor = getContrastColor(adjustedPrimaryColorHex);

  return (
    <div className={`relative box-border content-stretch flex flex-col gap-4 items-start justify-start p-5 rounded-2xl w-full max-w-80 transition-all duration-300 border ${
      darkMode 
        ? 'bg-black border-border' 
        : 'bg-white border-border'
    }`} style={{
      backgroundColor: darkMode ? '#000000' : '#ffffff'
    }}>
      
      {/* Header */}
      <div className="content-stretch flex flex-col gap-0.5 items-start justify-start relative shrink-0 w-full">
        <div className="content-stretch flex gap-2 items-center justify-start relative shrink-0 w-full">
          <div className={`font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[20px] text-nowrap tracking-[-0.3px] ${
            darkMode ? 'text-white' : 'text-neutral-900'
          }`}>
            <h3 className="leading-[26px] whitespace-pre text-[14px]">Generate</h3>
          </div>
        </div>
        <div className={`font-['Inter:Regular',_sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[13px] tracking-[-0.13px] w-full ${
          darkMode ? 'text-neutral-400' : 'text-neutral-600'
        }`}>
          <p className="leading-[18px]">Instantly create stunning design system</p>
        </div>
      </div>

      {/* Colors Section */}
      <div className="content-stretch flex flex-col gap-3.5 items-start justify-start relative shrink-0 w-full">
        {/* Colors Header */}
        <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
          <div className="content-stretch flex gap-2.5 items-center justify-start relative shrink-0">
            <div className="relative shrink-0 size-5">
              <Palette className="block size-full" style={{ color: primaryColorHex }} />
            </div>
            <div className={`font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[13px] text-nowrap tracking-[-0.13px] ${
              darkMode ? 'text-neutral-200' : 'text-neutral-700'
            }`}>
              <p className="leading-[18px] whitespace-pre">Colors</p>
            </div>
          </div>
          <div className="content-stretch flex gap-1 items-center justify-end relative shrink-0">
            <Select value={colorFormat} onValueChange={(value: ColorFormat) => setColorFormat(value)}>
              <SelectTrigger className="border-none bg-transparent shadow-none p-0 h-auto focus:ring-0 w-auto [&>svg]:hidden">
                <div className="flex items-center gap-1">
                  <div className={`flex flex-col font-['Inter:Regular',_sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-nowrap tracking-[-0.13px] ${
                    darkMode ? 'text-neutral-400' : 'text-neutral-600'
                  }`}>
                    <p className="leading-[18px] whitespace-pre">{colorFormat}</p>
                  </div>
                  <div className="relative shrink-0 size-5">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                      <g>
                        <path d={svgPaths.p2fc8d000} fill={darkMode ? "#a3a3a3" : "#6b7280"} />
                      </g>
                    </svg>
                  </div>
                </div>
              </SelectTrigger>
              <SelectContent className={darkMode ? 'bg-black border-neutral-800' : 'bg-white border-neutral-200'}>
                <SelectItem value="HEX">HEX</SelectItem>
                <SelectItem value="RGB">RGB</SelectItem>
                <SelectItem value="HSL">HSL</SelectItem>
                <SelectItem value="CSS">CSS</SelectItem>
                <SelectItem value="OKLCH">OKLCH</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Color Inputs */}
        <div className="content-stretch flex flex-col gap-2.5 items-start justify-start relative shrink-0 w-full">
          <ColorInputField
            color={primaryColor}
            onChange={onPrimaryColorChange}
            title="Primary"
            isLocked={colorLocks.primary}
            onToggleLock={() => onToggleColorLock('primary')}
            colorFormat={colorFormat}
            primaryColorHex={primaryColorHex}
            darkMode={darkMode}
          />
          <ColorInputField
            color={secondaryColor}
            onChange={onSecondaryColorChange}
            title="Secondary"
            isLocked={colorLocks.secondary}
            onToggleLock={() => onToggleColorLock('secondary')}
            colorFormat={colorFormat}
            primaryColorHex={primaryColorHex}
            darkMode={darkMode}
          />
          <ColorInputField
            color={accentColor}
            onChange={onAccentColorChange}
            title="Accent"
            isLocked={colorLocks.accent}
            onToggleLock={() => onToggleColorLock('accent')}
            colorFormat={colorFormat}
            primaryColorHex={primaryColorHex}
            darkMode={darkMode}
          />
        </div>

        {/* Generate Random Button */}
        <div className={`relative rounded-lg shrink-0 w-full cursor-pointer transition-colors duration-300 border ${
          darkMode 
            ? 'bg-black border-border hover:bg-neutral-900' 
            : 'bg-white border-border hover:bg-neutral-50'
        }`} 
        style={{
          backgroundColor: darkMode ? '#000000' : '#ffffff'
        }}
        onClick={onRandomColors}>
          <div className="flex flex-row items-center justify-center overflow-clip relative size-full">
            <div className="box-border content-stretch flex gap-2 items-center justify-center px-3 py-2.5 relative w-full">
              <div className="content-stretch flex gap-2 items-center justify-start relative shrink-0">
                <div className="relative shrink-0 size-4">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                    <g>
                      <path d={svgPaths.p1030cfc0} fill={darkMode ? "#e5e5e5" : "#374151"} />
                    </g>
                  </svg>
                </div>
                <div className={`flex flex-col font-['Inter:Medium',_sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-center text-nowrap tracking-[-0.13px] ${
                  darkMode ? 'text-neutral-200' : 'text-neutral-700'
                }`}>
                  <p className="leading-[18px] whitespace-pre">Generate random</p>
                </div>
              </div>
            </div>
          </div>
        </div>


      </div>

      {/* Divider */}
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute bottom-[-0.5px] left-0 right-0 top-[-0.5px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 336 2">
            <path d="M0 1H336" stroke={darkMode ? "rgba(163,163,163,0.3)" : "rgba(107,114,128,0.3)"} />
          </svg>
        </div>
      </div>

      {/* Typography & Platform */}
      <div className="box-border content-stretch flex flex-col gap-3 items-start justify-start pb-0 pt-0 px-0 relative shrink-0 w-full">
        {/* Typography */}
        <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
          <div className="content-stretch flex gap-2.5 items-center justify-start relative shrink-0">
            <div className="relative shrink-0 size-5">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                <g>
                  <path d="M13 6V21H11V6H5V4H19V6H13Z" fill={primaryColorHex} />
                </g>
              </svg>
            </div>
            <div className={`font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[13px] text-nowrap tracking-[-0.13px] ${
              darkMode ? 'text-neutral-200' : 'text-neutral-700'
            }`}>
              <p className="leading-[18px] whitespace-pre">Typography</p>
            </div>
          </div>
          <div className="content-stretch flex gap-1 items-center justify-end relative shrink-0">
            <Select value={fontFamily} onValueChange={onFontFamilyChange}>
              <SelectTrigger className="border-none bg-transparent shadow-none p-0 h-auto focus:ring-0 w-auto">
                <div className="flex items-center">
                  <div className={`flex flex-col font-['Inter:Regular',_sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-nowrap tracking-[-0.13px] ${
                    darkMode ? 'text-neutral-400' : 'text-neutral-600'
                  }`}>
                    <p className="leading-[18px] whitespace-pre">{FONT_FAMILIES.find(f => f.value === fontFamily)?.name || 'Inter'}</p>
                  </div>
                </div>
              </SelectTrigger>
              <SelectContent className={`max-h-60 ${darkMode ? 'bg-black border-neutral-800' : 'bg-white border-neutral-200'}`}>
                {FONT_FAMILIES.map((font) => (
                  <SelectItem key={font.value} value={font.value}>
                    <span style={{ fontFamily: font.value }}>{font.name}</span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Platform */}
        <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
          <div className="content-stretch flex gap-2.5 items-center justify-start relative shrink-0">
            <div className="relative shrink-0 size-5">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                <g>
                  <path d={svgPaths.p3b0c6200} fill={primaryColorHex} />
                </g>
              </svg>
            </div>
            <div className={`font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[13px] text-nowrap tracking-[-0.13px] ${
              darkMode ? 'text-neutral-200' : 'text-neutral-700'
            }`}>
              <p className="leading-[18px] whitespace-pre">Platform</p>
            </div>
          </div>
          <div className="content-stretch flex gap-1 items-center justify-end relative shrink-0">
            <Select value={platform} onValueChange={onPlatformChange}>
              <SelectTrigger className="border-none bg-transparent shadow-none p-0 h-auto focus:ring-0 w-auto">
                <div className="flex items-center">
                  <div className={`flex flex-col font-['Inter:Regular',_sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-nowrap tracking-[-0.13px] ${
                    darkMode ? 'text-neutral-400' : 'text-neutral-600'
                  }`}>
                    <p className="leading-[18px] whitespace-pre">{PLATFORM_CONFIGS[platform]?.name || 'React / Web'}</p>
                  </div>
                </div>
              </SelectTrigger>
              <SelectContent className={darkMode ? 'bg-black border-neutral-800' : 'bg-white border-neutral-200'}>
                {Object.entries(PLATFORM_CONFIGS).map(([key, config]) => (
                  <SelectItem key={key} value={key}>
                    {config.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Configure Button */}
      <div className={`relative rounded-lg shrink-0 w-full cursor-pointer transition-colors duration-300 border ${
        darkMode 
          ? 'bg-black border-border hover:bg-neutral-900' 
          : 'bg-white border-border hover:bg-neutral-50'
      }`} 
      style={{
        backgroundColor: darkMode ? '#000000' : '#ffffff'
      }}
      onClick={() => setShowConfigureModal(true)}>
        <div className="flex flex-row items-center justify-center overflow-clip relative size-full">
          <div className="box-border content-stretch flex gap-2 items-center justify-center px-3 py-2.5 relative w-full">
            <div className="content-stretch flex gap-2 items-center justify-start relative shrink-0">
              <Settings className={`relative shrink-0 size-4 ${darkMode ? 'text-neutral-300' : 'text-neutral-600'}`} />
              <div className={`flex flex-col font-['Inter:Medium',_sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-center text-nowrap tracking-[-0.13px] ${
                darkMode ? 'text-neutral-200' : 'text-neutral-700'
              }`}>
                <p className="leading-[18px] whitespace-pre">Configure</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Export Button */}
      <div 
        className="relative rounded-lg shrink-0 w-full cursor-pointer transition-all duration-300 hover:opacity-90 export-button-container" 
        style={{ 
          backgroundColor: adjustedPrimaryColorHex,
          '--export-text-color': exportButtonContrastColor
        } as React.CSSProperties}
        onClick={onExport}
      >
        <div className="flex flex-row items-center justify-center overflow-clip relative size-full">
          <div className="box-border content-stretch flex gap-2 items-center justify-center px-3 py-2.5 relative w-full">
            <div className="content-stretch flex gap-2 items-center justify-start relative shrink-0">
              <div className="relative shrink-0 size-4">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                  <g>
                    <path d={svgPaths.p188e86c0} fill={exportButtonContrastColor} />
                  </g>
                </svg>
              </div>
              <div 
                className="flex flex-col font-['Inter:Medium',_sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-center text-nowrap tracking-[-0.13px] export-button-text"
                style={{ color: exportButtonContrastColor }}
              >
                <p className="leading-[18px] whitespace-pre" style={{ color: exportButtonContrastColor }}>Export design tokens</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Configure Modal */}
      <ConfigureModal
        isOpen={showConfigureModal}
        onClose={() => setShowConfigureModal(false)}
        primaryColor={primaryColor}
        darkMode={darkMode}
      />
    </div>
  );
}