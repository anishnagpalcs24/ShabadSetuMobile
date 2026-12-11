import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useUserPreferences } from '../context/UserPreferencesContext';
import { getCoreNitnemBanis } from '../data/nitnem';
import { IconBook, IconBookOpen, IconLayers } from '../components/Icons';
import { FONTS, RADII, SPACING } from '../theme/tokens';

export const NitnemScreen = ({ navigation }) => {
  const { colors, isDark } = useUserPreferences();
  const coreBanis = getCoreNitnemBanis();

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <View
            style={[
              styles.badge,
              {
                backgroundColor: colors.accentSoft,
                borderColor: colors.accent,
              },
            ]}
          >
            <Text style={[styles.badgeText, { color: colors.accent }]}>
              ਨਿਤਨੇਮ • Nitnem
            </Text>
          </View>
          <Text style={[styles.title, { color: colors.heading }]}>
            Daily Nitnem Prayers
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Daily devotional prayers recited by Sikhs at designated times
            throughout the day for mindfulness and devotion.
          </Text>
        </View>

        <View style={styles.sectionHeader}>
          <IconLayers size={20} color={colors.accent} />
          <Text style={[styles.sectionTitle, { color: colors.heading }]}>
            Essential Daily Nitnem
          </Text>
        </View>

        {/* 2-Column Bani Grid */}
        <View style={styles.grid}>
          {coreBanis.map((bani) => (
            <Pressable
              key={bani.id}
              onPress={() =>
                navigation.navigate('BaniReader', {
                  baniId: bani.id,
                  fromSundarGutka: false,
                })
              }
              style={({ pressed }) => [
                styles.card,
                {
                  backgroundColor: colors.surface,
                  borderColor: pressed ? colors.accent : colors.border,
                },
              ]}
            >
              <IconBookOpen
                size={24}
                color={isDark ? colors.accent : colors.primary}
              />
              <Text
                style={[
                  styles.cardGurmukhi,
                  { color: isDark ? colors.text : colors.primary },
                ]}
              >
                {bani.name}
              </Text>
              <Text
                style={[styles.cardEnglish, { color: colors.textSecondary }]}
              >
                {bani.english}
              </Text>
              <View
                style={[
                  styles.timePill,
                  {
                    backgroundColor: colors.surfaceHover,
                    borderColor: colors.border,
                  },
                ]}
              >
                <Text style={[styles.timeText, { color: colors.muted }]}>
                  {bani.time}
                </Text>
              </View>
            </Pressable>
          ))}
        </View>

        {/* Sundar Gutka Banner */}
        <View
          style={[
            styles.banner,
            {
              backgroundColor: colors.surfaceHover,
              borderColor: colors.border,
            },
          ]}
        >
          <View
            style={[
              styles.badge,
              {
                backgroundColor: colors.accentSoft,
                borderColor: colors.accent,
                alignSelf: 'flex-start',
              },
            ]}
          >
            <Text style={[styles.badgeText, { color: colors.accent }]}>
              ਸੁੰਦਰ ਗੁਟਕਾ ਸਾਹਿਬ
            </Text>
          </View>
          <Text style={[styles.bannerTitle, { color: colors.heading }]}>
            Looking for more Banis?
          </Text>
          <Text style={[styles.bannerDesc, { color: colors.textSecondary }]}>
            Explore our complete Sundar Gutka containing all 17 traditional
            compositions including Sukhmani Sahib, Asa Ki Vaar, Shabad Hazare,
            Salok Mahalla 9, Dukh Bhanjani Sahib, Ardaas, and more.
          </Text>
          <Pressable
            onPress={() => navigation.navigate('SundarGutkaTab')}
            style={[styles.bannerBtn, { backgroundColor: colors.primary }]}
          >
            <IconBook size={16} color={colors.onPrimary} />
            <Text style={[styles.bannerBtnText, { color: colors.onPrimary }]}>
              Open Sundar Gutka
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scrollContent: {
    padding: SPACING.base,
    paddingBottom: SPACING.xxxl,
  },
  header: {
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  badge: {
    borderWidth: 1,
    borderRadius: RADII.xs,
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginBottom: 8,
  },
  badgeText: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 12,
  },
  title: {
    fontFamily: FONTS.editorialSemiBold,
    fontSize: 26,
    textAlign: 'center',
    marginBottom: 6,
  },
  subtitle: {
    fontFamily: FONTS.uiRegular,
    fontSize: 13.5,
    lineHeight: 20,
    textAlign: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: SPACING.base,
  },
  sectionTitle: {
    fontFamily: FONTS.editorialSemiBold,
    fontSize: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: SPACING.xl,
  },
  card: {
    width: '48%',
    borderWidth: 1,
    borderRadius: RADII.lg,
    paddingVertical: 16,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 156,
  },
  cardGurmukhi: {
    fontFamily: FONTS.gurbaniBold,
    fontSize: 17,
    textAlign: 'center',
    marginTop: 8,
    includeFontPadding: true,
  },
  cardEnglish: {
    fontFamily: FONTS.uiRegular,
    fontSize: 12,
    textAlign: 'center',
    marginVertical: 4,
  },
  timePill: {
    borderWidth: 1,
    borderRadius: RADII.sm,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  timeText: {
    fontFamily: FONTS.uiMedium,
    fontSize: 10.5,
    textAlign: 'center',
  },
  banner: {
    borderWidth: 1,
    borderRadius: RADII.lg,
    padding: SPACING.base,
  },
  bannerTitle: {
    fontFamily: FONTS.editorialSemiBold,
    fontSize: 18,
    marginBottom: 4,
  },
  bannerDesc: {
    fontFamily: FONTS.uiRegular,
    fontSize: 13,
    lineHeight: 19,
    marginBottom: SPACING.md,
  },
  bannerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: RADII.md,
    paddingVertical: 11,
  },
  bannerBtnText: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 13.5,
  },
});

export default NitnemScreen;
