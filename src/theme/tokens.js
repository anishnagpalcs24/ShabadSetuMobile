/**
 * ShabadSetu Design System Tokens
 * Professional light theme + preserved dark theme.
 */

// ======================================================
// LIGHT THEME
// ======================================================


export const LIGHT_COLORS = {
  // ==========================================
  // PRIMARY BRAND — FOREST GREEN
  // ==========================================
  primary: '#24483D',           // Deep Forest Green (strong contrast for white text & icons)
  heading: '#182E26',
  primaryHover: '#19352C',
  primaryLight: '#E4EDE8',      // Soft Sage tint for subtle containers
  onPrimary: '#FFFFFF',

  // ==========================================
  // GURBANI TYPOGRAPHY
  // ==========================================
  scripture: '#1D3229',         // Deep Charcoal-Green for effortless scripture reading
  teeka: '#58685E',             // Balanced Slate-Green for translations
  selectedBg: '#E2ECE6',        // Soft Sage highlight for active verses

  // ==========================================
  // ACCENT & GOLD HIGHLIGHTS
  // ==========================================
  accent: '#B99150',            // Antique Gold
  accentHover: '#9A773F',
  accentSoft: 'rgba(185, 145, 80, 0.14)',
  accentBorder: 'rgba(185, 145, 80, 0.30)',

  accentGold: '#B99150',
  accentGoldSoft: 'rgba(185, 145, 80, 0.14)',

  // ==========================================
  // MAIN BACKGROUNDS & ALTERNATING SURFACES
  // ==========================================
  background: '#F7F3EB',        // Base Warm Ivory canvas
  surface: '#FFFFFF',           // Crisp Light Surface (Level 1 — main cards & containers)
  surface_2: '#EFE9DD',         // Warm Parchment Surface (Level 2 — alternating rows & nested cards)
  surfaceLight: '#E6DFD1',      // Deeper Sand Surface (Level 3 — active pills, hover, & tags)
  surfaceElevated: '#FFFEFB',   // Elevated modals & popovers
  surfaceHover: '#EFE9DD',
  surfaceActive: '#E2ECE6',

  // ==========================================
  // ICON CONTAINERS (Matching #FFFFFF icons)
  // ==========================================
  iconBg: '#24483D',            // Forest Green badge so #FFFFFF icons pop cleanly
  iconBgElevated: '#315B48',    // Medium Sage-Green badge for active/elevated white icons
  iconBgPrimary: '#B99150',     // Antique Gold badge for featured white icons
  iconBgSoft: 'rgba(36, 72, 61, 0.10)', // Translucent option (pair with dark icons if used)
  iconBorder: '#19352C',        // Subtle dark rim for crisp badge definition

  // ==========================================
  // BORDERS
  // ==========================================
  border: '#E2DBD0',            // Border for White (#FFFFFF) cards
  border_2: '#CFC5B4',          // Stronger border visible on Parchment (#EFE9DD) surfaces
  borderSubtle: '#ECE6DA',

  // ==========================================
  // TYPOGRAPHY COLOURS
  // ==========================================
  text: '#22332B',
  textSecondary: '#58685E',
  muted: '#828E86',
  onDarkSubtext: 'rgba(247, 243, 235, 0.85)',

  // ==========================================
  // STATUS COLOURS
  // ==========================================
  success: '#2E7D52',
  warning: '#C88A2B',           // Warm Amber warning token
  error: '#B94A42',
  errorSoft: 'rgba(185, 74, 66, 0.10)',

  // ==========================================
  // HERO SECTION — DEEP FOREST GREEN
  // ==========================================
  heroStart: '#10251D',
  heroMid: '#1B3A2E',
  heroEnd: '#24483D',

  // ==========================================
  // HEADER AND PLAYER
  // ==========================================
  headerCardBg: '#24483D',
  miniPlayerBg: '#1B3A2E',      // Rich Forest Green so player controls stand out
  liveBannerBg: '#FFFFFF',

  // ==========================================
  // FEATURE CARDS (Alternating Crisp White & Warm Parchment)
  // ==========================================
  cardGurbaniBg: '#FFFFFF',     // Level 1 Surface (Crisp White)
  cardNitnemBg: '#EFE9DD',      // Level 2 Surface (Warm Parchment)
  cardGutkaBg: '#FFFFFF',       // Level 1 Surface (Crisp White)
  cardAudioBg: '#EFE9DD',       // Level 2 Surface (Warm Parchment)

  // Soft tinted card variants
  cardNitnemLight: '#F3EEE3',
  cardGutkaLight: '#E4EDE8',
  cardAudioLight: '#F0EAE5',

  // Feature card typography & icons
  cardText: '#1D3229',
  cardSubtext: '#58685E',
  cardIcon: '#FFFFFF',          // Pure white icons inside iconBg (#24483D) badges

  // ==========================================
  // LISTS (Alternating row support)
  // ==========================================
  listItemBackground: '#FFFFFF',
  listItemBackgroundAlt: '#EFE9DD', // Alternating warm parchment rows
  listItemBorder: '#E2DBD0',

  // ==========================================
  // SEARCH & INPUTS
  // ==========================================
  searchInputBackground: '#FFFFFF',
  searchInputBorder: '#CFC5B4',

  // ==========================================
  // BOTTOM NAVIGATION
  // ==========================================
  tabBarBackground: '#FFFFFF',
  tabActive: '#24483D',
  tabInactive: '#828E86',

  // ==========================================
  // OVERLAYS
  // ==========================================
  modalBackdrop: 'rgba(16, 37, 29, 0.50)',
  dialogBackdrop: 'rgba(16, 37, 29, 0.45)',
  menuBackdrop: 'rgba(16, 37, 29, 0.22)',
};


