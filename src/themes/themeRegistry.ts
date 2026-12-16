import type { ThemeConfig, ThemeId } from '@/types/cms';

export interface ThemeMeta {
  id: ThemeId;
  name: string;
  subtitle: string;
  description: string;
  badge: string;
  previewPalette: {
    bg: string;
    surface: string;
    primary: string;
    secondary: string;
    text: string;
  };
}

export const THEME_METADATA: Record<ThemeId, ThemeMeta> = {
  'minimal-white': {
    id: 'minimal-white',
    name: 'Minimal White & Clean',
    subtitle: 'Default · Crisp Editorial',
    description:
      'Pure white and off-white editorial surfaces (#FFFFFF / #F7F8FA), charcoal ink (#171717), subtle gray borders (#E5E7EB), and cobalt blue accents (#2563EB).',
    badge: 'Theme 2 · Default',
    previewPalette: {
      bg: '#FFFFFF',
      surface: '#F7F8FA',
      primary: '#171717',
      secondary: '#2563EB',
      text: '#171717',
    },
  },
  'dark-futuristic': {
    id: 'dark-futuristic',
    name: 'Dark Futuristic',
    subtitle: 'Cyber-Alpine · Neon Cyan',
    description:
      'Deep obsidian canvas (#07090F) with dark navy glass surfaces (#101522), neon cyan (#12E6E8) & indigo (#7C8CFF) accents, subtle technical grids, and glowing borders.',
    badge: 'Theme 1 · Futuristic',
    previewPalette: {
      bg: '#07090F',
      surface: '#101522',
      primary: '#12E6E8',
      secondary: '#7C8CFF',
      text: '#F5F7FF',
    },
  },
  'dark-gradients': {
    id: 'dark-gradients',
    name: 'Dark Colorful Gradients',
    subtitle: 'Aurora · Vibrant Creative',
    description:
      'Rich cosmic dark backdrop (#090814) with deep surface (#151329), purple (#A855F7), pink (#EC4899), and cyan (#06B6D4) ambient gradients and glowing borders.',
    badge: 'Theme 3 · Gradients',
    previewPalette: {
      bg: '#090814',
      surface: '#151329',
      primary: '#A855F7',
      secondary: '#EC4899',
      text: '#FFFFFF',
    },
  },
  'parallax-3d': {
    id: 'parallax-3d',
    name: '3D Neural Parallax',
    subtitle: 'Three.js · Ambient Video',
    description:
      'Interactive Three.js 3D neural network canvas, ambient video parallax hero, cyber-teal (#00F2FF) & violet (#8B5CF6) glassmorphism across all 12 pages.',
    badge: 'Theme 4 · 3D Parallax',
    previewPalette: {
      bg: '#03050A',
      surface: '#0B1120',
      primary: '#00F2FF',
      secondary: '#8B5CF6',
      text: '#F8FAFC',
    },
  },
};

export function getThemeAttributes(config: ThemeConfig): Record<string, string> {
  const defaultMode = config.activeTheme === 'minimal-white' ? 'light' : 'dark';
  return {
    'data-theme': config.activeTheme,
    'data-mode': config.colorMode || defaultMode,
    'data-font': config.fontPreset || 'modern',
    'data-radius': config.borderRadius || 'rounded',
    'data-animations': config.animationsEnabled ? 'on' : 'off',
    'data-effects': config.visualEffectsEnabled ? 'on' : 'off',
  };
}
