import React, { forwardRef, useImperativeHandle, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Download, Search, ChevronDown, ChevronRight, Package, FileDown, Upload, Boxes, Palette, Hash, Type, ToggleLeft } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ReactLogo, FlutterLogo } from './ui/logos';
import { toast } from 'sonner@2.0.3';
import { HSLColor, hslToHex, DesignTokens } from '../utils/colorUtils';
import { generatePreviewData, downloadFigmaVariables, downloadCodePackage } from '../utils/downloadUtils';
import { TokenData } from '../utils/packageHelpers';
import FigmaLogoSvgrepoCom1 from '../imports/FigmaLogoSvgrepoCom1';

interface ExportModalProps {
  primaryColor: HSLColor;
  secondaryColor: HSLColor;
  accentColor: HSLColor;
  fontFamily: string;
  platform: 'react' | 'flutter';
  designTokens: DesignTokens;
  darkMode: boolean;
}

export interface ExportModalRef {
  openModal: () => void;
}

export const ExportModal = forwardRef<ExportModalRef, ExportModalProps>(({
  primaryColor,
  secondaryColor,
  accentColor,
  fontFamily,
  platform,
  designTokens,
  darkMode
}, ref) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDownloadingVariables, setIsDownloadingVariables] = useState(false);
  const [isDownloadingPackage, setIsDownloadingPackage] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCollection, setSelectedCollection] = useState('primitives');
  const [expandedSections, setExpandedSections] = useState({
    Colors: true,
    Typography: false,
    Spacing: false,
    Shadow: false,
    'Border Radius': false,
    Component: false,
    Tokens: false
  });

  const [selectedSubCategory, setSelectedSubCategory] = useState<{
    mainCategory: string;
    subCategory: string;
  } | null>(null);

  useImperativeHandle(ref, () => ({
    openModal: () => setIsOpen(true)
  }));

  const closeModal = () => setIsOpen(false);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      closeModal();
    }
  };

  const primaryHex = hslToHex(primaryColor.h, primaryColor.s, primaryColor.l);
  const secondaryHex = hslToHex(secondaryColor.h, secondaryColor.s, secondaryColor.l);
  const accentHex = hslToHex(accentColor.h, accentColor.s, accentColor.l);

  // Secondary button colors following design system
  const secondaryBorderColor = darkMode ? '#374151' : '#d1d5db'; // neutral-700 : neutral-300
  const secondaryTextColor = darkMode ? '#ffffff' : '#374151';   // white : neutral-700

  // Enhanced contrast calculation for optimal text/icon colors
  const getContrastRatio = (hex1: string, hex2: string): number => {
    const getLuminance = (hex: string): number => {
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

  // Smart contrast color selection
  const getContrastColor = (bgColor: string): string => {
    if (!bgColor || bgColor === '') return '#ffffff';
    
    const whiteContrast = getContrastRatio(bgColor, '#ffffff');
    const blackContrast = getContrastRatio(bgColor, '#000000');
    
    return whiteContrast > blackContrast ? '#ffffff' : '#000000';
  };

  // Calculate the optimal text/icon color for the primary color background
  const primaryTextColor = getContrastColor(primaryHex);

  const tokenData: TokenData = {
    primaryColor,
    secondaryColor,
    accentColor,
    fontFamily
  };

  const { primitives, tokens } = generatePreviewData(tokenData, platform);

  // DOWNLOAD FUNCTIONALITY
  const handleDownloadVariables = async () => {
    try {
      setIsDownloadingVariables(true);
      console.log('Starting Figma Variables download...', { tokenData, platform });
      
      await downloadFigmaVariables(tokenData, platform);
      
      toast.success('Figma Variables downloaded successfully!');
      console.log('Figma Variables download completed');
    } catch (error) {
      console.error('Error downloading Figma Variables:', error);
      toast.error(`Failed to download Figma Variables: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsDownloadingVariables(false);
    }
  };

  const handleDownloadPackage = async () => {
    try {
      setIsDownloadingPackage(true);
      console.log('Starting code package download...', { tokenData, platform });
      
      await downloadCodePackage(tokenData, platform);
      
      toast.success(`${platform.charAt(0).toUpperCase() + platform.slice(1)} package downloaded successfully!`);
      console.log('Code package download completed');
    } catch (error) {
      console.error('Error downloading code package:', error);
      toast.error(`Failed to download ${platform} package: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsDownloadingPackage(false);
    }
  };

  // Accordion behavior - only one section open at a time
  const toggleSection = (section: string) => {
    setExpandedSections(prev => {
      const newState = Object.keys(prev).reduce((acc, key) => {
        acc[key] = key === section ? !prev[key] : false;
        return acc;
      }, {} as any);
      return newState;
    });
    
    // Clear sub-category selection when switching between main categories
    // This ensures we don't show content from a previous category
    setSelectedSubCategory(null);
  };

  const selectSubCategory = (mainCategory: string, subCategory: string) => {
    setSelectedSubCategory({ mainCategory, subCategory });
    // Ensure the main category stays expanded when selecting a subcategory
    setExpandedSections(prev => ({
      ...prev,
      [mainCategory]: true
    }));
  };

  // Get current collection data
  const currentCollection = selectedCollection === 'primitives' ? primitives : tokens;
  
  // Filter variables based on search
  const filteredVariables = currentCollection.variables.filter((variable: any) =>
    variable.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Create proper Figma Variables hierarchy
  const createHierarchy = () => {
    const hierarchy: any = {};
    
    filteredVariables.forEach((variable: any) => {
      const pathParts = variable.name.split('/');
      
      if (pathParts.length >= 3) {
        const mainCategory = pathParts[0]; // Colors, Typography, Spacing, etc.
        const subCategory = pathParts[1]; // Primary, Secondary, Font Family, etc.
        
        if (!hierarchy[mainCategory]) {
          hierarchy[mainCategory] = {};
        }
        if (!hierarchy[mainCategory][subCategory]) {
          hierarchy[mainCategory][subCategory] = [];
        }
        
        hierarchy[mainCategory][subCategory].push(variable);
      } else if (pathParts.length === 2) {
        const mainCategory = pathParts[0];
        const subCategory = 'General';
        
        if (!hierarchy[mainCategory]) {
          hierarchy[mainCategory] = {};
        }
        if (!hierarchy[mainCategory][subCategory]) {
          hierarchy[mainCategory][subCategory] = [];
        }
        
        hierarchy[mainCategory][subCategory].push(variable);
      }
    });
    
    return hierarchy;
  };

  const variableHierarchy = createHierarchy();

  // Determine which main category to show when no subcategory is selected
  const getCurrentMainCategory = () => {
    // Find the currently expanded section
    const expandedCategory = Object.entries(expandedSections).find(([_, isExpanded]) => isExpanded)?.[0];
    return expandedCategory || null;
  };

  const getVariableValue = (variable: any, mode: string = 'light') => {
    const value = variable.valuesByMode?.[`mode:${mode}`] || variable.valuesByMode?.['mode:light'];
    if (!value) return 'N/A';
    
    if (variable.type === 'COLOR' && typeof value === 'object') {
      const { r, g, b, a = 1 } = value;
      const toHex = (val: number) => Math.round(val * 255).toString(16).padStart(2, '0');
      return `#${toHex(r)}${toHex(g)}${toHex(b)}${a < 1 ? Math.round(a * 255).toString(16).padStart(2, '0') : ''}`;
    }
    
    if (typeof value === 'string' || typeof value === 'number') {
      return value.toString();
    }
    
    return 'Complex Value';
  };

  const renderColorSwatch = (color: string) => {
    if (!color || color === 'N/A') return null;
    return (
      <div
        className="w-3 h-3 rounded-sm border border-neutral-300 dark:border-neutral-600 flex-shrink-0"
        style={{ backgroundColor: color }}
      />
    );
  };

  // Function to render type icon based on variable type
  const renderTypeIcon = (type: string) => {
    const iconClass = `w-3 h-3 flex-shrink-0 ${darkMode ? 'text-neutral-400' : 'text-neutral-500'}`;
    
    switch (type) {
      case 'COLOR':
        return <Palette className={iconClass} />;
      case 'FLOAT':
      case 'NUMBER':
        return <Hash className={iconClass} />;
      case 'STRING':
        return <Type className={iconClass} />;
      case 'BOOLEAN':
        return <ToggleLeft className={iconClass} />;
      default:
        return <div className={`w-3 h-3 rounded-full bg-gray-500 flex-shrink-0`} />;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
          onClick={handleBackdropClick}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={`fixed inset-8 rounded-2xl shadow-2xl flex flex-col overflow-hidden ${
              darkMode ? 'bg-black border border-neutral-800' : 'bg-white border border-neutral-200'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className={`flex items-center justify-between px-6 py-4 border-b ${
              darkMode ? 'border-neutral-800' : 'border-neutral-200'
            }`}>
              <div className="flex items-center gap-3">
                <Package className="w-5 h-5" style={{ color: primaryHex }} />
                <h2 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-neutral-900'}`}>
                  Export Design Tokens
                </h2>
              </div>
              <div className="flex items-center gap-2">
                {/* Download Buttons */}
                <Button
                  onClick={handleDownloadVariables}
                  disabled={isDownloadingVariables}
                  className={`gap-2 rounded-lg transition-all duration-300 hover:opacity-90 ${
                    isDownloadingVariables ? 'opacity-70' : ''
                  }`}
                  style={{ 
                    backgroundColor: primaryHex, 
                    color: primaryTextColor,
                    borderColor: primaryHex
                  }}
                >
                  <div style={{ color: primaryTextColor }}>
                    {isDownloadingVariables ? (
                      <div 
                        className="w-4 h-4 border-2 border-current/30 border-t-current rounded-full animate-spin" 
                        style={{ borderTopColor: primaryTextColor, borderColor: `${primaryTextColor}30` }}
                      />
                    ) : (
                      <FigmaLogoSvgrepoCom1 className="w-4 h-4" style={{ color: primaryTextColor }} />
                    )}
                  </div>
                  <span style={{ color: primaryTextColor }}>
                    {isDownloadingVariables ? 'Downloading...' : 'Download Figma Variables'}
                  </span>
                </Button>
                
                <Button
                  onClick={handleDownloadPackage}
                  disabled={isDownloadingPackage}
                  variant="outline"
                  className={`gap-2 rounded-lg transition-all duration-300 hover:opacity-90 ${
                    isDownloadingPackage ? 'opacity-70' : ''
                  }`}
                  style={{
                    borderColor: secondaryBorderColor,
                    color: secondaryTextColor,
                    backgroundColor: 'transparent'
                  }}
                >
                  {isDownloadingPackage ? (
                    <div 
                      className="w-4 h-4 border-2 rounded-full animate-spin"
                      style={{
                        borderColor: `${secondaryTextColor}30`,
                        borderTopColor: secondaryTextColor
                      }}
                    />
                  ) : platform === 'flutter' ? (
                    <FlutterLogo className="w-4 h-4" style={{ color: secondaryTextColor }} />
                  ) : (
                    <ReactLogo className="w-4 h-4" style={{ color: secondaryTextColor }} />
                  )}
                  Download {platform.charAt(0).toUpperCase() + platform.slice(1)} Package
                </Button>
                
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={closeModal}
                  className={`rounded-lg transition-all duration-300 ${
                    darkMode ? 'hover:bg-neutral-800/50 text-neutral-400' : 'hover:bg-neutral-100 text-neutral-600'
                  }`}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Header Separator */}
            <div className={`h-px ${darkMode ? 'bg-neutral-800/30' : 'bg-neutral-200/40'}`} />

            {/* Modern Variables Header */}
            <div className={`px-6 py-4 border-b ${
              darkMode ? 'border-neutral-800/50' : 'border-neutral-200/60'
            }`}>
              <div className="space-y-4">
                {/* Title Section */}
                <div>
                  <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-neutral-900'}`}>
                    Figma Variables Preview
                  </h3>
                  <p className={`text-sm mt-1 ${darkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
                    Preview your comprehensive design system with semantic tokens optimized for {platform.charAt(0).toUpperCase() + platform.slice(1)}
                  </p>
                </div>

                {/* Controls Header */}
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 flex-1">
                    {/* Collection Dropdown */}
                    <div className="flex items-center gap-2">
                      <Select value={selectedCollection} onValueChange={setSelectedCollection}>
                        <SelectTrigger className={`w-36 h-9 ${
                          darkMode 
                            ? 'bg-neutral-900/50 border-neutral-700/60 text-white hover:bg-neutral-900/70' 
                            : 'bg-white border-neutral-300/60 hover:border-neutral-400/60'
                        } transition-all duration-200`}>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="primitives">Primitives</SelectItem>
                          <SelectItem value="tokens">Semantic Tokens</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Search Field */}
                    <div className="relative flex-1 max-w-64">
                      <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 ${
                        darkMode ? 'text-neutral-400' : 'text-neutral-500'
                      }`} />
                      <Input
                        placeholder="Search variables..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className={`pl-10 h-9 ${
                          darkMode 
                            ? 'bg-neutral-900/50 border-neutral-700/60 text-white placeholder:text-neutral-500 hover:bg-neutral-900/70' 
                            : 'bg-white border-neutral-300/60 placeholder:text-neutral-500 hover:border-neutral-400/60'
                        } transition-all duration-200`}
                      />
                    </div>


                  </div>

                  {/* Variables Count */}
                  <div className="flex items-center gap-2">
                    <div className={`text-right ${darkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
                      <div className="text-xs font-medium">Total Variables</div>
                      <div className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-neutral-900'}`}>
                        {filteredVariables.length}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Unified Content Section */}
            <div className="flex flex-1 overflow-hidden">
              {/* Controls and Variables Panel */}
              <div className={`w-72 border-r overflow-auto ${
                darkMode ? 'border-neutral-800 bg-neutral-950/30' : 'border-neutral-200 bg-neutral-50/80'
              }`}>
                <div className="p-4">
                  {/* Categories Header */}
                  <div className="mb-3">
                    <h4 className={`text-xs font-semibold uppercase tracking-wide ${
                      darkMode ? 'text-neutral-400' : 'text-neutral-600'
                    }`}>
                      Categories
                    </h4>
                  </div>

                  {/* Category List */}
                  <div className="space-y-2">
                    {Object.entries(variableHierarchy).map(([mainCategory, subCategories]: [string, any]) => {
                      const totalVariables = Object.values(subCategories).reduce((sum: number, vars: any) => sum + vars.length, 0);
                      
                      return (
                        <div key={mainCategory} className="mt-1">
                          {/* Main Category Button - Figma Style */}
                          <button
                            onClick={() => toggleSection(mainCategory)}
                            className={`flex items-center justify-between w-full text-left py-2 px-2 rounded-md transition-colors ${
                              expandedSections[mainCategory]
                                ? darkMode 
                                  ? 'bg-neutral-800 text-white' 
                                  : 'bg-neutral-100 text-neutral-900'
                                : darkMode
                                  ? 'hover:bg-neutral-800/50 text-neutral-300 hover:text-white' 
                                  : 'hover:bg-neutral-50 text-neutral-600 hover:text-neutral-900'
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <ChevronDown 
                                className={`w-3 h-3 transition-transform ${
                                  expandedSections[mainCategory] ? 'rotate-0' : '-rotate-90'
                                }`} 
                              />
                              <span className="text-sm font-medium">{mainCategory}</span>
                            </div>
                            <span className={`text-xs ${
                              darkMode ? 'text-neutral-500' : 'text-neutral-400'
                            }`}>
                              {totalVariables}
                            </span>
                          </button>
                          
                          {/* Collapsible Sub-Categories */}
                          <AnimatePresence>
                            {expandedSections[mainCategory] && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden"
                              >
                                <div className={`mt-1 ml-5 pl-2 border-l space-y-0.5 ${
                                  darkMode ? 'border-neutral-700' : 'border-neutral-200'
                                }`}>
                                  {Object.entries(subCategories).map(([subCategory, variables]: [string, any[]]) => (
                                    <div key={subCategory}>
                                      {/* Clickable Sub-category header - Figma style */}
                                      <button
                                        onClick={() => selectSubCategory(mainCategory, subCategory)}
                                        className={`w-full py-1.5 px-2 text-left text-sm rounded transition-colors cursor-pointer ${
                                          selectedSubCategory?.mainCategory === mainCategory && 
                                          selectedSubCategory?.subCategory === subCategory
                                            ? darkMode 
                                              ? 'bg-neutral-700 text-white' 
                                              : 'bg-neutral-200 text-neutral-900'
                                            : darkMode 
                                              ? 'text-neutral-400 hover:bg-neutral-800/50 hover:text-white' 
                                              : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900'
                                        }`}
                                      >
                                        <div className="flex items-center justify-between">
                                          <span>{subCategory}</span>
                                          <span className={`text-xs ${
                                            darkMode ? 'text-neutral-500' : 'text-neutral-400'
                                          }`}>
                                            {variables.length}
                                          </span>
                                        </div>
                                      </button>
                                    </div>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Variables Preview Content */}
              <div className="flex-1 overflow-auto">
                <div className="p-4">

                  {/* Variables Table - Figma Style with Hierarchy */}
                  <div className="space-y-4">
                    {/* Show specific sub-category if selected */}
                    {selectedSubCategory ? (
                      <div className={`border rounded-lg overflow-hidden ${
                        darkMode ? 'border-neutral-800 bg-neutral-900/20' : 'border-neutral-200 bg-neutral-50/50'
                      }`}>
                        {/* Selected Sub-category Header */}
                        <div className={`px-3 py-2 border-b ${
                          darkMode ? 'border-neutral-800 bg-neutral-900/50' : 'border-neutral-200 bg-neutral-100/50'
                        }`}>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-neutral-900'}`}>
                                {selectedSubCategory.mainCategory} / {selectedSubCategory.subCategory}
                              </div>
                            </div>
                            <div className={`text-xs ${
                              darkMode ? 'text-neutral-500' : 'text-neutral-400'
                            }`}>
                              {variableHierarchy[selectedSubCategory.mainCategory]?.[selectedSubCategory.subCategory]?.length || 0}
                            </div>
                          </div>
                        </div>

                        {/* Table Header */}
                        <div className={`px-3 py-2 border-b ${
                          darkMode ? 'border-neutral-800' : 'border-neutral-200'
                        }`}>
                          <div className="grid grid-cols-12 gap-3 text-xs font-medium">
                            <div className={`col-span-4 ${darkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
                              Name
                            </div>
                            <div className={`col-span-4 ${darkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
                              Light
                            </div>
                            <div className={`col-span-4 ${darkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
                              Dark
                            </div>
                          </div>
                        </div>

                        {/* Variables in selected sub-category */}
                        <div>
                          {(variableHierarchy[selectedSubCategory.mainCategory]?.[selectedSubCategory.subCategory] || []).map((variable: any) => (
                            <div 
                              key={variable.id}
                              className={`px-3 py-2 hover:bg-neutral-50 dark:hover:bg-neutral-800/30 transition-colors border-b border-neutral-100 dark:border-neutral-800/50 last:border-b-0`}
                            >
                              <div className="grid grid-cols-12 gap-3 items-center">
                                <div className="col-span-4 flex items-center gap-2">
                                  {renderTypeIcon(variable.type)}
                                  <div>
                                    <div className={`text-xs font-medium ${darkMode ? 'text-white' : 'text-neutral-900'}`}>
                                      {variable.name.split('/').pop()}
                                    </div>

                                  </div>
                                </div>
                                
                                <div className="col-span-4 flex items-center gap-2">
                                  {variable.type === 'COLOR' && renderColorSwatch(getVariableValue(variable, 'light'))}
                                  <code className={`text-xs px-1.5 py-0.5 rounded font-mono ${
                                    darkMode 
                                      ? 'bg-neutral-800/50 text-neutral-300' 
                                      : 'bg-neutral-100 text-neutral-700'
                                  }`}>
                                    {getVariableValue(variable, 'light')}
                                  </code>
                                </div>

                                <div className="col-span-4 flex items-center gap-2">
                                  {variable.type === 'COLOR' && renderColorSwatch(getVariableValue(variable, 'dark'))}
                                  <code className={`text-xs px-1.5 py-0.5 rounded font-mono ${
                                    darkMode 
                                      ? 'bg-neutral-800/50 text-neutral-300' 
                                      : 'bg-neutral-100 text-neutral-700'
                                  }`}>
                                    {getVariableValue(variable, 'dark')}
                                  </code>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      // Show main category overview when no subcategory is selected
                      <div className="space-y-4">
                        {(() => {
                          const currentMainCategory = getCurrentMainCategory();
                          if (!currentMainCategory || !variableHierarchy[currentMainCategory]) {
                            return (
                              <div className={`text-center py-8 ${
                                darkMode ? 'text-neutral-400' : 'text-neutral-600'
                              }`}>
                                <div className="text-sm">
                                  Select a category from the left to view variables
                                </div>
                              </div>
                            );
                          }

                          const categorySubCategories = variableHierarchy[currentMainCategory];
                          return Object.entries(categorySubCategories).map(([subCategory, variables]: [string, any[]]) => (
                            <div key={subCategory} className={`border rounded-lg overflow-hidden ${
                              darkMode ? 'border-neutral-800 bg-neutral-900/20' : 'border-neutral-200 bg-neutral-50/50'
                            }`}>
                              {/* Sub-category Header */}
                              <div 
                                className={`px-3 py-2 border-b cursor-pointer transition-colors ${
                                  darkMode ? 'border-neutral-800 bg-neutral-900/50 hover:bg-neutral-900/70' : 'border-neutral-200 bg-neutral-100/50 hover:bg-neutral-100/80'
                                }`}
                                onClick={() => selectSubCategory(currentMainCategory, subCategory)}
                              >
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-2">
                                    <div className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-neutral-900'}`}>
                                      {currentMainCategory} / {subCategory}
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <div className={`text-xs ${
                                      darkMode ? 'text-neutral-500' : 'text-neutral-400'
                                    }`}>
                                      {variables.length} variables
                                    </div>
                                    <ChevronRight className={`w-3 h-3 ${
                                      darkMode ? 'text-neutral-400' : 'text-neutral-500'
                                    }`} />
                                  </div>
                                </div>
                              </div>

                              {/* Table Header */}
                              <div className={`px-3 py-2 border-b ${
                                darkMode ? 'border-neutral-800' : 'border-neutral-200'
                              }`}>
                                <div className="grid grid-cols-12 gap-3 text-xs font-medium">
                                  <div className={`col-span-4 ${darkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
                                    Name
                                  </div>
                                  <div className={`col-span-4 ${darkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
                                    Light
                                  </div>
                                  <div className={`col-span-4 ${darkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
                                    Dark
                                  </div>
                                </div>
                              </div>

                              {/* All variables */}
                              <div>
                                {variables.map((variable: any) => (
                                  <div 
                                    key={variable.id}
                                    className={`px-3 py-2 hover:bg-neutral-50 dark:hover:bg-neutral-800/30 transition-colors border-b border-neutral-100 dark:border-neutral-800/50 last:border-b-0`}
                                  >
                                    <div className="grid grid-cols-12 gap-3 items-center">
                                      <div className="col-span-4 flex items-center gap-2">
                                        {renderTypeIcon(variable.type)}
                                        <div>
                                          <div className={`text-xs font-medium ${darkMode ? 'text-white' : 'text-neutral-900'}`}>
                                            {variable.name.split('/').pop()}
                                          </div>
                                        </div>
                                      </div>
                                      
                                      <div className="col-span-4 flex items-center gap-2">
                                        {variable.type === 'COLOR' && renderColorSwatch(getVariableValue(variable, 'light'))}
                                        <code className={`text-xs px-1.5 py-0.5 rounded font-mono ${
                                          darkMode 
                                            ? 'bg-neutral-800/50 text-neutral-300' 
                                            : 'bg-neutral-100 text-neutral-700'
                                        }`}>
                                          {getVariableValue(variable, 'light')}
                                        </code>
                                      </div>

                                      <div className="col-span-4 flex items-center gap-2">
                                        {variable.type === 'COLOR' && renderColorSwatch(getVariableValue(variable, 'dark'))}
                                        <code className={`text-xs px-1.5 py-0.5 rounded font-mono ${
                                          darkMode 
                                            ? 'bg-neutral-800/50 text-neutral-300' 
                                            : 'bg-neutral-100 text-neutral-700'
                                        }`}>
                                          {getVariableValue(variable, 'dark')}
                                        </code>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ));
                        })()}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
});

ExportModal.displayName = 'ExportModal';