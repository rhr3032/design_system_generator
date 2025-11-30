import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Switch } from './ui/switch';
import { Badge } from './ui/badge';
import { HSLColor, hslToHex } from '../utils/colorUtils';
import { Moon, Sun, Palette, Type, Smartphone, Tablet, Monitor, Layout } from 'lucide-react';

interface ConfigureModalProps {
  isOpen: boolean;
  onClose: () => void;
  primaryColor: HSLColor;
  darkMode: boolean;
}

interface ConfigSettings {
  includeLightDarkMode: boolean;
  keepLighterShade: boolean;
  includeTypography: boolean;
  includeBreakpoints: boolean;
  devices: {
    web: boolean;
    mobile: boolean;
    tablet: boolean;
  };
}

export function ConfigureModal({ isOpen, onClose, primaryColor, darkMode }: ConfigureModalProps) {
  const [settings, setSettings] = useState<ConfigSettings>({
    includeLightDarkMode: true,
    keepLighterShade: true,
    includeTypography: true,
    includeBreakpoints: true,
    devices: {
      web: true,
      mobile: true,
      tablet: false,
    }
  });

  const primaryColorHex = hslToHex(primaryColor.h, primaryColor.s, primaryColor.l);

  const updateSetting = (key: keyof Omit<ConfigSettings, 'devices'>, value: boolean) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const updateDevice = (device: keyof ConfigSettings['devices'], value: boolean) => {
    setSettings(prev => ({
      ...prev,
      devices: { ...prev.devices, [device]: value }
    }));
  };

  const deviceSpecs = {
    web: { width: '1440px', height: '900px', components: 'Desktop sized' },
    mobile: { width: '375px', height: '667px', components: 'Touch optimized' },
    tablet: { width: '768px', height: '1024px', components: 'Tablet optimized' }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className={`max-w-md ${darkMode ? 'bg-black border-neutral-800' : 'bg-white border-neutral-200'}`}>
        <DialogHeader>
          <DialogTitle className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-neutral-900'}`}>
            Export Configuration
          </DialogTitle>
          <DialogDescription className={`text-sm ${darkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
            Customize your design system export settings
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Light/Dark Mode Toggle */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg" style={{ backgroundColor: `${primaryColorHex}15` }}>
                <Moon className="w-4 h-4" style={{ color: primaryColorHex }} />
              </div>
              <div>
                <div className={`font-medium text-sm ${darkMode ? 'text-white' : 'text-neutral-900'}`}>
                  Light & Dark Mode Variables
                </div>
                <div className={`text-xs ${darkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
                  Include Figma variables for both modes
                </div>
              </div>
            </div>
            <div 
              className={`w-8 h-5 rounded-full border transition-all duration-200 cursor-pointer flex items-center relative ${
                settings.includeLightDarkMode 
                  ? 'border-primary' 
                  : darkMode ? 'border-neutral-600 bg-neutral-700' : 'border-neutral-300 bg-neutral-100'
              }`}
              style={{
                backgroundColor: settings.includeLightDarkMode ? primaryColorHex : undefined,
                borderColor: settings.includeLightDarkMode ? primaryColorHex : undefined
              }}
              onClick={() => updateSetting('includeLightDarkMode', !settings.includeLightDarkMode)}
              role="switch"
              aria-checked={settings.includeLightDarkMode}
            >
              <div 
                className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-200 border ${
                  settings.includeLightDarkMode ? 'translate-x-3' : 'translate-x-0'
                }`}
                style={{
                  borderColor: darkMode ? '#6b7280' : '#d1d5db'
                }}
              />
            </div>
          </div>

          {/* Lighter Shade Toggle */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg" style={{ backgroundColor: `${primaryColorHex}15` }}>
                <Palette className="w-4 h-4" style={{ color: primaryColorHex }} />
              </div>
              <div>
                <div className={`font-medium text-sm ${darkMode ? 'text-white' : 'text-neutral-900'}`}>
                  Enhanced Dark Mode Colors
                </div>
                <div className={`text-xs ${darkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
                  Lighter shades for better dark mode contrast
                </div>
              </div>
            </div>
            <div 
              className={`w-8 h-5 rounded-full border transition-all duration-200 cursor-pointer flex items-center relative ${
                settings.keepLighterShade 
                  ? 'border-primary' 
                  : darkMode ? 'border-neutral-600 bg-neutral-700' : 'border-neutral-300 bg-neutral-100'
              }`}
              style={{
                backgroundColor: settings.keepLighterShade ? primaryColorHex : undefined,
                borderColor: settings.keepLighterShade ? primaryColorHex : undefined
              }}
              onClick={() => updateSetting('keepLighterShade', !settings.keepLighterShade)}
              role="switch"
              aria-checked={settings.keepLighterShade}
            >
              <div 
                className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-200 border ${
                  settings.keepLighterShade ? 'translate-x-3' : 'translate-x-0'
                }`}
                style={{
                  borderColor: darkMode ? '#6b7280' : '#d1d5db'
                }}
              />
            </div>
          </div>

          {/* Typography Toggle */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg" style={{ backgroundColor: `${primaryColorHex}15` }}>
                <Type className="w-4 h-4" style={{ color: primaryColorHex }} />
              </div>
              <div>
                <div className={`font-medium text-sm ${darkMode ? 'text-white' : 'text-neutral-900'}`}>
                  Typography & Font Sizes
                </div>
                <div className={`text-xs ${darkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
                  Include platform-specific typography scales
                </div>
              </div>
            </div>
            <div 
              className={`w-8 h-5 rounded-full border transition-all duration-200 cursor-pointer flex items-center relative ${
                settings.includeTypography 
                  ? 'border-primary' 
                  : darkMode ? 'border-neutral-600 bg-neutral-700' : 'border-neutral-300 bg-neutral-100'
              }`}
              style={{
                backgroundColor: settings.includeTypography ? primaryColorHex : undefined,
                borderColor: settings.includeTypography ? primaryColorHex : undefined
              }}
              onClick={() => updateSetting('includeTypography', !settings.includeTypography)}
              role="switch"
              aria-checked={settings.includeTypography}
            >
              <div 
                className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-200 border ${
                  settings.includeTypography ? 'translate-x-3' : 'translate-x-0'
                }`}
                style={{
                  borderColor: darkMode ? '#6b7280' : '#d1d5db'
                }}
              />
            </div>
          </div>

          {/* Breakpoints Toggle */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg" style={{ backgroundColor: `${primaryColorHex}15` }}>
                <Layout className="w-4 h-4" style={{ color: primaryColorHex }} />
              </div>
              <div>
                <div className={`font-medium text-sm ${darkMode ? 'text-white' : 'text-neutral-900'}`}>
                  Breakpoints & Responsiveness
                </div>
                <div className={`text-xs ${darkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
                  Include responsive design tokens
                </div>
              </div>
            </div>
            <div 
              className={`w-8 h-5 rounded-full border transition-all duration-200 cursor-pointer flex items-center relative ${
                settings.includeBreakpoints 
                  ? 'border-primary' 
                  : darkMode ? 'border-neutral-600 bg-neutral-700' : 'border-neutral-300 bg-neutral-100'
              }`}
              style={{
                backgroundColor: settings.includeBreakpoints ? primaryColorHex : undefined,
                borderColor: settings.includeBreakpoints ? primaryColorHex : undefined
              }}
              onClick={() => updateSetting('includeBreakpoints', !settings.includeBreakpoints)}
              role="switch"
              aria-checked={settings.includeBreakpoints}
            >
              <div 
                className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-200 border ${
                  settings.includeBreakpoints ? 'translate-x-3' : 'translate-x-0'
                }`}
                style={{
                  borderColor: darkMode ? '#6b7280' : '#d1d5db'
                }}
              />
            </div>
          </div>

          {/* Device Targets */}
          {settings.includeBreakpoints && (
            <div className="pt-2 border-t" style={{ borderColor: darkMode ? '#262626' : '#e5e7eb' }}>
              <div className={`font-medium text-sm mb-3 ${darkMode ? 'text-white' : 'text-neutral-900'}`}>
                Target Devices
              </div>
              <div className="space-y-3">
                {/* Web */}
                <div 
                  className={`p-3 rounded-lg border cursor-pointer transition-all duration-200 ${
                    settings.devices.web 
                      ? `border-primary` 
                      : darkMode ? 'border-neutral-700 hover:border-neutral-600' : 'border-neutral-200 hover:border-neutral-300'
                  }`}
                  style={{ 
                    borderColor: settings.devices.web ? primaryColorHex : undefined,
                    backgroundColor: settings.devices.web ? `${primaryColorHex}08` : 'transparent'
                  }}
                  onClick={() => updateDevice('web', !settings.devices.web)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Monitor className={`w-4 h-4 ${settings.devices.web ? '' : darkMode ? 'text-neutral-400' : 'text-neutral-600'}`} 
                        style={{ color: settings.devices.web ? primaryColorHex : undefined }} />
                      <div>
                        <div className={`font-medium text-sm ${darkMode ? 'text-white' : 'text-neutral-900'}`}>
                          Desktop / Web
                        </div>
                        <div className={`text-xs ${darkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
                          {deviceSpecs.web.width} × {deviceSpecs.web.height} • {deviceSpecs.web.components}
                        </div>
                      </div>
                    </div>
                    <div className={`w-4 h-4 rounded border transition-all duration-200 ${
                      settings.devices.web 
                        ? 'bg-primary border-primary' 
                        : darkMode ? 'border-neutral-600' : 'border-neutral-300'
                    }`}
                    style={{ 
                      backgroundColor: settings.devices.web ? primaryColorHex : 'transparent',
                      borderColor: settings.devices.web ? primaryColorHex : undefined
                    }}>
                      {settings.devices.web && (
                        <svg className="w-full h-full text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                  </div>
                </div>

                {/* Mobile */}
                <div 
                  className={`p-3 rounded-lg border cursor-pointer transition-all duration-200 ${
                    settings.devices.mobile 
                      ? `border-primary` 
                      : darkMode ? 'border-neutral-700 hover:border-neutral-600' : 'border-neutral-200 hover:border-neutral-300'
                  }`}
                  style={{ 
                    borderColor: settings.devices.mobile ? primaryColorHex : undefined,
                    backgroundColor: settings.devices.mobile ? `${primaryColorHex}08` : 'transparent'
                  }}
                  onClick={() => updateDevice('mobile', !settings.devices.mobile)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Smartphone className={`w-4 h-4 ${settings.devices.mobile ? '' : darkMode ? 'text-neutral-400' : 'text-neutral-600'}`}
                        style={{ color: settings.devices.mobile ? primaryColorHex : undefined }} />
                      <div>
                        <div className={`font-medium text-sm ${darkMode ? 'text-white' : 'text-neutral-900'}`}>
                          Mobile
                        </div>
                        <div className={`text-xs ${darkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
                          {deviceSpecs.mobile.width} × {deviceSpecs.mobile.height} • {deviceSpecs.mobile.components}
                        </div>
                      </div>
                    </div>
                    <div className={`w-4 h-4 rounded border transition-all duration-200 ${
                      settings.devices.mobile 
                        ? 'bg-primary border-primary' 
                        : darkMode ? 'border-neutral-600' : 'border-neutral-300'
                    }`}
                    style={{ 
                      backgroundColor: settings.devices.mobile ? primaryColorHex : 'transparent',
                      borderColor: settings.devices.mobile ? primaryColorHex : undefined
                    }}>
                      {settings.devices.mobile && (
                        <svg className="w-full h-full text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                  </div>
                </div>

                {/* Tablet */}
                <div 
                  className={`p-3 rounded-lg border cursor-pointer transition-all duration-200 ${
                    settings.devices.tablet 
                      ? `border-primary` 
                      : darkMode ? 'border-neutral-700 hover:border-neutral-600' : 'border-neutral-200 hover:border-neutral-300'
                  }`}
                  style={{ 
                    borderColor: settings.devices.tablet ? primaryColorHex : undefined,
                    backgroundColor: settings.devices.tablet ? `${primaryColorHex}08` : 'transparent'
                  }}
                  onClick={() => updateDevice('tablet', !settings.devices.tablet)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Tablet className={`w-4 h-4 ${settings.devices.tablet ? '' : darkMode ? 'text-neutral-400' : 'text-neutral-600'}`}
                        style={{ color: settings.devices.tablet ? primaryColorHex : undefined }} />
                      <div>
                        <div className={`font-medium text-sm ${darkMode ? 'text-white' : 'text-neutral-900'}`}>
                          Tablet
                        </div>
                        <div className={`text-xs ${darkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
                          {deviceSpecs.tablet.width} × {deviceSpecs.tablet.height} • {deviceSpecs.tablet.components}
                        </div>
                      </div>
                    </div>
            <div className={`w-4 h-4 rounded border transition-all duration-200 ${
                      settings.devices.tablet 
                        ? 'bg-primary border-primary' 
                        : darkMode ? 'border-neutral-600' : 'border-neutral-300'
                    }`}
                    style={{ 
                      backgroundColor: settings.devices.tablet ? primaryColorHex : 'transparent',
                      borderColor: settings.devices.tablet ? primaryColorHex : undefined
                    }}>
                      {settings.devices.tablet && (
                        <svg className="w-full h-full text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t" style={{ borderColor: darkMode ? '#262626' : '#e5e7eb' }}>
            <button
              onClick={onClose}
              className={`flex-1 px-4 py-2 rounded-lg border transition-colors duration-200 ${
                darkMode 
                  ? 'border-neutral-700 text-neutral-300 hover:bg-neutral-800' 
                  : 'border-neutral-300 text-neutral-700 hover:bg-neutral-50'
              }`}
            >
              Cancel
            </button>
            <button
              onClick={() => {
                // Here you would save the settings
                console.log('Configuration saved:', settings);
                onClose();
              }}
              className="flex-1 px-4 py-2 rounded-lg text-white transition-colors duration-200 hover:opacity-90"
              style={{ backgroundColor: primaryColorHex }}
            >
              Save Settings
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}