// ======================================================
// DARK THEME
// Existing dark-mode colours preserved.
// ======================================================

export const DARK_COLORS = {
  // Primary brand — Refined Amritvela Blue
  primary: '#568DE8',
  heading: '#F8FAFC',
  primaryHover: '#477FD8',
  primaryLight: '#193B68',
  onPrimary: '#FFFFFF',

  // Gurbani typography
  scripture: '#F8FAFC',
  teeka: '#C4D2E5',
  selectedBg: '#1B3F70',

  // Accent colours — Consistent Blue
  accent: '#568DE8',
  accentHover: '#477FD8',
  accentSoft: 'rgba(86, 141, 232, 0.13)',
  accentBorder: 'rgba(86, 141, 232, 0.28)',

  // Gold highlights — Spiritual identity
  accentGold: '#D6B364',
  accentGoldSoft: 'rgba(214, 179, 100, 0.12)',

  // Main backgrounds & surfaces
  background: '#06162E',
  surface: '#0B2343',
  surface_2: '#102B50',
  surfaceLight: '#16365F',
  surfaceElevated: '#122D52',
  surfaceHover: '#17375F',
  surfaceActive: '#1B3F70',

  // Icon containers
  iconBg: '#17365F',
  iconBgElevated: '#1D416F',
  iconBgPrimary: '#24518A',
  iconBgSoft: 'rgba(86, 141, 232, 0.12)',
  iconBorder: '#294C78',

  // Borders
  border: '#1D3B60',
  border_2: '#294C78',
  border_3:'#16335B',
  borderSubtle: '#142E4E',

  // Typography
  text: '#F8FAFC',
  textSecondary: '#B9C9DD',
  muted: '#8299B7',
  onDarkSubtext: '#C4D2E5',

  // Status colours
  success: '#34C69A',
  warning: '#E6B85C',
  error: '#F07171',
  errorSoft: 'rgba(240, 113, 113, 0.12)',

  // Hero section
  heroStart: '#06162E',
  heroMid: '#0B2343',
  heroEnd: '#06162E',

  // Header and player
  headerCardBg: '#0B2343',
  miniPlayerBg: '#14345D',
  liveBannerBg: '#102B50',

  // Feature cards
  cardGurbaniBg: '#0B2343',
  cardNitnemBg: '#102B50',
  cardGutkaBg: '#0D2749',
  cardAudioBg: '#102B50',

  // Feature card variants
  cardNitnemLight: '#17365F',
  cardGutkaLight: '#102B50',
  cardAudioLight: '#193B68',

  // Feature card typography & icons
  cardText: '#F8FAFC',
  cardSubtext: '#B9C9DD',
  cardIcon: '#FFFFFF',

  // Lists
  listItemBackground: '#0B2343',
  listItemBackgroundAlt: '#102B50',
  listItemBorder: '#1D3B60',

  // Search & Inputs
  searchInputBackground: '#102B50',
  searchInputBorder: '#294C78',

  // Bottom navigation
  tabBarBackground: '#0A2142',
  tabActive: '#568DE8',
  tabInactive: '#8299B7',

  // Overlays
  modalBackdrop: 'rgba(3, 14, 31, 0.82)',
  dialogBackdrop: 'rgba(3, 14, 31, 0.86)',
  menuBackdrop: 'rgba(3, 14, 31, 0.80)',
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