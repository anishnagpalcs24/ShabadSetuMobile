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
import { useUserPreferences } from '../context/UserPreferencesContext';
import { IconClose, IconSettings } from './Icons';
import { TransliterationFontSizeControl } from './TransliterationFontSizeControl';
import { FONTS, RADII, SPACING } from '../theme/tokens';

const FONT_SIZE_OPTIONS = [
  { id: 'small', label: 'Small' },
  { id: 'medium', label: 'Medium' },
  { id: 'large', label: 'Large' },
  { id: 'xlarge', label: 'Extra' },
];

export const ReaderSettingsSheet = ({ visible, onClose }) => {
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

  const toggleItems = [
    {
      key: 'gurbani',
      label: 'Original Gurbani (Gurmukhi)',
      value: showGurbani,
      onChange: setShowGurbani,
    },
    {
      key: 'punjlish',
      label: 'English (Roman) Transliteration',
      value: punjlish,
      onChange: setPunjlish,
    },
    {
      key: 'hindi',
      label: 'Hindi Transliteration (हिंदी / देवनागरी)',
      value: hindiTransliteration,
      onChange: setHindiTransliteration,
    },
    {
      key: 'english',
      label: 'English Translation',
      value: englishTranslation,
      onChange: setEnglishTranslation,
    },
    {
      key: 'teeka',
      label: 'Punjabi Teeka (ਪੰਜਾਬੀ ਟੀਕਾ)',
      value: punjabiTeeka,
      onChange: setPunjabiTeeka,
    },
    {
      key: 'larivaar',
      label: 'ਲੜੀਵਾਰ ਸਰੂਪ (Larivaar Script)',
      value: larivaar,
      onChange: setLarivaar,
    },
  ];

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={[styles.backdrop, { backgroundColor: colors.modalBackdrop }]}>
        <Pressable style={styles.backdropTouch} onPress={onClose} />
        <View
          style={[
            styles.sheet,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
            },
          ]}
        >
          {/* Header */}
          <View
            style={[styles.header, { borderBottomColor: colors.borderSubtle }]}
          >
            <View style={styles.headerLeft}>
              <View
                style={[
                  styles.iconCircle,
                  { backgroundColor: colors.accentSoft },
                ]}
              >
                <IconSettings size={18} color={colors.accent} />
              </View>
              <View>
                <Text style={[styles.title, { color: colors.text }]}>
                  ਸੈਟਿੰਗਜ਼ • Settings
                </Text>
                <Text
                  style={[styles.subtitle, { color: colors.textSecondary }]}
                >
                  Reader Display & Typography
                </Text>
              </View>
            </View>
            <Pressable
              onPress={onClose}
              hitSlop={10}
              accessibilityLabel="Close Settings"
            >
              <IconClose size={20} color={colors.textSecondary} />
            </Pressable>
          </View>

          <ScrollView contentContainerStyle={styles.body}>
            <Text style={[styles.sectionLabel, { color: colors.muted }]}>
              TYPOGRAPHY & APPEARANCE
            </Text>

            <View style={styles.fontSizeSection}>
              <Text style={[styles.fieldLabel, { color: colors.text }]}>
                Gurmukhi Font Size
              </Text>
              <View style={[styles.segmented, { borderColor: colors.border }]}>
                {FONT_SIZE_OPTIONS.map(opt => {
                  const active = fontSize === opt.id;
                  return (
                    <Pressable
                      key={opt.id}
                      onPress={() => setFontSize(opt.id)}
                      style={[
                        styles.segmentBtn,
                        {
                          backgroundColor: active
                            ? colors.primary
                            : colors.surface,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.segmentText,
                          {
                            color: active ? colors.onPrimary : colors.text,
                            fontFamily: active ? FONTS.uiBold : FONTS.uiMedium,
                          },
                        ]}
                      >
                        {opt.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            <View
              style={[
                styles.toggleRow,
                {
                  backgroundColor: colors.surfaceHover,
                  borderColor: colors.border,
                  marginBottom: SPACING.lg,
                },
              ]}
            >
              <Text style={[styles.toggleLabel, { color: colors.text }]}>
                Dark Sanctuary Theme
              </Text>
              <Switch
                value={isDark}
                onValueChange={toggleTheme}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor={isDark ? colors.onPrimary : colors.surface}
              />
            </View>

            <Text style={[styles.sectionLabel, { color: colors.muted }]}>
              SCRIPTURE DISPLAY OPTIONS
            </Text>

            <View style={styles.togglesList}>
              {toggleItems.map(item => (
                <Pressable
                  key={item.key}
                  onPress={() => item.onChange(!item.value)}
                  style={[
                    styles.toggleRow,
                    {
                      backgroundColor: item.value
                        ? colors.accentSoft
                        : colors.surface,
                      borderColor: colors.border,
                    },
                  ]}
                >
                  <Text style={[styles.toggleLabel, { color: colors.text }]}>
                    {item.label}
                  </Text>
                  <Switch
                    value={Boolean(item.value)}
                    onValueChange={item.onChange}
                    trackColor={{ false: colors.border, true: colors.primary }}
                    thumbColor={item.value ? colors.onPrimary : colors.surface}
                  />
                </Pressable>
              ))}
            </View>
            <View style={styles.transliterationSizes}>
              <TransliterationFontSizeControl
                label="English (Roman) Transliteration"
                value={punjlishFontSizeId}
                onChange={setPunjlishFontSize}
                colors={colors}
              />
              <TransliterationFontSizeControl
                label="Hindi (Devanagari) Transliteration"
                value={hindiTransliterationFontSizeId}
                onChange={setHindiTransliterationFontSize}
                colors={colors}
              />
            </View>
          </ScrollView>

          <View
            style={[styles.footer, { borderTopColor: colors.borderSubtle }]}
          >
            <Pressable
              onPress={onClose}
              style={[styles.applyBtn, { backgroundColor: colors.primary }]}
            >
              <Text style={[styles.applyText, { color: colors.onPrimary }]}>
                Apply & Close
              </Text>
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
    maxHeight: '85%',
    borderTopLeftRadius: RADII.xl,
    borderTopRightRadius: RADII.xl,
    borderWidth: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.base,
    borderBottomWidth: 1,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: FONTS.editorialSemiBold,
    fontSize: 16,
  },
  subtitle: {
    fontFamily: FONTS.uiRegular,
    fontSize: 12,
  },
  body: {
    padding: SPACING.lg,
  },
  sectionLabel: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 11,
    letterSpacing: 0.6,
    marginBottom: SPACING.sm,
  },
  fontSizeSection: {
    marginBottom: SPACING.base,
  },
  fieldLabel: {
    fontFamily: FONTS.uiMedium,
    fontSize: 14,
    marginBottom: SPACING.sm,
  },
  segmented: {
    flexDirection: 'row',
    borderWidth: 1,
    borderRadius: RADII.sm,
    overflow: 'hidden',
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
  },
  segmentText: {
    fontSize: 12,
  },
  togglesList: {
    gap: 10,
  },
  transliterationSizes: {
    gap: SPACING.md,
    marginTop: SPACING.lg,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: 10,
    gap: 10,
  },
  toggleLabel: {
    flex: 1,
    fontFamily: FONTS.uiMedium,
    fontSize: 14,
  },
  footer: {
    padding: SPACING.base,
    borderTopWidth: 1,
  },
  applyBtn: {
    paddingVertical: 12,
    borderRadius: RADII.md,
    alignItems: 'center',
  },
  applyText: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 14,
  },
});

export default ReaderSettingsSheet;
