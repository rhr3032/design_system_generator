import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Linkedin, ExternalLink, User, FileText, Dribbble, Sun, Moon, X } from 'lucide-react';

interface SimpleDropdownProps {
  children: React.ReactNode;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export function SimpleDropdown({ children, darkMode, toggleDarkMode }: SimpleDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Enhanced mobile detection with immediate effect
  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
    };
    
    // Check immediately
    checkMobile();
    
    // Add event listener
    window.addEventListener('resize', checkMobile);
    
    // Cleanup
    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  // Handle click outside for desktop only
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    // Only add listener for desktop
    if (!isMobile && isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isMobile, isOpen]);

  // Prevent body scroll on mobile when sheet is open
  useEffect(() => {
    if (isMobile && isOpen) {
      const originalStyle = window.getComputedStyle(document.body).overflow;
      const originalPosition = window.getComputedStyle(document.body).position;
      
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
      document.body.style.top = '0';
      
      return () => {
        document.body.style.overflow = originalStyle;
        document.body.style.position = originalPosition;
        document.body.style.width = '';
        document.body.style.top = '';
      };
    }
  }, [isMobile, isOpen]);

  const textColor = darkMode ? '#ffffff' : '#000000';
  const hoverBgColor = darkMode ? '#1a1a1a' : '#f1f5f9';
  const borderColor = darkMode ? '#27272a' : '#e2e8f0';
  const bgColor = darkMode ? '#000000' : '#ffffff';

  const closeDropdown = () => {
    setIsOpen(false);
  };

  // Desktop dropdown component
  const DesktopDropdown = () => (
    <div
      className="absolute right-0 top-full mt-2 w-64 rounded-lg shadow-xl z-50 overflow-hidden"
      style={{
        backgroundColor: bgColor,
        border: `1px solid ${borderColor}`,
        boxShadow: darkMode 
          ? '0 10px 25px rgba(0, 0, 0, 0.4)' 
          : '0 10px 25px rgba(0, 0, 0, 0.15)'
      }}
    >
      {/* Header Section */}
      <div className="px-4 py-3">
        <div className="flex flex-col space-y-1">
          <p 
            className="text-sm font-semibold leading-none"
            style={{ color: textColor }}
          >
            Syed Abdur Rahaman
          </p>
          <p 
            className="text-xs leading-none"
            style={{ color: darkMode ? '#a1a1aa' : '#64748b' }}
          >
            Software Design Engineer
          </p>
        </div>
      </div>

      {/* Separator */}
      <hr style={{ borderColor: borderColor, margin: 0 }} />

      {/* Menu Items */}
      <div className="py-1">
        <a
          href="https://www.linkedin.com/in/syed-abdur-r-86230b197/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center px-4 py-2 text-sm cursor-pointer transition-colors duration-200"
          style={{ 
            color: textColor,
            textDecoration: 'none'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = hoverBgColor;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
        >
          <Linkedin className="mr-3 h-4 w-4" style={{ color: '#0077b5' }} />
          <span style={{ color: textColor }}>LinkedIn</span>
          <ExternalLink className="ml-auto h-3 w-3" style={{ color: darkMode ? '#a1a1aa' : '#64748b' }} />
        </a>

        <a
          href="https://dribbble.com/SyedDesigns"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center px-4 py-2 text-sm cursor-pointer transition-colors duration-200"
          style={{ 
            color: textColor,
            textDecoration: 'none'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = hoverBgColor;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
        >
          <Dribbble className="mr-3 h-4 w-4" style={{ color: '#ea4c89' }} />
          <span style={{ color: textColor }}>Dribbble</span>
          <ExternalLink className="ml-auto h-3 w-3" style={{ color: darkMode ? '#a1a1aa' : '#64748b' }} />
        </a>

        <a
          href="https://medium.com/@hornet7849"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center px-4 py-2 text-sm cursor-pointer transition-colors duration-200"
          style={{ 
            color: textColor,
            textDecoration: 'none'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = hoverBgColor;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
        >
          <FileText className="mr-3 h-4 w-4" style={{ color: textColor }} />
          <span style={{ color: textColor }}>Medium</span>
          <ExternalLink className="ml-auto h-3 w-3" style={{ color: darkMode ? '#a1a1aa' : '#64748b' }} />
        </a>
      </div>

      {/* Separator */}
      <hr style={{ borderColor: borderColor, margin: 0 }} />

      {/* Dark Mode Toggle */}
      <div className="py-1">
        <div
          className="flex items-center justify-between px-4 py-2 text-sm cursor-pointer transition-colors duration-200"
          style={{ color: textColor }}
          onClick={toggleDarkMode}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = hoverBgColor;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
        >
          <div className="flex items-center">
            {darkMode ? (
              <Moon className="mr-3 h-4 w-4" style={{ color: textColor }} />
            ) : (
              <Sun className="mr-3 h-4 w-4" style={{ color: textColor }} />
            )}
            <span>{darkMode ? 'Dark mode' : 'Light mode'}</span>
          </div>
          <div 
            className={`w-8 h-4 rounded-full border transition-all duration-200 flex items-center ${
              darkMode 
                ? 'bg-blue-500 border-blue-500' 
                : 'bg-gray-300 border-gray-300'
            }`}
          >
            <div 
              className={`w-3 h-3 bg-white rounded-full shadow-sm transition-transform duration-200 ${
                darkMode ? 'translate-x-4' : 'translate-x-0.5'
              }`}
            />
          </div>
        </div>
      </div>

      {/* Separator */}
      <hr style={{ borderColor: borderColor, margin: 0 }} />

      {/* About Item */}
      <div className="py-1">
        <div
          className="flex items-center px-4 py-2 text-sm"
          style={{ 
            color: darkMode ? '#a1a1aa' : '#64748b',
            cursor: 'default'
          }}
        >
          <User className="mr-3 h-4 w-4" style={{ color: darkMode ? '#a1a1aa' : '#64748b' }} />
          <span>Design Systems & Dev Tools</span>
        </div>
      </div>
    </div>
  );

  // Mobile Bottom Sheet Portal Component
  const MobileBottomSheet = () => {
    if (typeof window === 'undefined') return null;

    return createPortal(
      <>
        {/* Backdrop */}
        <div 
          className="fixed inset-0 z-[99998] bg-black/50 backdrop-blur-sm"
          style={{ 
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 99998,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            backdropFilter: 'blur(4px)',
            WebkitBackdropFilter: 'blur(4px)',
          }}
          onClick={closeDropdown}
        />
        
        {/* Bottom Sheet */}
        <div
          className="fixed left-0 right-0 bottom-0 z-[99999]"
          style={{
            position: 'fixed',
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 99999,
            backgroundColor: bgColor,
            borderTopLeftRadius: '1.5rem',
            borderTopRightRadius: '1.5rem',
            boxShadow: darkMode 
              ? '0 -4px 30px rgba(0, 0, 0, 0.5)' 
              : '0 -4px 30px rgba(0, 0, 0, 0.15)',
            maxHeight: '85vh',
            overflowY: 'auto',
            borderTop: `1px solid ${borderColor}`,
            animation: 'slideUpMobile 0.3s ease-out',
          }}
        >
          {/* Handle indicator */}
          <div className="flex justify-center pt-4 pb-2">
            <div 
              style={{ 
                width: '3rem',
                height: '0.375rem',
                borderRadius: '0.75rem',
                backgroundColor: darkMode ? '#404040' : '#d1d5db'
              }}
            />
          </div>

          {/* Close button */}
          <div style={{ position: 'absolute', top: '1.25rem', right: '1.25rem' }}>
            <button
              onClick={closeDropdown}
              style={{ 
                padding: '0.625rem',
                borderRadius: '50%',
                backgroundColor: darkMode ? '#1a1a1a' : '#f8f9fa',
                color: textColor,
                border: `1px solid ${borderColor}`,
                cursor: 'pointer',
                transition: 'transform 0.2s ease',
              }}
              onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.95)'}
              onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              <X style={{ width: '1.25rem', height: '1.25rem' }} />
            </button>
          </div>

          {/* Header Section */}
          <div style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <p 
                style={{ 
                  color: textColor,
                  fontSize: '1.125rem',
                  fontWeight: '600',
                  lineHeight: 1,
                  margin: 0
                }}
              >
                Syed Abdur Rahaman
              </p>
              <p 
                style={{ 
                  color: darkMode ? '#a1a1aa' : '#64748b',
                  fontSize: '0.875rem',
                  lineHeight: 1,
                  margin: 0
                }}
              >
                Software Design Engineer
              </p>
            </div>
          </div>

          {/* Dark Mode Toggle Section */}
          <div style={{ padding: '0 1.5rem 1rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer',
                padding: '0.75rem',
                borderRadius: '0.5rem',
                backgroundColor: 'transparent',
                transition: 'background-color 0.2s ease',
              }}
              onClick={() => {
                toggleDarkMode();
                closeDropdown();
              }}
              onTouchStart={(e) => {
                e.currentTarget.style.backgroundColor = hoverBgColor;
              }}
              onTouchEnd={(e) => {
                setTimeout(() => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }, 150);
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                {darkMode ? (
                  <Moon style={{ width: '1.25rem', height: '1.25rem', color: textColor }} />
                ) : (
                  <Sun style={{ width: '1.25rem', height: '1.25rem', color: textColor }} />
                )}
                <span style={{ color: textColor, fontSize: '1rem', fontWeight: '500' }}>
                  {darkMode ? 'Dark mode' : 'Light mode'}
                </span>
              </div>
              <div 
                style={{
                  width: '3rem',
                  height: '1.5rem',
                  borderRadius: '0.75rem',
                  border: `2px solid ${darkMode ? '#3b82f6' : '#d1d5db'}`,
                  backgroundColor: darkMode ? '#3b82f6' : '#e5e7eb',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  transition: 'all 0.3s ease',
                }}
              >
                <div 
                  style={{
                    width: '1.25rem',
                    height: '1.25rem',
                    backgroundColor: '#ffffff',
                    borderRadius: '50%',
                    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
                    transition: 'transform 0.3s ease',
                    transform: darkMode ? 'translateX(1.5rem)' : 'translateX(0)',
                  }}
                />
              </div>
            </div>
          </div>

          {/* Separator */}
          <hr style={{ borderColor: borderColor, margin: '0 1.5rem' }} />

          {/* Social Links Section */}
          <div style={{ padding: '1rem 1.5rem' }}>
            <h3 
              style={{ 
                color: darkMode ? '#a1a1aa' : '#64748b',
                fontSize: '0.875rem',
                fontWeight: '500',
                marginBottom: '0.75rem',
                margin: '0 0 0.75rem 0'
              }}
            >
              Connect with me
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              <a
                href="https://www.linkedin.com/in/syed-abdur-r-86230b197/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ 
                  color: textColor,
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0.75rem',
                  borderRadius: '0.5rem',
                  backgroundColor: 'transparent',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s ease',
                }}
                onTouchStart={(e) => {
                  e.currentTarget.style.backgroundColor = hoverBgColor;
                }}
                onTouchEnd={(e) => {
                  setTimeout(() => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }, 150);
                }}
              >
                <Linkedin style={{ marginRight: '1rem', width: '1.25rem', height: '1.25rem', color: '#0077b5' }} />
                <span style={{ color: textColor, flex: 1, fontSize: '1rem' }}>LinkedIn</span>
                <ExternalLink style={{ width: '1rem', height: '1rem', color: darkMode ? '#a1a1aa' : '#64748b' }} />
              </a>

              <a
                href="https://dribbble.com/SyedDesigns"
                target="_blank"
                rel="noopener noreferrer"
                style={{ 
                  color: textColor,
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0.75rem',
                  borderRadius: '0.5rem',
                  backgroundColor: 'transparent',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s ease',
                }}
                onTouchStart={(e) => {
                  e.currentTarget.style.backgroundColor = hoverBgColor;
                }}
                onTouchEnd={(e) => {
                  setTimeout(() => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }, 150);
                }}
              >
                <Dribbble style={{ marginRight: '1rem', width: '1.25rem', height: '1.25rem', color: '#ea4c89' }} />
                <span style={{ color: textColor, flex: 1, fontSize: '1rem' }}>Dribbble</span>
                <ExternalLink style={{ width: '1rem', height: '1rem', color: darkMode ? '#a1a1aa' : '#64748b' }} />
              </a>

              <a
                href="https://medium.com/@hornet7849"
                target="_blank"
                rel="noopener noreferrer"
                style={{ 
                  color: textColor,
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0.75rem',
                  borderRadius: '0.5rem',
                  backgroundColor: 'transparent',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s ease',
                }}
                onTouchStart={(e) => {
                  e.currentTarget.style.backgroundColor = hoverBgColor;
                }}
                onTouchEnd={(e) => {
                  setTimeout(() => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }, 150);
                }}
              >
                <FileText style={{ marginRight: '1rem', width: '1.25rem', height: '1.25rem', color: textColor }} />
                <span style={{ color: textColor, flex: 1, fontSize: '1rem' }}>Medium</span>
                <ExternalLink style={{ width: '1rem', height: '1rem', color: darkMode ? '#a1a1aa' : '#64748b' }} />
              </a>
            </div>
          </div>

          {/* Separator */}
          <hr style={{ borderColor: borderColor, margin: '0 1.5rem' }} />

          {/* About Section */}
          <div style={{ padding: '1rem 1.5rem' }}>
            <div
              style={{ 
                color: darkMode ? '#a1a1aa' : '#64748b',
                cursor: 'default',
                display: 'flex',
                alignItems: 'center',
                padding: '0.75rem',
                borderRadius: '0.5rem',
                backgroundColor: 'transparent',
              }}
            >
              <User style={{ marginRight: '1rem', width: '1.25rem', height: '1.25rem', color: darkMode ? '#a1a1aa' : '#64748b' }} />
              <span style={{ fontSize: '1rem' }}>Design Systems & Dev Tools</span>
            </div>
          </div>

          {/* Safe area padding for mobile */}
          <div style={{ height: '1.5rem' }} />
        </div>
      </>,
      document.body
    );
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => {
          setIsOpen(!isOpen);
        }}
        className="relative h-8 w-8 rounded-full bg-transparent border-none cursor-pointer transition-transform duration-200 hover:scale-105"
        style={{ padding: 0 }}
      >
        {children}
      </button>

      {/* Desktop Dropdown */}
      {!isMobile && isOpen && <DesktopDropdown />}
      
      {/* Mobile Bottom Sheet */}
      {isMobile && isOpen && <MobileBottomSheet />}
    </div>
  );
}