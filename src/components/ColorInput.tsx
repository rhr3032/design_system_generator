import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import { HSLColor, ColorFormat, hslToHex, formatColorValue, parseColorValue, hexToHsl } from '../utils/colorUtils';
import { Pipette, Lock, Unlock } from 'lucide-react';

interface ColorInputProps {
  color: HSLColor;
  onChange: (color: HSLColor) => void;
  title: string;
  isLocked: boolean;
  onToggleLock: () => void;
  className?: string;
}

export function ColorInput({ color, onChange, title, isLocked, onToggleLock, className = "" }: ColorInputProps) {
  const [colorFormat, setColorFormat] = useState<ColorFormat>('hex');
  const [colorInput, setColorInput] = useState(formatColorValue(color, colorFormat));
  const [isPickingColor, setIsPickingColor] = useState(false);

  useEffect(() => {
    setColorInput(formatColorValue(color, colorFormat));
  }, [color, colorFormat]);

  const handleSliderChange = (property: keyof HSLColor, value: number) => {
    const newColor = { ...color, [property]: value };
    onChange(newColor);
    setColorInput(formatColorValue(newColor, colorFormat));
  };

  const handleColorInputChange = (value: string) => {
    setColorInput(value);
    const parsedColor = parseColorValue(value, colorFormat);
    if (parsedColor) {
      onChange(parsedColor);
    }
  };

  const handleFormatChange = (format: ColorFormat) => {
    setColorFormat(format);
    setColorInput(formatColorValue(color, format));
  };

  const handleEyeDropperClick = async () => {
    if (!('EyeDropper' in window)) {
      alert('EyeDropper API is not supported in your browser. Please use a Chromium-based browser (Chrome, Edge, etc.) for this feature.');
      return;
    }

    try {
      setIsPickingColor(true);
      // @ts-ignore - EyeDropper is experimental
      const eyeDropper = new window.EyeDropper();
      const result = await eyeDropper.open();
      
      if (result && result.sRGBHex) {
        const hexColor = result.sRGBHex;
        const hslColor = hexToHsl(hexColor);
        onChange(hslColor);
        setColorInput(formatColorValue(hslColor, colorFormat));
      }
    } catch (error) {
      console.log('EyeDropper cancelled or error:', error);
    } finally {
      setIsPickingColor(false);
    }
  };

  const getPlaceholder = () => {
    switch (colorFormat) {
      case 'hex':
        return '#000000';
      case 'hsl':
        return 'hsl(0, 0%, 0%)';
      case 'oklch':
        return 'oklch(0% 0 0)';
      default:
        return '#000000';
    }
  };

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <Label className="text-sm font-medium min-w-[5rem] text-left">{title}</Label>
      
      {/* Color Circle with Popup */}
      <Popover>
        <PopoverTrigger asChild>
          <button
            className="w-8 h-8 rounded-full border border-border hover:scale-105 transition-transform cursor-pointer shadow-sm flex-shrink-0"
            style={{ backgroundColor: hslToHex(color.h, color.s, color.l) }}
            title="Click to edit color"
          />
        </PopoverTrigger>
        <PopoverContent className="w-80 p-4" align="start">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Pipette className="w-4 h-4 text-primary" />
              <span className="font-medium text-sm">{title} Color</span>
            </div>
            
            {/* Large Color Preview */}
            <div 
              className="w-full h-16 rounded-lg border shadow-sm"
              style={{ backgroundColor: hslToHex(color.h, color.s, color.l) }}
            />

            {/* Color Format & Input */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label className="text-sm">Color Value</Label>
                <Select value={colorFormat} onValueChange={handleFormatChange}>
                  <SelectTrigger className="w-20 h-8 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hex">HEX</SelectItem>
                    <SelectItem value="hsl">HSL</SelectItem>
                    <SelectItem value="oklch">OKLCH</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Input
                value={colorInput}
                onChange={(e) => handleColorInputChange(e.target.value)}
                placeholder={getPlaceholder()}
                className="font-mono text-sm"
              />
            </div>

            {/* HSL Sliders */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="flex justify-between text-sm">
                  <span>Hue</span>
                  <span className="text-muted-foreground font-mono">{Math.round(color.h)}°</span>
                </Label>
                <input
                  type="range"
                  min="0"
                  max="360"
                  value={color.h}
                  onChange={(e) => handleSliderChange('h', Number(e.target.value))}
                  className="w-full h-3 rounded-lg appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, 
                      hsl(0, ${color.s}%, ${color.l}%),
                      hsl(60, ${color.s}%, ${color.l}%),
                      hsl(120, ${color.s}%, ${color.l}%),
                      hsl(180, ${color.s}%, ${color.l}%),
                      hsl(240, ${color.s}%, ${color.l}%),
                      hsl(300, ${color.s}%, ${color.l}%),
                      hsl(360, ${color.s}%, ${color.l}%)
                    )`
                  }}
                />
              </div>

              <div className="space-y-2">
                <Label className="flex justify-between text-sm">
                  <span>Saturation</span>
                  <span className="text-muted-foreground font-mono">{Math.round(color.s)}%</span>
                </Label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={color.s}
                  onChange={(e) => handleSliderChange('s', Number(e.target.value))}
                  className="w-full h-3 rounded-lg appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, 
                      hsl(${color.h}, 0%, ${color.l}%),
                      hsl(${color.h}, 100%, ${color.l}%)
                    )`
                  }}
                />
              </div>

              <div className="space-y-2">
                <Label className="flex justify-between text-sm">
                  <span>Lightness</span>
                  <span className="text-muted-foreground font-mono">{Math.round(color.l)}%</span>
                </Label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={color.l}
                  onChange={(e) => handleSliderChange('l', Number(e.target.value))}
                  className="w-full h-3 rounded-lg appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, 
                      hsl(${color.h}, ${color.s}%, 0%),
                      hsl(${color.h}, ${color.s}%, 50%),
                      hsl(${color.h}, ${color.s}%, 100%)
                    )`
                  }}
                />
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>

      {/* Color Value Input with Eyedropper */}
      <div className="flex-1 relative">
        <Input
          value={colorInput}
          onChange={(e) => handleColorInputChange(e.target.value)}
          placeholder={getPlaceholder()}
          className="font-mono text-sm pr-10"
        />
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleEyeDropperClick}
                className={`absolute right-1 top-1/2 -translate-y-1/2 h-6 w-6 hover:bg-muted/50 ${isPickingColor ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'}`}
                disabled={isPickingColor}
              >
                <Pipette className="w-3 h-3" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p className="text-xs">
                {isPickingColor ? 'Click anywhere to pick a color' : 'Pick color from screen'}
              </p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>

      {/* Lock Toggle */}
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleLock}
              className={`h-8 w-8 flex-shrink-0 ${isLocked ? 'text-primary bg-primary/10' : 'text-muted-foreground hover:text-foreground'}`}
            >
              {isLocked ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p className="text-xs">
              {isLocked ? `${title} locked` : `Lock ${title.toLowerCase()}`}
            </p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  );
}