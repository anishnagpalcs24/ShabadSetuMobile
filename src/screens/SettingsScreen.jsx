
import React, { useState } from 'react';

import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { BlurView } from '@react-native-community/blur';

import { useUserPreferences } from '../context/UserPreferencesContext';
import { useAudioPlayer } from '../context/AudioPlayerContext';

import {
  IconArrowRight,
  IconBook,
  IconBookOpen,
  IconBug,
  IconClock,
  IconHeadphones,
  IconInfo,
  IconMoon,
  IconSun,
} from '../components/Icons';

import {
  FONTS,
  RADII,
  SPACING,
  TRANSLITERATION_FONT_OPTIONS,
} from '../theme/tokens';


// ======================================================
// OPTIONS
// ======================================================

const FONT_SIZE_OPTIONS = [
  { value: 'small', label: 'Small (default)' },
  { value: 'medium', label: 'Medium' },
  { value: 'large', label: 'Large' },
  { value: 'xlarge', label: 'Extra Large' },
];

const THEME_OPTIONS = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'Default (System)' },
];

const TOGGLE_OPTIONS = [
  { value: 'on', label: 'On' },
  { value: 'off', label: 'Off' },
];

const TRANSLITERATION_OPTIONS = [
  { value: 'off', label: 'Off' },
  { value: 'english', label: 'English (Roman)' },
  { value: 'hindi', label: 'Hindi (Devanagari)' },
  { value: 'both', label: 'Both' },
];

const TRANSLATION_OPTIONS = [
  { value: 'none', label: 'None' },
  { value: 'english', label: 'English Translation' },
  { value: 'punjabi', label: 'Punjabi Teeka' },
  { value: 'both', label: 'Both' },
];

const PLAYBACK_OPTIONS = [
  { value: '0.75', label: '0.75x' },
  { value: '1', label: '1x (Normal)' },
  { value: '1.25', label: '1.25x' },
  { value: '1.5', label: '1.5x' },
  { value: '2', label: '2x' },
];

const TRANSLITERATION_SIZE_OPTIONS =
  TRANSLITERATION_FONT_OPTIONS.map(option => ({
    value: option.id,
    label: option.label,
  }));


// ======================================================
// SETTINGS SECTION
// ======================================================

const SettingsSection = ({ title, colors, children }) => (
  <View style={styles.section}>
    <Text
      style={[
        styles.sectionTitle,
        { color: colors.textSecondary },
      ]}
    >
      {title}
    </Text>

    <View
      style={[
        styles.sectionCard,
        {
          backgroundColor: colors.tabBarBackground,
          borderColor: colors.border,
        },
      ]}
    >
      {children}
    </View>
  </View>
);


// ======================================================
// SETTING ROW
// ======================================================

const SettingRow = ({
  icon: Icon,
  title,
  value,
  colors,
  onPress,
  last = false,
}) => (
  <Pressable
    accessibilityRole="button"
    onPress={onPress}
    style={({ pressed }) => [
      styles.settingRow,
      !last && {
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: colors.border,
      },
      { opacity: pressed ? 0.75 : 1 },
    ]}
  >
    <View style={styles.rowIcon}>
      {Icon ? (
        <Icon
          size={22}
          color={colors.textSecondary}
        />
      ) : null}
    </View>

    <Text
      style={[
        styles.rowTitle,
        { color: colors.text },
      ]}
      numberOfLines={1}
    >
      {title}
    </Text>

    {!!value && (
      <Text
        style={[
          styles.rowValue,
          { color: colors.textSecondary },
        ]}
        numberOfLines={1}
      >
        {value}
      </Text>
    )}

    <IconArrowRight
      size={19}
      color={colors.textSecondary}
    />
  </Pressable>
);


// ======================================================
// BOTTOM SELECTION SHEET WITH BLUR
// ======================================================

