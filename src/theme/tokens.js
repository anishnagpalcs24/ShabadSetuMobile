/**
 * ShabadSetu Design System Tokens
 * Exact palette, spacing, radii, fonts, and typography scale from website _variables.scss.
 */
export const LIGHT_COLORS = {
  // Main brand — Forest Green
  primary: '#24483D',
  heading: '#203A31',
  primaryHover: '#1C3A30',
  primaryLight: '#E7EFE9',
  onPrimary: '#FFFFFF',

  // Gurbani typography
  scripture: '#263D33',
  teeka: '#66786C',
  selectedBg: '#E8F0EA',

  // Secondary brand — Antique Gold
  accent: '#B99150',
  accentHover: '#A77F40',
  accentSoft: 'rgba(185, 145, 80, 0.13)',
  accentBorder: 'rgba(185, 145, 80, 0.35)',

  // Backgrounds and surfaces
  background: '#F7F3EB',
  surface: '#F0F4EF',
  surface_2: '#243E32',
  surfaceElevated: '#FCFBF7',
  surfaceHover: '#E8EFE8',
  surfaceActive: '#DDE8DF',

  // Borders
  border: '#D8E2D9',
  border_2: '#1a3b2a',
  borderSubtle: '#E7ECE6',

  // Text
  text: '#303A34',
  textSecondary: '#657369',
  muted: '#89958B',
  onDarkSubtext: 'rgba(247, 243, 235, 0.78)',

  // Status colours
  success: '#347451',
  error: '#A74740',
  errorSoft: 'rgba(167, 71, 64, 0.09)',

  // Hero section — Deep Forest Green
  heroStart: '#10251D',
  heroMid: '#19382D',
  heroEnd: '#24483D',

  // Homepage Feature Cards (Harmonized Light & Rich Variants)
  cardGurbaniBg: '#24483D',      // Deep Forest Green (Primary anchor)
  cardNitnemBg: '#8C5E32',       // Warm Sandalwood / Deep Ochre
  cardGutkaBg: '#233B46',        // Deep Slate Teal
  cardAudioBg: '#5C3A36',        // Muted Rosewood / Terracotta

  // Soft Light Variants (if you prefer airy cards over dark cards)
  cardNitnemLight: '#F3EBDD',    // Warm Gold-Tinted Cream
  cardGutkaLight: '#E7EFE9',     // Soft Sage (matches primaryLight)
  cardAudioLight: '#ECECE6',     // Warm Stone

  // Special surfaces
  headerCardBg: '#19382D',
  miniPlayerBg: '#17352A',
  liveBannerBg: '#FCFBF7',

  // Overlays
  modalBackdrop: 'rgba(17, 35, 27, 0.55)',
  dialogBackdrop: 'rgba(17, 35, 27, 0.45)',
  menuBackdrop: 'rgba(17, 35, 27, 0.20)',
};


export const DARK_COLORS = {
  primary: '#438FE8',
  heading: '#F1F5FA',
  primaryHover: '#5A9BF0',
  primaryLight: '#0D315B',
  onPrimary: '#FFFFFF',

  scripture: '#F1F5FA',
  teeka: '#A8BBD7',
  selectedBg: '#103878',

  accent: '#438FE8',
  accentHover: '#5A9BF0',
  accentSoft: 'rgba(67, 142, 232, 0.14)',

  background: '#051226',
  surface: '#062345',
  surfaceHover: '#0A2D50',
  surfaceActive: '#103878',

  border: '#1B3A5C',
  borderSubtle: '#142F4D',

  text: '#F1F5FA',
  textSecondary: '#A8BBD7',
  muted: '#849BB9',

  success: '#72B995',
  error: '#D46A72',
  errorSoft: 'rgba(212, 106, 114, 0.14)',

  heroStart: '#051226',
  heroMid: '#062345',
  heroEnd: '#051226',

  headerCardBg: '#062345',
  miniPlayerBg: '#062345',

  modalBackdrop: 'rgba(3, 12, 27, 0.65)',
  dialogBackdrop: 'rgba(3, 12, 27, 0.70)',
  menuBackdrop: 'rgba(3, 12, 27, 0.75)',
};

export const AMRITVELA_COLORS = { ...DARK_COLORS };

export const FONTS = {
  uiRegular: 'PlusJakartaSans-Regular',
  uiMedium: 'PlusJakartaSans-Medium',
  uiSemiBold: 'PlusJakartaSans-SemiBold',
  uiBold: 'PlusJakartaSans-Bold',
  gurbaniRegular: 'NotoSansGurmukhi-Regular',
  gurbaniMedium: 'NotoSansGurmukhi-Medium',
  gurbaniSemiBold: 'NotoSansGurmukhi-SemiBold',
  gurbaniBold: 'NotoSansGurmukhi-Bold',
  editorialRegular: 'Lora-Regular',
  editorialSemiBold: 'Lora-SemiBold',
  editorialItalic: 'Lora-Italic',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 40,
};

export const RADII = {
  xs: 4,
  sm: 6,
  md: 8,
  lg: 14,
  xl: 16,
  full: 9999,
};

export const GURBANI_FONT_SIZES = {
  small: 18,
  medium: 23,
  large: 28,
  xlarge: 34,
};

export const TRANSLITERATION_FONT_OPTIONS = [
  { id: 'aMinus', label: 'A−', size: 10 },
  { id: 'a', label: 'A', size: 12 },
  { id: 'aPlus', label: 'A+', size: 14 },
  { id: 'aDoublePlus', label: 'A++', size: 16 },
  { id: 'aTriplePlus', label: 'A+++', size: 18 },
];

export const TRANSLITERATION_FONT_SIZES = TRANSLITERATION_FONT_OPTIONS.reduce(
  (sizes, option) => ({ ...sizes, [option.id]: option.size }),
  {},
);

export default {
  LIGHT_COLORS,
  DARK_COLORS,
  AMRITVELA_COLORS,
  FONTS,
  SPACING,
  RADII,
  GURBANI_FONT_SIZES,
  TRANSLITERATION_FONT_OPTIONS,
  TRANSLITERATION_FONT_SIZES,
};
