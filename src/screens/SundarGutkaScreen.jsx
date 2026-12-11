import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useUserPreferences } from '../context/UserPreferencesContext';
import { BUNDLED_BANIS_META } from '../data/nitnem';
import {
  IconArrowLeft,
  IconChevronRight,
  IconLayers,
  IconSearch,
} from '../components/Icons';
import { FONTS, RADII, SPACING } from '../theme/tokens';

const CATEGORIES = ['All', 'Nitnem', 'Stotras', 'Savaiye', 'Other'];

export const SundarGutkaScreen = ({ navigation }) => {
  const { colors } = useUserPreferences();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredBanis = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BUNDLED_BANIS_META.filter((bani) => {
      const matchesCat =
        activeCategory === 'All' ||
        (bani.categories && bani.categories.includes(activeCategory));
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        bani.english.toLowerCase().includes(q) ||
        bani.name.toLowerCase().includes(q) ||
        (bani.author && bani.author.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, activeCategory]);

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      <View
        style={[
          styles.topBar,
          {
            backgroundColor: colors.surface,
            borderBottomColor: colors.border,
          },
        ]}
      >
        <Pressable
          onPress={() => navigation.navigate('Nitnem', { screen: 'Nitnem' })}
          style={[styles.backBtn, { borderColor: colors.border }]}
        >
          <IconArrowLeft size={16} color={colors.primary} />
          <Text style={[styles.backText, { color: colors.primary }]}>
            Daily Nitnem
          </Text>
        </Pressable>
        <Pressable
          onPress={() =>
            navigation.navigate('BaniReader', {
              baniId: 8,
              fromSundarGutka: true,
            })
          }
          style={[styles.sukhmaniBtn, { backgroundColor: colors.primary }]}
        >
          <Text style={[styles.sukhmaniBtnText, { color: colors.onPrimary }]}>
            Sukhmani Sahib →
          </Text>
        </Pressable>
      </View>

      <FlatList
        data={filteredBanis}
        numColumns={2}
        columnWrapperStyle={styles.gridRow}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.headerBlock}>
            <View style={styles.titleRow}>
              <IconLayers size={24} color={colors.accent} />
              <View style={{ flex: 1 }}>
                <Text style={[styles.title, { color: colors.heading }]}>
                  Sundar Gutka
                </Text>
                <Text
                  style={[styles.subtitle, { color: colors.textSecondary }]}
                >
                  Explore revered Sikh compositions, from daily Nitnem to other
                  Banis. Choose one to read at your own pace.
                </Text>
              </View>
            </View>

            <View
              style={[
                styles.searchWrap,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                },
              ]}
            >
              <IconSearch size={16} color={colors.muted} />
              <TextInput
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Search Bani..."
                placeholderTextColor={colors.muted}
                style={[styles.searchInput, { color: colors.text }]}
              />
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.tabsRow}
            >
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <Pressable
                    key={cat}
                    onPress={() => setActiveCategory(cat)}
                    style={[
                      styles.catPill,
                      {
                        backgroundColor: active
                          ? colors.primary
                          : colors.surfaceHover,
                        borderColor: active ? 'transparent' : colors.border,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.catText,
                        { color: active ? colors.onPrimary : colors.text },
                      ]}
                    >
                      {cat}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>

            <View
              style={[
                styles.resultMeta,
                { borderTopColor: colors.borderSubtle },
              ]}
            >
              <Text style={[styles.resultCount, { color: colors.text }]}>
                {filteredBanis.length}{' '}
                {filteredBanis.length === 1 ? 'Bani' : 'Banis'}
              </Text>
              <Text style={[styles.resultHint, { color: colors.muted }]}>
                Tap a card to read
              </Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View
            style={[
              styles.emptyState,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
              },
            ]}
          >
            <Text style={[styles.emptyTitle, { color: colors.text }]}>
              No Banis found
            </Text>
            <Text style={[styles.emptyMessage, { color: colors.textSecondary }]}>
              Try a different search or category.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Read ${item.english}`}
            onPress={() =>
              navigation.navigate('BaniReader', {
                baniId: item.id,
                fromSundarGutka: true,
              })
            }
            style={({ pressed }) => [
              styles.baniCard,
              {
                backgroundColor: colors.surface,
                borderColor: pressed ? colors.accent : colors.border,
                opacity: pressed ? 0.88 : 1,
              },
            ]}
          >
            <View style={styles.baniCardTop}>
              <View
                style={[
                  styles.baniTypePill,
                  { backgroundColor: colors.accentSoft },
                ]}
              >
                <Text style={[styles.baniTypeText, { color: colors.accent }]}>
                  {item.isCoreNitnem ? 'NITNEM' : 'COLLECTION'}
                </Text>
              </View>
              <IconChevronRight size={16} color={colors.muted} />
            </View>
            <View style={styles.baniTextWrap}>
              <Text
                numberOfLines={2}
                style={[styles.baniGurmukhi, { color: colors.text }]}
              >
                {item.name}
              </Text>
              <Text
                numberOfLines={2}
                style={[styles.baniEnglish, { color: colors.textSecondary }]}
              >
                {item.english}
              </Text>
            </View>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderRadius: RADII.sm,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  backText: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 12.5,
  },
  sukhmaniBtn: {
    borderRadius: RADII.sm,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  sukhmaniBtnText: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 12.5,
  },
  listContent: {
    paddingHorizontal: SPACING.base,
    paddingTop: SPACING.base,
    paddingBottom: SPACING.xxxl,
  },
  gridRow: {
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  headerBlock: {
    marginBottom: SPACING.sm,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: SPACING.md,
  },
  title: {
    fontFamily: FONTS.editorialSemiBold,
    fontSize: 22,
  },
  subtitle: {
    fontFamily: FONTS.uiRegular,
    fontSize: 13,
    marginTop: 2,
  },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderRadius: RADII.full,
    paddingHorizontal: 14,
    height: 40,
    marginBottom: SPACING.md,
  },
  searchInput: {
    flex: 1,
    fontFamily: FONTS.uiRegular,
    fontSize: 14,
    paddingVertical: 0,
  },
  tabsRow: {
    gap: 8,
    paddingBottom: 4,
  },
  catPill: {
    borderWidth: 1,
    borderRadius: RADII.full,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  catText: {
    fontFamily: FONTS.uiMedium,
    fontSize: 12.5,
  },
  baniRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  baniTextWrap: {
    gap: 4,
  },
  resultMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: SPACING.md,
    paddingTop: SPACING.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  resultCount: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 12,
  },
  resultHint: {
    fontFamily: FONTS.uiRegular,
    fontSize: 11,
  },
  emptyState: {
    borderWidth: 1,
    borderRadius: RADII.lg,
    padding: SPACING.xl,
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  emptyTitle: {
    fontFamily: FONTS.editorialSemiBold,
    fontSize: 17,
  },
  emptyMessage: {
    fontFamily: FONTS.uiRegular,
    fontSize: 13,
    marginTop: SPACING.xs,
    textAlign: 'center',
  },
  baniCard: {
    flex: 1,
    minHeight: 142,
    justifyContent: 'space-between',
    gap: SPACING.md,
    borderWidth: 1,
    borderRadius: RADII.lg,
    padding: SPACING.md,
    elevation: 1,
  },
  baniCardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  baniTypePill: {
    borderRadius: RADII.full,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
  },
  baniTypeText: {
    fontFamily: FONTS.uiBold,
    fontSize: 9,
    letterSpacing: 0.45,
  },
  baniGurmukhi: {
    fontFamily: FONTS.gurbaniSemiBold,
    fontSize: 16,
    lineHeight: 24,
  },
  baniEnglish: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 12,
    lineHeight: 17,
  },
});

export default SundarGutkaScreen;
