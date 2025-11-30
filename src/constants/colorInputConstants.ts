// Simplified constants for the new design
export const COLOR_INPUT_STYLES = {
  // Container styles
  CONTAINER_HEIGHT: 'h-14',
  BORDER_RADIUS: 'rounded-xl',
  PADDING: 'px-4',
  GAP: 'gap-3',
  
  // Color circle styles
  CIRCLE_SIZE: 'size-8', // Appropriate size for new design
  CIRCLE_BORDER: 'border-2',
  CIRCLE_SHADOW: 'shadow-sm',
  
  // Icon button styles  
  ICON_BUTTON_SIZE: 'p-2',
  ICON_SIZE: 'size-4', // Appropriate size for new design
  ICON_BORDER_RADIUS: 'rounded-lg',
  
  // Input styles
  INPUT_TEXT_SIZE: 'text-[13px]',
  INPUT_FONT_MONO: 'font-mono',
  INPUT_PLACEHOLDER_FONT: 'placeholder:font-sans',
  
  // Title styles
  TITLE_TEXT_SIZE: 'text-[13px]',
  TITLE_FONT_WEIGHT: 'font-medium',
  TITLE_TRACKING: 'tracking-[-0.13px]',
  TITLE_LINE_HEIGHT: 'leading-[18px]',
  
  // Animation styles
  TRANSITION_ALL: 'transition-all duration-200',
  HOVER_SCALE: 'hover:scale-110',
  ACTIVE_SCALE: 'active:scale-95',
} as const;

export const COLOR_INPUT_COLORS = {
  // Light mode colors
  LIGHT: {
    BACKGROUND: 'bg-neutral-50/80',
    BACKGROUND_FOCUSED: 'bg-neutral-100',
    BORDER_FOCUSED: 'border-neutral-300',
    TEXT: 'text-neutral-900',
    PLACEHOLDER: 'text-neutral-400',
    TITLE: 'text-neutral-700',
    CIRCLE_BORDER: '#e5e5e5',
    ICON_DEFAULT: 'text-neutral-500',
    ICON_HOVER: 'hover:text-neutral-600',
    BUTTON_HOVER_BG: 'hover:bg-neutral-200/50',
  },
  
  // Dark mode colors
  DARK: {
    BACKGROUND: 'bg-neutral-900/50',
    BACKGROUND_FOCUSED: 'bg-neutral-800/80',
    BORDER_FOCUSED: 'border-neutral-600', // Made darker as requested
    TEXT: 'text-neutral-100',
    PLACEHOLDER: 'text-neutral-500',
    TITLE: 'text-neutral-200', 
    CIRCLE_BORDER: '#404040',
    ICON_DEFAULT: 'text-neutral-400',
    ICON_HOVER: 'hover:text-neutral-300',
    BUTTON_HOVER_BG: 'dark:hover:bg-neutral-700/50',
  },
  
  // State colors
  PICKING: {
    BACKGROUND: 'bg-blue-100 dark:bg-blue-900/30',
    TEXT: 'text-blue-600 dark:text-blue-400',
    ANIMATION: 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 animate-pulse',
  },
  
  LOCKED: {
    BACKGROUND: 'bg-orange-100 dark:bg-orange-900/30', 
    TEXT: 'text-orange-600 dark:text-orange-400',
    ANIMATION: 'bg-gradient-to-r from-orange-500/20 to-red-500/20',
  },
} as const;

export const INPUT_PLACEHOLDERS = {
  HEX: '#ffffff',
  OKLCH: 'oklch(100% 0.00 0)',
} as const;

export const TOOLTIP_MESSAGES = {
  EYEDROPPER: {
    DEFAULT: 'Pick color from screen',
    PICKING: 'Click anywhere to pick a color',
  },
  LOCK: {
    LOCKED: (title: string) => `${title} locked - won't change during randomization`,
    UNLOCKED: (title: string) => `Lock ${title.toLowerCase()} color`,
  },
} as const;