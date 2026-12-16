export type ThemeId =
  | 'dark-futuristic'
  | 'minimal-white'
  | 'dark-gradients'
  | 'parallax-3d';

export type ColorMode = 'light' | 'dark';

export type PublishStatus = 'draft' | 'published';

export interface ThemeConfig {
  activeTheme: ThemeId;
  colorMode: ColorMode;
  accentOverride?: string;
  fontPreset: 'modern' | 'editorial' | 'geometric';
  borderRadius: 'sharp' | 'rounded' | 'pill';
  animationsEnabled: boolean;
  visualEffectsEnabled: boolean;
}

export interface HomeSectionConfig {
  id: string;
  label: string;
  enabled: boolean;
  order: number;
}

export interface NavItemDTO {
  _id?: string;
  label: string;
  href: string;
  order: number;
  visible: boolean;
  isExternal?: boolean;
}
