import React, { useCallback, useState } from 'react';
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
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
  IconSearch,
  IconSettings,
  IconSun,
} from '../components/Icons';
import {
  getBookmarks,
  getNotes,
  getReadingHistory,
} from '../services/libraryStorage';
import { FONTS, RADII, SPACING } from '../theme/tokens';

const lightLogo = require('../assets/images/logo.png');
const darkLogo = require('../assets/images/logo-dark.png');
const sanctuaryImage = require('../assets/images/hero-sanctuary.jpg');

const SectionHeading = ({ title, action, onAction, colors }) => (
  <View style={styles.sectionHeading}>
    <Text style={[styles.sectionTitle, { color: colors.text }]}>{title}</Text>
    {Boolean(action) && (
      <Pressable
        accessibilityRole="button"
        onPress={onAction}
        style={styles.sectionAction}
      >
        <Text style={[styles.sectionActionText, { color: colors.accent }]}>
          {action}
        </Text>
        <IconArrowRight size={15} color={colors.accent} />
      </Pressable>
    )}
  </View>
);

const DashboardTile = ({ icon: Icon, title, subtitle, onPress, colors }) => (
  <Pressable
    accessibilityRole="button"
    onPress={onPress}
    style={({ pressed }) => [
      styles.dashboardTile,
      {
        backgroundColor: colors.surface_2,
        borderColor: colors.border,
        opacity: pressed ? 0.8 : 1,
      },
    ]}
  >
    <Icon size={22} color='#FFFFFF' />
    <Text style={[styles.tileTitle, { color: '#ded9d9' }]}>{title}</Text>
    <Text style={[styles.tileSubtitle, { color: colors.textSecondary }]}>
      {subtitle}
    </Text>
  </Pressable>
);

const LinkTile = ({ icon: Icon, title, onPress, colors, compact = false }) => (
  <Pressable
    accessibilityRole="button"
    onPress={onPress}
    style={({ pressed }) => [
      compact ? styles.linkTileCompact : styles.linkTile,
      {
        backgroundColor: colors.surface,
        borderColor: colors.border,
        opacity: pressed ? 0.8 : 1,
      },
    ]}
  >
    <Icon size={20} color={colors.Primary} />
    <Text style={[styles.linkTileTitle, { color: '#5d5b5b' }]}>{title}</Text>
  </Pressable>
);

