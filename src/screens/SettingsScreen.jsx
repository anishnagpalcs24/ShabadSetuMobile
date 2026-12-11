import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useUserPreferences } from '../context/UserPreferencesContext';
import { useAudioPlayer } from '../context/AudioPlayerContext';
import { TransliterationFontSizeControl } from '../components/TransliterationFontSizeControl';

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
  GURBANI_FONT_SIZES,
  RADII,
  SPACING,
} from '../theme/tokens';

const THEME_OPTIONS = [
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
  { id: 'system', label: 'System' },
];

const FONT_SIZE_OPTIONS = [
  { id: 'small', label: 'Small' },
  { id: 'medium', label: 'Default' },
  { id: 'large', label: 'Large' },
  { id: 'xlarge', label: 'Extra Large' },
];

const PLAYBACK_SPEEDS = [0.75, 1, 1.25, 1.5, 2];

// --------------------------------------------------
// REUSABLE SECTION CONTAINER
// --------------------------------------------------

const SettingsSection = ({
  title,
  subtitle,
  icon: Icon,
  colors,
  children,
}) => (
  <View
    style={[
      styles.sectionCard,
      {
        backgroundColor: colors.surface,
        borderColor: colors.border,
      },
    ]}
  >
    <View style={styles.sectionHeader}>
      {Icon ? (
        <View
          style={[
            styles.sectionIcon,
            { backgroundColor: colors.accentSoft },
          ]}
        >
          <Icon size={19} color={colors.accent} />
        </View>
      ) : null}

      <View style={styles.sectionHeadingText}>
        <Text style={[styles.sectionTitle, { color: colors.heading }]}>
          {title}
        </Text>

        {subtitle ? (
          <Text
            style={[
              styles.sectionSubtitle,
              { color: colors.textSecondary },
            ]}
          >
            {subtitle}
          </Text>
        ) : null}
      </View>
    </View>

    {children}
  </View>
);

// --------------------------------------------------
// REUSABLE SETTING ROW
// --------------------------------------------------

const SettingRow = ({
  title,
  description,
  colors,
  children,
  last = false,
}) => (
  <View
    style={[
      styles.settingRow,
      !last && {
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: colors.borderSubtle,
      },
    ]}
  >
    <View style={styles.settingCopy}>
      <Text style={[styles.itemTitle, { color: colors.text }]}>
        {title}
      </Text>

      {description ? (
        <Text
          style={[
            styles.itemDescription,
            { color: colors.textSecondary },
          ]}
        >
          {description}
        </Text>
      ) : null}
    </View>

    <View style={styles.settingControl}>
      {children}
    </View>
  </View>
);

// --------------------------------------------------
// SEGMENT BUTTON
// --------------------------------------------------

const SegmentButton = ({
  label,
  selected,
  onPress,
  colors,
  icon: Icon,
  compact = false,
}) => (
  <Pressable
    accessibilityRole="button"
    accessibilityState={{ selected }}
    onPress={onPress}
    style={[
      compact ? styles.compactSegment : styles.segmentButton,
      {
        backgroundColor: selected
          ? colors.primary
          : colors.surfaceHover,
        borderColor: selected
          ? colors.primary
          : colors.border,
      },
    ]}
  >
    {Icon ? (
      <Icon
        size={14}
        color={selected ? colors.onPrimary : colors.accent}
      />
    ) : null}

    <Text
      style={[
        styles.segmentText,
        {
          color: selected
            ? colors.onPrimary
            : colors.textSecondary,
        },
      ]}
    >
      {label}
    </Text>
  </Pressable>
);

// --------------------------------------------------
// PREFERENCE SWITCH
// --------------------------------------------------

const PreferenceSwitch = ({
  value,
  onValueChange,
  colors,
  resolvedTheme,
}) => (
  <Switch
    value={Boolean(value)}
    onValueChange={onValueChange}
    trackColor={{
      false: colors.border,
      true: colors.primary,
    }}
    thumbColor={
      value
        ? colors.onPrimary
        : resolvedTheme === 'dark'
          ? colors.textSecondary
          : '#FFFFFF'
    }
    ios_backgroundColor={colors.border}
  />
);

// --------------------------------------------------
// SETTINGS SCREEN
// --------------------------------------------------

