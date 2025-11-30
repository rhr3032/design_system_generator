import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";
import { Pipette, Lock, Unlock } from "lucide-react";
import { COLOR_INPUT_STYLES, COLOR_INPUT_COLORS, TOOLTIP_MESSAGES } from "../constants/colorInputConstants";

interface EyedropperButtonProps {
  onEyeDropper: () => void;
  isPickingColor: boolean;
  darkMode: boolean;
}

export function EyedropperButton({ onEyeDropper, isPickingColor, darkMode }: EyedropperButtonProps) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <button 
            onClick={onEyeDropper}
            className={`
              relative ${COLOR_INPUT_STYLES.ICON_BUTTON_SIZE} ${COLOR_INPUT_STYLES.ICON_BORDER_RADIUS}
              ${COLOR_INPUT_STYLES.TRANSITION_ALL} ${COLOR_INPUT_STYLES.BUTTON_HOVER_SCALE} ${COLOR_INPUT_STYLES.ACTIVE_SCALE}
              ${isPickingColor 
                ? COLOR_INPUT_COLORS.PICKING.BACKGROUND
                : `${COLOR_INPUT_COLORS.LIGHT.BUTTON_HOVER_BG} ${COLOR_INPUT_COLORS.DARK.BUTTON_HOVER_BG}`
              }
            `}
            disabled={isPickingColor}
          >
            <Pipette 
              className={`
                ${COLOR_INPUT_STYLES.ICON_SIZE} ${COLOR_INPUT_STYLES.TRANSITION_ALL}
                ${isPickingColor 
                  ? COLOR_INPUT_COLORS.PICKING.TEXT
                  : darkMode 
                    ? `${COLOR_INPUT_COLORS.DARK.ICON_DEFAULT} ${COLOR_INPUT_COLORS.DARK.ICON_HOVER}` 
                    : `${COLOR_INPUT_COLORS.LIGHT.ICON_DEFAULT} ${COLOR_INPUT_COLORS.LIGHT.ICON_HOVER}`
                }
              `}
            />
            {isPickingColor && (
              <div className={`absolute inset-0 ${COLOR_INPUT_STYLES.ICON_BORDER_RADIUS} ${COLOR_INPUT_COLORS.PICKING.ANIMATION}`} />
            )}
          </button>
        </TooltipTrigger>
        <TooltipContent>
          <p className="text-xs">
            {isPickingColor ? TOOLTIP_MESSAGES.EYEDROPPER.PICKING : TOOLTIP_MESSAGES.EYEDROPPER.DEFAULT}
          </p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

interface LockButtonProps {
  onToggleLock: () => void;
  isLocked: boolean;
  title: string;
  darkMode: boolean;
}

export function LockButton({ onToggleLock, isLocked, title, darkMode }: LockButtonProps) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <button 
            onClick={onToggleLock}
            className={`
              relative ${COLOR_INPUT_STYLES.ICON_BUTTON_SIZE} ${COLOR_INPUT_STYLES.ICON_BORDER_RADIUS}
              ${COLOR_INPUT_STYLES.TRANSITION_ALL} ${COLOR_INPUT_STYLES.BUTTON_HOVER_SCALE} ${COLOR_INPUT_STYLES.ACTIVE_SCALE}
              ${isLocked 
                ? COLOR_INPUT_COLORS.LOCKED.BACKGROUND
                : `${COLOR_INPUT_COLORS.LIGHT.BUTTON_HOVER_BG} ${COLOR_INPUT_COLORS.DARK.BUTTON_HOVER_BG}`
              }
            `}
          >
            {isLocked ? (
              <Lock 
                className={`${COLOR_INPUT_STYLES.ICON_SIZE} ${COLOR_INPUT_COLORS.LOCKED.TEXT} ${COLOR_INPUT_STYLES.TRANSITION_ALL}`}
              />
            ) : (
              <Unlock 
                className={`
                  ${COLOR_INPUT_STYLES.ICON_SIZE} ${COLOR_INPUT_STYLES.TRANSITION_ALL}
                  ${darkMode 
                    ? `${COLOR_INPUT_COLORS.DARK.ICON_DEFAULT} ${COLOR_INPUT_COLORS.DARK.ICON_HOVER}` 
                    : `${COLOR_INPUT_COLORS.LIGHT.ICON_DEFAULT} ${COLOR_INPUT_COLORS.LIGHT.ICON_HOVER}`
                  }
                `}
              />
            )}
            {isLocked && (
              <div className={`absolute inset-0 ${COLOR_INPUT_STYLES.ICON_BORDER_RADIUS} ${COLOR_INPUT_COLORS.LOCKED.ANIMATION}`} />
            )}
          </button>
        </TooltipTrigger>
        <TooltipContent>
          <p className="text-xs">
            {isLocked ? TOOLTIP_MESSAGES.LOCK.LOCKED(title) : TOOLTIP_MESSAGES.LOCK.UNLOCKED(title)}
          </p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

interface ColorCircleProps {
  hexValue: string;
  darkMode: boolean;
  children: React.ReactNode;
}

export function ColorCircle({ hexValue, darkMode, children }: ColorCircleProps) {
  return (
    <div className="relative group cursor-pointer">
      <div 
        className={`
          ${COLOR_INPUT_STYLES.CIRCLE_SIZE} rounded-full ${COLOR_INPUT_STYLES.CIRCLE_BORDER} 
          ${COLOR_INPUT_STYLES.TRANSITION_ALL} ${COLOR_INPUT_STYLES.HOVER_SCALE} 
          ${COLOR_INPUT_STYLES.ACTIVE_SCALE} ${COLOR_INPUT_STYLES.CIRCLE_SHADOW}
        `}
        style={{ 
          backgroundColor: hexValue,
          borderColor: darkMode ? COLOR_INPUT_COLORS.DARK.CIRCLE_BORDER : COLOR_INPUT_COLORS.LIGHT.CIRCLE_BORDER
        }}
      />
      {/* Subtle hover overlay */}
      <div className="absolute inset-0 rounded-full bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
      {children}
    </div>
  );
}