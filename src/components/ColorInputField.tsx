import { useState, useEffect } from "react";
import { HSLColor, hslToHex, formatColorValue, parseColorValue, hexToHsl } from "../utils/colorUtils";
import { ColorPickerPopup } from "./ColorPickerPopup";
import { toast } from "sonner@2.0.3";
import { Lock, Unlock } from "lucide-react";
import svgPaths from "../imports/svg-ku9u7ww5h5.ts";

interface ColorInputFieldProps {
  color: HSLColor;
  onChange: (color: HSLColor) => void;
  title: string;
  isLocked: boolean;
  onToggleLock: () => void;
  colorFormat: "HEX" | "RGB" | "HSL" | "CSS" | "OKLCH";
  primaryColorHex: string;
  darkMode: boolean;
}

// SVG Icons with proper 16px sizing
const EyeDropperIcon = ({ className }: { className?: string }) => (
  <svg 
    width="16" 
    height="16" 
    viewBox="0 0 20 20" 
    fill="none" 
    className={className}
  >
    <path 
      d={svgPaths.p16356200} 
      fill="currentColor" 
      fillOpacity="0.6" 
    />
  </svg>
);

const LockClosedIcon = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <Lock 
    size={16}
    className={className}
    style={style}
  />
);

const LockOpenIcon = ({ className }: { className?: string }) => (
  <Unlock 
    size={16}
    className={className}
    style={{ opacity: 0.6 }}
  />
);

export function ColorInputField({
  color,
  onChange,
  title,
  isLocked,
  onToggleLock,
  colorFormat,
  primaryColorHex,
  darkMode,
}: ColorInputFieldProps) {
  const [inputValue, setInputValue] = useState('');
  const [isPickingColor, setIsPickingColor] = useState(false);

  const hexValue = hslToHex(color.h, color.s, color.l);
  const displayValue = formatColorValue(color, colorFormat);

  // Generate lighter locked background color (20% opacity instead of 50%)
  const lockedBgColor = primaryColorHex + '33'; // 20% opacity

  useEffect(() => {
    setInputValue(displayValue);
  }, [displayValue]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    
    const parsed = parseColorValue(value, colorFormat);
    if (parsed) {
      onChange(parsed);
    }
  };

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

  return (
    <div className="content-stretch flex flex-col gap-2 items-start justify-start relative shrink-0 w-full">
      {/* Title */}
      <div className={`flex flex-col font-medium justify-center leading-[0] not-italic relative shrink-0 text-[16px] tracking-[-0.16px] w-full ${
        darkMode ? 'text-white' : 'text-[#2f2b43]'
      }`}>
        <p className="leading-[24px]">{title}</p>
      </div>
      
      {/* Field Container - Fixed Spacing and Positioning */}
      <div className={`h-12 relative rounded-xl shrink-0 w-full ${
        darkMode ? 'bg-neutral-900' : 'bg-[#ffffff]'
      }`}>
        {/* Main Content Container - Fixed Padding and Gap */}
        <div className="flex flex-row items-center justify-center overflow-clip relative size-full">
          <div className="box-border content-stretch flex gap-3 h-12 items-center justify-center pl-4 pr-3 py-0 relative w-full">
            
            {/* Color Circle - Lead Icon */}
            <ColorPickerPopup color={color} onChange={onChange} darkMode={darkMode}>
              <button className="relative shrink-0 size-5 cursor-pointer transition-transform hover:scale-105">
                <div className="block size-full rounded-full overflow-hidden border border-border">
                  <div 
                    className="w-full h-full"
                    style={{ backgroundColor: hexValue }}
                  />
                </div>
              </button>
            </ColorPickerPopup>
            
            {/* Text Input */}
            <div className="basis-0 flex flex-col font-normal grow justify-center leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[14px] tracking-[-0.14px]">
              <input
                type="text"
                value={inputValue}
                onChange={handleInputChange}
                onFocus={(e) => e.target.select()} // Figma-style: select all text on focus
                placeholder={displayValue}
                className={`leading-[20px] bg-transparent border-0 outline-0 ring-0 shadow-none color-input-field ${
                  darkMode ? 'text-white placeholder-neutral-400' : 'text-[rgba(47,43,67,0.8)] placeholder-neutral-500'
                }`}
                style={{
                  border: 'none',
                  outline: 'none',
                  boxShadow: 'none',
                  background: 'transparent',
                  WebkitAppearance: 'none',
                  MozAppearance: 'none',
                  appearance: 'none',
                  margin: 0,
                  padding: 0
                }}
              />
            </div>
            
            {/* Icons Container - Fixed Spacing */}
            <div className="flex items-center gap-2 shrink-0">
              {/* Eyedropper Icon - 16px with proper container */}
              <button
                onClick={handleEyeDropper}
                disabled={isPickingColor}
                className={`relative shrink-0 w-6 h-6 flex items-center justify-center transition-all duration-200 rounded-md ${
                  isPickingColor 
                    ? 'opacity-50' 
                    : 'hover:scale-110 hover:bg-black/5 dark:hover:bg-white/10'
                }`}
                title={isPickingColor ? "Click anywhere to pick a color" : "Pick color from screen"}
              >
                <EyeDropperIcon 
                  className={`${
                    isPickingColor 
                      ? 'text-blue-600 dark:text-blue-400' 
                      : darkMode 
                        ? 'text-white' 
                        : 'text-[#2F2B43]'
                  }`}
                />
              </button>
              
              {/* Lock Icon - 16px with lighter background */}
              <button
                onClick={onToggleLock}
                className={`relative shrink-0 w-6 h-6 flex items-center justify-center transition-all duration-200 rounded-md ${
                  !isLocked ? 'hover:scale-110 hover:bg-black/5 dark:hover:bg-white/10' : ''
                }`}
                style={{
                  backgroundColor: isLocked ? lockedBgColor : 'transparent'
                }}
                title={isLocked ? `${title} is locked - won't change during randomization` : `Click to lock ${title.toLowerCase()} color`}
              >
                {isLocked ? (
                  <LockClosedIcon 
                    style={{ color: primaryColorHex }}
                  />
                ) : (
                  <LockOpenIcon 
                    className={`${
                      darkMode ? 'text-white' : 'text-[#2F2B43]'
                    }`}
                  />
                )}
              </button>
            </div>
          </div>
        </div>
        
        {/* Clean Border Only */}
        <div 
          className={`absolute inset-0 pointer-events-none rounded-xl ${
            darkMode 
              ? 'border border-neutral-700 shadow-[0px_1px_3px_0px_rgba(0,0,0,0.3)]'
              : 'border border-[rgba(47,43,67,0.1)] shadow-[0px_1px_3px_0px_rgba(47,43,67,0.1)]'
          }`} 
          aria-hidden="true" 
        />
      </div>
    </div>
  );
}