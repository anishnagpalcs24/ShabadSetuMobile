import React, { useCallback, useState } from 'react';
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import Svg, {
  Defs,
  LinearGradient,
  Rect,
  Stop,
} from 'react-native-svg';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';

import { useUserPreferences } from '../context/UserPreferencesContext';
import { LiveKirtanCard } from '../components/LiveKirtanCard';

import {
  IconArrowRight,
  IconBook,
  IconBookOpen,
  IconBookmark,
  IconHeadphones,
  IconLayers,
  IconMenu,
  IconMoon,
  IconNote,
  IconSettings,
  IconSun,
} from '../components/Icons';

import {
  getBookmarks,
  getNotes,
  getReadingHistory,
} from '../services/libraryStorage';

import { FONTS, RADII, SPACING } from '../theme/tokens';

const sanctuaryImage = require('../assets/images/hero-sanctuary.jpg');

// ======================================================
// SECTION HEADING
// ======================================================

const SectionHeading = ({ title, action, onAction, colors }) => (
  <View style={styles.sectionHeading}>
    <Text
      style={[
        styles.sectionTitle,
        { color: colors.heading || colors.text },
      ]}
    >
      {title}
    </Text>

    {Boolean(action) && (
      <Pressable
        accessibilityRole="button"
        onPress={onAction}
        style={styles.sectionAction}
      >
        <Text
          style={[
            styles.sectionActionText,
            { color: colors.accent },
          ]}
        >
          {action}
        </Text>

        <IconArrowRight size={15} color={colors.accent} />
      </Pressable>
    )}
  </View>
);

// ======================================================
// DASHBOARD TILE
// ======================================================

const DashboardTile = ({
  icon: Icon,
  title,
  subtitle,
  onPress,
  colors,
}) => (
  <Pressable
    accessibilityRole="button"
    onPress={onPress}
    style={({ pressed }) => [
      styles.dashboardTile,
      {
        backgroundColor: colors.surface,
        borderColor: colors.borderSubtle || colors.border,
        opacity: pressed ? 0.82 : 1,
      },
    ]}
  >
    <View
      style={[
        styles.dashboardIconWrap,
        { backgroundColor: colors.primaryLight },
      ]}
    >
      <Icon size={22} color={colors.primary} />
    </View>

    <Text
      style={[
        styles.tileTitle,
        { color: colors.text },
      ]}
    >
      {title}
    </Text>

    <Text
      style={[
        styles.tileSubtitle,
        { color: colors.textSecondary },
      ]}
    >
      {subtitle}
    </Text>
  </Pressable>
);

// ======================================================
// LINK TILE
// ======================================================

const LinkTile = ({
  icon: Icon,
  title,
  onPress,
  colors,
  compact = false,
}) => (
  <Pressable
    accessibilityRole="button"
    onPress={onPress}
    style={({ pressed }) => [
      compact ? styles.linkTileCompact : styles.linkTile,
      {
        backgroundColor: colors.surface,
        borderColor: colors.borderSubtle || colors.border,
        opacity: pressed ? 0.82 : 1,
      },
    ]}
  >
    <Icon size={20} color={colors.primary} />

    <Text
      style={[
        styles.linkTileTitle,
        { color: colors.text },
      ]}
    >
      {title}
    </Text>
  </Pressable>
);

// ======================================================
// HOME SCREEN
// ======================================================

