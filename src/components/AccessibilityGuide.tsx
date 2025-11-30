import React, { useRef, useEffect } from 'react';

interface AccessibilityGuideProps {
  width: number;
  height: number;
  hue: number;
  baseColorRgb: { r: number; g: number; b: number };
  threshold: number;
  category?: 'auto' | 'graphics' | 'large-text' | 'normal-text';
  level?: 'aa' | 'aaa';
}

// FIXED: Use HSV/HSB color space instead of HSL (matching Figma exactly)
const hsvToRgb = (h: number, s: number, v: number): { r: number; g: number; b: number } => {
  s /= 100;
  v /= 100;
  let r: number, g: number, b: number, i: number, f: number, p: number, q: number, t: number;
  i = Math.floor(h / 60);
  f = h / 60 - i;
  p = v * (1 - s);
  q = v * (1 - f * s);
  t = v * (1 - (1 - f) * s);
  switch (i % 6) {
    case 0: r = v; g = t; b = p; break;
    case 1: r = q; g = v; b = p; break;
    case 2: r = p; g = v; b = t; break;
    case 3: r = p; g = q; b = v; break;
    case 4: r = t; g = p; b = v; break;
    case 5: r = v; g = p; b = q; break;
    default: r = 0; g = 0; b = 0;
  }
  return {
    r: Math.round(r * 255),
    g: Math.round(g * 255),
    b: Math.round(b * 255),
  };
};

