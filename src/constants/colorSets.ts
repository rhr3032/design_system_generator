import { HSLColor, hexToHsl } from '../utils/colorUtils';

export interface ColorSet {
  primary: HSLColor;
  secondary: HSLColor;
  accent: HSLColor;
}

const PREDEFINED_HEX_SETS = [
  { primary: '#4A90E2', secondary: '#7FB3D5', accent: '#F36B8C' },
  { primary: '#E94E4E', secondary: '#F5A623', accent: '#7ED321' },
  { primary: '#5D54A4', secondary: '#9CA3DB', accent: '#E040FB' },
  { primary: '#50E3C2', secondary: '#A0E7E5', accent: '#FF6F61' },
  { primary: '#F5A623', secondary: '#F8D55C', accent: '#D0021B' },
  { primary: '#7ED321', secondary: '#B8E986', accent: '#F5A623' },
  { primary: '#BD10E0', secondary: '#D8B5F1', accent: '#50E3C2' },
  { primary: '#4A4A4A', secondary: '#9B9B9B', accent: '#F5A623' },
  { primary: '#417505', secondary: '#8DC63F', accent: '#F5A623' },
  { primary: '#9013FE', secondary: '#B388FF', accent: '#50E3C2' },
  { primary: '#D0021B', secondary: '#F2994A', accent: '#4A90E2' },
  { primary: '#27AE60', secondary: '#6FCF97', accent: '#F2C94C' },
  { primary: '#2D9CDB', secondary: '#56CCF2', accent: '#EB5757' },
  { primary: '#F2994A', secondary: '#F2C94C', accent: '#219653' },
  { primary: '#FF6F61', secondary: '#FF9E80', accent: '#6FCF97' },
  { primary: '#50E3C2', secondary: '#B8E986', accent: '#F36B8C' },
  { primary: '#9013FE', secondary: '#BB6BD9', accent: '#F5A623' },
  { primary: '#D0021B', secondary: '#FF7F50', accent: '#4A90E2' },
  { primary: '#219653', secondary: '#6FCF97', accent: '#F2994A' },
  { primary: '#2F80ED', secondary: '#56CCF2', accent: '#F36B8C' },
  { primary: '#EB5757', secondary: '#F2994A', accent: '#50E3C2' },
  { primary: '#F2C94C', secondary: '#F5A623', accent: '#9013FE' },
  { primary: '#7ED321', secondary: '#B8E986', accent: '#FF6F61' },
  { primary: '#4A90E2', secondary: '#9BB7E5', accent: '#F36B8C' },
  { primary: '#D0011B', secondary: '#F2994A', accent: '#50E3C2' },
  { primary: '#50E3C2', secondary: '#A0E7E5', accent: '#F5A623' },
  { primary: '#9013FE', secondary: '#C49CFF', accent: '#FF6F61' },
  { primary: '#EB5757', secondary: '#F2994A', accent: '#6FCF97' },
  { primary: '#2D9CDB', secondary: '#56CCF2', accent: '#F36B8C' },
  { primary: '#F5A623', secondary: '#F8D55C', accent: '#D0021B' },
  { primary: '#7ED321', secondary: '#B8E986', accent: '#F5A623' },
  { primary: '#BD10E0', secondary: '#D8B5F1', accent: '#50E3C2' },
  { primary: '#4A4A4A', secondary: '#9B9B9B', accent: '#F5A623' },
  { primary: '#417505', secondary: '#8DC63F', accent: '#F5A623' },
  { primary: '#9013FE', secondary: '#B388FF', accent: '#50E3C2' },
  { primary: '#D0021B', secondary: '#F2994A', accent: '#4A90E2' },
  { primary: '#27AE60', secondary: '#6FCF97', accent: '#F2C94C' },
  { primary: '#2D9CDB', secondary: '#56CCF2', accent: '#EB5757' },
  { primary: '#F2994A', secondary: '#F2C94C', accent: '#219653' },
  { primary: '#FF6F61', secondary: '#FF9E80', accent: '#6FCF97' },
  { primary: '#50E3C2', secondary: '#B8E986', accent: '#F36B8C' },
  { primary: '#9013FE', secondary: '#BB6BD9', accent: '#F5A623' },
  { primary: '#D0021B', secondary: '#FF7F50', accent: '#4A90E2' },
  { primary: '#219653', secondary: '#6FCF97', accent: '#F2994A' },
  { primary: '#2F80ED', secondary: '#56CCF2', accent: '#F36B8C' },
  { primary: '#EB5757', secondary: '#F2994A', accent: '#50E3C2' },
  { primary: '#F2C94C', secondary: '#F5A623', accent: '#9013FE' },
  { primary: '#7ED321', secondary: '#B8E986', accent: '#FF6F61' },
  { primary: '#4A90E2', secondary: '#9BB7E5', accent: '#F36B8C' },
  { primary: '#D0011B', secondary: '#F2994A', accent: '#50E3C2' }
];

// Convert hex color sets to HSL format
export const colorSets: ColorSet[] = PREDEFINED_HEX_SETS.map(set => ({
  primary: hexToHsl(set.primary),
  secondary: hexToHsl(set.secondary),
  accent: hexToHsl(set.accent)
}));

export const getRandomColorSet = (): ColorSet => {
  return colorSets[Math.floor(Math.random() * colorSets.length)];
};

// Legacy export for backward compatibility
export const PREDEFINED_COLOR_SETS = PREDEFINED_HEX_SETS;