export const HomeScreen = ({ navigation }) => {
  const {
    colors,
    isDark,
    toggleTheme,
  } = useUserPreferences();

  // Keep all state hooks unconditional and in a stable order.
  const [menuVisible, setMenuVisible] = useState(false);
  const [lastReading, setLastReading] = useState(null);

  const [libraryCounts, setLibraryCounts] = useState({
    bookmarks: 0,
    notes: 0,
  });

  const [dashboardError, setDashboardError] = useState('');
  const [quickSearch, setQuickSearch] = useState('');

  // ----------------------------------------------------
  // LOAD HOME DASHBOARD DATA
  // ----------------------------------------------------

  useFocusEffect(
    useCallback(() => {
      let active = true;

      Promise.all([
        getReadingHistory(),
        getBookmarks(),
        getNotes(),
      ])
        .then(([history, bookmarks, notes]) => {
          if (!active) return;

          setLastReading(
            Array.isArray(history)
              ? history[0] || null
              : null,
          );

          setLibraryCounts({
            bookmarks: Array.isArray(bookmarks)
              ? bookmarks.length
              : 0,

            notes: Array.isArray(notes)
              ? notes.length
              : 0,
          });

          setDashboardError('');
        })
        .catch(error => {
          console.error(
            'Unable to load Home dashboard data.',
            error,
          );

          if (active) {
            setDashboardError(
              'Some saved Home data could not be loaded.',
            );
          }
        });

      return () => {
        active = false;
      };
    }, []),
  );

  // ----------------------------------------------------
  // NAVIGATION HELPERS
  // ----------------------------------------------------

  const navigateToBani = useCallback(
    baniId => {
      navigation.navigate('Nitnem', {
        screen: 'BaniReader',
        params: { baniId },
      });
    },
    [navigation],
  );

  const openReading = () => {
    if (lastReading?.pageNumber) {
      navigation.navigate('ReaderTab', {
        source: lastReading.source || 'G',
        ang: Number(lastReading.pageNumber),
      });
    } else if (lastReading?.baniId) {
      navigateToBani(Number(lastReading.baniId));
    } else {
      navigation.navigate('ReaderTab', {
        source: 'G',
        ang: 1,
      });
    }
  };

  // ----------------------------------------------------
  // QUICK SEARCH
  // ----------------------------------------------------

  const submitQuickSearch = () => {
    const query = quickSearch.trim();

    if (!query) return;

    const ang = Number(query);

    if (/^\d+$/.test(query) && ang >= 1 && ang <= 1430) {
      navigation.navigate('ReaderTab', {
        source: 'G',
        ang,
      });

      return;
    }

    navigation.navigate('SearchTab', {
      q: query,
      fromHomeNonce: Date.now(),
    });
  };

  // ----------------------------------------------------
  // UI
  // ----------------------------------------------------

  return (
    <SafeAreaView
      edges={['top']}
      style={[
        styles.safe,
        { backgroundColor: colors.background },
      ]}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{ backgroundColor: colors.background }}
        contentContainerStyle={styles.content}
      >
        {/* ============================================ */}
        {/* HERO IMAGE */}
        {/* ============================================ */}

        <View
          style={[
            styles.hero,
            { backgroundColor: colors.background },
          ]}
        >
          <View style={styles.heroImageContainer}>
            <Image
              source={sanctuaryImage}
              resizeMode="cover"
              style={styles.heroImage}
            />

            <Svg
              pointerEvents="none"
              width="100%"
              height={64}
              style={styles.heroImageFade}
            >
              <Defs>
                <LinearGradient
                  id="homeHeroImageFade"
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <Stop
                    offset="0%"
                    stopColor={colors.background}
                    stopOpacity={0}
                  />

                  <Stop
                    offset="100%"
                    stopColor={colors.background}
                    stopOpacity={1}
                  />
                </LinearGradient>
              </Defs>

              <Rect
                width="100%"
                height="100%"
                fill="url(#homeHeroImageFade)"
              />
            </Svg>

            {/* Theme and Menu */}

            <View style={styles.heroActions}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Toggle light and dark theme"
                onPress={toggleTheme}
                style={[
                  styles.iconButton,
                  {
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                  },
                ]}
              >
                {isDark ? (
                  <IconSun
                    size={19}
                    color={colors.primary}
                  />
                ) : (
                  <IconMoon
                    size={19}
                    color={colors.primary}
                  />
                )}
              </Pressable>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Open menu"
                onPress={() => setMenuVisible(true)}
                style={[
                  styles.iconButton,
                  {
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                  },
                ]}
              >
                <IconMenu
                  size={20}
                  color={colors.primary}
                />
              </Pressable>
            </View>
          </View>
        </View>

        {/* ============================================ */}
        {/* LIVE KIRTAN */}
        {/* ============================================ */}

        <View>
          <LiveKirtanCard colors={colors} />
        </View>

        {/* ============================================ */}
        {/* QUICK SEARCH */}
        {/* ============================================ */}

        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('SearchTab')}
          style={[
            styles.searchCard,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
            },
          ]}
        >
          <IconBookOpen
            size={19}
            color={colors.primary}
          />

          <Text
            style={[
              styles.searchPlaceholder,
              { color: colors.textSecondary },
            ]}
          >
            Search Gurbani, Ang or Shabad
          </Text>

          <IconArrowRight
            size={18}
            color={colors.muted}
          />
        </Pressable>

        {/* ============================================ */}
        {/* MAIN FEATURE TILES */}
        {/* ============================================ */}

        <View style={styles.tileGrid}>
          <DashboardTile
            icon={IconBookOpen}
            title="Gurbani"
            subtitle="Read Sri Guru Granth Sahib Ji"
            onPress={() =>
              navigation.navigate('ReaderTab', {
                source: 'G',
                ang: 1,
              })
            }
            colors={colors}
          />

          <DashboardTile
            icon={IconSun}
            title="Nitnem"
            subtitle="Daily prayers for disciplined life"
            onPress={() => navigation.navigate('Nitnem')}
            colors={colors}
          />

          <DashboardTile
            icon={IconLayers}
            title="Sundar Gutka"
            subtitle="Essential bani collection in one place"
            onPress={() =>
              navigation.navigate('SundarGutkaTab')
            }
            colors={colors}
          />

          <DashboardTile
            icon={IconHeadphones}
            title="Audio Paath"
            subtitle="Listen to selected banis with focus"
            onPress={() =>
              navigation.navigate('AudioTab')
            }
            colors={colors}
          />
        </View>

        {/* ============================================ */}
        {/* HUKAMNAMA */}
        {/* ============================================ */}

        <Pressable
          accessibilityRole="button"
          onPress={() =>
            navigation.navigate('Hukamnama')
          }
          style={({ pressed }) => [
            styles.hukamnamaCard,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
              opacity: pressed ? 0.82 : 1,
            },
          ]}
        >
          <View
            style={[
              styles.hukamnamaIcon,
              { backgroundColor: colors.primaryLight },
            ]}
          >
            <IconBookOpen
              size={27}
              color={colors.primary}
            />
          </View>

          <View style={styles.hukamnamaText}>
            <Text
              style={[
                styles.hukamnamaTitle,
                { color: colors.heading || colors.text },
              ]}
            >
              Today&apos;s Hukamnama
            </Text>

            <Text
              style={[
                styles.hukamnamaSubtitle,
                { color: colors.textSecondary },
              ]}
            >
              Sri Guru Granth Sahib Ji · Read today&apos;s verse
            </Text>
          </View>

          <IconArrowRight
            size={19}
            color={colors.primary}
          />
        </Pressable>

        {/* ============================================ */}
        {/* CONTINUE READING */}
        {/* ============================================ */}

        {Boolean(lastReading) && (
          <Pressable
            accessibilityRole="button"
            onPress={openReading}
            style={({ pressed }) => [
              styles.resumeCard,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                opacity: pressed ? 0.82 : 1,
              },
            ]}
          >
            <View
              style={[
                styles.resumeIcon,
                { backgroundColor: colors.primaryLight },
              ]}
            >
              <IconBook
                size={20}
                color={colors.primary}
              />
            </View>

            <View style={styles.flexOne}>
              <Text
                style={[
                  styles.resumeTitle,
                  { color: colors.text },
                ]}
              >
                Continue where you left off
              </Text>

              <Text
                style={[
                  styles.resumeSubtitle,
                  { color: colors.textSecondary },
                ]}
              >
                {lastReading.title ||
                  lastReading.baniTitle ||
                  'Saved reading'}
              </Text>
            </View>

            <IconArrowRight
              size={18}
              color={colors.primary}
            />
          </Pressable>
        )}

        {/* ============================================ */}
        {/* PERSONAL DASHBOARD */}
        {/* ============================================ */}

        <View style={styles.tileGrid}>
          <DashboardTile
            icon={IconBookOpen}
            title="Waheguru Simran"
            subtitle="Open your local counter"
            onPress={() =>
              navigation.navigate('SimranCounter')
            }
            colors={colors}
          />

          <DashboardTile
            icon={IconLayers}
            title="My Progress"
            subtitle="Reading & practice history"
            onPress={() =>
              navigation.navigate('Progress')
            }
            colors={colors}
          />

          <DashboardTile
            icon={IconBookmark}
            title="My Library"
            subtitle={`${libraryCounts.bookmarks} bookmarks · ${libraryCounts.notes} notes`}
            onPress={() =>
              navigation.navigate('Library')
            }
            colors={colors}
          />
        </View>

        {/* ============================================ */}
        {/* MORE SPIRITUAL TOOLS */}
        {/* ============================================ */}

        <View style={styles.section}>
          <SectionHeading
            title="More Spiritual Tools"
            colors={colors}
          />

          <View style={styles.linkGrid}>
            <LinkTile
              icon={IconBookOpen}
              title="Sehaj Paath"
              onPress={() =>
                navigation.navigate('Progress')
              }
              colors={colors}
              compact
            />

            <LinkTile
              icon={IconBookmark}
              title="Bookmarks"
              onPress={() =>
                navigation.navigate('Library', {
                  initialTab: 'bookmarks',
                })
              }
              colors={colors}
              compact
            />

            <LinkTile
              icon={IconNote}
              title="Notes"
              onPress={() =>
                navigation.navigate('Library', {
                  initialTab: 'notes',
                })
              }
              colors={colors}
              compact
            />
          </View>
        </View>

        {/* ERROR MESSAGE */}

        {Boolean(dashboardError) && (
          <Text
            accessibilityRole="alert"
            style={[
              styles.errorText,
              { color: colors.error },
            ]}
          >
            {dashboardError}
          </Text>
        )}
      </ScrollView>

      {/* ============================================ */}
      {/* MENU MODAL */}
      {/* ============================================ */}

      <Modal
        visible={menuVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setMenuVisible(false)}
      >
        <Pressable
          style={[
            styles.menuBackdrop,
            { backgroundColor: colors.menuBackdrop },
          ]}
          onPress={() => setMenuVisible(false)}
        >
          <Pressable
            onPress={() => {}}
            style={[
              styles.menuCard,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
              },
            ]}
          >
            {[
              {
                label: 'My Library',
                icon: IconBookmark,
                route: 'Library',
              },
              {
                label: 'Settings',
                icon: IconSettings,
                route: 'Settings',
              },
            ].map(item => {
              const ItemIcon = item.icon;

              return (
                <Pressable
                  key={item.route}
                  onPress={() => {
                    setMenuVisible(false);
                    navigation.navigate(item.route);
                  }}
                  style={styles.menuItem}
                >
                  <ItemIcon
                    size={18}
                    color={colors.accent}
                  />

                  <Text
                    style={[
                      styles.menuItemText,
                      { color: colors.text },
                    ]}
                  >
                    {item.label}
                  </Text>
                </Pressable>
              );
            })}
          </Pressable>
        </Pressable>
      </Modal>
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

  flexOne: {
    flex: 1,
  },

  content: {
    padding: SPACING.base,
    paddingTop: 0,
    paddingBottom: 40,
    gap: SPACING.md,
  },

  // Hero

  hero: {
    overflow: 'hidden',
    marginHorizontal: -SPACING.base,
  },

  heroImageContainer: {
    position: 'relative',
  },

  heroImage: {
    width: '100%',
    height: 250,
  },

  heroImageFade: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },

  heroActions: {
    minHeight: 48,
    paddingHorizontal: SPACING.base,
    position: 'absolute',
    top: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    zIndex: 2,
  },

  iconButton: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: RADII.full,
    borderWidth: 1,
    elevation: 2,
  },

  // Search

  searchCard: {
    minHeight: 49,
    paddingHorizontal: SPACING.md,
    borderWidth: 1,
    borderRadius: RADII.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },

  searchPlaceholder: {
    flex: 1,
    fontFamily: FONTS.uiRegular,
    fontSize: 12,
  },

  // Dashboard tiles

  tileGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },

  dashboardTile: {
    width: '48%',
    minHeight: 126,
    flexGrow: 1,
    flexBasis: '46%',
    borderWidth: 1,
    borderRadius: RADII.lg,
    padding: SPACING.md,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },

  dashboardIconWrap: {
    width: 42,
    height: 42,
    borderRadius: RADII.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },

  tileTitle: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 13,
    textAlign: 'center',
  },

  tileSubtitle: {
    fontFamily: FONTS.uiRegular,
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 15,
  },

  // Hukamnama

  hukamnamaCard: {
    minHeight: 88,
    padding: SPACING.md,
    borderWidth: 1,
    borderRadius: RADII.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },

  hukamnamaIcon: {
    width: 52,
    height: 52,
    borderRadius: RADII.md,
    alignItems: 'center',
    justifyContent: 'center',
  },

  hukamnamaText: {
    flex: 1,
    gap: 5,
  },

  hukamnamaTitle: {
    fontFamily: FONTS.editorialSemiBold,
    fontSize: 18,
  },

  hukamnamaSubtitle: {
    fontFamily: FONTS.uiRegular,
    fontSize: 12,
    lineHeight: 17,
  },

  // Continue reading

  resumeCard: {
    minHeight: 70,
    padding: SPACING.md,
    borderWidth: 1,
    borderRadius: RADII.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },

  resumeIcon: {
    width: 40,
    height: 40,
    borderRadius: RADII.md,
    alignItems: 'center',
    justifyContent: 'center',
  },

  resumeTitle: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 13,
  },

  resumeSubtitle: {
    fontFamily: FONTS.uiRegular,
    fontSize: 11,
    marginTop: 3,
  },

  // More tools

  section: {
    gap: SPACING.sm,
  },

  sectionHeading: {
    minHeight: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  sectionTitle: {
    fontFamily: FONTS.editorialSemiBold,
    fontSize: 19,
  },

  sectionAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  sectionActionText: {
    fontFamily: FONTS.uiMedium,
    fontSize: 12,
  },

  linkGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },

  linkTile: {
    width: '48%',
    flexGrow: 1,
    flexBasis: '46%',
    minHeight: 86,
    borderWidth: 1,
    borderRadius: RADII.lg,
    padding: SPACING.md,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },

  linkTileCompact: {
    minWidth: '30%',
    flexGrow: 1,
    minHeight: 72,
    borderWidth: 1,
    borderRadius: RADII.md,
    padding: SPACING.sm,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },

  linkTileTitle: {
    fontFamily: FONTS.uiMedium,
    fontSize: 12,
    textAlign: 'center',
  },

  // Error

  errorText: {
    fontFamily: FONTS.uiMedium,
    fontSize: 12,
    lineHeight: 18,
  },

  // Menu

  menuBackdrop: {
    flex: 1,
    alignItems: 'flex-end',
    paddingTop: 62,
    paddingHorizontal: SPACING.base,
  },

  menuCard: {
    width: 230,
    padding: SPACING.xs,
    borderWidth: 1,
    borderRadius: RADII.md,
    elevation: 5,
  },

  menuItem: {
    minHeight: 48,
    paddingHorizontal: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },

  menuItemText: {
    fontFamily: FONTS.uiMedium,
    fontSize: 13,
  },
});

export default HomeScreen;