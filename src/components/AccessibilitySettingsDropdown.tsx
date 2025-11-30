import { useState } from 'react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from './ui/dropdown-menu';

interface AccessibilitySettingsDropdownProps {
  category: 'auto' | 'graphics' | 'large-text' | 'normal-text';
  level: 'aa' | 'aaa';
  onCategoryChange: (category: 'auto' | 'graphics' | 'large-text' | 'normal-text') => void;
  onLevelChange: (level: 'aa' | 'aaa') => void;
  darkMode?: boolean;
  children: React.ReactNode;
}

// Settings Icon
const SettingsIcon = ({ className }: { className?: string }) => (
  <svg 
    width="16" 
    height="16" 
    viewBox="0 0 24 24" 
    fill="none" 
    className={className}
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
);

export function AccessibilitySettingsDropdown({ 
  category, 
  level, 
  onCategoryChange, 
  onLevelChange, 
  darkMode = false, 
  children 
}: AccessibilitySettingsDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Get current threshold for display
  const getCurrentThreshold = (): number => {
    if (level === 'aaa') {
      if (category === 'large-text') return 4.5;
      return 7.0; // AAA for normal text
    } else {
      if (category === 'large-text') return 3.0;
      return 4.5; // AA for normal text and graphics
    }
  };

  const currentThreshold = getCurrentThreshold();

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        {children}
      </DropdownMenuTrigger>
      
      <DropdownMenuContent 
        className={`w-60 p-3 ${
          darkMode 
            ? 'bg-black border-neutral-700' 
            : 'bg-white border-neutral-200'
        }`}
        side="bottom"
        align="end"
        sideOffset={4}
      >
        <div className="space-y-3">
          {/* Header */}
          <div className={`text-sm font-medium ${
            darkMode ? 'text-white' : 'text-neutral-900'
          }`}>
            Accessibility Settings
          </div>
          
          {/* Category Selection */}
          <div className="space-y-2">
            <div className={`text-xs ${
              darkMode ? 'text-neutral-400' : 'text-neutral-600'
            }`}>
              Category
            </div>
            <div className="space-y-1">
              {[
                { value: 'auto', label: 'Auto (Graphics)', icon: '✓' },
                { value: 'large-text', label: 'Large text', icon: '' },
                { value: 'normal-text', label: 'Normal text', icon: '' },
                { value: 'graphics', label: 'Graphics', icon: '' }
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => onCategoryChange(option.value as any)}
                  className={`w-full text-left px-3 py-2 rounded text-xs transition-all ${
                    category === option.value
                      ? darkMode
                        ? 'bg-neutral-800 text-white border border-neutral-600'
                        : 'bg-white text-neutral-900 border border-neutral-300 shadow-sm'
                      : darkMode
                        ? 'text-neutral-400 hover:bg-neutral-800 hover:text-white'
                        : 'text-neutral-600 hover:bg-white hover:text-neutral-900'
                  }`}
                >
                  {category === option.value && option.icon && (
                    <span className="mr-2">{option.icon}</span>
                  )}
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Level Selection */}
          <div className="space-y-2">
            <div className={`text-xs ${
              darkMode ? 'text-neutral-400' : 'text-neutral-600'
            }`}>
              Level
            </div>
            <div className="space-y-1">
              {[
                { value: 'aa', label: `AA • Essential (${currentThreshold}:1)`, icon: '✓' },
                { value: 'aaa', label: 'AAA • Only for text', icon: '' }
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => onLevelChange(option.value as any)}
                  className={`w-full text-left px-3 py-2 rounded text-xs transition-all ${
                    level === option.value
                      ? darkMode
                        ? 'bg-neutral-800 text-white border border-neutral-600'
                        : 'bg-white text-neutral-900 border border-neutral-300 shadow-sm'
                      : darkMode
                        ? 'text-neutral-400 hover:bg-neutral-800 hover:text-white'
                        : 'text-neutral-600 hover:bg-white hover:text-neutral-900'
                  }`}
                >
                  {level === option.value && option.icon && (
                    <span className="mr-2">{option.icon}</span>
                  )}
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}