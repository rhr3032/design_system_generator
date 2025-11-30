import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Switch } from './ui/switch';
import { Slider } from './ui/slider';
import { Checkbox } from './ui/checkbox';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Progress } from './ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Separator } from './ui/separator';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Calendar } from './ui/calendar';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from './ui/breadcrumb';
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from './ui/pagination';
import { Skeleton } from './ui/skeleton';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';

import { 
  Star, 
  Heart, 
  MessageSquare, 
  Download, 
  Upload, 
  Search, 
  Settings, 
  User, 
  Bell, 
  Mail, 
  MapPin,
  Check,
  Plus,
  Minus,
  Edit,
  Trash,
  Copy,
  MoreHorizontal,
  AlertTriangle,
  Info,
  CheckCircle,
  XCircle,
  TrendingUp,
  MessageCircle,
  UserPlus,
  Calendar as CalendarIcon,
  Palette,
  Target,
} from 'lucide-react';
import { ColorSystem, copyToClipboard } from '../utils/colorUtils';
import { toast } from 'sonner@2.0.3';
import { ResponsiveTabsStandard } from './ResponsiveTabsStandard';
import { ResponsiveTabsPills } from './ResponsiveTabsPills';
import { ResponsiveTabsUnderline } from './ResponsiveTabsUnderline';

interface DesignSystemPreviewProps {
  tokens: {
    colors: ColorSystem;
    typography: any;
    spacing: any;
    borderRadius: any;
    shadows: any;
  };
}

interface EditableTextProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
  style?: React.CSSProperties;
}

