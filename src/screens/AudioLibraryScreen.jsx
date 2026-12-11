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
import { useAudioPlayer } from '../context/AudioPlayerContext';
import { formatAudioTime } from '../utils/audioFormatters';
import { EmptyState } from '../components/StateViews';
import { LiveKirtanCard } from '../components/LiveKirtanCard';
import {
  IconClose,
  IconHeadphones,
  IconPause,
  IconPlay,
  IconSearch,
} from '../components/Icons';
import { FONTS, RADII, SPACING } from '../theme/tokens';

const CATEGORIES = ['All Banis', 'Nitnem', 'Bani', 'Other'];

const NITNEM_SLUGS = [
  'japji-sahib',
  'jaap-sahib',
  'tav-prasad-savaiye',
  'chaupai-sahib',
  'anand-sahib',
  'rehras-sahib',
  'kirtan-sohila',
];

const BANI_SLUGS = ['sukhmani-sahib', 'mool-mantar', 'asa-ki-vaar'];

export const AudioLibraryScreen = () => {
  const { colors } = useUserPreferences();
  const {
    playlist,
    catalogError,
    currentTrack,
    isPlaying,
    playTrack,
    togglePlayPause,
  } = useAudioPlayer();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Banis');

  const categorizedBanis = useMemo(
    () =>
      (playlist || []).map(b => {
        let cat = 'Other';
        if (NITNEM_SLUGS.includes(b.slug)) {
          cat = 'Nitnem';
        } else if (BANI_SLUGS.includes(b.slug)) {
          cat = 'Bani';
        }
        return { ...b, categoryType: cat };
      }),
    [playlist],
  );

  const filteredBanis = useMemo(() => {
    let result = categorizedBanis;
    if (selectedCategory !== 'All Banis') {
      result = result.filter(b => b.categoryType === selectedCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      result = result.filter(
        b =>
          b.english_name?.toLowerCase().includes(q) ||
          b.punjabi_name?.toLowerCase().includes(q) ||
          b.title?.toLowerCase().includes(q) ||
          b.gurmukhi_title?.toLowerCase().includes(q) ||
          b.description?.toLowerCase().includes(q),
      );
    }
    return result;
  }, [categorizedBanis, selectedCategory, searchQuery]);

  const handlePlayToggle = bani => {
    if (!bani?.is_available) return;
    if (currentTrack?.slug === bani.slug) {
      togglePlayPause();
    } else {
      playTrack(bani);
    }
  };

  const renderHeader = () => (
    <View style={styles.listHeader}>
      <LiveKirtanCard colors={colors} />
      <View style={styles.headerBlock}>
        <View
          style={[
            styles.badgeGold,
            { backgroundColor: colors.accentSoft, borderColor: colors.accent },
          ]}
        >
          <IconHeadphones size={13} color={colors.accent} />
          <Text style={[styles.badgeGoldText, { color: colors.primary }]}>
            ਆਡੀਓ ਪਾਠ • Audio Paath
          </Text>
        </View>

        <Text style={[styles.title, { color: colors.heading }]}>
          Audio Paath
        </Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Listen to Gurbani with peace, native background playback, and focus.
        </Text>

        {Boolean(catalogError) && (
          <Text style={[styles.networkError, { color: colors.error }]}>
            {catalogError}
          </Text>
        )}

        {/* Search Box */}
        <View
          style={[
            styles.searchBar,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <IconSearch size={17} color={colors.muted} />
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search Bani (Japji Sahib, ਸੁਖਮਨੀ...)"
            placeholderTextColor={colors.muted}
            style={[styles.searchInput, { color: colors.text }]}
          />
          {Boolean(searchQuery) && (
            <Pressable onPress={() => setSearchQuery('')} hitSlop={8}>
              <IconClose size={15} color={colors.muted} />
            </Pressable>
          )}
        </View>

        {/* Category Filter Pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesRow}
        >
          {CATEGORIES.map(cat => {
            const active = selectedCategory === cat;
            return (
              <Pressable
                key={cat}
                onPress={() => setSelectedCategory(cat)}
                style={[
                  styles.catPill,
                  {
                    backgroundColor: active ? colors.primary : colors.surface,
                    borderColor: active ? colors.primary : colors.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.catPillText,
                    { color: active ? colors.onPrimary : colors.textSecondary },
                  ]}
                >
                  {cat}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>
    </View>
  );

  const renderItem = ({ item }) => {
    const isActiveTrack = currentTrack?.slug === item.slug;
    const isTrackPlaying = isActiveTrack && isPlaying;

    return (
      <Pressable
        testID={`audio-track-${item.slug}`}
        onPress={() => handlePlayToggle(item)}
        style={({ pressed }) => [
          styles.card,
          {
            backgroundColor: colors.surface,
            borderColor: isActiveTrack
              ? colors.accent
              : pressed
              ? colors.primary
              : colors.border,
          },
        ]}
      >
        <View style={styles.cardTopRow}>
          <View
            style={[styles.catBadge, { backgroundColor: colors.surfaceHover }]}
          >
            <Text style={[styles.catBadgeText, { color: colors.accent }]}>
              {item.category || item.categoryType}
            </Text>
          </View>
          <Text style={[styles.durationText, { color: colors.muted }]}>
            {formatAudioTime(item.duration_seconds)}
          </Text>
        </View>

        <View style={styles.cardMainRow}>
          <View style={styles.cardTitleCol}>
            <Text style={[styles.punjabiTitle, { color: colors.primary }]}>
              {item.punjabi_name || item.gurmukhi_title}
            </Text>
            <Text style={[styles.englishTitle, { color: colors.text }]}>
              {item.english_name || item.title}
            </Text>
            {Boolean(item.author) && (
              <Text style={[styles.authorText, { color: colors.accent }]}>
                {item.author}
              </Text>
            )}
          </View>

          <Pressable
            onPress={e => {
              e.stopPropagation?.();
              handlePlayToggle(item);
            }}
            hitSlop={6}
            accessibilityLabel={
              isTrackPlaying
                ? `Pause ${item.english_name}`
                : `Play ${item.english_name}`
            }
            style={[
              styles.playCircle,
              {
                backgroundColor: isActiveTrack ? colors.accent : colors.primary,
              },
            ]}
          >
            {isTrackPlaying ? (
              <IconPause size={18} color={colors.onPrimary} />
            ) : (
              <IconPlay size={18} color={colors.onPrimary} />
            )}
          </Pressable>
        </View>

        {Boolean(item.description) && (
          <Text
            numberOfLines={2}
            style={[styles.descText, { color: colors.textSecondary }]}
          >
            {item.description}
          </Text>
        )}
      </Pressable>
    );
  };

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      <FlatList
        data={filteredBanis}
        keyExtractor={item => String(item.slug || item.id)}
        renderItem={renderItem}
        ListHeaderComponent={renderHeader()}
        ListEmptyComponent={
          <EmptyState
            title="No audio recordings found"
            message="Try clearing your search or choosing 'All Banis'."
            actionLabel="Show All Banis"
            onAction={() => {
              setSearchQuery('');
              setSelectedCategory('All Banis');
            }}
          />
        }
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  listContent: {
    padding: SPACING.base,
    paddingBottom: 130,
    gap: SPACING.md,
  },
  listHeader: {
    gap: SPACING.lg,
  },
  headerBlock: {
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  badgeGold: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: SPACING.md,
    paddingVertical: 5,
    borderRadius: RADII.full,
    borderWidth: 1,
  },
  badgeGoldText: {
    fontFamily: FONTS.gurbaniMedium,
    fontSize: 12,
  },
  title: {
    fontFamily: FONTS.editorialSemiBold,
    fontSize: 26,
  },
  subtitle: {
    fontFamily: FONTS.uiRegular,
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 19,
  },
  networkError: {
    width: '100%',
    fontFamily: FONTS.uiRegular,
    fontSize: 12,
    textAlign: 'center',
  },
  searchBar: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    borderWidth: 1,
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.md,
    height: 44,
    marginTop: SPACING.xs,
  },
  searchInput: {
    flex: 1,
    fontFamily: FONTS.uiRegular,
    fontSize: 14,
  },
  categoriesRow: {
    gap: SPACING.sm,
    paddingVertical: 4,
  },
  catPill: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 7,
    borderRadius: RADII.full,
    borderWidth: 1,
  },
  catPillText: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 12,
  },
  card: {
    borderRadius: RADII.lg,
    borderWidth: 1,
    padding: SPACING.base,
    gap: SPACING.sm,
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  catBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADII.sm,
  },
  catBadgeText: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 11,
  },
  durationText: {
    fontFamily: FONTS.uiMedium,
    fontSize: 12,
  },
  cardMainRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.md,
  },
  cardTitleCol: {
    flex: 1,
    gap: 2,
  },
  punjabiTitle: {
    fontFamily: FONTS.gurbaniSemiBold,
    fontSize: 20,
    lineHeight: 30,
  },
  englishTitle: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 15,
  },
  authorText: {
    fontFamily: FONTS.uiMedium,
    fontSize: 12,
  },
  playCircle: {
    width: 46,
    height: 46,
    borderRadius: RADII.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  descText: {
    fontFamily: FONTS.uiRegular,
    fontSize: 12.5,
    lineHeight: 18,
  },
});

export default AudioLibraryScreen;
