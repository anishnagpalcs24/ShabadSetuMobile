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
  // Primary brand — Sky Blue & Electric Cyan
  primary: '#0099CC',           // Deepened slightly so white (#FFFFFF) text & icons pop cleanly
  heading: '#F8FAFC',
  primaryHover: '#00D2FF',      // Bright Electric Cyan for hover/focus
  primaryLight: '#1C3F70',      // Frosted Navy for soft primary containers
  onPrimary: '#FFFFFF',

  // Gurbani typography
  scripture: '#F8FAFC',         // Crisp off-white for high readability during long reading
  teeka: '#CBD5E1',             // Light Slate so translations stay readable on lighter surfaces
  selectedBg: '#264F8A',        // Mist Blue for highlighted verses/lines

  // Accent colours
  accent: '#00D2FF',
  accentHover: '#4199E2',
  accentSoft: 'rgba(0, 210, 255, 0.14)',
  accentBorder: 'rgba(0, 210, 255, 0.30)',

  // Gold highlights (Preserved from your original theme)
  accentGold: '#D6B364',
  accentGoldSoft: 'rgba(214, 179, 100, 0.14)',

  // Main backgrounds & Alternating Surfaces
  background: '#03132a',        // Base Deep Navy canvas
  surface: '#0A2142',           // Dark Surface (Level 1 — main cards & containers)
  surface_2: '#1C3F70',         // Light Surface (Level 2 — alternating rows, nested cards, airy look)
  surfaceLight: '#264F8A',      // Extra-Light Surface (Level 3 — Mist Blue for active pills/banners)
  surfaceElevated: '#1C3F70',   // Elevated modals & popups
  surfaceHover: '#264F8A',
  surfaceActive: '#264F8A',

  // Icon Containers (New variables for your #FFFFFF icons)
  iconBg: '#1C3F70',            // Standard neutral badge behind white icons
  iconBgElevated: '#264F8A',    // Badge behind white icons when sitting on light surfaces
  iconBgPrimary: '#0099CC',     // Vibrant badge for primary/featured white icons
  iconBgSoft: 'rgba(255, 255, 255, 0.12)', // Translucent glass option
  iconBorder: '#3260A1',        // Crisp 1px rim for icon badges

  // Borders
  border: '#1E4273',            // Border for Dark Surface (#0A2142)
  border_2: '#3260A1',          // Crisp border visible on Light Surfaces (#1C3F70 / #264F8A)
  borderSubtle: '#16335B',

  // Typography colours
  text: '#F8FAFC',
  textSecondary: '#CBD5E1',     // Brightened slightly to read cleanly over #1C3F70
  muted: '#94A3B8',
  onDarkSubtext: '#CBD5E1',

  // Status colours
  success: '#10B981',
  warning: '#F59E0B',           // Added missing warning token
  error: '#EF4444',
  errorSoft: 'rgba(239, 68, 68, 0.14)',

  // Hero section
  heroStart: '#03132a',
  heroMid: '#0A2142',
  heroEnd: '#03132a',

  // Header and player
  headerCardBg: '#0A2142',
  miniPlayerBg: '#1C3F70',      // Lighter surface so the mini-player stands out from page cards
  liveBannerBg: '#1C3F70',

  // Feature cards (Alternating dark & light surfaces)
  cardGurbaniBg: '#0A2142',     // Dark Surface
  cardNitnemBg: '#1C3F70',      // Light Surface (Frosted Navy)
  cardGutkaBg: '#0A2142',       // Dark Surface
  cardAudioBg: '#1C3F70',       // Light Surface (Frosted Navy)

  // Feature card variants
  cardNitnemLight: '#264F8A',   // Mist Blue
  cardGutkaLight: '#1C3F70',
  cardAudioLight: '#264F8A',

  // Feature card typography & icons
  cardText: '#F8FAFC',
  cardSubtext: '#CBD5E1',
  cardIcon: '#FFFFFF',          // Pure white icons as requested

  // Lists (Alternating row support)
  listItemBackground: '#0A2142',
  listItemBackgroundAlt: '#1C3F70', // New variable for alternating list rows
  listItemBorder: '#1E4273',

  // Search & Inputs
  searchInputBackground: '#1C3F70', // Light surface so inputs stand out inside #0A2142 cards
  searchInputBorder: '#3260A1',     // New border variable for inputs

  // Bottom navigation
  tabBarBackground: '#0A2142',
  tabActive: '#00D2FF',         // Cyan highlight for active tab
  tabInactive: '#94A3B8',

  // Overlays
  modalBackdrop: 'rgba(3, 19, 42, 0.78)',
  dialogBackdrop: 'rgba(3, 19, 42, 0.82)',
  menuBackdrop: 'rgba(3, 19, 42, 0.75)',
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