const SelectionSheet = ({
  visible,
  title,
  options,
  selectedValue,
  colors,
  isDark,
  onSelect,
  onClose,
}) => (
  <Modal
    visible={visible}
    transparent
    animationType="slide"
    statusBarTranslucent
    onRequestClose={onClose}
  >
    <View style={styles.modalRoot}>

      {/* ============================================ */}
      {/* BLURRED BACKGROUND */}
      {/* ============================================ */}

      <BlurView
        pointerEvents="none"
        style={StyleSheet.absoluteFillObject}
        blurType={isDark ? 'dark' : 'light'}
        blurAmount={22}
        blurRadius={18}
        downsampleFactor={5}
        overlayColor={
          isDark
            ? 'rgba(3, 15, 34, 0.48)'
            : 'rgba(30, 40, 35, 0.25)'
        }
        reducedTransparencyFallbackColor={
          isDark ? '#03152E' : '#F7F3EB'
        }
      />

      {/* Dismiss background */}

      <Pressable
        style={styles.dismissBackdrop}
        onPress={onClose}
      />

      {/* ============================================ */}
      {/* BOTTOM PANEL */}
      {/* ============================================ */}

      <View
        style={[
          styles.bottomSheet,
          {
            backgroundColor: colors.tabBarBackground,
            borderColor: colors.border_3,
          },
        ]}
      >
        {/* Handle */}

        <View style={styles.sheetHandle} />

        {/* Title */}

        <View
          style={[
            styles.sheetHeader,
            { borderBottomColor: colors.border },
          ]}
        >
          <Text
            style={[
              styles.sheetTitle,
              { color: colors.heading },
            ]}
          >
            {title}
          </Text>
        </View>

        {/* Options */}

        <ScrollView
          style={styles.sheetOptions}
          bounces={false}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {options.map((option, index) => {
            const selected =
              selectedValue === option.value;

            return (
              <Pressable
                key={option.value}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                onPress={() => onSelect(option.value)}
                style={({ pressed }) => [
                  styles.optionRow,
                  !selected && pressed && {
                    backgroundColor: colors.surfaceHover,
                  },
                  index !== options.length - 1 && {
                    borderBottomWidth: StyleSheet.hairlineWidth,
                    borderBottomColor: colors.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.optionText,
                    {
                      color: colors.text,
                    },
                    selected && styles.selectedOptionText,
                  ]}
                >
                  {option.label}
                </Text>

                {selected && (
                  <Text
                    style={[
                      styles.checkmark,
                      { color: colors.text },
                    ]}
                  >
                    ✓
                  </Text>
                )}
              </Pressable>
            );
          })}
        </ScrollView>

      </View>
    </View>
  </Modal>
);


// ======================================================
// SETTINGS SCREEN
// ======================================================

export const SettingsScreen = ({ navigation }) => {
  const {
    colors: themeColors,
    themePreference,
    resolvedTheme,
    setTheme,

    fontSize,
    setFontSize,

    showGurbani,
    setShowGurbani,

    larivaar,
    setLarivaar,

    englishTranslation,
    setEnglishTranslation,

    punjabiTeeka,
    setPunjabiTeeka,

    punjlish,
    setPunjlish,
    punjlishFontSizeId,
    setPunjlishFontSize,

    hindiTransliteration,
    setHindiTransliteration,
    hindiTransliterationFontSizeId,
    setHindiTransliterationFontSize,
  } = useUserPreferences();

  const { setPlaybackRate } = useAudioPlayer();

  const isDark = resolvedTheme === 'dark';

  // ----------------------------------------------------
  // THEME COLOURS
  // ----------------------------------------------------

  const colors = isDark
    ? {
        ...themeColors,
        background: '#051329',
        surface: '#0A2849',
        surfaceHover: '#103453',
        border: '#1B3A5C',
        borderSubtle: '#1B3A5C',

        primary: '#438FE8',
        heading: '#F1F5FA',
        text: '#F1F5FA',
        textSecondary: '#A8BBD7',
        muted: '#849BB9',

        modalBackdrop: 'rgba(1, 8, 20, 0.70)',
      }
    : {
        ...themeColors,
        modalBackdrop: 'rgba(17, 35, 27, 0.50)',
      };

  // ----------------------------------------------------
  // BOTTOM SHEET STATE
  // ----------------------------------------------------

  const [activeSheet, setActiveSheet] = useState(null);

  const openSheet = key => setActiveSheet(key);

  const closeSheet = () => setActiveSheet(null);

  // ----------------------------------------------------
  // CURRENT TRANSLATION VALUES
  // ----------------------------------------------------

  const transliterationValue =
    punjlish && hindiTransliteration
      ? 'both'
      : punjlish
        ? 'english'
        : hindiTransliteration
          ? 'hindi'
          : 'off';

  const translationValue =
    englishTranslation && punjabiTeeka
      ? 'both'
      : englishTranslation
        ? 'english'
        : punjabiTeeka
          ? 'punjabi'
          : 'none';

  // ----------------------------------------------------
  // DISPLAY LABELS
  // ----------------------------------------------------

  const getLabel = (options, value, fallback = 'Default') =>
    options.find(option => option.value === value)?.label || fallback;

  const settingValues = {
    fontSize: getLabel(
      FONT_SIZE_OPTIONS,
      fontSize,
      'Small (default)',
    ),

    theme: getLabel(
      THEME_OPTIONS,
      themePreference,
    ),

    original: showGurbani ? 'On' : 'Off',

    larivaar: larivaar ? 'On' : 'Off',

    transliteration: getLabel(
      TRANSLITERATION_OPTIONS,
      transliterationValue,
      'Off',
    ),

    translations: getLabel(
      TRANSLATION_OPTIONS,
      translationValue,
      'None',
    ),

    englishSize: getLabel(
      TRANSLITERATION_SIZE_OPTIONS,
      punjlishFontSizeId,
    ),

    hindiSize: getLabel(
      TRANSLITERATION_SIZE_OPTIONS,
      hindiTransliterationFontSizeId,
    ),

    playback: `${Number(themeColors.audioPlaybackSpeed || 1)}x`,
  };

  // ----------------------------------------------------
  // BOTTOM SHEET CONFIGURATION
  // ----------------------------------------------------

  const sheetConfig = {
    fontSize: {
      title: 'Font Size',
      options: FONT_SIZE_OPTIONS,
      selectedValue: fontSize,
    },

    theme: {
      title: 'Theme',
      options: THEME_OPTIONS,
      selectedValue: themePreference,
    },

    original: {
      title: 'Original Gurbani',
      options: TOGGLE_OPTIONS,
      selectedValue: showGurbani ? 'on' : 'off',
    },

    larivaar: {
      title: 'Larivaar',
      options: TOGGLE_OPTIONS,
      selectedValue: larivaar ? 'on' : 'off',
    },

    transliteration: {
      title: 'Transliteration',
      options: TRANSLITERATION_OPTIONS,
      selectedValue: transliterationValue,
    },

    translations: {
      title: 'Translations',
      options: TRANSLATION_OPTIONS,
      selectedValue: translationValue,
    },

    englishSize: {
      title: 'English Transliteration Size',
      options: TRANSLITERATION_SIZE_OPTIONS,
      selectedValue: punjlishFontSizeId,
    },

    hindiSize: {
      title: 'Hindi Transliteration Size',
      options: TRANSLITERATION_SIZE_OPTIONS,
      selectedValue: hindiTransliterationFontSizeId,
    },

    playback: {
      title: 'Playback Speed',
      options: PLAYBACK_OPTIONS,
      selectedValue: String(1),
    },
  };

  // ----------------------------------------------------
  // APPLY SELECTED OPTION
  // ----------------------------------------------------

  const applySelection = value => {
    switch (activeSheet) {
      case 'fontSize':
        setFontSize(value);
        break;

      case 'theme':
        setTheme(value);
        break;

      case 'original':
        setShowGurbani(value === 'on');
        break;

      case 'larivaar':
        setLarivaar(value === 'on');
        break;

      case 'transliteration':
        setPunjlish(
          value === 'english' || value === 'both',
        );

        setHindiTransliteration(
          value === 'hindi' || value === 'both',
        );
        break;

      case 'translations':
        setEnglishTranslation(
          value === 'english' || value === 'both',
        );

        setPunjabiTeeka(
          value === 'punjabi' || value === 'both',
        );
        break;

      case 'englishSize':
        setPunjlishFontSize(value);
        break;

      case 'hindiSize':
        setHindiTransliterationFontSize(value);
        break;

      case 'playback':
        setPlaybackRate(Number(value));
        break;

      default:
        break;
    }

    closeSheet();
  };

  const currentSheet = activeSheet
    ? sheetConfig[activeSheet]
    : null;

  // ----------------------------------------------------
  // UI
  // ----------------------------------------------------

  return (
    <SafeAreaView
      edges={['bottom']}
      style={[
        styles.safe,
        { backgroundColor: colors.background },
      ]}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {/* ============================================ */}
        {/* DISPLAY OPTIONS */}
        {/* ============================================ */}

        <SettingsSection
          title="Display Options"
          colors={colors}
        >
          <SettingRow
            icon={IconBook}
            title="Font Size"
            value={settingValues.fontSize}
            colors={colors}
            onPress={() => openSheet('fontSize')}
          />

          <SettingRow
            icon={IconBookOpen}
            title="Original Gurbani"
            value={settingValues.original}
            colors={colors}
            onPress={() => openSheet('original')}
          />

          <SettingRow
            icon={IconBook}
            title="Larivaar"
            value={settingValues.larivaar}
            colors={colors}
            onPress={() => openSheet('larivaar')}
          />

          <SettingRow
            icon={IconInfo}
            title="Transliteration"
            value={settingValues.transliteration}
            colors={colors}
            onPress={() => openSheet('transliteration')}
          />

          <SettingRow
            icon={IconBookOpen}
            title="Translations"
            value={settingValues.translations}
            colors={colors}
            onPress={() => openSheet('translations')}
          />

          <SettingRow
            icon={isDark ? IconMoon : IconSun}
            title="Theme"
            value={settingValues.theme}
            colors={colors}
            onPress={() => openSheet('theme')}
            last
          />
        </SettingsSection>

        {/* ============================================ */}
        {/* TRANSLITERATION FONT */}
        {/* ============================================ */}

        <SettingsSection
          title="Transliteration Font"
          colors={colors}
        >
          <SettingRow
            icon={IconBook}
            title="English (Roman)"
            value={settingValues.englishSize}
            colors={colors}
            onPress={() => openSheet('englishSize')}
          />

          <SettingRow
            icon={IconBook}
            title="Hindi (Devanagari)"
            value={settingValues.hindiSize}
            colors={colors}
            onPress={() => openSheet('hindiSize')}
            last
          />
        </SettingsSection>

        {/* ============================================ */}
        {/* DAILY SPIRITUAL ROUTINE */}
        {/* ============================================ */}

        <SettingsSection
          title="Daily Spiritual Routine"
          colors={colors}
        >
          <SettingRow
            icon={IconClock}
            title="Manage Reminders"
            value=""
            colors={colors}
            onPress={() =>
              navigation.navigate('SpiritualRoutine')
            }
            last
          />
        </SettingsSection>

        {/* ============================================ */}
        {/* AUDIO PLAYER */}
        {/* ============================================ */}

        <SettingsSection
          title="Audio Player"
          colors={colors}
        >
          <SettingRow
            icon={IconHeadphones}
            title="Playback Speed"
            value={settingValues.playback}
            colors={colors}
            onPress={() => openSheet('playback')}
            last
          />
        </SettingsSection>

        {/* ============================================ */}
        {/* ABOUT AND SUPPORT */}
        {/* ============================================ */}

        <SettingsSection
          title="About & Support"
          colors={colors}
        >
          <SettingRow
            icon={IconInfo}
            title="About ShabadSetu"
            value=""
            colors={colors}
            onPress={() => navigation.navigate('About')}
          />

          <SettingRow
            icon={IconBug}
            title="Report a Bug"
            value=""
            colors={colors}
            onPress={() => navigation.navigate('ReportBug')}
            last
          />
        </SettingsSection>

      </ScrollView>

      {/* ============================================ */}
      {/* BLURRED SELECTION PANEL */}
      {/* ============================================ */}

      <SelectionSheet
        visible={Boolean(currentSheet)}
        title={currentSheet?.title || ''}
        options={currentSheet?.options || []}
        selectedValue={currentSheet?.selectedValue}
        colors={colors}
        isDark={isDark}
        onSelect={applySelection}
        onClose={closeSheet}
      />

    </SafeAreaView>
  );
};


// ======================================================
// STYLES
// ======================================================

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: SPACING.base,
    paddingTop: SPACING.lg,
    paddingBottom: 110,
    gap: SPACING.xl,
  },

  // SECTION

  section: {
    gap: SPACING.sm,
  },

  sectionTitle: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 14,
    marginLeft: 5,
    marginBottom: 5,
  },

  sectionCard: {
    borderRadius: RADII.xl,
    borderWidth: 1,
    overflow: 'hidden',
  },

  // SETTING ROW

  settingRow: {
    minHeight: 72,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },

  rowIcon: {
    width: 30,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },

  rowTitle: {
    flex: 1,
    fontFamily: FONTS.uiMedium,
    fontSize: 14,
  },

  rowValue: {
    maxWidth: '38%',
    fontFamily: FONTS.uiRegular,
    fontSize: 12,
    marginRight: 2,
  },

  // MODAL

  modalRoot: {
    flex: 1,
    justifyContent: 'flex-end',
  },

  dismissBackdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'transparent',
  },

  bottomSheet: {
    maxHeight: '78%',
    width: '100%',
    paddingTop: SPACING.sm,
    paddingBottom: 28,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    borderTopWidth: 1,
    overflow: 'hidden',
  },

  sheetHandle: {
    width: 42,
    height: 5,
    borderRadius: RADII.full,
    backgroundColor: '#A8BBD7',
    opacity: 0.9,
    alignSelf: 'center',
    marginBottom: SPACING.lg,
  },

  sheetHeader: {
    minHeight: 55,
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
    marginBottom: SPACING.xs,
  },

  sheetTitle: {
    fontFamily: FONTS.uiMedium,
    fontSize: 17,
  },

  sheetOptions: {
    flexGrow: 0,
  },

  optionRow: {
    minHeight: 60,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  optionText: {
    fontFamily: FONTS.uiRegular,
    fontSize: 15,
  },

  selectedOptionText: {
    fontFamily: FONTS.uiSemiBold,
  },

  checkmark: {
    fontSize: 25,
    fontFamily: FONTS.uiMedium,
  },
});

export default SettingsScreen;
