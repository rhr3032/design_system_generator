import { DesignSystemPreview } from './components/DesignSystemPreview';
import { FigmaColorPanel } from './components/FigmaColorPanel';
import { ExportModal } from './components/ExportModal';
import { Switch } from './components/ui/switch';
import { Button } from './components/ui/button';
import { Toaster } from './components/ui/sonner';
import { Avatar, AvatarFallback, AvatarImage } from './components/ui/avatar';
import { SimpleDropdown } from './components/SimpleDropdown';
import { useDesignSystem } from './hooks/useDesignSystem';
import { useState, useRef, useEffect } from 'react';
import { Palette, Moon, Sun } from 'lucide-react';
import { hslToHex } from './utils/colorUtils';
import profileImage from 'figma:asset/b76747269fa887ce7d7ab377d9b51050d398f209.png';

export default function App() {
  const {
    primaryColor,
    secondaryColor,
    accentColor,
    adjustedPrimaryColor,
    adjustedSecondaryColor,
    adjustedAccentColor,
    fontFamily,
    platform,
    darkMode,
    colorLocks,
    designTokens,
    setPrimaryColor,
    setSecondaryColor,
    setAccentColor,
    setFontFamily,
    setPlatform,
    toggleColorLock,
    randomizeColors,
    toggleDarkMode,
  } = useDesignSystem();


  const exportModalRef = useRef<{ openModal: () => void }>(null);

  // Enhanced contrast calculation
  const getContrastRatio = (hex1: string, hex2: string): number => {
    const getLuminance = (hex: string): number => {
      const rgb = hex.replace('#', '').match(/.{2}/g)?.map(x => parseInt(x, 16) / 255) || [0, 0, 0];
      const [r, g, b] = rgb.map(c => c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };

    const l1 = getLuminance(hex1);
    const l2 = getLuminance(hex2);
    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    
    return (lighter + 0.05) / (darker + 0.05);
  };

  // Smart contrast color selection
  const getContrastColor = (bgColor: string): string => {
    const whiteContrast = getContrastRatio(bgColor, '#ffffff');
    const blackContrast = getContrastRatio(bgColor, '#000000');
    
    // Return white if it has better contrast, otherwise black
    return whiteContrast > blackContrast ? '#ffffff' : '#000000';
  };

  // Apply dynamic colors - REMOVED ACCENT ALERT, ADDED SEMANTIC ALERTS
  useEffect(() => {
    const root = document.documentElement;
    
    // Use adjusted colors for better dark mode appearance
    const primaryHex = hslToHex(adjustedPrimaryColor.h, adjustedPrimaryColor.s, adjustedPrimaryColor.l);
    const secondaryHex = hslToHex(adjustedSecondaryColor.h, adjustedSecondaryColor.s, adjustedSecondaryColor.l);
    const accentHex = hslToHex(adjustedAccentColor.h, adjustedAccentColor.s, adjustedAccentColor.l);

    // Calculate optimal text colors
    const primaryTextColor = getContrastColor(primaryHex);
    const secondaryTextColor = getContrastColor(secondaryHex);
    const accentTextColor = getContrastColor(accentHex);

    // Update CSS custom properties
    root.style.setProperty('--custom-primary', primaryHex);
    root.style.setProperty('--custom-secondary', secondaryHex);
    root.style.setProperty('--custom-accent', accentHex);
    root.style.setProperty('--contrast-text', primaryTextColor);
    root.style.setProperty('--contrast-text-secondary', secondaryTextColor);
    root.style.setProperty('--contrast-text-accent', accentTextColor);
    
    // Override default variables
    root.style.setProperty('--primary', primaryHex);
    root.style.setProperty('--color-primary', primaryHex);
    root.style.setProperty('--color-secondary', secondaryHex);
    root.style.setProperty('--color-accent', accentHex);

    // Create clean dynamic styles - REMOVED ACCENT ALERTS, ADDED SEMANTIC ALERTS
    const style = document.createElement('style');
    style.innerHTML = `
      /* PRIMARY COLOR SYSTEM */
      .bg-primary,
      button[data-variant="default"],
      [data-variant="default"],
      .btn-primary {
        background-color: ${primaryHex} !important;
        color: ${primaryTextColor} !important;
        border-color: ${primaryHex} !important;
      }

      .bg-primary:hover,
      button[data-variant="default"]:hover,
      [data-variant="default"]:hover,
      .btn-primary:hover {
        background-color: ${primaryHex} !important;
        color: ${primaryTextColor} !important;
        opacity: 0.9;
      }

      /* SECONDARY COLOR SYSTEM */
      .bg-secondary,
      button[data-variant="secondary"],
      [data-variant="secondary"],
      .btn-secondary {
        background-color: ${secondaryHex} !important;
        color: ${secondaryTextColor} !important;
        border-color: ${secondaryHex} !important;
      }

      /* ACCENT COLOR SYSTEM */
      .bg-accent,
      .btn-accent,
      .accent-button {
        background-color: ${accentHex} !important;
        color: ${accentTextColor} !important;
        border-color: ${accentHex} !important;
      }

      /* OUTLINE BUTTONS */
      button[data-variant="outline"],
      .btn-outline {
        background-color: transparent !important;
        color: ${primaryHex} !important;
        border: 1px solid ${primaryHex} !important;
      }

      button[data-variant="outline"]:hover,
      .btn-outline:hover {
        background-color: ${primaryHex} !important;
        color: ${primaryTextColor} !important;
      }

      /* TEXT COLORS */
      .text-primary { color: ${primaryHex} !important; }
      .text-secondary { color: ${secondaryHex} !important; }  
      .text-accent { color: ${accentHex} !important; }

      /* BORDER COLORS */
      .border-primary { border-color: ${primaryHex} !important; }
      .border-secondary { border-color: ${secondaryHex} !important; }
      .border-accent { border-color: ${accentHex} !important; }

      /* INTERACTIVE COMPONENTS */
      [data-radix-tabs-trigger][data-state="active"] {
        background-color: ${primaryHex} !important;
        color: ${primaryTextColor} !important;
      }

      [data-radix-progress-indicator] {
        background-color: ${primaryHex} !important;
      }

      [data-radix-switch-root][data-state="checked"] {
        background-color: ${primaryHex} !important;
      }

      [data-radix-checkbox-root][data-state="checked"] {
        background-color: ${primaryHex} !important;
        border-color: ${primaryHex} !important;
        color: ${primaryTextColor} !important;
      }

      [data-radix-radio-item][data-state="checked"] {
        border-color: ${primaryHex} !important;
      }

      [data-radix-radio-item][data-state="checked"]::after {
        background-color: ${primaryHex} !important;
      }

      /* FOCUS STATES */
      *:focus-visible {
        outline: 2px solid ${primaryHex} !important;
        outline-offset: 2px;
      }

      input:focus,
      textarea:focus,
      select:focus {
        border-color: ${primaryHex} !important;
        outline: 2px solid ${primaryHex} !important;
        outline-offset: 2px;
      }

      /* LINKS - NORMAL LINKS ONLY */
      a {
        color: ${primaryHex} !important;
        text-decoration: none;
        transition: all 0.2s ease;
      }

      a:hover {
        color: ${primaryHex} !important;
        opacity: 0.8;
      }

      /* BADGES - Light style with dynamic colors */
      .badge-primary {
        background-color: ${primaryHex}20 !important;
        color: ${primaryHex} !important;
      }

      .badge-secondary {
        background-color: ${secondaryHex}25 !important;
        color: ${secondaryHex} !important;
      }

      .badge-accent {
        background-color: ${accentHex}20 !important;
        color: ${accentHex} !important;
      }

      /* Dark mode badge adjustments */
      .dark .badge-primary {
        background-color: ${primaryHex}30 !important;
        color: ${primaryHex} !important;
      }

      .dark .badge-secondary {
        background-color: ${secondaryHex}35 !important;
        color: ${secondaryHex} !important;
      }

      .dark .badge-accent {
        background-color: ${accentHex}30 !important;
        color: ${accentHex} !important;
      }

      /* CUSTOM DESIGN SYSTEM ALERTS - PRIMARY & SECONDARY ONLY */
      .alert-primary {
        border-color: ${primaryHex} !important;
        background-color: ${primaryHex}08 !important;
        color: ${primaryHex} !important;
      }

      .alert-primary [data-lucide],
      .alert-primary svg {
        color: ${primaryHex} !important;
      }

      .alert-secondary {
        border-color: ${secondaryHex} !important;
        background-color: ${secondaryHex}10 !important;
        color: ${secondaryHex} !important;
      }

      .alert-secondary [data-lucide],
      .alert-secondary svg {
        color: ${secondaryHex} !important;
      }

      /* Dark mode alert adjustments */
      .dark .alert-primary {
        border-color: ${primaryHex} !important;
        background-color: ${primaryHex}15 !important;
        color: ${primaryHex} !important;
      }

      .dark .alert-primary [data-lucide],
      .dark .alert-primary svg {
        color: ${primaryHex} !important;
      }

      .dark .alert-secondary {
        border-color: ${secondaryHex} !important;
        background-color: ${secondaryHex}18 !important;
        color: ${secondaryHex} !important;
      }

      .dark .alert-secondary [data-lucide],
      .dark .alert-secondary svg {
        color: ${secondaryHex} !important;
      }

      /* SEMANTIC ALERTS - FIXED COLORS THAT WON'T BE OVERRIDDEN */
      .semantic-alert-info {
        border-color: #3b82f6 !important;
        background-color: #eff6ff !important;
        color: #1d4ed8 !important;
      }

      .semantic-alert-info [data-lucide],
      .semantic-alert-info svg {
        color: #1d4ed8 !important;
      }

      .dark .semantic-alert-info {
        border-color: #3b82f6 !important;
        background-color: #1e3a8a20 !important;
        color: #93c5fd !important;
      }

      .dark .semantic-alert-info [data-lucide],
      .dark .semantic-alert-info svg {
        color: #93c5fd !important;
      }

      .semantic-alert-success {
        border-color: #10b981 !important;
        background-color: #f0fdf4 !important;
        color: #166534 !important;
      }

      .semantic-alert-success [data-lucide],
      .semantic-alert-success svg {
        color: #166534 !important;
      }

      .dark .semantic-alert-success {
        border-color: #10b981 !important;
        background-color: #14532d20 !important;
        color: #86efac !important;
      }

      .dark .semantic-alert-success [data-lucide],
      .dark .semantic-alert-success svg {
        color: #86efac !important;
      }

      .semantic-alert-warning {
        border-color: #f59e0b !important;
        background-color: #fffbeb !important;
        color: #92400e !important;
      }

      .semantic-alert-warning [data-lucide],
      .semantic-alert-warning svg {
        color: #92400e !important;
      }

      .dark .semantic-alert-warning {
        border-color: #f59e0b !important;
        background-color: #78350f20 !important;
        color: #fcd34d !important;
      }

      .dark .semantic-alert-warning [data-lucide],
      .dark .semantic-alert-warning svg {
        color: #fcd34d !important;
      }

      .semantic-alert-error {
        border-color: #ef4444 !important;
        background-color: #fef2f2 !important;
        color: #dc2626 !important;
      }

      .semantic-alert-error [data-lucide],
      .semantic-alert-error svg {
        color: #dc2626 !important;
      }

      .dark .semantic-alert-error {
        border-color: #ef4444 !important;
        background-color: #7f1d1d20 !important;
        color: #fca5a5 !important;
      }

      .dark .semantic-alert-error [data-lucide],
      .dark .semantic-alert-error svg {
        color: #fca5a5 !important;
      }

      /* CHART COLORS */
      .chart-primary { color: ${primaryHex} !important; }
      .chart-secondary { color: ${secondaryHex} !important; }
      .chart-accent { color: ${accentHex} !important; }

      /* SELECTION STYLING */
      ::selection {
        background: ${primaryHex} !important;
        color: ${primaryTextColor} !important;
      }

      /* EXPORT BUTTON SPECIFIC TARGETING */
      .export-button-container .export-button-text,
      .export-button-container .export-button-text p,
      .export-button-container .export-button-text *,
      .export-button-container div,
      .export-button-container p {
        color: ${primaryTextColor} !important;
      }

      .export-button-text,
      .export-button-text p,
      .export-button-text * {
        color: ${primaryTextColor} !important;
      }

      [style*="background-color: ${primaryHex}"] .export-button-text,
      [style*="background-color: ${primaryHex}"] .export-button-text p,
      [style*="background-color: ${primaryHex}"] .export-button-text *,
      [style*="background-color: ${primaryHex}"] div,
      [style*="background-color: ${primaryHex}"] p {
        color: ${primaryTextColor} !important;
      }

      .export-button-container {
        --export-text-color: ${primaryTextColor};
      }

      .export-button-container * {
        color: var(--export-text-color) !important;
      }
    `;
    
    // Remove existing dynamic styles
    const existingStyle = document.getElementById('dynamic-color-system');
    if (existingStyle) {
      existingStyle.remove();
    }
    
    style.id = 'dynamic-color-system';
    document.head.appendChild(style);
    
  }, [adjustedPrimaryColor, adjustedSecondaryColor, adjustedAccentColor]);

  // Apply dark mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.body.style.backgroundColor = '#000000';
    } else {
      document.documentElement.classList.remove('dark');
      document.body.style.backgroundColor = '#ffffff';
    }
  }, [darkMode]);

  const handleExport = () => {
    exportModalRef.current?.openModal();
  };

  const primaryHex = hslToHex(adjustedPrimaryColor.h, adjustedPrimaryColor.s, adjustedPrimaryColor.l);
  const primaryTextColor = getContrastColor(primaryHex);

  return (
    <div className={`min-h-screen transition-all duration-300 ${darkMode ? 'dark bg-black' : 'bg-white'}`}>
      {/* Header - Mobile Optimized */}
      <header className={`border-b backdrop-blur-sm sticky top-0 z-40 transition-all duration-300 ${
        darkMode 
          ? 'bg-black/90 border-neutral-800' 
          : 'bg-white/90 border-neutral-200'
      }`}>
        <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 sm:space-x-3 flex-1 min-w-0">
              {/* Hide palette icon on mobile */}
              <div 
                className="p-1.5 sm:p-2 rounded-lg transition-all duration-200 flex-shrink-0 hidden sm:block" 
                style={{ backgroundColor: primaryHex + '20' }}
              >
                <Palette className="w-4 h-4 sm:w-5 sm:h-5 transition-colors duration-200" style={{ color: primaryHex }} />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className={`font-semibold text-sm sm:text-base transition-colors duration-200 truncate ${darkMode ? 'text-white' : 'text-neutral-900'}`}>
                  Design System Generator
                </h3>
                <p className={`text-xs sm:text-sm transition-colors duration-200 truncate ${darkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
                  <span className="hidden sm:inline">Create professional design tokens from your brand colors</span>
                  <span className="sm:hidden">Create design tokens</span>
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2 sm:space-x-4 flex-shrink-0">
              {/* Dark Mode Toggle - Desktop Only */}
              <div className="hidden lg:flex items-center space-x-1 sm:space-x-2">
                <Sun className={`w-3 h-3 sm:w-4 sm:h-4 transition-colors duration-200 ${darkMode ? 'text-neutral-400' : 'text-neutral-600'}`} />
                <div 
                  className={`w-7 h-4 sm:w-8 sm:h-5 rounded-full border transition-all duration-200 cursor-pointer flex items-center ${
                    darkMode 
                      ? 'bg-primary border-primary' 
                      : 'bg-primary/20 border-primary/30'
                  }`}
                  style={{
                    backgroundColor: darkMode ? primaryHex : `${primaryHex}33`,
                    borderColor: darkMode ? primaryHex : `${primaryHex}4D`
                  }}
                  onClick={toggleDarkMode}
                  role="switch"
                  aria-checked={darkMode}
                  aria-label="Toggle dark mode"
                >
                  <div 
                    className={`w-3 h-3 sm:w-4 sm:h-4 bg-white rounded-full shadow-md transition-transform duration-200 border border-gray-200 dark:border-gray-400 dark:shadow-sm ${
                      darkMode ? 'translate-x-2.5 sm:translate-x-3' : 'translate-x-0.5'
                    }`}
                  />
                </div>
                <Moon className={`w-3 h-3 sm:w-4 sm:h-4 transition-colors duration-200 ${darkMode ? 'text-neutral-400' : 'text-neutral-600'}`} />
              </div>
              
              {/* Avatar Dropdown - Mobile Optimized */}
              <SimpleDropdown darkMode={darkMode} toggleDarkMode={toggleDarkMode}>
                <Avatar className="h-7 w-7 sm:h-8 sm:w-8">
                  <AvatarImage src={profileImage} alt="Raisul R." />
                  <AvatarFallback 
                    className="transition-all duration-200 text-xs sm:text-sm"
                    style={{ 
                      backgroundColor: primaryHex,
                      color: primaryTextColor
                    }}
                  >
                    SA
                  </AvatarFallback>
                </Avatar>
              </SimpleDropdown>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content - Responsive Layout */}
      <main className={`transition-all duration-300 ${
        darkMode ? 'bg-black' : 'bg-white'
      }`}>
        <div className="lg:container lg:mx-auto lg:px-6 lg:py-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-6">
            {/* Left Panel - Stacks on top for mobile */}
            <div className="lg:col-span-4 xl:col-span-3 px-2 py-2 lg:px-0 lg:py-0">
              <div className="lg:sticky lg:top-24 mobile-color-panel">
                <FigmaColorPanel
                  primaryColor={primaryColor}
                  secondaryColor={secondaryColor}
                  accentColor={accentColor}
                  onPrimaryColorChange={setPrimaryColor}
                  onSecondaryColorChange={setSecondaryColor}
                  onAccentColorChange={setAccentColor}
                  colorLocks={colorLocks}
                  onToggleColorLock={toggleColorLock}
                  fontFamily={fontFamily}
                  onFontFamilyChange={setFontFamily}
                  platform={platform}
                  onPlatformChange={setPlatform}
                  onRandomColors={randomizeColors}
                  onExport={handleExport}
                  darkMode={darkMode}
                />
              </div>
            </div>

            {/* Main Content Panel */}
            <div className="lg:col-span-8 xl:col-span-9 px-2 lg:px-0 mobile-card-container">
              <DesignSystemPreview tokens={designTokens} />
            </div>
          </div>
        </div>
      </main>

      {/* Export Modal */}
      <ExportModal 
        ref={exportModalRef}
        primaryColor={primaryColor} 
        secondaryColor={secondaryColor}
        accentColor={accentColor}
        fontFamily={fontFamily}
        platform={platform}
        designTokens={designTokens}
        darkMode={darkMode}
      />

      {/* Footer - Mobile Optimized */}
      <footer className={`border-t transition-all duration-300 ${
        darkMode 
          ? 'bg-black border-neutral-800' 
          : 'bg-neutral-50/50 border-neutral-200'
      }`}>
        <div className="px-4 lg:container lg:mx-auto lg:px-6 py-3 lg:py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-2 lg:gap-4">
            <div className="text-center md:text-left">
              <p className={`text-xs lg:text-sm mb-1 transition-colors duration-200 ${darkMode ? 'text-neutral-300' : 'text-neutral-600'}`}>
                Generate professional design systems with consistent color scales, typography, and spacing.
              </p>
              <p className={`text-xs transition-colors duration-200 ${darkMode ? 'text-neutral-400' : 'text-neutral-500'}`}>
                Export to {platform === 'react' ? 'CSS custom properties' : 'Flutter theme data'} with proper light and dark mode support.
              </p>
            </div>
            <div className="flex items-center gap-3 lg:gap-4 text-xs lg:text-sm">
              <div className="text-center md:text-right">
                <div className="flex items-center gap-2 justify-center md:justify-end mb-1">
                  <span className={`font-medium transition-colors duration-200 ${darkMode ? 'text-white' : 'text-neutral-900'}`}>
                    Raisul R.
                  </span>
                </div>
                <p className={`text-xs transition-colors duration-200 ${darkMode ? 'text-neutral-400' : 'text-neutral-500'}`}>
                  UI/UX Designer & Frontend Developer
                </p>
                <p className={`text-xs transition-colors duration-200 ${darkMode ? 'text-neutral-400' : 'text-neutral-500'}`}>
                  Follow me for more design systems & dev tools
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Toaster for notifications */}
      <Toaster />
    </div>
  );
}