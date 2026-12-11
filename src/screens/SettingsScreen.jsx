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
  IconBug,
  IconClock,
  IconInfo,
  IconMoon,
  IconSun,
} from '../components/Icons';
import { FONTS, GURBANI_FONT_SIZES, RADII, SPACING } from '../theme/tokens';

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

  const previewSize = GURBANI_FONT_SIZES[fontSize] || GURBANI_FONT_SIZES.medium;

  const toggleItems = [
    {
      key: 'showGurbani',
      title: 'Original Gurbani (Gurmukhi)',
      desc: 'Show the original scripture independently of transliterations and translations.',
      value: showGurbani,
      onValueChange: setShowGurbani,
    },
    {
      key: 'larivaar',
      title: 'Larivaar Mode (ਲੜੀਵਾਰ ਸਰੂਪ)',
      desc: 'Continuous unbroken Gurmukhi script as originally written in historical saroops.',
      value: larivaar,
      onValueChange: setLarivaar,
    },
    {
      key: 'englishTranslation',
      title: 'English Translations (Sant Singh Khalsa)',
      desc: 'Show English translations underneath each Gurmukhi verse line.',
      value: englishTranslation,
      onValueChange: setEnglishTranslation,
    },
    {
      key: 'punjabiTeeka',
      title: 'Punjabi Teeka (Professor Sahib Singh)',
      desc: 'Show classical Punjabi Gurmat grammar teeka and meanings.',
      value: punjabiTeeka,
      onValueChange: setPunjabiTeeka,
    },
  ];

  const transliterationItems = [
    {
      key: 'punjlish',
      title: 'English (Roman) Transliteration',
      desc: 'Romanized pronunciation guide, shown only where the local source provides it.',
      value: punjlish,
      onValueChange: setPunjlish,
    },
    {
      key: 'hindiTransliteration',
      title: 'Hindi (Devanagari) Transliteration',
      desc: 'Devanagari pronunciation guide, shown only where the local source provides it.',
      value: hindiTransliteration,
      onValueChange: setHindiTransliteration,
    },
  ];

  return (
    <SafeAreaView
      edges={['bottom']}
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.headerBlock}>
          <View
            style={[styles.badgeGold, { backgroundColor: colors.accentSoft }]}
          >
            <Text style={[styles.badgeGoldText, { color: colors.accent }]}>
              ਸੈਟਿੰਗਾਂ
            </Text>
          </View>
          <Text style={[styles.title, { color: colors.text }]}>
            Settings & Reader Preferences
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Customize your visual reading experience, translations, and script
            styles. All settings are saved automatically on your device.
          </Text>
        </View>

        {/* 1. Appearance */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.surface,
              borderColor: colors.borderSubtle,
            },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Appearance
          </Text>
          <View style={styles.fontSizeBlock}>
            <Text style={[styles.itemTitle, { color: colors.text }]}>
              Theme Mode
            </Text>
            <Text style={[styles.itemDesc, { color: colors.textSecondary }]}>
              {themePreference === 'system'
                ? `Following device theme (currently ${
                    resolvedTheme === 'dark' ? 'Dark' : 'Light'
                  })`
                : 'Choose Daylight Warm Ivory, Nighttime Sanctuary, or System default'}
            </Text>
            <View style={styles.themeSegmentRow}>
              {THEME_OPTIONS.map(opt => {
                const selected = themePreference === opt.id;
                return (
                  <Pressable
                    key={opt.id}
                    onPress={() => setTheme(opt.id)}
                    style={[
                      styles.themeSegmentBtn,
                      {
                        backgroundColor: selected
                          ? colors.primary
                          : colors.surfaceHover,
                        borderColor: selected ? colors.primary : colors.border,
                      },
                    ]}
                  >
                    {opt.id === 'light' && (
                      <IconSun
                        size={14}
                        color={selected ? colors.onPrimary : colors.accent}
                      />
                    )}
                    {opt.id === 'dark' && (
                      <IconMoon
                        size={14}
                        color={selected ? colors.onPrimary : colors.primary}
                      />
                    )}
                    <Text
                      style={[
                        styles.sizeBtnText,
                        { color: selected ? colors.onPrimary : colors.text },
                      ]}
                    >
                      {opt.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        </View>

        {/* 2. Gurbani Typography */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.surface,
              borderColor: colors.borderSubtle,
            },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Gurbani Typography
          </Text>

          <View style={styles.fontSizeBlock}>
            <Text style={[styles.itemTitle, { color: colors.text }]}>
              Gurbani Font Size
            </Text>
            <Text style={[styles.itemDesc, { color: colors.textSecondary }]}>
              Scale the Gurmukhi script for comfortable reading distance
            </Text>
            <View style={styles.sizeSegmentRow}>
              {FONT_SIZE_OPTIONS.map(sz => {
                const selected = fontSize === sz.id;
                return (
                  <Pressable
                    key={sz.id}
                    onPress={() => setFontSize(sz.id)}
                    style={[
                      styles.sizeBtn,
                      {
                        backgroundColor: selected
                          ? colors.primary
                          : colors.surfaceHover,
                        borderColor: selected ? colors.primary : colors.border,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.sizeBtnText,
                        { color: selected ? colors.onPrimary : colors.text },
                      ]}
                    >
                      {sz.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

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
              Live Typography Preview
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
          </View>
        </View>

        {/* 3. Scripture Display */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.surface,
              borderColor: colors.borderSubtle,
            },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Scripture Display
          </Text>

          <View style={styles.togglesList}>
            {toggleItems.map((item, idx) => (
              <View
                key={item.key}
                style={[
                  styles.toggleRow,
                  idx < toggleItems.length - 1 && {
                    borderBottomWidth: 1,
                    borderBottomColor: colors.borderSubtle,
                    paddingBottom: SPACING.md,
                  },
                ]}
              >
                <View style={styles.rowTextCol}>
                  <Text style={[styles.itemTitle, { color: colors.text }]}>
                    {item.title}
                  </Text>
                  <Text
                    style={[styles.itemDesc, { color: colors.textSecondary }]}
                  >
                    {item.desc}
                  </Text>
                </View>
                <Switch
                  value={item.value}
                  onValueChange={item.onValueChange}
                  trackColor={{ false: colors.border, true: colors.primary }}
                  thumbColor={
                    resolvedTheme === 'dark' ? colors.accent : '#FFFFFF'
                  }
                />
              </View>
            ))}
          </View>
        </View>

        {/* 4. Daily Spiritual Routine */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.surface,
              borderColor: colors.borderSubtle,
            },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Daily Spiritual Routine
          </Text>
          <Text style={[styles.itemDesc, { color: colors.textSecondary }]}>
            Set local reminders for Amritvela, Nitnem, Naam Simran and track
            your daily practice.
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => navigation.navigate('SpiritualRoutine')}
            style={[
              styles.routineLink,
              {
                backgroundColor: colors.surfaceHover,
                borderColor: colors.border,
              },
            ]}
          >
            <IconClock size={17} color={colors.accent} />
            <Text style={[styles.routineLinkText, { color: colors.text }]}>
              Manage reminders
            </Text>
            <IconArrowRight size={15} color={colors.accent} />
          </Pressable>
        </View>

        {/* 5. Transliteration */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.surface,
              borderColor: colors.borderSubtle,
            },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Transliteration
          </Text>

          <View style={styles.togglesList}>
            {transliterationItems.map(item => (
              <View key={item.key} style={styles.toggleRow}>
                <View style={styles.rowTextCol}>
                  <Text style={[styles.itemTitle, { color: colors.text }]}>
                    {item.title}
                  </Text>
                  <Text
                    style={[styles.itemDesc, { color: colors.textSecondary }]}
                  >
                    {item.desc}
                  </Text>
                </View>
                <Switch
                  value={item.value}
                  onValueChange={item.onValueChange}
                  trackColor={{ false: colors.border, true: colors.primary }}
                  thumbColor={
                    resolvedTheme === 'dark' ? colors.accent : '#FFFFFF'
                  }
                />
              </View>
            ))}
          </View>
          <Text style={[styles.itemDesc, { color: colors.textSecondary }]}>
            Punjabi Gurmukhi is the original scripture text. Punjabi Teeka is
            controlled separately above; it is not a transliteration.
          </Text>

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
        </View>

        {/* 5. Audio */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.surface,
              borderColor: colors.borderSubtle,
            },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Audio
          </Text>
          <View style={styles.fontSizeBlock}>
            <Text style={[styles.itemTitle, { color: colors.text }]}>
              Default Playback Speed
            </Text>
            <Text style={[styles.itemDesc, { color: colors.textSecondary }]}>
              Applied automatically to Audio Paath sessions and synchronized
              with the active player
            </Text>
            <View style={styles.sizeSegmentRow}>
              {PLAYBACK_SPEEDS.map(speed => {
                const selected = Number(audioPlaybackSpeed || 1) === speed;
                return (
                  <Pressable
                    key={speed}
                    onPress={() => setPlaybackRate(speed)}
                    style={[
                      styles.sizeBtn,
                      {
                        backgroundColor: selected
                          ? colors.primary
                          : colors.surfaceHover,
                        borderColor: selected ? colors.primary : colors.border,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.sizeBtnText,
                        { color: selected ? colors.onPrimary : colors.text },
                      ]}
                    >
                      {speed}x
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        </View>

        {/* 6. About & Support */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.surface,
              borderColor: colors.borderSubtle,
            },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            About & Support
          </Text>

          <View
            style={[
              styles.supportRow,
              { borderBottomColor: colors.borderSubtle },
            ]}
          >
            <View style={styles.rowTextCol}>
              <Text style={[styles.itemTitle, { color: colors.text }]}>
                App Version
              </Text>
              <Text style={[styles.itemDesc, { color: colors.textSecondary }]}>
                Version 1.0 (Build 0.0.1)
              </Text>
            </View>
          </View>

          <Pressable
            onPress={() => navigation?.navigate('About')}
            style={[
              styles.supportActionRow,
              { borderBottomColor: colors.borderSubtle },
            ]}
          >
            <View style={styles.supportLeft}>
              <IconInfo size={17} color={colors.accent} />
              <View style={styles.rowTextCol}>
                <Text style={[styles.itemTitle, { color: colors.text }]}>
                  About ShabadSetu
                </Text>
                <Text
                  style={[styles.itemDesc, { color: colors.textSecondary }]}
                >
                  Offline scripture archive details & credits
                </Text>
              </View>
            </View>
            <IconArrowRight size={16} color={colors.accent} />
          </Pressable>

          <Pressable
            onPress={() => navigation?.navigate('ReportBug')}
            style={styles.supportActionRowLast}
          >
            <View style={styles.supportLeft}>
              <IconBug size={17} color={colors.accent} />
              <View style={styles.rowTextCol}>
                <Text style={[styles.itemTitle, { color: colors.text }]}>
                  Report a Bug
                </Text>
                <Text
                  style={[styles.itemDesc, { color: colors.textSecondary }]}
                >
                  Share feedback or attach offline diagnostics
                </Text>
              </View>
            </View>
            <IconArrowRight size={16} color={colors.accent} />
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  scrollContent: {
    padding: SPACING.base,
    paddingBottom: 110,
    gap: SPACING.base,
  },
  headerBlock: {
    gap: SPACING.sm,
  },
  badgeGold: {
    alignSelf: 'flex-start',
    paddingHorizontal: SPACING.md,
    paddingVertical: 4,
    borderRadius: RADII.full,
  },
  badgeGoldText: {
    fontFamily: FONTS.gurbaniMedium,
    fontSize: 12,
  },
  title: {
    fontFamily: FONTS.editorialSemiBold,
    fontSize: 24,
  },
  subtitle: {
    fontFamily: FONTS.uiRegular,
    fontSize: 13,
    lineHeight: 19,
  },
  card: {
    borderRadius: RADII.lg,
    borderWidth: 1,
    padding: SPACING.base,
    gap: SPACING.md,
  },
  sectionTitle: {
    fontFamily: FONTS.editorialSemiBold,
    fontSize: 18,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: SPACING.md,
    paddingBottom: SPACING.md,
    borderBottomWidth: 1,
  },
  rowTextCol: {
    flex: 1,
    gap: 2,
  },
  itemTitle: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 14,
  },
  itemDesc: {
    fontFamily: FONTS.uiRegular,
    fontSize: 12,
    lineHeight: 18,
  },
  themeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: SPACING.md,
    paddingVertical: 8,
    borderRadius: RADII.md,
    borderWidth: 1,
  },
  themeBtnText: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 13,
  },
  fontSizeBlock: {
    gap: SPACING.sm,
  },
  sizeSegmentRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginTop: 4,
  },
  sizeBtn: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 7,
    borderRadius: RADII.md,
    borderWidth: 1,
  },
  sizeBtnText: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 12,
  },
  previewBox: {
    padding: SPACING.base,
    borderRadius: RADII.md,
    borderWidth: 1,
    alignItems: 'center',
    gap: SPACING.sm,
  },
  previewLabel: {
    fontFamily: FONTS.uiMedium,
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  previewVerse: {
    fontFamily: FONTS.gurbaniRegular,
    textAlign: 'center',
  },
  themeSegmentRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: 4,
  },
  themeSegmentBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 9,
    paddingHorizontal: SPACING.sm,
    borderRadius: RADII.md,
    borderWidth: 1,
  },
  supportRow: {
    paddingBottom: SPACING.sm,
    borderBottomWidth: 1,
  },
  supportActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.md,
    paddingVertical: SPACING.xs,
    paddingBottom: SPACING.md,
    borderBottomWidth: 1,
  },
  supportActionRowLast: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.md,
    paddingTop: SPACING.xs,
  },
  supportLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  togglesList: {
    gap: SPACING.md,
  },
  routineLink: {
    minHeight: 44,
    marginTop: SPACING.md,
    paddingHorizontal: SPACING.md,
    borderWidth: 1,
    borderRadius: RADII.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  routineLinkText: {
    flex: 1,
    fontFamily: FONTS.uiMedium,
    fontSize: 13,
  },
  transliterationSizes: {
    gap: SPACING.md,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.md,
  },
});

export default SettingsScreen;
