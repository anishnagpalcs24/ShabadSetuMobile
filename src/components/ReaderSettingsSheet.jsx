import React from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useUserPreferences } from '../context/UserPreferencesContext';
import { IconClose, IconSettings, IconSun, IconMoon } from './Icons';
import { TransliterationFontSizeControl } from './TransliterationFontSizeControl';
import {
  FONTS,
  GURBANI_FONT_SIZES,
  RADII,
  SPACING,
} from '../theme/tokens';

const FONT_SIZE_OPTIONS = [
  { id: 'small', label: 'Small' },
  { id: 'medium', label: 'Medium' },
  { id: 'large', label: 'Large' },
  { id: 'xlarge', label: 'Extra' },
];

const PreferenceSwitchRow = ({
  label,
  description,
  value,
  onChange,
  colors,
  isDark,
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
      <Text style={[styles.settingTitle, { color: colors.text }]}>
        {label}
      </Text>
      {!!description && (
        <Text
          style={[
            styles.settingDescription,
            { color: colors.textSecondary },
          ]}
        >
          {description}
        </Text>
      )}
    </View>

    <Switch
      value={Boolean(value)}
      onValueChange={onChange}
      trackColor={{ false: colors.border, true: colors.primary }}
      thumbColor={value ? colors.onPrimary : isDark ? colors.textSecondary : '#FFFFFF'}
      ios_backgroundColor={colors.border}
    />
  </View>
);

const SectionHeading = ({ title, description, colors }) => (
  <View style={styles.sectionHeading}>
    <Text style={[styles.sectionTitle, { color: colors.heading }]}>
      {title}
    </Text>
    {!!description && (
      <Text
        style={[
          styles.sectionDescription,
          { color: colors.textSecondary },
        ]}
      >
        {description}
      </Text>
    )}
  </View>
);

export const ReaderSettingsSheet = ({ visible, onClose }) => {
  const insets = useSafeAreaInsets();

  const {
    colors,
    isDark,
    toggleTheme,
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

  const previewSize =
    GURBANI_FONT_SIZES[fontSize] || GURBANI_FONT_SIZES.medium;

  const scriptureOptions = [
    {
      key: 'gurbani',
      label: 'Original Gurbani (Gurmukhi)',
      description: 'Display the original scripture text.',
      value: showGurbani,
      onChange: setShowGurbani,
    },
    {
      key: 'english',
      label: 'English Translation',
      description: 'Show the available English meaning below each verse.',
      value: englishTranslation,
      onChange: setEnglishTranslation,
    },
    {
      key: 'teeka',
      label: 'Punjabi Teeka (ਪੰਜਾਬੀ ਟੀਕਾ)',
      description: 'Show the available Punjabi explanation and meaning.',
      value: punjabiTeeka,
      onChange: setPunjabiTeeka,
    },
    {
      key: 'larivaar',
      label: 'Larivaar Script (ਲੜੀਵਾਰ ਸਰੂਪ)',
      description: 'Display Gurmukhi words continuously without spaces.',
      value: larivaar,
      onChange: setLarivaar,
    },
  ];

  const transliterationOptions = [
    {
      key: 'roman',
      label: 'English (Roman) Transliteration',
      description: 'Show Romanized pronunciation where available.',
      value: punjlish,
      onChange: setPunjlish,
    },
    {
      key: 'hindi',
      label: 'Hindi (Devanagari) Transliteration',
      description: 'Show Devanagari pronunciation where available.',
      value: hindiTransliteration,
      onChange: setHindiTransliteration,
    },
  ];

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View
        style={[
          styles.backdrop,
          { backgroundColor: colors.modalBackdrop },
        ]}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close reader settings"
          style={styles.backdropTouch}
          onPress={onClose}
        />

        <View
          style={[
            styles.sheet,
            {
              backgroundColor: colors.background,
              borderColor: colors.border,
              paddingBottom: Math.max(insets.bottom, SPACING.md),
            },
          ]}
        >
          <View
            style={[styles.handle, { backgroundColor: colors.border }]}
          />

          {/* Header */}
          <View
            style={[
              styles.header,
              { borderBottomColor: colors.borderSubtle },
            ]}
          >
            <View style={styles.headerLeft}>
              <View
                style={[
                  styles.headerIcon,
                  { backgroundColor: colors.accentSoft },
                ]}
              >
                <IconSettings size={19} color={colors.accent} />
              </View>

              <View style={styles.headerText}>
                <Text style={[styles.title, { color: colors.heading }]}>
                  ਸੈਟਿੰਗਜ਼ · Reader Settings
                </Text>
                <Text
                  style={[
                    styles.subtitle,
                    { color: colors.textSecondary },
                  ]}
                >
                  Personalize your Gurbani reading
                </Text>
              </View>
            </View>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Close settings"
              onPress={onClose}
              hitSlop={10}
              style={[
                styles.closeButton,
                { backgroundColor: colors.surfaceHover },
              ]}
            >
              <IconClose size={19} color={colors.textSecondary} />
            </Pressable>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.body}
          >
            {/* Typography and appearance */}
            <View
              style={[
                styles.sectionCard,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                },
              ]}
            >
              <SectionHeading
                title="Typography & Appearance"
                description="Set the reading style that feels right for you."
                colors={colors}
              />

              <View style={styles.block}>
                <Text style={[styles.fieldLabel, { color: colors.text }]}>
                  Gurbani font size
                </Text>

                <View style={styles.fontSizeRow}>
                  {FONT_SIZE_OPTIONS.map(option => {
                    const selected = fontSize === option.id;

                    return (
                      <Pressable
                        key={option.id}
                        accessibilityRole="button"
                        accessibilityState={{ selected }}
                        onPress={() => setFontSize(option.id)}
                        style={[
                          styles.fontSizeButton,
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
                        <Text
                          style={[
                            styles.fontSizeButtonText,
                            {
                              color: selected
                                ? colors.onPrimary
                                : colors.textSecondary,
                            },
                          ]}
                        >
                          {option.label}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              </View>

              {/* Live preview */}
              <View
                style={[
                  styles.previewCard,
                  {
                    backgroundColor: colors.surfaceHover,
                    borderColor: colors.borderSubtle,
                  },
                ]}
              >
                <View style={styles.previewTopRow}>
                  <Text style={[styles.previewLabel, { color: colors.muted }]}>
                    LIVE PREVIEW
                  </Text>
                  <Text style={[styles.previewSize, { color: colors.accent }]}>
                    {FONT_SIZE_OPTIONS.find(item => item.id === fontSize)?.label || 'Medium'}
                  </Text>
                </View>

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

              {/* Theme toggle */}
              <View
                style={[
                  styles.themeRow,
                  {
                    backgroundColor: colors.surfaceHover,
                    borderColor: colors.border,
                  },
                ]}
              >
                <View
                  style={[
                    styles.themeIcon,
                    { backgroundColor: colors.accentSoft },
                  ]}
                >
                  {isDark ? (
                    <IconMoon size={18} color={colors.accent} />
                  ) : (
                    <IconSun size={18} color={colors.accent} />
                  )}
                </View>

                <View style={styles.themeCopy}>
                  <Text style={[styles.settingTitle, { color: colors.text }]}>
                    Dark Sanctuary Theme
                  </Text>
                  <Text
                    style={[
                      styles.settingDescription,
                      { color: colors.textSecondary },
                    ]}
                  >
                    {isDark ? 'Dark appearance is active' : 'Light appearance is active'}
                  </Text>
                </View>

                <Switch
                  value={isDark}
                  onValueChange={toggleTheme}
                  trackColor={{
                    false: colors.border,
                    true: colors.primary,
                  }}
                  thumbColor={isDark ? colors.onPrimary : '#FFFFFF'}
                  ios_backgroundColor={colors.border}
                />
              </View>
            </View>

            {/* Scripture display */}
            <View
              style={[
                styles.sectionCard,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                },
              ]}
            >
              <SectionHeading
                title="Scripture Display"
                description="Choose which text and explanations appear in the reader."
                colors={colors}
              />

              <View style={styles.settingsList}>
                {scriptureOptions.map((item, index) => (
                  <PreferenceSwitchRow
                    key={item.key}
                    label={item.label}
                    description={item.description}
                    value={item.value}
                    onChange={item.onChange}
                    colors={colors}
                    isDark={isDark}
                    last={index === scriptureOptions.length - 1}
                  />
                ))}
              </View>
            </View>

            {/* Transliteration */}
            <View
              style={[
                styles.sectionCard,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                },
              ]}
            >
              <SectionHeading
                title="Transliteration"
                description="Display pronunciation guides alongside original Gurbani."
                colors={colors}
              />

              <View style={styles.settingsList}>
                {transliterationOptions.map((item, index) => (
                  <PreferenceSwitchRow
                    key={item.key}
                    label={item.label}
                    description={item.description}
                    value={item.value}
                    onChange={item.onChange}
                    colors={colors}
                    isDark={isDark}
                    last={index === transliterationOptions.length - 1}
                  />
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
                  Gurmukhi is the original scripture. Punjabi Teeka is a
                  separate explanation, not a transliteration.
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
            </View>
          </ScrollView>

          {/* Footer */}
          <View
            style={[
              styles.footer,
              { borderTopColor: colors.borderSubtle },
            ]}
          >
            <Pressable
              accessibilityRole="button"
              onPress={onClose}
              style={({ pressed }) => [
                styles.applyButton,
                {
                  backgroundColor: colors.primary,
                  opacity: pressed ? 0.85 : 1,
                },
              ]}
            >
              <Text style={[styles.applyText, { color: colors.onPrimary }]}>
                Done
              </Text>
              <IconClose size={16} color={colors.onPrimary} />
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
  },

  backdropTouch: {
    flex: 1,
  },

  sheet: {
    maxHeight: '91%',
    borderTopLeftRadius: RADII.xl,
    borderTopRightRadius: RADII.xl,
    borderWidth: 1,
    overflow: 'hidden',
  },

  handle: {
    width: 38,
    height: 4,
    borderRadius: RADII.full,
    alignSelf: 'center',
    marginTop: 9,
    marginBottom: 4,
  },

  header: {
    minHeight: 72,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },

  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    flex: 1,
  },

  headerIcon: {
    width: 42,
    height: 42,
    borderRadius: RADII.md,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerText: {
    flex: 1,
    gap: 3,
  },

  title: {
    fontFamily: FONTS.editorialSemiBold,
    fontSize: 17,
  },

  subtitle: {
    fontFamily: FONTS.uiRegular,
    fontSize: 11,
  },

  closeButton: {
    width: 36,
    height: 36,
    borderRadius: RADII.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: SPACING.sm,
  },

  body: {
    padding: SPACING.md,
    paddingBottom: SPACING.xl,
    gap: SPACING.md,
  },

  sectionCard: {
    borderWidth: 1,
    borderRadius: RADII.lg,
    padding: SPACING.md,
    gap: SPACING.md,
  },

  sectionHeading: {
    gap: 4,
  },

  sectionTitle: {
    fontFamily: FONTS.editorialSemiBold,
    fontSize: 16,
  },

  sectionDescription: {
    fontFamily: FONTS.uiRegular,
    fontSize: 11,
    lineHeight: 16,
  },

  block: {
    gap: SPACING.sm,
  },

  fieldLabel: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 13,
  },

  fontSizeRow: {
    flexDirection: 'row',
    gap: 6,
  },

  fontSizeButton: {
    flex: 1,
    minHeight: 38,
    paddingHorizontal: 4,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderRadius: RADII.md,
  },

  fontSizeButtonText: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 10,
  },

  previewCard: {
    borderWidth: 1,
    borderRadius: RADII.md,
    padding: SPACING.md,
    alignItems: 'center',
    gap: SPACING.sm,
  },

  previewTopRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  previewLabel: {
    fontFamily: FONTS.uiBold,
    fontSize: 9,
    letterSpacing: 0.8,
  },

  previewSize: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 10,
  },

  previewVerse: {
    fontFamily: FONTS.gurbaniRegular,
    textAlign: 'center',
  },

  themeRow: {
    minHeight: 66,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderWidth: 1,
    borderRadius: RADII.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },

  themeIcon: {
    width: 36,
    height: 36,
    borderRadius: RADII.md,
    alignItems: 'center',
    justifyContent: 'center',
  },

  themeCopy: {
    flex: 1,
    gap: 3,
  },

  settingRow: {
    minHeight: 68,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.md,
    gap: SPACING.md,
  },

  settingCopy: {
    flex: 1,
    gap: 4,
  },

  settingTitle: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 12,
    lineHeight: 18,
  },

  settingDescription: {
    fontFamily: FONTS.uiRegular,
    fontSize: 10,
    lineHeight: 15,
  },

  settingsList: {
    gap: 0,
  },

  infoNote: {
    padding: SPACING.md,
    borderRadius: RADII.md,
  },

  infoNoteText: {
    fontFamily: FONTS.uiRegular,
    fontSize: 10,
    lineHeight: 16,
  },

  transliterationSizes: {
    gap: SPACING.md,
    marginTop: SPACING.xs,
  },

  footer: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.md,
    borderTopWidth: StyleSheet.hairlineWidth,
  },

  applyButton: {
    minHeight: 46,
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
  },

  applyText: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 13,
  },
});

export default ReaderSettingsSheet;