function EditableText({ value, onChange, className = '', style = {} }: EditableTextProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(value);

  const handleClick = () => {
    setIsEditing(true);
    setEditValue(value);
  };

  const handleSave = () => {
    onChange(editValue);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      setEditValue(value);
      setIsEditing(false);
    }
  };

  const handleBlur = () => {
    handleSave();
  };

  if (isEditing) {
    return (
      <Input
        value={editValue}
        onChange={(e) => setEditValue(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={handleBlur}
        className={`border-none p-0 h-auto bg-transparent focus:bg-transparent ${className}`}
        style={style}
        autoFocus
      />
    );
  }

  return (
    <div 
      onClick={handleClick}
      className={`cursor-pointer hover:bg-muted/10 px-1 py-0.5 rounded transition-colors ${className}`}
      style={style}
    >
      {value.split('\\n').map((line, index) => (
        <div key={index}>{line || '\\u00A0'}</div>
      ))}
    </div>
  );
}

export function DesignSystemPreview({ tokens }: DesignSystemPreviewProps) {
  // Set current date (August 23, 2025) as default
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date('2025-08-23'));
  const [progress, setProgress] = useState(33);
  const [switchStates, setSwitchStates] = useState({
    notifications: true,
    marketing: false,
    security: true,
  });
  const [customText, setCustomText] = useState('hello');

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    agreeTerms: false,
    notifications: 'email',
    country: '',
  });

  const colorGroups = [
    { 
      name: 'Brand', 
      description: 'Primary brand colors for identity and key actions',
      colors: tokens.colors.brand 
    },
    { 
      name: 'Feedback', 
      description: 'Semantic colors for status and notifications',
      colors: tokens.colors.feedback 
    },
    { 
      name: 'Neutral', 
      description: 'Gray scale for text, borders, and backgrounds',
      colors: { neutral: tokens.colors.neutral }
    },
  ];

  const sampleData = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Editor', status: 'Active' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'Viewer', status: 'Inactive' },
  ];

  const handleCopyColor = async (color: string) => {
    try {
      await navigator.clipboard.writeText(color);
      toast.success('Copied!', {
        duration: 1500,
        position: 'bottom-center'
      });
    } catch (error) {
      console.error('Failed to copy:', error);
      toast.error('Failed to copy', {
        duration: 1500,
        position: 'bottom-center'
      });
    }
  };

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

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Color System */}
      <section>
        <div className="mb-6">
          <h3 className="mb-2">Color System</h3>
          <p className="text-muted-foreground text-sm">
            A complete color palette organized by purpose and meaning. Click any color to copy its hex value.
          </p>
        </div>
        
        <div className="space-y-4 sm:space-y-6">
          {colorGroups.map((group) => (
            <div key={group.name}>
              <div className="mb-3">
                <h4 className="font-medium text-sm">{group.name}</h4>
                <p className="text-xs text-muted-foreground">{group.description}</p>
              </div>
              
              <div className="space-y-4">
                {Object.entries(group.colors).map(([colorName, colorScale]) => {
                  const colorEntries = Object.entries(colorScale);
                  // Responsive grid: 5 columns on small screens, 10 on larger screens
                  const isSmallScreen = typeof window !== 'undefined' && window.innerWidth < 640;
                  const gridCols = isSmallScreen ? 5 : 10;
                  
                  return (
                    <div key={colorName}>
                      <h5 className="text-xs font-medium text-muted-foreground mb-2 capitalize">
                        {colorName}
                      </h5>
                      <div 
                        className="grid gap-0.5 rounded-lg overflow-hidden border shadow-sm"
                        style={{ 
                          gridTemplateColumns: `repeat(${gridCols}, minmax(0, 1fr))`,
                        }}
                      >
                        {colorEntries.map(([weight, color]) => {
                          const contrastColor = getContrastColor(color);
                          
                          return (
                            <TooltipProvider key={weight}>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <div
                                    className="aspect-square flex flex-col items-center justify-center p-2 text-xs cursor-pointer transition-all duration-200 hover:scale-105 active:scale-95"
                                    style={{ backgroundColor: color, color: contrastColor }}
                                    onClick={() => handleCopyColor(color)}
                                  >
                                    <div className="text-center select-none">
                                      <div className="font-medium text-xs">{weight}</div>
                                    </div>
                                  </div>
                                </TooltipTrigger>
                                <TooltipContent>
                                  <div className="flex items-center gap-1.5 py-0.5 px-1">
                                    <span className="text-xs font-mono tracking-wide">
                                      {color.toUpperCase()}
                                    </span>
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleCopyColor(color);
                                      }}
                                      className="size-3 cursor-pointer hover:scale-110 transition-all duration-200 flex items-center justify-center opacity-70 hover:opacity-100"
                                    >
                                      <Copy className="size-3" />
                                    </button>
                                  </div>
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Typography */}
      <section>
        <div className="mb-4">
          <h3 className="mb-2">Typography</h3>
          <p className="text-muted-foreground text-sm">
            Complete typography scale with font sizes, weights, and spacing. Click any text to edit.
          </p>
        </div>
        
        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle>Font Family</CardTitle>
              <CardDescription>Primary typeface for the design system</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="p-3 border rounded-lg" style={{ fontFamily: tokens.typography.fontFamily.sans[0] }}>
                  <div className="text-2xl font-bold mb-2">
                    {tokens.typography.fontFamily.sans[0]}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />
                    abcdefghijklmnopqrstuvwxyz<br />
                    0123456789
                  </div>
                </div>
                <div className="text-xs text-muted-foreground font-mono">
                  Font Stack: {tokens.typography.fontFamily.sans.join(', ')}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle>Font Sizes</CardTitle>
              <CardDescription>Consistent typography scale - Click any text to edit</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {Object.entries(tokens.typography.fontSizes).map(([name, size]) => (
                <div key={name} className="flex items-center gap-4">
                  <div className="w-12 text-sm text-muted-foreground font-mono">{name}</div>
                  <div className="flex-1">
                    <EditableText
                      value={customText}
                      onChange={setCustomText}
                      style={{ 
                        fontSize: size as string, 
                        fontFamily: tokens.typography.fontFamily.sans[0] 
                      }}
                    />
                  </div>
                  <div className="text-xs text-muted-foreground font-mono">{size}</div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle>Font Weights</CardTitle>
              <CardDescription>Available font weight variations - Click any text to edit</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {Object.entries(tokens.typography.fontWeights).map(([name, weight]) => (
                <div key={name} className="flex items-center gap-4">
                  <div className="w-20 text-sm text-muted-foreground font-mono">{name}</div>
                  <div className="flex-1">
                    <EditableText
                      value={customText}
                      onChange={setCustomText}
                      style={{ 
                        fontWeight: weight as string, 
                        fontFamily: tokens.typography.fontFamily.sans[0] 
                      }}
                    />
                  </div>
                  <div className="text-xs text-muted-foreground font-mono">{weight}</div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Button Components */}
      <section>
        <div className="mb-4">
          <h3 className="mb-2">Button Components</h3>
          <p className="text-muted-foreground text-sm">
            Interactive buttons with consistent styling using your color system
          </p>
        </div>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Button Variants</CardTitle>
            <CardDescription>Different styles using primary, secondary, and accent colors</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Button className="contrast-auto">Primary</Button>
              <Button variant="secondary" className="contrast-auto-secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive" className="contrast-auto">Destructive</Button>
            </div>
            
            <div className="flex flex-wrap gap-2">
              <Button size="sm" className="contrast-auto">Small</Button>
              <Button className="contrast-auto">Default</Button>
              <Button size="lg" className="contrast-auto">Large</Button>
              <Button size="icon" className="contrast-auto">
                <Heart className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="flex flex-wrap gap-2">
              <Button size="icon" className="contrast-auto"><Star className="h-4 w-4" /></Button>
              <Button size="icon" className="contrast-auto"><Download className="h-4 w-4" /></Button>
              <Button size="icon" className="contrast-auto"><Settings className="h-4 w-4" /></Button>
              <Button size="icon" variant="outline"><User className="h-4 w-4" /></Button>
              <Button size="icon" variant="outline"><Bell className="h-4 w-4" /></Button>
              <Button size="icon" variant="outline"><Mail className="h-4 w-4" /></Button>
            </div>
          </CardContent>
        </Card>
      </section>



      {/* Interactive Components */}
      <section>
        <div className="mb-4">
          <h3 className="mb-2">Interactive Components</h3>
          <p className="text-muted-foreground text-sm">
            Advanced UI components with proper color application
          </p>
        </div>
        
        {/* WEB: Grid layout for larger screens | MOBILE: Stacked layout */}
        <div className="space-y-4 lg:space-y-0 lg:grid lg:grid-cols-1 lg:xl:grid-cols-2 lg:gap-4">
          {/* Calendar Component */}
          <Card className="w-full">
            <CardHeader className="pb-3">
              <CardTitle>Calendar</CardTitle>
              <CardDescription>Date picker with custom styling</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                className="rounded-md border"
              />
            </CardContent>
          </Card>

          {/* Tab Components - Full Width on Mobile, Grid on Desktop */}
          <div className="space-y-4 lg:col-span-1 lg:xl:col-span-2">
            <ResponsiveTabsStandard />
            
            <ResponsiveTabsPills />
            
            <ResponsiveTabsUnderline />
          </div>

          {/* Accordion Component */}
          <Card className="w-full">
            <CardHeader className="pb-3">
              <CardTitle>Accordion</CardTitle>
              <CardDescription>Collapsible content sections</CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>Is it accessible?</AccordionTrigger>
                  <AccordionContent>
                    Yes. It adheres to the WAI-ARIA design pattern and uses your design system colors.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger>Is it styled?</AccordionTrigger>
                  <AccordionContent>
                    Yes. It comes with default styles that respect your color choices.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger>Is it animated?</AccordionTrigger>
                  <AccordionContent>
                    Yes. It's animated by default with smooth transitions.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>

          {/* Progress & Controls */}
          <Card className="w-full">
            <CardHeader className="pb-3">
              <CardTitle>Progress & Controls</CardTitle>
              <CardDescription>Interactive controls and progress indicators</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progress</span>
                  <span>{progress}%</span>
                </div>
                <Progress value={progress} className="w-full" />
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => setProgress(Math.max(0, progress - 10))} className="contrast-auto">
                    <Minus className="h-4 w-4" />
                  </Button>
                  <Button size="sm" onClick={() => setProgress(Math.min(100, progress + 10))} className="contrast-auto">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label htmlFor="notifications-switch">Notifications</Label>
                  <div 
                    id="notifications-switch"
                    className={`w-8 h-5 rounded-full border transition-all duration-200 cursor-pointer flex items-center ${
                      switchStates.notifications 
                        ? 'bg-primary border-primary' 
                        : 'bg-primary/20 border-primary/30'
                    }`}
                    onClick={() => setSwitchStates(prev => ({ ...prev, notifications: !prev.notifications }))}
                  >
                    <div 
                      className={`w-4 h-4 bg-white rounded-full shadow-md transition-transform duration-200 border border-gray-200 dark:border-gray-400 dark:shadow-sm ${
                        switchStates.notifications ? 'translate-x-3' : 'translate-x-0.5'
                      }`}
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="marketing-switch">Marketing</Label>
                  <div 
                    id="marketing-switch"
                    className={`w-8 h-5 rounded-full border transition-all duration-200 cursor-pointer flex items-center ${
                      switchStates.marketing 
                        ? 'bg-primary border-primary' 
                        : 'bg-primary/20 border-primary/30'
                    }`}
                    onClick={() => setSwitchStates(prev => ({ ...prev, marketing: !prev.marketing }))}
                  >
                    <div 
                      className={`w-4 h-4 bg-white rounded-full shadow-md transition-transform duration-200 border border-gray-200 dark:border-gray-400 dark:shadow-sm ${
                        switchStates.marketing ? 'translate-x-3' : 'translate-x-0.5'
                      }`}
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="security-switch">Security</Label>
                  <div 
                    id="security-switch"
                    className={`w-8 h-5 rounded-full border transition-all duration-200 cursor-pointer flex items-center ${
                      switchStates.security 
                        ? 'bg-primary border-primary' 
                        : 'bg-primary/20 border-primary/30'
                    }`}
                    onClick={() => setSwitchStates(prev => ({ ...prev, security: !prev.security }))}
                  >
                    <div 
                      className={`w-4 h-4 bg-white rounded-full shadow-md transition-transform duration-200 border border-gray-200 dark:border-gray-400 dark:shadow-sm ${
                        switchStates.security ? 'translate-x-3' : 'translate-x-0.5'
                      }`}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Data Display & Layout */}
      <section>
        <div className="mb-4">
          <h3 className="mb-2">Data Display & Layout</h3>
          <p className="text-muted-foreground text-sm">
            Components for displaying data and organizing content
          </p>
        </div>
        
        <div className="space-y-4">
          {/* Data Table - MOBILE RESPONSIVE */}
          <Card className="w-full">
            <CardHeader className="pb-3">
              <CardTitle>Data Table</CardTitle>
              <CardDescription>Structured data presentation</CardDescription>
            </CardHeader>
            <CardContent className="p-0 sm:p-6 overflow-hidden w-full">
              {/* Mobile responsive table wrapper */}
              <div className="overflow-x-auto -webkit-overflow-scrolling-touch">
                <div className="min-w-full inline-block align-middle">
                  <Table className="min-w-full table-fixed">
                    <TableCaption className="px-4 sm:px-0 text-left">A list of recent users.</TableCaption>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-1/3 min-w-[120px] px-3 sm:px-4 text-left">Name</TableHead>
                        <TableHead className="w-1/3 min-w-[100px] px-3 sm:px-4 text-left">Status</TableHead>
                        <TableHead className="w-1/3 min-w-[80px] px-3 sm:px-4 text-left">Role</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {sampleData.map((user) => (
                        <TableRow key={user.id}>
                          <TableCell className="font-medium px-3 sm:px-4 text-sm text-left truncate">
                            {user.name}
                          </TableCell>
                          <TableCell className="px-3 sm:px-4 text-left">
                            <Badge 
                              variant={user.status === 'Active' ? 'info' : 'outline'}
                              className="text-xs px-2 py-1 whitespace-nowrap"
                            >
                              {user.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="px-3 sm:px-4 text-sm text-left truncate">
                            {user.role}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Badges & Status */}
          <Card className="w-full">
            <CardHeader className="pb-3">
              <CardTitle>Badges & Status</CardTitle>
              <CardDescription>Status indicators and labels - Comprehensive badge system</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 w-full">
              {/* Solid Badges */}
              <div className="space-y-3">
                <h5 className="text-sm font-medium text-muted-foreground">Solid Badges</h5>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2">
                  <Badge variant="default" className="badge-primary">Primary</Badge>
                  <Badge variant="secondary" className="badge-secondary">Secondary</Badge>
                  <Badge variant="accent" className="badge-accent">Accent</Badge>
                  <Badge variant="success">Success</Badge>
                  <Badge variant="warning">Warning</Badge>
                  <Badge variant="info">Info</Badge>
                  <Badge variant="destructive">Error</Badge>
                  <Badge variant="outline">Outline</Badge>
                </div>
              </div>

              {/* Outline Badges */}
              <div className="space-y-3">
                <h5 className="text-sm font-medium text-muted-foreground">Outline Badges</h5>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2">
                  <Badge variant="outline" className="border-primary text-primary">Primary</Badge>
                  <Badge variant="outline" className="border-secondary text-secondary">Secondary</Badge>
                  <Badge variant="outline" className="border-accent text-accent">Accent</Badge>
                  <Badge variant="outline" className="border-green-500 text-green-600">Success</Badge>
                  <Badge variant="outline" className="border-yellow-500 text-yellow-600">Warning</Badge>
                  <Badge variant="outline" className="border-blue-500 text-blue-600">Info</Badge>
                  <Badge variant="outline" className="border-red-500 text-red-600">Error</Badge>
                  <Badge variant="outline">Default</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Alerts */}
          <Card className="w-full">
            <CardHeader className="pb-3">
              <CardTitle>Alerts & Notifications</CardTitle>
              <CardDescription>Alert components with semantic colors and proper styling</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Brand Color Alerts - Dynamic */}
              <Alert className="alert-primary">
                <Palette className="h-4 w-4" />
                <AlertTitle>Primary Alert</AlertTitle>
                <AlertDescription>
                  This alert uses your primary brand color and adapts to your design system.
                </AlertDescription>
              </Alert>

              <Alert className="alert-secondary">
                <Target className="h-4 w-4" />
                <AlertTitle>Secondary Alert</AlertTitle>
                <AlertDescription>
                  This alert uses your secondary brand color and maintains proper contrast.
                </AlertDescription>
              </Alert>

              {/* Semantic Alerts - Fixed Colors */}
              <Alert className="semantic-alert-info">
                <Info className="h-4 w-4" />
                <AlertTitle>Information</AlertTitle>
                <AlertDescription>
                  This is an informational alert with standard blue semantic coloring.
                </AlertDescription>
              </Alert>

              <Alert className="semantic-alert-success">
                <CheckCircle className="h-4 w-4" />
                <AlertTitle>Success</AlertTitle>
                <AlertDescription>
                  This is a success alert indicating a completed action or positive status.
                </AlertDescription>
              </Alert>

              <Alert className="semantic-alert-warning">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Warning</AlertTitle>
                <AlertDescription>
                  This is a warning alert for potentially problematic situations that require attention.
                </AlertDescription>
              </Alert>

              <Alert className="semantic-alert-error">
                <XCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>
                  This is an error alert for critical issues that need immediate attention.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          {/* Navigation */}
          <Card className="w-full">
            <CardHeader className="pb-3">
              <CardTitle>Navigation Components</CardTitle>
              <CardDescription>Breadcrumbs and pagination with consistent styling</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Breadcrumbs */}
              <div className="space-y-2">
                <h5 className="text-sm font-medium text-muted-foreground">Breadcrumbs</h5>
                <Breadcrumb>
                  <BreadcrumbList>
                    <BreadcrumbItem>
                      <BreadcrumbLink href="#" className="flex items-center gap-1">
                        <Settings className="h-3 w-3" />
                        Home
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbLink href="#">Design System</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbPage>Components</BreadcrumbPage>
                    </BreadcrumbItem>
                  </BreadcrumbList>
                </Breadcrumb>
              </div>

              {/* Pagination */}
              <div className="space-y-2">
                <h5 className="text-sm font-medium text-muted-foreground">Pagination</h5>
                <Pagination>
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious href="#" />
                    </PaginationItem>
                    <PaginationItem>
                      <PaginationLink href="#">1</PaginationLink>
                    </PaginationItem>
                    <PaginationItem>
                      <PaginationLink href="#" isActive>
                        2
                      </PaginationLink>
                    </PaginationItem>
                    <PaginationItem>
                      <PaginationLink href="#">3</PaginationLink>
                    </PaginationItem>
                    <PaginationItem>
                      <PaginationEllipsis />
                    </PaginationItem>
                    <PaginationItem>
                      <PaginationNext href="#" />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </div>
            </CardContent>
          </Card>

          {/* Loading States */}
          <Card className="w-full">
            <CardHeader className="pb-3">
              <CardTitle>Loading States</CardTitle>
              <CardDescription>Skeleton loaders and loading indicators</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <h5 className="text-sm font-medium text-muted-foreground">Skeleton Components</h5>
                <div className="space-y-3">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-4 w-2/3" />
                </div>
              </div>

              <div className="space-y-3">
                <h5 className="text-sm font-medium text-muted-foreground">Card Skeleton</h5>
                <div className="space-y-3">
                  <div className="flex items-center space-x-4">
                    <Skeleton className="h-12 w-12 rounded-full" />
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-32" />
                      <Skeleton className="h-4 w-24" />
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* User Interface Elements */}
          <Card className="w-full">
            <CardHeader className="pb-3">
              <CardTitle>UI Elements</CardTitle>
              <CardDescription>Avatars, separators, and other interface components</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Avatars */}
              <div className="space-y-3">
                <h5 className="text-sm font-medium text-muted-foreground">Avatars</h5>
                <div className="flex items-center space-x-4">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="text-xs">JD</AvatarFallback>
                  </Avatar>
                  <Avatar className="h-10 w-10">
                    <AvatarFallback>JS</AvatarFallback>
                  </Avatar>
                  <Avatar className="h-12 w-12">
                    <AvatarFallback>BJ</AvatarFallback>
                  </Avatar>
                  <Avatar className="h-14 w-14">
                    <AvatarFallback>SA</AvatarFallback>
                  </Avatar>
                </div>
              </div>

              {/* Separators */}
              <div className="space-y-3">
                <h5 className="text-sm font-medium text-muted-foreground">Separators</h5>
                <div className="space-y-4">
                  <div className="space-y-1">
                    <h6 className="text-sm">Horizontal Separator</h6>
                    <Separator />
                  </div>
                  <div className="flex h-20 items-center space-x-4">
                    <div className="grid place-items-center text-sm">Left Content</div>
                    <Separator orientation="vertical" />
                    <div className="grid place-items-center text-sm">Right Content</div>
                  </div>
                </div>
              </div>

              {/* User Stats */}
              <div className="space-y-3">
                <h5 className="text-sm font-medium text-muted-foreground">User Cards</h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3 p-3 border rounded-lg">
                    <Avatar>
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-sm">John Doe</p>
                      <p className="text-xs text-muted-foreground">Software Engineer</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 border rounded-lg">
                    <Avatar>
                      <AvatarFallback>JS</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-sm">Jane Smith</p>
                      <p className="text-xs text-muted-foreground">Product Designer</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Form Elements - PROFESSIONAL & RESPONSIVE - FIXED ALIGNMENT */}
      <section className="form-elements-section">
        <div className="mb-4">
          <h3 className="mb-2">Form Elements</h3>
          <p className="text-muted-foreground text-sm">
            Input fields and form controls with proper alignment and sizing
          </p>
        </div>
        
        <Card className="w-full">
          <CardHeader className="pb-3">
            <CardTitle>Form Components</CardTitle>
            <CardDescription>Form inputs with proper styling and validation states</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Name and Email Grid - FIXED ALIGNMENT */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2 text-left">
                <Label htmlFor="form-name" className="text-sm font-medium text-left block">Name</Label>
                <Input
                  id="form-name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="h-10 text-left w-full"
                />
              </div>
              <div className="space-y-2 text-left">
                <Label htmlFor="form-email" className="text-sm font-medium text-left block">Email</Label>
                <Input
                  id="form-email"
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  className="h-10 text-left w-full"
                />
              </div>
            </div>

            {/* Message Textarea - CONSISTENT ALIGNMENT */}
            <div className="space-y-2 text-left">
              <Label htmlFor="form-message" className="text-sm font-medium text-left block">Message</Label>
              <Textarea
                id="form-message"
                placeholder="Type your message here"
                value={formData.message}
                onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                rows={4}
                className="resize-none text-left w-full"
              />
            </div>

            {/* Checkbox - FIXED HORIZONTAL LAYOUT */}
            <div className="flex flex-row items-center gap-2 w-full lg:gap-2.5">
              <Checkbox
                id="form-agree-terms"
                checked={formData.agreeTerms}
                onCheckedChange={(checked) => setFormData(prev => ({ ...prev, agreeTerms: checked as boolean }))}
                className="flex-shrink-0"
              />
              <Label htmlFor="form-agree-terms" className="text-sm leading-relaxed text-left cursor-pointer flex-1">
                I agree to the terms and conditions
              </Label>
            </div>

            {/* Radio Group - FIXED HORIZONTAL LAYOUT */}
            <div className="space-y-3 text-left">
              <Label className="text-sm font-medium text-left block">Notification Preferences</Label>
              <RadioGroup 
                value={formData.notifications} 
                onValueChange={(value) => setFormData(prev => ({ ...prev, notifications: value }))}
                className="space-y-3"
              >
                <div className="flex flex-row items-start space-x-3 w-full">
                  <RadioGroupItem 
                    value="email" 
                    id="form-email-notifications" 
                    className="mt-0.5 flex-shrink-0"
                    style={{ 
                      width: '16px', 
                      height: '16px', 
                      minWidth: '16px', 
                      minHeight: '16px',
                      position: 'static'
                    }}
                  />
                  <Label htmlFor="form-email-notifications" className="text-sm leading-relaxed text-left cursor-pointer flex-1">
                    Email notifications
                  </Label>
                </div>
                <div className="flex flex-row items-start space-x-3 w-full">
                  <RadioGroupItem 
                    value="sms" 
                    id="form-sms-notifications" 
                    className="mt-0.5 flex-shrink-0"
                    style={{ 
                      width: '16px', 
                      height: '16px', 
                      minWidth: '16px', 
                      minHeight: '16px',
                      position: 'static'
                    }}
                  />
                  <Label htmlFor="form-sms-notifications" className="text-sm leading-relaxed text-left cursor-pointer flex-1">
                    SMS notifications
                  </Label>
                </div>
                <div className="flex flex-row items-start space-x-3 w-full">
                  <RadioGroupItem 
                    value="none" 
                    id="form-no-notifications" 
                    className="mt-0.5 flex-shrink-0"
                    style={{ 
                      width: '16px', 
                      height: '16px', 
                      minWidth: '16px', 
                      minHeight: '16px',
                      position: 'static'
                    }}
                  />
                  <Label htmlFor="form-no-notifications" className="text-sm leading-relaxed text-left cursor-pointer flex-1">
                    No notifications
                  </Label>
                </div>
              </RadioGroup>
            </div>

            {/* Select Dropdown - CONSISTENT ALIGNMENT */}
            <div className="space-y-2 text-left">
              <Label htmlFor="form-country" className="text-sm font-medium text-left block">Country</Label>
              <Select value={formData.country} onValueChange={(value) => setFormData(prev => ({ ...prev, country: value }))}>
                <SelectTrigger className="h-10 text-left w-full" id="form-country">
                  <SelectValue placeholder="Select a country" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="us">United States</SelectItem>
                  <SelectItem value="uk">United Kingdom</SelectItem>
                  <SelectItem value="ca">Canada</SelectItem>
                  <SelectItem value="au">Australia</SelectItem>
                  <SelectItem value="de">Germany</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}