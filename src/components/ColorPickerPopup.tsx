import { useState, useRef, useEffect } from 'react';
import { HSLColor, hslToHex, hexToHsl } from '../utils/colorUtils';
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { copyToClipboard } from '../utils/colorUtils';
import { toast } from "sonner@2.0.3";
import { AccessibilityGuide } from './AccessibilityGuide';
import { AccessibilitySettingsDropdown } from './AccessibilitySettingsDropdown';
import svgPaths from "../imports/svg-ku9u7ww5h5.ts";

interface ColorPickerPopupProps {
  color: HSLColor;
  onChange: (color: HSLColor) => void;
  children: React.ReactNode;
  darkMode?: boolean;
}

type ColorFormat = 'HEX' | 'RGB' | 'HSL' | 'OKLCH' | 'CSS';
type AccessibilityCategory = 'auto' | 'graphics' | 'large-text' | 'normal-text';
type AccessibilityLevel = 'aa' | 'aaa';

export function ColorPickerPopup({ color, onChange, children, darkMode = false }: ColorPickerPopupProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragType, setDragType] = useState<'picker' | 'hue' | 'saturation' | 'lightness' | null>(null);
  const [colorFormat, setColorFormat] = useState<ColorFormat>('HEX');
  const [inputValue, setInputValue] = useState('');
  const [isPickingColor, setIsPickingColor] = useState(false);
  const [accessibilityCategory, setAccessibilityCategory] = useState<AccessibilityCategory>('auto');
  const [accessibilityLevel, setAccessibilityLevel] = useState<AccessibilityLevel>('aa');
  const [contrastExpanded, setContrastExpanded] = useState(false);
  
  const pickerRef = useRef<HTMLDivElement>(null);
  const hueRef = useRef<HTMLDivElement>(null);
  const saturationRef = useRef<HTMLDivElement>(null);
  const lightnessRef = useRef<HTMLDivElement>(null);

  // Optimized color picker dimensions
  const PICKER_WIDTH = 264;
  const PICKER_HEIGHT = 140;

  // Get accessibility threshold based on settings
  const getAccessibilityThreshold = (): number => {
    if (accessibilityLevel === 'aaa') {
      if (accessibilityCategory === 'large-text') return 4.5;
      return 7.0;
    } else {
      if (accessibilityCategory === 'large-text') return 3.0;
      return 4.5;
    }
  };

  // Convert HSL to HSV for proper color picker
  const hslToHsv = (h: number, s: number, l: number) => {
    s /= 100;
    l /= 100;
    const v = l + s * Math.min(l, 1 - l);
    const newS = v === 0 ? 0 : 2 * (1 - l / v);
    return {
      h: h,
      s: newS * 100,
      v: v * 100
    };
  };

  // Convert HSV to HSL 
  const hsvToHsl = (h: number, s: number, v: number) => {
    s /= 100;
    v /= 100;
    const l = v * (1 - s / 2);
    const newS = l === 0 || l === 1 ? 0 : (v - l) / Math.min(l, 1 - l);
    return {
      h: h,
      s: newS * 100,
      l: l * 100
    };
  };

  const currentHsv = hslToHsv(color.h, color.s, color.l);
  const currentHex = hslToHex(color.h, color.s, color.l);

  // Format color values
  const formatColorValue = (color: HSLColor, format: ColorFormat): string => {
    const hex = hslToHex(color.h, color.s, color.l);
    const rgb = hex.replace('#', '').match(/.{2}/g)?.map(x => parseInt(x, 16)) || [0, 0, 0];
    
    switch (format) {
      case 'HEX':
        return hex.replace('#', '').toUpperCase();
      case 'RGB':
        return `${rgb[0]}, ${rgb[1]}, ${rgb[2]}`;
      case 'HSL':
        return `${Math.round(color.h)}, ${Math.round(color.s)}%, ${Math.round(color.l)}%`;
      case 'OKLCH':
        const l = color.l / 100;
        const c = color.s / 100 * 0.4;
        const h = color.h;
        return `${l.toFixed(2)}, ${c.toFixed(2)}, ${h.toFixed(0)}`;
      case 'CSS':
        return `--color-primary: ${hex};`;
      default:
        return hex.replace('#', '').toUpperCase();
    }
  };

  // Parse color values
  const parseColorValue = (value: string): HSLColor | null => {
    try {
      const trimmedValue = value.trim();
      
      if (colorFormat === 'HEX') {
        let hexValue = trimmedValue;
        
        if (hexValue.startsWith('#')) {
          hexValue = hexValue.slice(1);
        }
        
        if (/^[0-9A-Fa-f]{3}$/.test(hexValue)) {
          hexValue = hexValue.split('').map(char => char + char).join('');
        }
        
        if (/^[0-9A-Fa-f]{6}$/.test(hexValue)) {
          return hexToHsl('#' + hexValue);
        }
      } else if (colorFormat === 'RGB') {
        let rgbMatch;
        if (trimmedValue.includes('rgb(')) {
          rgbMatch = trimmedValue.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
        } else {
          const parts = trimmedValue.split(',').map(p => p.trim());
          if (parts.length === 3 && parts.every(p => /^\d+$/.test(p))) {
            rgbMatch = ['', ...parts];
          }
        }
        
        if (rgbMatch) {
          const [, r, g, b] = rgbMatch.map(Number);
          if (r <= 255 && g <= 255 && b <= 255) {
            const hex = `#${[r, g, b].map(x => x.toString(16).padStart(2, '0')).join('')}`;
            return hexToHsl(hex);
          }
        }
      } else if (colorFormat === 'HSL') {
        let hslMatch;
        if (trimmedValue.includes('hsl(')) {
          hslMatch = trimmedValue.match(/hsl\((\d+),\s*(\d+)%,\s*(\d+)%\)/);
        } else {
          const parts = trimmedValue.split(',').map(p => p.trim().replace('%', ''));
          if (parts.length === 3 && parts.every(p => /^\d+$/.test(p))) {
            hslMatch = ['', ...parts];
          }
        }
        
        if (hslMatch) {
          const [, h, s, l] = hslMatch.map(Number);
          if (h <= 360 && s <= 100 && l <= 100) {
            return { h, s, l };
          }
        }
      }
      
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
  };

  // Calculate contrast ratios and accessibility info
  const getContrastInfo = () => {
    const getLuminance = (hex: string): number => {
      const rgb = hex.replace('#', '').match(/.{2}/g)?.map(x => parseInt(x, 16) / 255) || [0, 0, 0];
      const [r, g, b] = rgb.map(c => c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };

    const getContrastRatio = (color1: string, color2: string): number => {
      const l1 = getLuminance(color1);
      const l2 = getLuminance(color2);
      const lighter = Math.max(l1, l2);
      const darker = Math.min(l1, l2);
      return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
    };

    const backgroundColor = darkMode ? '#000000' : '#ffffff';
    const contrastRatio = getContrastRatio(currentHex, backgroundColor);
    
    const getAccessibilityRating = (ratio: number) => {
      const getTargetLevel = () => {
        if (accessibilityLevel === 'aaa') {
          if (accessibilityCategory === 'large-text') return 'AAA Large';
          return 'AAA';
        } else {
          if (accessibilityCategory === 'large-text') return 'AA Large';
          return 'AA';
        }
      };

      const threshold = getAccessibilityThreshold();
      const targetLevel = getTargetLevel();
      
      if (ratio >= threshold) {
        if (ratio >= 7) return { level: 'AAA', color: '#10b981', passed: true };
        if (ratio >= 4.5) return { level: 'AA', color: '#3b82f6', passed: true };
        if (ratio >= 3) return { level: 'AA Large', color: '#f59e0b', passed: true };
        return { level: targetLevel, color: '#3b82f6', passed: true };
      }
      
      return { level: targetLevel, color: '#ef4444', passed: false };
    };

    return {
      backgroundColor,
      contrastRatio,
      rating: getAccessibilityRating(contrastRatio)
    };
  };

  const contrastInfo = getContrastInfo();

  // Convert background color to RGB for accessibility guide
  const getBaseColorRgb = () => {
    const bgHex = darkMode ? '#000000' : '#ffffff';
    const rgb = bgHex.replace('#', '').match(/.{2}/g)?.map(x => parseInt(x, 16)) || [255, 255, 255];
    return { r: rgb[0], g: rgb[1], b: rgb[2] };
  };

  // Update input value when color or format changes
  useEffect(() => {
    setInputValue(formatColorValue(color, colorFormat));
  }, [color, colorFormat]);

  // Handle color value copy
  const handleColorCopy = async (value: string, format: string) => {
    const success = await copyToClipboard(value);
    if (success) {
      toast.success(`${format} color copied!`);
    } else {
      toast.error(`Failed to copy ${format} color`);
    }
  };

  // Handle eyedropper
  const handleEyeDropper = async () => {
    if (!("EyeDropper" in window)) {
      toast.error("EyeDropper API requires a Chromium-based browser");
      return;
    }

    try {
      setIsPickingColor(true);
      // @ts-ignore
      const result = await new window.EyeDropper().open();
      if (result?.sRGBHex) {
        const hsl = hexToHsl(result.sRGBHex);
        onChange(hsl);
        toast.success("Color picked successfully!");
      }
    } catch {
      toast.info("Color picking cancelled");
    } finally {
      setIsPickingColor(false);
    }
  };

  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    
    const parsed = parseColorValue(value);
    if (parsed) {
      onChange(parsed);
    }
  };

  // Handle picker area with HSV coordinates
  const handlePickerMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    setDragType('picker');
    updatePickerPosition(e);
  };

  const updatePickerPosition = (e: React.MouseEvent | MouseEvent) => {
    if (!pickerRef.current) return;
    
    const rect = pickerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    const y = Math.max(0, Math.min(rect.height, e.clientY - rect.top));
    
    const saturation = (x / rect.width) * 100;
    const value = ((rect.height - y) / rect.height) * 100;
    
    const newHsl = hsvToHsl(color.h, saturation, value);
    
    onChange({
      h: color.h,
      s: Math.round(Math.max(0, Math.min(100, newHsl.s))),
      l: Math.round(Math.max(0, Math.min(100, newHsl.l)))
    });
  };

  // Handle hue slider
  const handleHueMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    setDragType('hue');
    updateHue(e);
  };

  const updateHue = (e: React.MouseEvent | MouseEvent) => {
    if (!hueRef.current) return;
    
    const rect = hueRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    const newHue = (x / rect.width) * 360;
    
    onChange({
      h: Math.round(Math.max(0, Math.min(360, newHue))),
      s: color.s,
      l: color.l
    });
  };

  // Handle saturation slider
  const handleSaturationMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    setDragType('saturation');
    updateSaturation(e);
  };

  const updateSaturation = (e: React.MouseEvent | MouseEvent) => {
    if (!saturationRef.current) return;
    
    const rect = saturationRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    const newSaturation = (x / rect.width) * 100;
    
    onChange({
      h: color.h,
      s: Math.round(Math.max(0, Math.min(100, newSaturation))),
      l: color.l
    });
  };

  // Handle lightness slider
  const handleLightnessMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    setDragType('lightness');
    updateLightness(e);
  };

  const updateLightness = (e: React.MouseEvent | MouseEvent) => {
    if (!lightnessRef.current) return;
    
    const rect = lightnessRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    const newLightness = (x / rect.width) * 100;
    
    onChange({
      h: color.h,
      s: color.s,
      l: Math.round(Math.max(0, Math.min(100, newLightness)))
    });
  };

  // Mouse move and up handlers
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      
      if (dragType === 'picker') {
        updatePickerPosition(e);
      } else if (dragType === 'hue') {
        updateHue(e);
      } else if (dragType === 'saturation') {
        updateSaturation(e);
      } else if (dragType === 'lightness') {
        updateLightness(e);
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setDragType(null);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, dragType, color]);

  const currentThreshold = getAccessibilityThreshold();

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        {children}
      </DropdownMenuTrigger>
      
      <DropdownMenuContent 
        className={`w-72 max-h-[85vh] overflow-hidden p-3 ${
          darkMode 
            ? 'bg-black border-neutral-700' 
            : 'bg-white border-neutral-200'
        }`}
        style={{ overflow: 'hidden' }}
        side="bottom"
        align="start"
        sideOffset={4}
        avoidCollisions={true}
        collisionPadding={8}
      >
        <div className="space-y-3 max-h-[75vh] overflow-hidden">
          {/* Header - Figma-style Combined Split Circle and Contrast */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <button
                onClick={() => setContrastExpanded(!contrastExpanded)}
                className={`flex items-center gap-1.5 px-1 py-1 rounded transition-all hover:opacity-80 ${
                  contrastExpanded 
                    ? (darkMode ? 'bg-neutral-800' : 'bg-neutral-100')
                    : ''
                }`}
                title="Click to view contrast details"
              >
                <div 
                  className="w-5 h-5 rounded-full border-2 overflow-hidden flex-shrink-0"
                  style={{ 
                    borderColor: darkMode ? '#404040' : '#e5e5e5',
                    background: `linear-gradient(90deg, ${currentHex} 50%, ${contrastInfo.backgroundColor} 50%)`
                  }}
                />

                <span className={`text-sm font-medium ${
                  darkMode ? 'text-white' : 'text-neutral-900'
                }`}>
                  {contrastInfo.contrastRatio.toFixed(2)}:1
                </span>

                <svg 
                  className={`w-4 h-4 transition-transform duration-200 ${
                    contrastExpanded ? 'rotate-180' : ''
                  } text-neutral-500`}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <div className="flex items-center gap-2">
                <div 
                  className={`flex items-center gap-1.5 text-sm font-medium ${
                    darkMode ? 'text-neutral-300' : 'text-neutral-700'
                  }`}
                  title={`Accessibility: ${contrastInfo.rating.passed ? 'Passes' : 'Fails'} ${contrastInfo.rating.level}`}
                >
                  {contrastInfo.rating.passed ? (
                    <>
                      <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className={darkMode ? 'text-neutral-300' : 'text-neutral-700'}>
                        {contrastInfo.rating.level}
                      </span>
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      <span className={darkMode ? 'text-neutral-300' : 'text-neutral-700'}>
                        {contrastInfo.rating.level}
                      </span>
                    </>
                  )}
                </div>
                
                <AccessibilitySettingsDropdown
                  category={accessibilityCategory}
                  level={accessibilityLevel}
                  onCategoryChange={setAccessibilityCategory}
                  onLevelChange={setAccessibilityLevel}
                  darkMode={darkMode}
                >
                  <button
                    className={`w-8 h-8 flex items-center justify-center rounded transition-all hover:scale-110 ${
                      darkMode 
                        ? 'text-white hover:bg-neutral-800' 
                        : 'text-neutral-700 hover:bg-neutral-50'
                    }`}
                    title="Accessibility settings"
                  >
                    <svg 
                      width="16" 
                      height="16" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      className="w-4 h-4"
                    >
                      <path 
                        d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                      />
                      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                  </button>
                </AccessibilitySettingsDropdown>
              </div>
            </div>

            {contrastExpanded && (
              <div className={`rounded-lg border overflow-hidden ${
                darkMode 
                  ? 'bg-neutral-900 border-neutral-700' 
                  : 'bg-neutral-50 border-neutral-200'
              }`}>
                <div className="space-y-2 p-3">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div 
                        className={`w-3 h-3 rounded border ${
                          darkMode ? 'border-neutral-600' : 'border-neutral-300'
                        }`}
                        style={{ backgroundColor: currentHex }}
                      />
                      <span className={`${
                        darkMode ? 'text-neutral-400' : 'text-neutral-600'
                      }`}>
                        Foreground
                      </span>
                    </div>
                    <button
                      onClick={() => handleColorCopy(currentHex, 'Foreground')}
                      className={`font-mono font-medium text-xs hover:underline cursor-pointer ${
                        darkMode ? 'text-white' : 'text-neutral-900'
                      }`}
                      title="Click to copy"
                    >
                      {currentHex.toUpperCase()}
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div 
                        className={`w-3 h-3 rounded border ${
                          darkMode ? 'border-neutral-600' : 'border-neutral-300'
                        }`}
                        style={{ backgroundColor: contrastInfo.backgroundColor }}
                      />
                      <span className={`${
                        darkMode ? 'text-neutral-400' : 'text-neutral-600'
                      }`}>
                        Background
                      </span>
                    </div>
                    <button
                      onClick={() => handleColorCopy(contrastInfo.backgroundColor, 'Background')}
                      className={`font-mono font-medium text-xs hover:underline cursor-pointer ${
                        darkMode ? 'text-white' : 'text-neutral-900'
                      }`}
                      title="Click to copy"
                    >
                      {contrastInfo.backgroundColor.toUpperCase()}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Color Picker Area */}
          <div className="space-y-2">
            <div
              ref={pickerRef}
              className={`relative w-full rounded-lg cursor-crosshair overflow-hidden border ${
                darkMode ? 'border-neutral-700' : 'border-neutral-200'
              }`}
              style={{
                height: `${PICKER_HEIGHT}px`,
                background: `hsl(${color.h}, 100%, 50%)`
              }}
              onMouseDown={handlePickerMouseDown}
            >
              <div 
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'linear-gradient(to right, white, transparent)'
                }}
              />
              
              <div 
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'linear-gradient(to bottom, transparent, black)'
                }}
              />
              
              <AccessibilityGuide
                width={264}
                height={PICKER_HEIGHT}
                hue={color.h}
                baseColorRgb={getBaseColorRgb()}
                threshold={currentThreshold}
                category={accessibilityCategory}
                level={accessibilityLevel}
              />
              
              <div
                className="absolute w-4 h-4 border-2 border-white rounded-full shadow-lg pointer-events-none transform -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: `${currentHsv.s}%`,
                  top: `${100 - currentHsv.v}%`,
                  backgroundColor: currentHex,
                  boxShadow: '0 0 0 1px rgba(0,0,0,0.3), 0 2px 4px rgba(0,0,0,0.2)'
                }}
              />
            </div>
          </div>

          {/* HSL Sliders Section */}
          <div className="space-y-3">

            {/* Hue Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className={`text-sm ${darkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
                  Hue
                </span>
                <span className={`text-sm font-medium ${darkMode ? 'text-neutral-300' : 'text-neutral-700'}`}>
                  {Math.round(color.h)}°
                </span>
              </div>
              <div
                ref={hueRef}
                className={`relative w-full h-3 rounded-full cursor-pointer overflow-hidden border ${
                  darkMode ? 'border-neutral-700' : 'border-neutral-200'
                }`}
                style={{
                  background: 'linear-gradient(to right, #ff0000 0%, #ffff00 17%, #00ff00 33%, #00ffff 50%, #0000ff 67%, #ff00ff 83%, #ff0000 100%)'
                }}
                onMouseDown={handleHueMouseDown}
              >
                <div
                  className="absolute w-3 h-3 bg-white border-2 border-neutral-300 rounded-full shadow-sm pointer-events-none transform -translate-x-1/2"
                  style={{ 
                    left: `${(color.h / 360) * 100}%`,
                    top: '0px'
                  }}
                />
              </div>
            </div>

            {/* Saturation Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className={`text-sm ${darkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
                  Saturation
                </span>
                <span className={`text-sm font-medium ${darkMode ? 'text-neutral-300' : 'text-neutral-700'}`}>
                  {Math.round(color.s)}%
                </span>
              </div>
              <div
                ref={saturationRef}
                className={`relative w-full h-3 rounded-full cursor-pointer overflow-hidden border ${
                  darkMode ? 'border-neutral-700' : 'border-neutral-200'
                }`}
                style={{
                  background: `linear-gradient(to right, hsl(${color.h}, 0%, ${color.l}%), hsl(${color.h}, 100%, ${color.l}%))`
                }}
                onMouseDown={handleSaturationMouseDown}
              >
                <div
                  className="absolute w-3 h-3 bg-white border-2 border-neutral-300 rounded-full shadow-sm pointer-events-none transform -translate-x-1/2"
                  style={{ 
                    left: `${color.s}%`,
                    top: '0px'
                  }}
                />
              </div>
            </div>

            {/* Lightness Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className={`text-sm ${darkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
                  Lightness
                </span>
                <span className={`text-sm font-medium ${darkMode ? 'text-neutral-300' : 'text-neutral-700'}`}>
                  {Math.round(color.l)}%
                </span>
              </div>
              <div
                ref={lightnessRef}
                className={`relative w-full h-3 rounded-full cursor-pointer overflow-hidden border ${
                  darkMode ? 'border-neutral-700' : 'border-neutral-200'
                }`}
                style={{
                  background: `linear-gradient(to right, hsl(${color.h}, ${color.s}%, 0%), hsl(${color.h}, ${color.s}%, 50%), hsl(${color.h}, ${color.s}%, 100%))`
                }}
                onMouseDown={handleLightnessMouseDown}
              >
                <div
                  className="absolute w-3 h-3 bg-white border-2 border-neutral-300 rounded-full shadow-sm pointer-events-none transform -translate-x-1/2"
                  style={{ 
                    left: `${color.l}%`,
                    top: '0px'
                  }}
                />
              </div>
            </div>
          </div>

          {/* Color Code Section - Border container with no padding */}
          <div className={`border rounded-lg ${
            darkMode ? 'border-neutral-700' : 'border-neutral-200'
          }`}>
            <div className="grid grid-cols-[62px_1fr_32px] gap-1 w-full p-2">
            <Select value={colorFormat} onValueChange={(value: ColorFormat) => setColorFormat(value)}>
              <SelectTrigger className={`w-full h-8 text-xs ${
                darkMode 
                  ? 'bg-neutral-900 border-neutral-700 text-white' 
                  : 'bg-white border-neutral-200'
              }`}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent className={darkMode ? 'bg-black border-neutral-700' : 'bg-white border-neutral-200'}>
                <SelectItem value="HEX" className={`text-xs ${darkMode ? 'text-white focus:bg-neutral-800' : ''}`}>
                  Hex
                </SelectItem>
                <SelectItem value="RGB" className={`text-xs ${darkMode ? 'text-white focus:bg-neutral-800' : ''}`}>
                  RGB
                </SelectItem>
                <SelectItem value="HSL" className={`text-xs ${darkMode ? 'text-white focus:bg-neutral-800' : ''}`}>
                  HSL
                </SelectItem>
                <SelectItem value="OKLCH" className={`text-xs ${darkMode ? 'text-white focus:bg-neutral-800' : ''}`}>
                  OKLCH
                </SelectItem>
                <SelectItem value="CSS" className={`text-xs ${darkMode ? 'text-white focus:bg-neutral-800' : ''}`}>
                  CSS
                </SelectItem>
              </SelectContent>
            </Select>

            <input
              type="text"
              value={inputValue}
              onChange={handleInputChange}
              onFocus={(e) => e.target.select()}
              placeholder={formatColorValue(color, colorFormat)}
              className={`w-full h-8 px-2 text-sm font-mono rounded transition-colors ${
                darkMode 
                  ? 'bg-neutral-900 text-white placeholder-neutral-400' 
                  : 'bg-white text-neutral-900 placeholder-neutral-500'
              }`}
            />

            {/* Eyedropper Icon */}
            <button
              onClick={handleEyeDropper}
              disabled={isPickingColor}
              className={`w-8 h-8 flex items-center justify-center rounded transition-all ${
                isPickingColor 
                  ? 'opacity-50' 
                  : 'hover:scale-110'
              } ${
                darkMode 
                  ? 'text-white hover:bg-neutral-800' 
                  : 'text-neutral-700 hover:bg-neutral-50'
              }`}
              title={isPickingColor ? "Click anywhere to pick a color" : "Pick color from screen"}
            >
              <svg 
                width="16" 
                height="16" 
                viewBox="0 0 20 20" 
                fill="none" 
                className="w-4 h-4"
              >
                <path 
                  d={svgPaths.p16356200} 
                  fill="currentColor" 
                  fillOpacity="0.6" 
                />
              </svg>
            </button>
            </div>
          </div>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}