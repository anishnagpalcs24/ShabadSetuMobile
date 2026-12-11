import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useUserPreferences } from '../context/UserPreferencesContext';
import { IconClose, IconSearch } from './Icons';
import { FONTS, RADII, SPACING } from '../theme/tokens';

export const CORE_ROWS = [
  ['ੳ', 'ਅ', 'ੲ', 'ਸ', 'ਹ'],
  ['ਕ', 'ਖ', 'ਗ', 'ਘ', 'ਙ'],
  ['ਚ', 'ਛ', 'ਜ', 'ਝ', 'ਞ'],
  ['ਟ', 'ਠ', 'ਡ', 'ਢ', 'ਣ'],
  ['ਤ', 'ਥ', 'ਦ', 'ਧ', 'ਨ'],
  ['ਪ', 'ਫ', 'ਬ', 'ਭ', 'ਮ'],
  ['ਯ', 'ਰ', 'ਲ', 'ਵ', 'ੜ'],
];

export const PAIR_BINDI = ['ਸ਼', 'ਖ਼', 'ਗ਼', 'ਜ਼', 'ਫ਼', 'ਲ਼'];

export const MATRAS = ['ਾ', 'ਿ', 'ੀ', 'ੁ', 'ੂ', 'ੇ', 'ੈ', 'ੋ', 'ੌ', 'ੰ', 'ੱ', '਼', 'ੴ', '॥'];

const TABS = [
  { id: 'letters', label: 'ਮੁੱਖ ਅੱਖਰ (35)', subtitle: 'ਮੁੱਖ ਅੱਖਰ' },
  { id: 'matras', label: 'ਮਾਤਰਾਵਾਂ', subtitle: 'ਲਗਾਂ ਮਾਤਰਾਵਾਂ' },
  { id: 'bindi', label: 'ਪੈਰ ਬਿੰਦੀ', subtitle: 'ਪੈਰ ਬਿੰਦੀ' },
  { id: 'all', label: 'ਸਭ (All)', subtitle: 'ਸਭ' },
];