export const HomeScreen = ({ navigation }) => {
  const {
    colors,
    isDark,
    amritvelaMode,
    setAmritvelaMode,
    toggleTheme,
  } = useUserPreferences();
  const [menuVisible, setMenuVisible] = useState(false);
  const [lastReading, setLastReading] = useState(null);
  const [libraryCounts, setLibraryCounts] = useState({ bookmarks: 0, notes: 0 });
  const [dashboardError, setDashboardError] = useState('');
  const [quickSearch, setQuickSearch] = useState('');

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
          setLastReading(Array.isArray(history) ? history[0] || null : null);
          setLibraryCounts({
            bookmarks: Array.isArray(bookmarks) ? bookmarks.length : 0,
            notes: Array.isArray(notes) ? notes.length : 0,
          });
          setDashboardError('');
        })
        .catch(error => {
          console.error('Unable to load Home dashboard data.', error);
          if (active) {
            setDashboardError('Some saved Home data could not be loaded.');
          }
        });

      return () => {
        active = false;
      };
    }, []),
  );

  const navigateToBani = useCallback(
    baniId => {
      navigation.navigate('Nitnem', {
        screen: 'BaniReader',
        params: { baniId },
      });
    },
    [navigation],
  );

  const darkBranding = isDark || amritvelaMode;

  const openReading = () => {
    if (lastReading?.pageNumber) {
      navigation.navigate('ReaderTab', {
        source: lastReading.source || 'G',
        ang: Number(lastReading.pageNumber),
      });
    } else if (lastReading?.baniId) {
      navigateToBani(Number(lastReading.baniId));
    } else {
      navigation.navigate('ReaderTab', { source: 'G', ang: 1 });
    }
  };

  const submitQuickSearch = () => {
    const query = quickSearch.trim();
    const ang = Number(query);
    if (/^\d+$/.test(query) && ang >= 1 && ang <= 1430) {
      navigation.navigate('ReaderTab', { source: 'G', ang });
      return;
    }
    navigation.navigate('SearchTab', {
      q: query,
      fromHomeNonce: Date.now(),
    });
  };
  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      <View
        style={[
          styles.header,
          {
            backgroundColor: colors.background,
            borderBottomColor: colors.borderSubtle,
          },
        ]}
      >
        <View style={styles.brandRow}>
          <Image
            source={darkBranding ? darkLogo : lightLogo}
            style={styles.logo}
            resizeMode="contain"
          />
          <View>
            <Text style={[styles.brandTitle, { color: colors.text }]}>
              ShabadSetu
            </Text>
            <Text style={[styles.brandSub, { color: colors.accent }]}>
              ਸ਼ਬਦ ਸੇਤੁ
            </Text>
          </View>
        </View>
        <View style={styles.headerActions}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Toggle light and dark theme"
            onPress={toggleTheme}
            style={styles.iconButton}
          >
            {isDark ? (
              <IconSun size={19} color={colors.accent} />
            ) : (
              <IconMoon size={19} color={colors.textSecondary} />
            )}
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Open menu"
            onPress={() => setMenuVisible(true)}
            style={styles.iconButton}
          >
            <IconMenu size={20} color={colors.textSecondary} />
          </Pressable>
        </View>
      </View>

      <ScrollView
        style={{ backgroundColor: colors.background }}
        contentContainerStyle={styles.content}
      >
        <View
          style={[
            styles.hero,
            {
              backgroundColor: colors.heroStart,
              borderColor: colors.border,
            },
          ]}
        >
          <Image
            source={sanctuaryImage}
            resizeMode="cover"
            style={styles.heroImage}
          />
          <Svg
            pointerEvents="none"
            width="115%"
            height="115%"
            preserveAspectRatio="none"
            style={styles.heroGradient}
          >
            <Defs>
              <LinearGradient
                id="homeHeroGradient"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <Stop
                  offset="0%"
                  stopColor={colors.heroStart}
                  stopOpacity={0.9}
                />
                <Stop
                  offset="52%"
                  stopColor={colors.heroMid}
                  stopOpacity={0.72}
                />
                <Stop
                  offset="100%"
                  stopColor={colors.heroEnd}
                  stopOpacity={0.9}
                />
              </LinearGradient>
            </Defs>
            <Rect width="100%" height="100%" fill="url(#homeHeroGradient)" />
          </Svg>
          <View style={styles.heroForeground}>
            <Text
              style={[
                styles.heroEyebrow,
                { color: isDark ? colors.accent : '#E5C781' },
              ]}
            >
              ੴ ਸਤਿਗੁਰ ਪ੍ਰਸਾਦਿ ॥ · Digital Gurbani Sanctuary
            </Text>
            <Text
              style={[
                styles.heroTitle,
                { color: isDark ? colors.text : '#F3EFE4' },
              ]}
            >
              A Complete Digital Home for
            </Text>
            <Text
              style={[
                styles.heroTitleAccent,
                { color: isDark ? colors.accent : '#E5C781' },
              ]}
            >
              Sri Guru Granth Sahib Ji
            </Text>
            <Text
              style={[
                styles.heroSubtitle,
                {
                  color: isDark ? colors.textSecondary : '#E5E9E2',
                },
              ]}
            >
              Read · Search · Listen · Learn — explore authentic Gurbani, daily
              Nitnem, Sundar Gutka, and audio paath in a focused, ad-free space.
            </Text>
            <View style={styles.heroSearchRow}>
              <TextInput
                accessibilityLabel="Search Shabad, keyword, or Ang"
                value={quickSearch}
                onChangeText={setQuickSearch}
                onSubmitEditing={submitQuickSearch}
                returnKeyType="search"
                placeholder="Search Shabad, keyword, or Ang"
                placeholderTextColor={
                  isDark ? colors.textSecondary : '#586358'
                }
                style={[
                  styles.heroSearchInput,
                  isDark && {
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                    borderWidth: 1,
                    color: colors.text,
                  },
                ]}
              />
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Search Gurbani"
                onPress={submitQuickSearch}
                style={({ pressed }) => [
                  styles.heroSearchButton,
                  { backgroundColor: colors.primary, opacity: pressed ? 0.8 : 1 },
                ]}
              >
                <IconSearch size={18} color={colors.onPrimary} />
              </Pressable>
            </View>
            <Pressable
              accessibilityRole="button"
              onPress={() =>
                navigation.navigate('ReaderTab', { source: 'G', ang: 1 })
              }
              style={({ pressed }) => [
                styles.heroPrimaryButton,
                {
                  backgroundColor: isDark ? colors.accent : '#C4A259',
                  opacity: pressed ? 0.84 : 1,
                },
              ]}
            >
              <IconBookOpen
                size={18}
                color={isDark ? colors.onPrimary : '#0E201B'}
              />
              <Text
                style={[
                  styles.heroPrimaryText,
                  { color: isDark ? colors.onPrimary : '#0E201B' },
                ]}
              >
                Open Gurbani Reader
              </Text>
              <IconArrowRight
                size={17}
                color={isDark ? colors.onPrimary : '#0E201B'}
              />
            </Pressable>
            <View style={styles.heroSecondaryRow}>
              <Pressable
                accessibilityRole="button"
                onPress={() => navigation.navigate('AudioTab')}
                style={[
                  styles.heroSecondaryButton,
                  {
                    borderColor: isDark
                      ? colors.border
                      : 'rgba(229,233,226,0.2)',
                  },
                ]}
              >
                <IconHeadphones
                  size={17}
                  color={isDark ? colors.text : '#E5E9E2'}
                />
                <Text
                  style={[
                    styles.heroSecondaryText,
                    { color: isDark ? colors.text : '#E5E9E2' },
                  ]}
                >
                  Audio Paath
                </Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                onPress={() => navigation.navigate('Nitnem')}
                style={[
                  styles.heroSecondaryButton,
                  {
                    borderColor: isDark
                      ? colors.border
                      : 'rgba(229,233,226,0.2)',
                  },
                ]}
              >
                <IconLayers
                  size={17}
                  color={isDark ? colors.text : '#E5E9E2'}
                />
                <Text
                  style={[
                    styles.heroSecondaryText,
                    { color: isDark ? colors.text : '#E5E9E2' },
                  ]}
                >
                  Daily Nitnem
                </Text>
              </Pressable>
            </View>
          </View>
        </View>

        <View>
          <LiveKirtanCard colors={colors} />
        </View>

        <View style={styles.tileGrid}>
          <DashboardTile
            icon={IconBookOpen}
            iconColor="#FFFFFF"
            title="Gurbani"
            subtitle="Read Sri Guru Granth Sahib Ji"
            onPress={() =>
              navigation.navigate('ReaderTab', { source: 'G', ang: 1 })
            }
            colors={colors}
          />
          <DashboardTile
            icon={IconSun}
            iconColor="#FFFFFF"
            title="Nitnem"
            subtitle="Daily prayers for disciplined life"
            onPress={() => navigation.navigate('Nitnem')}
            colors={colors}
          />
          <DashboardTile
            icon={IconLayers}
            title="Sundar Gutka"
            subtitle="Essential bani collection in one place"
            onPress={() => navigation.navigate('SundarGutkaTab')}
            colors={colors}
          />
          <DashboardTile
            icon={IconHeadphones}
            title="Audio Paath"
            subtitle="Listen to selected banis with focus"
            onPress={() => navigation.navigate('AudioTab')}
            colors={colors}
          />
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('Hukamnama')}
          style={({ pressed }) => [
            styles.hukamnamaCard,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border_2,
              opacity: pressed ? 0.82 : 1,
            },
          ]}
        >
          <View style={[styles.hukamnamaIcon]}>
            <IconBookOpen size={29} color={colors.Primary} />
          </View>
          <View style={styles.hukamnamaText}>
            <Text style={[styles.hukamnamaTitle, { color: colors.text }]}>
              Today&apos;s Hukamnama
            </Text>
            <Text style={[styles.hukamnamaSubtitle, { color: colors.textSecondary }]}>
              Sri Guru Granth Sahib Ji · Read today&apos;s verse
            </Text>
          </View>
          <IconArrowRight size={19} color={colors.Primary} />
        </Pressable>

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
            <IconBook size={20} color={colors.Primary} />
            <View style={styles.flexOne}>
              <Text style={[styles.resumeTitle, { color: colors.text }]}>
                Continue where you left off
              </Text>
              <Text style={[styles.resumeSubtitle, { color: colors.textSecondary }]}>
                {lastReading.title || lastReading.baniTitle || 'Saved reading'}
              </Text>
            </View>
            <IconArrowRight size={18} color={colors.Primary} />
          </Pressable>
        )}

        <View style={styles.tileGrid}>
          <DashboardTile
            icon={IconBookOpen}
            title="Waheguru Simran"
            subtitle="Open your local counter"
            onPress={() => navigation.navigate('SimranCounter')}
            colors={colors}
          />
          <DashboardTile
            icon={IconLayers}
            title="My Progress"
            subtitle="Reading & practice history"
            onPress={() => navigation.navigate('Progress')}
            colors={colors}
          />
          <DashboardTile
            icon={IconBookmark}
            title="My Library"
            subtitle={`${libraryCounts.bookmarks} bookmarks · ${libraryCounts.notes} notes`}
            onPress={() => navigation.navigate('Library')}
            colors={colors}
          />
        </View>

        <View style={styles.section}>
          <SectionHeading title="More Spiritual Tools" colors={colors} />
          
          <View style={styles.linkGrid}>
            <LinkTile
              icon={IconBookOpen}
              title="Sehaj Paath"
              onPress={() => navigation.navigate('Progress')}
              colors={colors}
              compact
            />
            <LinkTile
              icon={IconBookmark}
              title="Bookmarks"
              onPress={() =>
                navigation.navigate('Library', { initialTab: 'bookmarks' })
              }
              colors={colors}
              compact
            />
            <LinkTile
              icon={IconNote}
              title="Notes"
              onPress={() => navigation.navigate('Library', { initialTab: 'notes' })}
              colors={colors}
              compact
            />
            
          </View>
        </View>

        {Boolean(dashboardError) && (
          <Text accessibilityRole="alert" style={[styles.errorText, { color: colors.error }]}>
            {dashboardError}
          </Text>
        )}
      </ScrollView>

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
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            {[
              { label: 'My Library', icon: IconBookmark, route: 'Library' },
              { label: 'Settings', icon: IconSettings, route: 'Settings' },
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
                  <ItemIcon size={18} color={colors.accent} />
                  <Text style={[styles.menuItemText, { color: colors.text }]}>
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

const styles = StyleSheet.create({
  safe: { flex: 1 },
  flexOne: { flex: 1 },
  header: {
    minHeight: 62,
    paddingHorizontal: SPACING.base,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  logo: { width: 40, height: 40, borderRadius: RADII.sm },
  brandTitle: {
    fontFamily: FONTS.editorialSemiBold,
    fontSize: 18,
    lineHeight: 22,
  },
  brandSub: { fontFamily: FONTS.gurbaniMedium, fontSize: 12, lineHeight: 16 },
  headerActions: { flexDirection: 'row', gap: 1 },
  iconButton: {
    width: 36,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: RADII.full,
  },
  content: {
    padding: SPACING.base,
    paddingBottom: 40,
    gap: SPACING.md,
  },
  hero: {
    overflow: 'hidden',
    position: 'relative',
    borderWidth: 1,
    borderRadius: RADII.xl,
    padding: SPACING.base,
    minHeight: 350,
    justifyContent: 'flex-end',
    gap: SPACING.xs,
  },
  heroImage: {
    position: 'absolute',
    top: -SPACING.base,
    right: -SPACING.base,
    bottom: -SPACING.base,
    left: -SPACING.base,
    zIndex: 0,
  },
  heroGradient: {
    position: 'absolute',
    top: -SPACING.base,
    right: -SPACING.base,
    bottom: -SPACING.base,
    left: -SPACING.base,
    zIndex: 1,
  },
  heroForeground: {
    position: 'relative',
    gap: SPACING.sm,
    zIndex: 2,
  },
  heroEyebrow: {
    color: '#E5C781',
    fontFamily: FONTS.uiSemiBold,
    fontSize: 10,
    letterSpacing: 0.6,
  },
  heroTitle: {
    color: '#F3EFE4',
    fontFamily: FONTS.editorialSemiBold,
    fontSize: 21,
    lineHeight: 26,
  },
  heroTitleAccent: {
    color: '#E5C781',
    fontFamily: FONTS.editorialSemiBold,
    fontSize: 21,
    lineHeight: 26,
  },
  heroSubtitle: {
    color: '#E5E9E2',
    fontFamily: FONTS.uiRegular,
    fontSize: 12,
    lineHeight: 17,
    maxWidth: 330,
  },
  heroSearchRow: {
    minHeight: 40,
    flexDirection: 'row',
    gap: SPACING.xs,
  },
  heroSearchInput: {
    flex: 1,
    minWidth: 0,
    minHeight: 40,
    paddingHorizontal: SPACING.md,
    borderRadius: RADII.md,
    backgroundColor: '#F6F3EA',
    color: '#343A32',
    fontFamily: FONTS.uiRegular,
    fontSize: 12,
  },
  heroSearchButton: {
    width: 40,
    minHeight: 40,
    borderRadius: RADII.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroPrimaryButton: {
    minHeight: 40,
    paddingHorizontal: SPACING.md,
    borderRadius: RADII.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  heroPrimaryText: {
    flex: 1,
    color: '#0E201B',
    fontFamily: FONTS.uiSemiBold,
    fontSize: 13,
  },
  heroSecondaryRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  heroSecondaryButton: {
    flex: 1,
    minHeight: 36,
    paddingHorizontal: SPACING.sm,
    borderWidth: 1,
    borderColor: 'rgba(229,233,226,0.2)',
    borderRadius: RADII.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
  },
  heroSecondaryText: {
    color: '#E5E9E2',
    fontFamily: FONTS.uiSemiBold,
    fontSize: 11,
  },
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
    width: 55,
    height: 55,
    borderRadius: RADII.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hukamnamaText: { flex: 1, gap: 5 },
  hukamnamaTitle: { fontFamily: FONTS.editorialSemiBold, fontSize: 18 },
  hukamnamaSubtitle: { fontFamily: FONTS.uiRegular, fontSize: 12, lineHeight: 17 },
  sectionTitle: { fontFamily: FONTS.editorialSemiBold, fontSize: 19 },
  resumeCard: {
    minHeight: 64,
    padding: SPACING.md,
    borderWidth: 1,
    borderRadius: RADII.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  resumeTitle: { fontFamily: FONTS.uiSemiBold, fontSize: 13 },
  resumeSubtitle: { fontFamily: FONTS.uiRegular, fontSize: 11, marginTop: 3 },
  tileGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  dashboardTile: {
    width: '48%',
    minHeight: 117,
    flexGrow: 1,
    flexBasis: '46%',
    borderWidth: 1,
    borderRadius: RADII.lg,
    padding: SPACING.md,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  tileTitle: { fontFamily: FONTS.uiSemiBold, fontSize: 13, textAlign: 'center' },
  tileSubtitle: {
    fontFamily: FONTS.uiRegular,
    fontSize: 10,
    textAlign: 'center',
    lineHeight: 14,
  },
  section: { gap: SPACING.sm },
  sectionHeading: {
    minHeight: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionAction: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  sectionActionText: { fontFamily: FONTS.uiMedium, fontSize: 12 },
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
  linkTileTitle: { fontFamily: FONTS.uiMedium, fontSize: 12, textAlign: 'center' },
  errorText: {
    fontFamily: FONTS.uiMedium,
    fontSize: 12,
    lineHeight: 18,
  },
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
  menuItemText: { fontFamily: FONTS.uiMedium, fontSize: 13 },
});

export default HomeScreen;