// WCAG 2.1 standard luminance calculation
const getLuminance = (r: number, g: number, b: number): number => {
  const [rs, gs, bs] = [r, g, b].map(c => {
    c = c / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
};

// WCAG 2.1 standard contrast ratio
const getContrastRatio = (rgb1: { r: number; g: number; b: number }, rgb2: { r: number; g: number; b: number }): number => {
  const lum1 = getLuminance(rgb1.r, rgb1.g, rgb1.b);
  const lum2 = getLuminance(rgb2.r, rgb2.g, rgb2.b);
  const lighter = Math.max(lum1, lum2);
  const darker = Math.min(lum1, lum2);
  return (lighter + 0.05) / (darker + 0.05);
};

// FIXED: HSV-based boundary detection matching Figma's exact curve mathematics
const findContrastBoundary = (
  hue: number, 
  baseColorRgb: { r: number; g: number; b: number }, 
  threshold: number,
  width: number,
  height: number
): Array<{ x: number; y: number }> => {
  const boundaryPoints: Array<{ x: number; y: number }> = [];
  
  // Scan with high precision for accurate curve
  for (let x = 0; x < width; x += 1) {
    const saturation = (x / width) * 100;
    
    // FIXED: Use brightness (value) instead of lightness
    // In HSV: Y=0 is 100% brightness (top), Y=height is 0% brightness (bottom)
    let bestY = null;
    let bestDiff = Infinity;
    
    // High-precision search for the exact boundary
    for (let brightness = 0; brightness <= 100; brightness += 0.2) {
      const y = height - (brightness / 100) * height; // Convert brightness to Y coordinate
      
      if (y < 0 || y >= height) continue;
      
      // FIXED: Use HSV instead of HSL
      const pixelRgb = hsvToRgb(hue, saturation, brightness);
      const contrast = getContrastRatio(pixelRgb, baseColorRgb);
      
      const diff = Math.abs(contrast - threshold);
      if (diff < bestDiff) {
        bestDiff = diff;
        bestY = y;
      }
    }
    
    // Only accept high-precision boundary points
    if (bestY !== null && bestDiff < 0.02) {
      boundaryPoints.push({ x, y: bestY });
    }
  }
  
  // FIXED: Smart smoothing that preserves Figma's natural HSV curve shape
  if (boundaryPoints.length < 3) return boundaryPoints;
  
  const smoothedPoints: Array<{ x: number; y: number }> = [];
  
  // Apply intelligent smoothing with HSV-aware weighting
  for (let i = 0; i < boundaryPoints.length; i++) {
    const current = boundaryPoints[i];
    
    // Adaptive window size for HSV space
    const windowSize = Math.min(4, Math.floor(boundaryPoints.length / 25));
    
    if (i < windowSize || i >= boundaryPoints.length - windowSize) {
      // Preserve boundary points
      smoothedPoints.push(current);
    } else {
      // Apply weighted smoothing optimized for HSV color space
      let weightedY = 0;
      let totalWeight = 0;
      
      for (let j = -windowSize; j <= windowSize; j++) {
        const idx = i + j;
        if (idx >= 0 && idx < boundaryPoints.length) {
          // Gaussian weight with HSV-optimized sigma
          const weight = Math.exp(-(j * j) / (2 * 1.2 * 1.2)); // sigma = 1.2 for HSV
          weightedY += boundaryPoints[idx].y * weight;
          totalWeight += weight;
        }
      }
      
      const smoothedY = totalWeight > 0 ? weightedY / totalWeight : current.y;
      smoothedPoints.push({ x: current.x, y: smoothedY });
    }
  }
  
  return smoothedPoints;
};

// Generate smooth SVG path optimized for HSV curve characteristics
const generateSmoothPath = (points: Array<{ x: number; y: number }>): string => {
  if (points.length < 2) return '';
  
  let path = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  
  if (points.length === 2) {
    path += ` L ${points[1].x.toFixed(1)} ${points[1].y.toFixed(1)}`;
    return path;
  }
  
  // Use smooth cubic Bézier curves optimized for HSV space
  for (let i = 1; i < points.length; i++) {
    const current = points[i];
    const prev = points[i - 1];
    const next = points[Math.min(i + 1, points.length - 1)];
    const prevPrev = points[Math.max(i - 2, 0)];
    
    // HSV-optimized curve tension
    const tension = 0.25;
    
    // Control points for smooth HSV curves
    const cp1x = prev.x + (current.x - prevPrev.x) * tension / 6;
    const cp1y = prev.y + (current.y - prevPrev.y) * tension / 6;
    
    const cp2x = current.x - (next.x - prev.x) * tension / 6;
    const cp2y = current.y - (next.y - prev.y) * tension / 6;
    
    path += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${current.x.toFixed(1)} ${current.y.toFixed(1)}`;
  }
  
  return path;
};

export const AccessibilityGuide: React.FC<AccessibilityGuideProps> = ({ 
  width, 
  height, 
  hue, 
  baseColorRgb, 
  threshold,
  category = 'auto',
  level = 'aa'
}) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    // Clear existing content
    const svg = svgRef.current;
    while (svg.firstChild) {
      svg.removeChild(svg.firstChild);
    }

    // Calculate precise HSV-based boundary points
    const boundaryPoints = findContrastBoundary(hue, baseColorRgb, threshold, width, height);
    
    if (boundaryPoints.length < 2) return;

    // Create defs for professional styling
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    
    // Professional drop shadow for the line
    const filter = document.createElementNS('http://www.w3.org/2000/svg', 'filter');
    filter.setAttribute('id', 'figma-line-shadow');
    filter.setAttribute('x', '-50%');
    filter.setAttribute('y', '-50%');
    filter.setAttribute('width', '200%');
    filter.setAttribute('height', '200%');
    
    const feDropShadow = document.createElementNS('http://www.w3.org/2000/svg', 'feDropShadow');
    feDropShadow.setAttribute('dx', '0');
    feDropShadow.setAttribute('dy', '1');
    feDropShadow.setAttribute('stdDeviation', '1');
    feDropShadow.setAttribute('flood-color', 'rgba(0,0,0,0.3)');
    feDropShadow.setAttribute('flood-opacity', '0.8');
    
    filter.appendChild(feDropShadow);
    defs.appendChild(filter);
    svg.appendChild(defs);

    // Generate smooth HSV curve path
    const pathData = generateSmoothPath(boundaryPoints);
    
    // FIXED: Clean solid white line like Figma (NO DASHES, NO DOTS)
    const pathElement = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    pathElement.setAttribute('d', pathData);
    pathElement.setAttribute('stroke', 'white');
    pathElement.setAttribute('stroke-width', '2');
    pathElement.setAttribute('stroke-linecap', 'round');
    pathElement.setAttribute('stroke-linejoin', 'round');
    pathElement.setAttribute('fill', 'none');
    pathElement.setAttribute('vector-effect', 'non-scaling-stroke');
    pathElement.setAttribute('filter', 'url(#figma-line-shadow)');
    pathElement.style.opacity = '0.95';
    
    svg.appendChild(pathElement);

    // REMOVED: No dots along the curve - just clean solid line like Figma

  }, [width, height, hue, baseColorRgb, threshold, category, level]);

  return (
    <svg
      ref={svgRef}
      width={width}
      height={height}
      style={{ 
        position: 'absolute', 
        top: 0, 
        left: 0, 
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        borderRadius: '8px',
        overflow: 'hidden'
      }}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
    >
    </svg>
  );
};