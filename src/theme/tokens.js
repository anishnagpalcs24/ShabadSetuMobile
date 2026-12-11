/**
 * ShabadSetu Design System Tokens
 * Professional light theme + preserved dark theme.
 */

// ======================================================
// LIGHT THEME
// ======================================================

export const LIGHT_COLORS = {
  // Primary brand — Forest Green
  primary: '#28513D',
  heading: '#23392F',
  primaryHover: '#214632',
  primaryLight: '#E7F0E9',
  onPrimary: '#FFFFFF',

  // Gurbani typography
  scripture: '#263A30',
  teeka: '#647268',
  selectedBg: '#E8F0E9',

  // Secondary brand — Antique Gold
  accent: '#9A773F',
  accentHover: '#805F31',
  accentSoft: 'rgba(154, 119, 63, 0.10)',
  accentBorder: 'rgba(154, 119, 63, 0.24)',

  // Backgrounds and surfaces
  background: '#F5F6F2',
  surface: '#FFFFFF',
  surface_2: '#EEF2ED',
  surfaceElevated: '#FFFFFF',
  surfaceHover: '#F1F5F1',
  surfaceActive: '#E4ECE5',

  // Borders
  border: '#DFE6DF',
  border_2: '#C9D6CC',
  borderSubtle: '#E9EEE9',

  // Text hierarchy
  text: '#29382F',
  textSecondary: '#647268',
  muted: '#7E8A80',
  onDarkSubtext: 'rgba(247, 243, 235, 0.82)',

  // Status colours
  success: '#347451',
  error: '#B34D45',
  errorSoft: 'rgba(179, 77, 69, 0.08)',

  // Hero section
  heroStart: '#173529',
  heroMid: '#214735',
  heroEnd: '#2D5946',

  // Homepage feature cards
  cardGurbaniBg: '#315B48',
  cardNitnemBg: '#806844',
  cardGutkaBg: '#405B58',
  cardAudioBg: '#76534C',

  // Soft feature card backgrounds
  cardNitnemLight: '#F4EEE2',
  cardGutkaLight: '#E8F0EA',
  cardAudioLight: '#F1EAE7',

  // Feature card typography and icons
  cardText: '#29382F',
  cardSubtext: '#68766C',
  cardIcon: '#315943',

  // Special surfaces
  headerCardBg: '#244737',
  miniPlayerBg: '#203F31',
  liveBannerBg: '#FFFFFF',

  // Lists and input fields
  listItemBackground: '#FFFFFF',
  listItemBorder: '#E5EAE5',
  searchInputBackground: '#FFFFFF',

  // Tabs
  tabActive: '#315943',
  tabInactive: '#849087',

  // Overlays
  modalBackdrop: 'rgba(24, 43, 33, 0.48)',
  dialogBackdrop: 'rgba(24, 43, 33, 0.42)',
  menuBackdrop: 'rgba(24, 43, 33, 0.18)',
};


// ======================================================
// DARK THEME
// Existing dark-mode colours preserved.
// ======================================================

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
  accentBorder: 'rgba(67, 142, 232, 0.28)',

  background: '#051226',
  surface: '#062345',
  surface_2: '#0A2D50',
  surfaceElevated: '#062345',
  surfaceHover: '#0A2D50',
  surfaceActive: '#103878',

  border: '#1B3A5C',
  border_2: '#25486B',
  borderSubtle: '#142F4D',

  text: '#F1F5FA',
  textSecondary: '#A8BBD7',
  muted: '#849BB9',
  onDarkSubtext: '#A8BBD7',

  success: '#72B995',
  error: '#D46A72',
  errorSoft: 'rgba(212, 106, 114, 0.14)',

  heroStart: '#051226',
  heroMid: '#062345',
  heroEnd: '#051226',

  headerCardBg: '#062345',
  miniPlayerBg: '#062345',
  liveBannerBg: '#062345',

  // Feature card support
  cardGurbaniBg: '#062345',
  cardNitnemBg: '#0A2D50',
  cardGutkaBg: '#103450',
  cardAudioBg: '#17344D',

  cardNitnemLight: '#0A2D50',
  cardGutkaLight: '#0A2D50',
  cardAudioLight: '#0A2D50',

  cardText: '#F1F5FA',
  cardSubtext: '#A8BBD7',
  cardIcon: '#A8BBD7',

  listItemBackground: '#062345',
  listItemBorder: '#1B3A5C',
  searchInputBackground: '#062345',

  tabActive: '#438FE8',
  tabInactive: '#849BB9',

  modalBackdrop: 'rgba(3, 12, 27, 0.65)',
  dialogBackdrop: 'rgba(3, 12, 27, 0.70)',
  menuBackdrop: 'rgba(3, 12, 27, 0.75)',
};


// ======================================================
// AMRITVELA THEME
// ======================================================

export const AMRITVELA_COLORS = {
  ...DARK_COLORS,
};


// ======================================================
// TYPOGRAPHY
// ======================================================

export const FONTS = {
  // UI fonts
  uiRegular: 'PlusJakartaSans-Regular',
  uiMedium: 'PlusJakartaSans-Medium',
  uiSemiBold: 'PlusJakartaSans-SemiBold',
  uiBold: 'PlusJakartaSans-Bold',

  // Gurbani fonts
  gurbaniRegular: 'NotoSansGurmukhi-Regular',
  gurbaniMedium: 'NotoSansGurmukhi-Medium',
  gurbaniSemiBold: 'NotoSansGurmukhi-SemiBold',
  gurbaniBold: 'NotoSansGurmukhi-Bold',

  // Editorial fonts
  editorialRegular: 'Lora-Regular',
  editorialSemiBold: 'Lora-SemiBold',
  editorialItalic: 'Lora-Italic',
};


// ======================================================
// SPACING
// ======================================================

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


// ======================================================
// BORDER RADII
// ======================================================

export const RADII = {
  xs: 4,
  sm: 6,
  md: 8,
  lg: 14,
  xl: 16,
  full: 9999,
};


// ======================================================
// GURBANI FONT SIZES
// ======================================================

export const GURBANI_FONT_SIZES = {
  small: 18,
  medium: 23,
  large: 28,
  xlarge: 34,
};


// ======================================================
// TRANSLITERATION FONT OPTIONS
// ======================================================

export const TRANSLITERATION_FONT_OPTIONS = [
  { id: 'aMinus', label: 'A−', size: 10 },
  { id: 'a', label: 'A', size: 12 },
  { id: 'aPlus', label: 'A+', size: 14 },
  { id: 'aDoublePlus', label: 'A++', size: 16 },
  { id: 'aTriplePlus', label: 'A+++', size: 18 },
];


export const TRANSLITERATION_FONT_SIZES =
  TRANSLITERATION_FONT_OPTIONS.reduce(
    (sizes, option) => ({
      ...sizes,
      [option.id]: option.size,
    }),
    {},
  );


// ======================================================
// DEFAULT EXPORT
// ======================================================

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