export const PunjabiKeyboard = ({
  onKeyPress,
  onBackspace,
  onClear,
  onSearch,
  onClose,
}) => {
  const { colors } = useUserPreferences();
  const [activeTab, setActiveTab] = useState('letters');

  const activeTabInfo = TABS.find((t) => t.id === activeTab) || TABS[0];

  const renderKey = (char, keyStyle) => (
    <Pressable
      key={char}
      onPress={() => onKeyPress(char)}
      style={({ pressed }) => [
        styles.keyButton,
        keyStyle,
        {
          backgroundColor: pressed ? colors.primary : colors.surfaceHover,
          borderColor: colors.border,
        },
      ]}
    >
      {({ pressed }) => (
        <Text
          style={[
            styles.keyText,
            { color: pressed ? colors.onPrimary : colors.text },
          ]}
        >
          {char}
        </Text>
      )}
    </Pressable>
  );

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
        },
      ]}
    >
      {/* Keyboard Header */}
      <View style={styles.headerRow}>
        <View style={styles.titleGroup}>
          <Text style={[styles.title, { color: colors.text }]}>
            ਗੁਰਮੁਖੀ ਕੀਬੋਰਡ
          </Text>
          <Text style={[styles.subtitle, { color: colors.muted }]}>
            — {activeTabInfo.subtitle}
          </Text>
        </View>
        <Pressable
          onPress={onClose}
          hitSlop={8}
          accessibilityLabel="Close Punjabi Keyboard"
          style={[styles.closeBtn, { backgroundColor: colors.surfaceHover }]}
        >
          <IconClose size={16} color={colors.textSecondary} />
        </Pressable>
      </View>

      {/* Tab Filter Pills */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tabsRow}
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <Pressable
              key={tab.id}
              onPress={() => setActiveTab(tab.id)}
              style={[
                styles.tabBtn,
                {
                  backgroundColor: isActive ? colors.primary : colors.surfaceHover,
                  borderColor: isActive ? colors.primary : colors.borderSubtle,
                },
              ]}
            >
              <Text
                style={[
                  styles.tabText,
                  { color: isActive ? colors.onPrimary : colors.textSecondary },
                ]}
              >
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {/* Core 35 Akhar */}
      {(activeTab === 'letters' || activeTab === 'all') && (
        <View style={styles.gridBlock}>
          {CORE_ROWS.map((row, rowIdx) => (
            <View key={rowIdx} style={styles.gridRow}>
              {row.map((char) => renderKey(char, styles.keyFlex))}
            </View>
          ))}
        </View>
      )}

      {/* Pair Bindi Characters */}
      {(activeTab === 'bindi' || activeTab === 'all') && (
        <View style={styles.gridBlock}>
          {activeTab === 'all' && (
            <Text style={[styles.sectionLabel, { color: colors.muted }]}>
              ਪੈਰ ਬਿੰਦੀ ਅੱਖਰ:
            </Text>
          )}
          <View style={styles.gridRow}>
            {PAIR_BINDI.map((char) => renderKey(char, styles.keyFlex))}
          </View>
        </View>
      )}

      {/* Laga-Matras & Sacred Signs */}
      {(activeTab === 'matras' || activeTab === 'all') && (
        <View style={styles.gridBlock}>
          {activeTab === 'all' && (
            <Text style={[styles.sectionLabel, { color: colors.muted }]}>
              ਲਗਾਂ ਮਾਤਰਾਵਾਂ:
            </Text>
          )}
          <View style={styles.gridRowCompact}>
            {MATRAS.slice(0, 7).map((char) => renderKey(char, styles.keyFlex))}
          </View>
          <View style={styles.gridRowCompact}>
            {MATRAS.slice(7, 14).map((char) => renderKey(char, styles.keyFlex))}
          </View>
        </View>
      )}

      {/* Bottom Action Bar */}
      <View style={[styles.bottomBar, { borderTopColor: colors.borderSubtle }]}>
        <Pressable
          onPress={() =>
            setActiveTab((prev) => (prev === 'letters' ? 'matras' : 'letters'))
          }
          style={[
            styles.actionBtn,
            { backgroundColor: colors.surfaceHover, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.actionBtnText, { color: colors.text }]}>
            {activeTab === 'letters' ? 'ਾ ਿ ਮਾਤਰਾ' : 'ੳ ਅ ਅੱਖਰ'}
          </Text>
        </Pressable>

        <Pressable
          onPress={() => onKeyPress(' ')}
          style={[
            styles.spaceBtn,
            { backgroundColor: colors.surfaceHover, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.actionBtnText, { color: colors.text }]}>
            ਖਾਲੀ ਥਾਂ (Space)
          </Text>
        </Pressable>

        <Pressable
          onPress={onBackspace}
          style={[
            styles.actionBtn,
            { backgroundColor: colors.surfaceHover, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.actionBtnText, { color: colors.text }]}>
            ⌫ ਮਿਟਾਓ
          </Text>
        </Pressable>

        <Pressable
          onPress={onClear}
          style={[
            styles.actionBtn,
            {
              backgroundColor: colors.surfaceHover,
              borderColor: colors.borderSubtle,
            },
          ]}
        >
          <Text style={[styles.actionBtnText, { color: colors.error }]}>
            ਸਾਫ਼
          </Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Search Gurbani"
          onPress={onSearch}
          style={[
            styles.searchBtn,
            { backgroundColor: colors.primary, borderColor: colors.primary },
          ]}
        >
          <IconSearch size={15} color={colors.onPrimary} />
          <Text style={[styles.searchBtnText, { color: colors.onPrimary }]}>
            Search
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: RADII.lg,
    padding: SPACING.md,
    marginTop: SPACING.xs,
    gap: SPACING.sm,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  titleGroup: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: SPACING.xs,
  },
  title: {
    fontFamily: FONTS.gurbaniBold,
    fontSize: 15,
  },
  subtitle: {
    fontFamily: FONTS.gurbaniRegular,
    fontSize: 12,
  },
  closeBtn: {
    width: 30,
    height: 30,
    borderRadius: RADII.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabsRow: {
    gap: SPACING.sm,
    paddingVertical: 2,
  },
  tabBtn: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    borderRadius: RADII.full,
    borderWidth: 1,
  },
  tabText: {
    fontFamily: FONTS.gurbaniMedium,
    fontSize: 12,
  },
  gridBlock: {
    gap: 5,
  },
  sectionLabel: {
    fontFamily: FONTS.gurbaniMedium,
    fontSize: 12,
    marginBottom: 2,
  },
  gridRow: {
    flexDirection: 'row',
    gap: 5,
  },
  gridRowCompact: {
    flexDirection: 'row',
    gap: 4,
  },
  keyButton: {
    height: 40,
    borderRadius: RADII.sm,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  keyFlex: {
    flex: 1,
  },
  keyText: {
    fontFamily: FONTS.gurbaniMedium,
    fontSize: 19,
  },
  bottomBar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
  },
  actionBtn: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 8,
    borderRadius: RADII.sm,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  spaceBtn: {
    flex: 1,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 8,
    borderRadius: RADII.sm,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionBtnText: {
    fontFamily: FONTS.gurbaniMedium,
    fontSize: 12,
  },
  searchBtn: {
    minHeight: 34,
    paddingHorizontal: SPACING.sm,
    borderRadius: RADII.sm,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  searchBtnText: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 11,
  },
});

export default PunjabiKeyboard;