export const SettingsScreen = ({ navigation }) => {
  const {
    colors,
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

    audioPlaybackSpeed,
  } = useUserPreferences();

  const { setPlaybackRate } = useAudioPlayer();

  const previewSize =
    GURBANI_FONT_SIZES[fontSize] ||
    GURBANI_FONT_SIZES.medium;

  // Scripture display preferences.
  const toggleItems = [
    {
      key: 'showGurbani',
      title: 'Original Gurbani (Gurmukhi)',
      desc: 'Display the original scripture independently of translations.',
      value: showGurbani,
      onValueChange: setShowGurbani,
    },
    {
      key: 'larivaar',
      title: 'Larivaar Mode (ਲੜੀਵਾਰ ਸਰੂਪ)',
      desc: 'Show Gurmukhi words continuously without spaces.',
      value: larivaar,
      onValueChange: setLarivaar,
    },
    {
      key: 'englishTranslation',
      title: 'English Translation',
      desc: 'Show the available English translation below each verse.',
      value: englishTranslation,
      onValueChange: setEnglishTranslation,
    },
    {
      key: 'punjabiTeeka',
      title: 'Punjabi Teeka',
      desc: 'Show the available Punjabi grammatical explanation and meaning.',
      value: punjabiTeeka,
      onValueChange: setPunjabiTeeka,
    },
  ];

  // Transliteration preferences.
  const transliterationItems = [
    {
      key: 'punjlish',
      title: 'English (Roman) Transliteration',
      desc: 'Show Romanized pronunciation where it is available.',
      value: punjlish,
      onValueChange: setPunjlish,
    },
    {
      key: 'hindiTransliteration',
      title: 'Hindi (Devanagari) Transliteration',
      desc: 'Show Devanagari pronunciation where it is available.',
      value: hindiTransliteration,
      onValueChange: setHindiTransliteration,
    },
  ];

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
        {/* ========================================
            PAGE INTRODUCTION
        ======================================== */}

        <View style={styles.pageHeader}>
          <View
            style={[
              styles.headerEyebrow,
              { backgroundColor: colors.accentSoft },
            ]}
          >
            <Text
              style={[
                styles.headerEyebrowText,
                { color: colors.accent },
              ]}
            >
              ਸ਼ਬਦ ਸੇਤੁ · PERSONALIZE YOUR EXPERIENCE
            </Text>
          </View>

          <Text
            style={[
              styles.pageTitle,
              { color: colors.heading },
            ]}
          >
            Settings
          </Text>

          <Text
            style={[
              styles.pageSubtitle,
              { color: colors.textSecondary },
            ]}
          >
            Make ShabadSetu comfortable for your reading,
            listening and daily Gurbani practice. Your
            preferences are saved automatically.
          </Text>
        </View>

        {/* ========================================
            1. APPEARANCE
        ======================================== */}

        <SettingsSection
          title="Appearance"
          subtitle="Choose how ShabadSetu looks on your device."
          icon={IconSun}
          colors={colors}
        >
          <View style={styles.innerBlock}>
            <Text style={[styles.itemTitle, { color: colors.text }]}>
              Theme mode
            </Text>

            <Text
              style={[
                styles.itemDescription,
                { color: colors.textSecondary },
              ]}
            >
              {themePreference === 'system'
                ? `Following your device setting · Currently ${
                    resolvedTheme === 'dark' ? 'Dark' : 'Light'
                  }`
                : `Currently using ${
                    themePreference === 'dark' ? 'Dark' : 'Light'
                  } theme`}
            </Text>

            <View style={styles.segmentRow}>
              {THEME_OPTIONS.map(option => {
                const selected = themePreference === option.id;

                const OptionIcon =
                  option.id === 'light'
                    ? IconSun
                    : option.id === 'dark'
                      ? IconMoon
                      : null;

                return (
                  <SegmentButton
                    key={option.id}
                    label={option.label}
                    icon={OptionIcon}
                    selected={selected}
                    onPress={() => setTheme(option.id)}
                    colors={colors}
                  />
                );
              })}
            </View>
          </View>
        </SettingsSection>

        {/* ========================================
            2. GURBANI TYPOGRAPHY
        ======================================== */}

        <SettingsSection
          title="Gurbani Typography"
          subtitle="Adjust the scripture text for comfortable reading."
          icon={IconBookOpen}
          colors={colors}
        >
          <View style={styles.innerBlock}>
            <Text style={[styles.itemTitle, { color: colors.text }]}>
              Gurbani font size
            </Text>

            <Text
              style={[
                styles.itemDescription,
                { color: colors.textSecondary },
              ]}
            >
              Choose the size that feels most comfortable.
            </Text>

            <View style={styles.fontOptionsRow}>
              {FONT_SIZE_OPTIONS.map(option => (
                <SegmentButton
                  key={option.id}
                  label={option.label}
                  selected={fontSize === option.id}
                  onPress={() => setFontSize(option.id)}
                  colors={colors}
                  compact
                />
              ))}
            </View>
          </View>

          {/* Live Typography Preview */}
          <View
            style={[
              styles.previewBox,
              {
                backgroundColor: colors.surfaceHover,
                borderColor: colors.borderSubtle,
              },
            ]}
          >
            <Text style={[styles.previewLabel, { color: colors.muted }]}>
              LIVE PREVIEW
            </Text>

            <Text
              style={[
                styles.previewVerse,
                {
                  color: colors.scripture,
                  fontSize: previewSize,
                  lineHeight: Math.round(previewSize * 1.65),
                },
              ]}
            >
              {larivaar
                ? 'ੴਸਤਿਨਾਮੁਕਰਤਾਪੁਰਖੁਨਿਰਭਉਨਿਰਵੈਰੁ'
                : 'ੴ ਸਤਿ ਨਾਮੁ ਕਰਤਾ ਪੁਰਖੁ ਨਿਰਭਉ ਨਿਰਵੈਰੁ'}
            </Text>

            <Text
              style={[
                styles.previewCaption,
                { color: colors.textSecondary },
              ]}
            >
              Gurbani will appear with your selected text size.
            </Text>
          </View>
        </SettingsSection>

        {/* ========================================
            3. SCRIPTURE DISPLAY
        ======================================== */}

        <SettingsSection
          title="Scripture Display"
          subtitle="Choose which parts of the scripture appear in the reader."
          icon={IconBook}
          colors={colors}
        >
          <View style={styles.rowsGroup}>
            {toggleItems.map((item, index) => (
              <SettingRow
                key={item.key}
                title={item.title}
                description={item.desc}
                colors={colors}
                last={index === toggleItems.length - 1}
              >
                <PreferenceSwitch
                  value={item.value}
                  onValueChange={item.onValueChange}
                  colors={colors}
                  resolvedTheme={resolvedTheme}
                />
              </SettingRow>
            ))}
          </View>
        </SettingsSection>

        {/* ========================================
            4. DAILY SPIRITUAL ROUTINE
        ======================================== */}

        <SettingsSection
          title="Daily Spiritual Routine"
          subtitle="Build a steady routine for your daily practice."
          icon={IconClock}
          colors={colors}
        >
          <Text
            style={[
              styles.bodyDescription,
              { color: colors.textSecondary },
            ]}
          >
            Set local reminders for Amritvela, Nitnem and Naam
            Simran, and manage your daily practice schedule.
          </Text>

          <Pressable
            accessibilityRole="button"
            onPress={() => navigation.navigate('SpiritualRoutine')}
            style={({ pressed }) => [
              styles.actionCard,
              {
                backgroundColor: colors.surfaceHover,
                borderColor: colors.border,
                opacity: pressed ? 0.8 : 1,
              },
            ]}
          >
            <View
              style={[
                styles.actionIcon,
                { backgroundColor: colors.accentSoft },
              ]}
            >
              <IconClock size={18} color={colors.accent} />
            </View>

            <View style={styles.actionCopy}>
              <Text
                style={[
                  styles.actionTitle,
                  { color: colors.heading },
                ]}
              >
                Manage reminders
              </Text>

              <Text
                style={[
                  styles.actionSubtitle,
                  { color: colors.textSecondary },
                ]}
              >
                Amritvela, Nitnem and custom routines
              </Text>
            </View>

            <IconArrowRight size={17} color={colors.accent} />
          </Pressable>
        </SettingsSection>

        {/* ========================================
            5. TRANSLITERATION
        ======================================== */}

        <SettingsSection
          title="Transliteration"
          subtitle="Display pronunciation guides alongside original Gurbani."
          icon={IconInfo}
          colors={colors}
        >
          <View style={styles.rowsGroup}>
            {transliterationItems.map((item, index) => (
              <SettingRow
                key={item.key}
                title={item.title}
                description={item.desc}
                colors={colors}
                last={index === transliterationItems.length - 1}
              >
                <PreferenceSwitch
                  value={item.value}
                  onValueChange={item.onValueChange}
                  colors={colors}
                  resolvedTheme={resolvedTheme}
                />
              </SettingRow>
            ))}
          </View>

          <View
            style={[
              styles.infoNote,
              { backgroundColor: colors.surfaceHover },
            ]}
          >
            <Text
              style={[
                styles.infoNoteText,
                { color: colors.textSecondary },
              ]}
            >
              Gurmukhi is the original scripture. Punjabi
              Teeka is a separate explanation, not a
              transliteration.
            </Text>
          </View>

          <View style={styles.transliterationSizes}>
            <TransliterationFontSizeControl
              label="English (Roman)"
              value={punjlishFontSizeId}
              onChange={setPunjlishFontSize}
              colors={colors}
            />

            <TransliterationFontSizeControl
              label="Hindi (Devanagari)"
              value={hindiTransliterationFontSizeId}
              onChange={setHindiTransliterationFontSize}
              colors={colors}
            />
          </View>
        </SettingsSection>

        {/* ========================================
            6. AUDIO
        ======================================== */}

        <SettingsSection
          title="Audio"
          subtitle="Set your preferred playback speed for Paath."
          icon={IconHeadphones}
          colors={colors}
        >
          <View style={styles.innerBlock}>
            <Text style={[styles.itemTitle, { color: colors.text }]}>
              Default playback speed
            </Text>

            <Text
              style={[
                styles.itemDescription,
                { color: colors.textSecondary },
              ]}
            >
              Applied to Audio Paath sessions and the active player.
            </Text>

            <View style={styles.speedRow}>
              {PLAYBACK_SPEEDS.map(speed => {
                const selected =
                  Number(audioPlaybackSpeed || 1) === speed;

                return (
                  <SegmentButton
                    key={speed}
                    label={`${speed}x`}
                    selected={selected}
                    onPress={() => setPlaybackRate(speed)}
                    colors={colors}
                    compact
                  />
                );
              })}
            </View>
          </View>
        </SettingsSection>

        {/* ========================================
            7. ABOUT AND SUPPORT
        ======================================== */}

        <SettingsSection
          title="About & Support"
          subtitle="App information and ways to share feedback."
          icon={IconInfo}
          colors={colors}
        >
          <View
            style={[
              styles.versionRow,
              { borderBottomColor: colors.borderSubtle },
            ]}
          >
            <View style={styles.actionCopy}>
              <Text style={[styles.itemTitle, { color: colors.text }]}>
                App Version
              </Text>

              <Text
                style={[
                  styles.itemDescription,
                  { color: colors.textSecondary },
                ]}
              >
                Version 1.0 · Build 0.0.1
              </Text>
            </View>

            <View
              style={[
                styles.versionBadge,
                { backgroundColor: colors.accentSoft },
              ]}
            >
              <Text
                style={[
                  styles.versionBadgeText,
                  { color: colors.accent },
                ]}
              >
                SHABADSETU
              </Text>
            </View>
          </View>

          <Pressable
            accessibilityRole="button"
            onPress={() => navigation?.navigate('About')}
            style={({ pressed }) => [
              styles.supportAction,
              { opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <View
              style={[
                styles.actionIcon,
                { backgroundColor: colors.accentSoft },
              ]}
            >
              <IconInfo size={18} color={colors.accent} />
            </View>

            <View style={styles.actionCopy}>
              <Text
                style={[
                  styles.actionTitle,
                  { color: colors.heading },
                ]}
              >
                About ShabadSetu
              </Text>

              <Text
                style={[
                  styles.actionSubtitle,
                  { color: colors.textSecondary },
                ]}
              >
                Scripture archive details and credits
              </Text>
            </View>

            <IconArrowRight size={17} color={colors.muted} />
          </Pressable>

          <Pressable
            accessibilityRole="button"
            onPress={() => navigation?.navigate('ReportBug')}
            style={({ pressed }) => [
              styles.supportAction,
              styles.supportActionLast,
              { opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <View
              style={[
                styles.actionIcon,
                { backgroundColor: colors.accentSoft },
              ]}
            >
              <IconBug size={18} color={colors.accent} />
            </View>

            <View style={styles.actionCopy}>
              <Text
                style={[
                  styles.actionTitle,
                  { color: colors.heading },
                ]}
              >
                Report a Bug
              </Text>

              <Text
                style={[
                  styles.actionSubtitle,
                  { color: colors.textSecondary },
                ]}
              >
                Share feedback or report an issue
              </Text>
            </View>

            <IconArrowRight size={17} color={colors.muted} />
          </Pressable>
        </SettingsSection>

        {/* FOOTER */}
        <Text style={[styles.footerText, { color: colors.muted }]}>
          Made with devotion · ਸ਼ਬਦ ਸੇਤੁ
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

// --------------------------------------------------
// STYLES
// --------------------------------------------------

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: SPACING.base,
    paddingTop: SPACING.lg,
    paddingBottom: 120,
    gap: SPACING.md,
  },

  // Page introduction
  pageHeader: {
    gap: 8,
    paddingBottom: SPACING.sm,
  },

  headerEyebrow: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADII.full,
  },

  headerEyebrowText: {
    fontFamily: FONTS.uiBold,
    fontSize: 9,
    letterSpacing: 0.7,
  },

  pageTitle: {
    fontFamily: FONTS.editorialSemiBold,
    fontSize: 28,
  },

  pageSubtitle: {
    fontFamily: FONTS.uiRegular,
    fontSize: 13,
    lineHeight: 20,
  },

  // Section cards
  sectionCard: {
    borderRadius: RADII.lg,
    borderWidth: 1,
    padding: SPACING.base,
    gap: SPACING.md,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    marginBottom: 2,
  },

  sectionIcon: {
    width: 40,
    height: 40,
    borderRadius: RADII.md,
    alignItems: 'center',
    justifyContent: 'center',
  },

  sectionHeadingText: {
    flex: 1,
    gap: 3,
  },

  sectionTitle: {
    fontFamily: FONTS.editorialSemiBold,
    fontSize: 17,
  },

  sectionSubtitle: {
    fontFamily: FONTS.uiRegular,
    fontSize: 11,
    lineHeight: 16,
  },

  // Setting text and rows
  innerBlock: {
    gap: SPACING.sm,
  },

  rowsGroup: {
    gap: 0,
  },

  settingRow: {
    minHeight: 75,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.md,
    paddingVertical: SPACING.md,
  },

  settingCopy: {
    flex: 1,
    gap: 4,
  },

  settingControl: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  itemTitle: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 13,
    lineHeight: 19,
  },

  itemDescription: {
    fontFamily: FONTS.uiRegular,
    fontSize: 11,
    lineHeight: 17,
  },

  bodyDescription: {
    fontFamily: FONTS.uiRegular,
    fontSize: 12,
    lineHeight: 19,
  },

  // Segmented controls
  segmentRow: {
    flexDirection: 'row',
    gap: 7,
    marginTop: 5,
  },

  fontOptionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    marginTop: 5,
  },

  speedRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    marginTop: 5,
  },

  segmentButton: {
    flex: 1,
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingHorizontal: 5,
    borderRadius: RADII.md,
    borderWidth: 1,
  },

  compactSegment: {
    minHeight: 36,
    minWidth: 49,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingHorizontal: 11,
    borderRadius: RADII.md,
    borderWidth: 1,
  },

  segmentText: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 11,
  },

  // Typography preview
  previewBox: {
    padding: SPACING.base,
    borderRadius: RADII.md,
    borderWidth: 1,
    alignItems: 'center',
    gap: SPACING.sm,
  },

  previewLabel: {
    fontFamily: FONTS.uiBold,
    fontSize: 9,
    letterSpacing: 0.8,
  },

  previewVerse: {
    fontFamily: FONTS.gurbaniRegular,
    textAlign: 'center',
  },

  previewCaption: {
    fontFamily: FONTS.uiRegular,
    fontSize: 10,
    textAlign: 'center',
  },

  // Action cards and links
  actionCard: {
    minHeight: 67,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    borderRadius: RADII.md,
    borderWidth: 1,
    padding: SPACING.md,
  },

  actionIcon: {
    width: 39,
    height: 39,
    borderRadius: RADII.md,
    alignItems: 'center',
    justifyContent: 'center',
  },

  actionCopy: {
    flex: 1,
    gap: 3,
  },

  actionTitle: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 13,
  },

  actionSubtitle: {
    fontFamily: FONTS.uiRegular,
    fontSize: 10,
    lineHeight: 15,
  },

  // Transliteration
  infoNote: {
    padding: SPACING.md,
    borderRadius: RADII.md,
  },

  infoNoteText: {
    fontFamily: FONTS.uiRegular,
    fontSize: 11,
    lineHeight: 17,
  },

  transliterationSizes: {
    gap: SPACING.md,
    paddingTop: SPACING.xs,
  },

  // About and support
  versionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.md,
    paddingBottom: SPACING.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },

  versionBadge: {
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: RADII.full,
  },

  versionBadgeText: {
    fontFamily: FONTS.uiBold,
    fontSize: 9,
    letterSpacing: 0.5,
  },

  supportAction: {
    minHeight: 67,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'transparent',
    paddingVertical: SPACING.sm,
  },

  supportActionLast: {
    borderBottomWidth: 0,
    paddingBottom: 0,
  },

  footerText: {
    fontFamily: FONTS.gurbaniMedium,
    fontSize: 12,
    textAlign: 'center',
    paddingVertical: SPACING.md,
  },
});

export default SettingsScreen;